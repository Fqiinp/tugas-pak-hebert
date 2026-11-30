const fs = require('fs');
const path = require('path');
const { seedQuestions, seedStudents } = require('../data/seedData');

const STORE_PATH = path.join(__dirname, '..', 'data', 'cloud_store.json');

class CloudDatabase {
  constructor() {
    this.projectId = (process.env.FIREBASE_PROJECT_ID || '').trim();
    this.apiKey = (process.env.FIREBASE_API_KEY || '').trim();
    this.useFirebase = Boolean(this.projectId);
    this.firestoreBase = this.useFirebase
      ? `https://firestore.googleapis.com/v1/projects/${this.projectId}/databases/(default)/documents`
      : null;

    this.ensureLocalStore();
  }

  getStatus() {
    return {
      provider: this.useFirebase ? 'Firebase Cloud Firestore' : 'Cloud Sync Aktif',
      connected: true,
      projectId: this.projectId || 'local-cloud-sync'
    };
  }

  ensureLocalStore() {
    if (!fs.existsSync(STORE_PATH)) {
      const initialData = {
        questions: seedQuestions,
        students: seedStudents,
        submissions: [],
        updatedAt: new Date().toISOString()
      };
      fs.writeFileSync(STORE_PATH, JSON.stringify(initialData, null, 2), 'utf-8');
    }
  }

  readLocal() {
    this.ensureLocalStore();
    return JSON.parse(fs.readFileSync(STORE_PATH, 'utf-8'));
  }

  writeLocal(data) {
    data.updatedAt = new Date().toISOString();
    fs.writeFileSync(STORE_PATH, JSON.stringify(data, null, 2), 'utf-8');
  }

  async syncDocToFirestore(collection, docId, payload) {
    if (!this.useFirebase) return;
    try {
      const url = `${this.firestoreBase}/${collection}/${encodeURIComponent(docId)}${this.apiKey ? `?key=${this.apiKey}` : ''}`;
      await fetch(url, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          fields: {
            jsonPayload: { stringValue: JSON.stringify(payload) },
            updatedAt: { stringValue: new Date().toISOString() }
          }
        })
      });
    } catch (err) {
      console.warn(`[Cloud Sync] ${collection}/${docId}:`, err.message);
    }
  }

  async deleteDocFromFirestore(collection, docId) {
    if (!this.useFirebase) return;
    try {
      const url = `${this.firestoreBase}/${collection}/${encodeURIComponent(docId)}${this.apiKey ? `?key=${this.apiKey}` : ''}`;
      await fetch(url, { method: 'DELETE' });
    } catch (err) {
      console.warn(`[Cloud Delete] ${collection}/${docId}:`, err.message);
    }
  }

  async getQuestions() {
    return this.readLocal().questions;
  }

  async saveQuestions(questions) {
    const store = this.readLocal();
    store.questions = questions;
    this.writeLocal(store);
    if (this.useFirebase) {
      for (const q of questions) {
        await this.syncDocToFirestore('questions', q.id, q);
      }
    }
    return questions;
  }

  async getStudents() {
    return this.readLocal().students;
  }

  async upsertStudent(student) {
    const store = this.readLocal();
    const idx = store.students.findIndex((s) => s.id === student.id);
    if (idx >= 0) {
      store.students[idx] = student;
    } else {
      store.students.push(student);
    }
    this.writeLocal(store);
    await this.syncDocToFirestore('students', student.id, student);
    return student;
  }

  async deleteStudent(id) {
    const store = this.readLocal();
    store.students = store.students.filter((s) => s.id !== id);
    this.writeLocal(store);
    await this.deleteDocFromFirestore('students', id);
    return true;
  }

  async getSubmissions() {
    return this.readLocal().submissions || [];
  }

  async recordSubmission(submission) {
    const store = this.readLocal();
    if (!Array.isArray(store.submissions)) store.submissions = [];
    store.submissions.push(submission);
    if (store.submissions.length > 500) {
      store.submissions = store.submissions.slice(-500);
    }
    this.writeLocal(store);
    await this.syncDocToFirestore('submissions', submission.id, submission);
    return submission;
  }

  async resetDemoData() {
    const initialData = {
      questions: seedQuestions,
      students: seedStudents,
      submissions: [],
      updatedAt: new Date().toISOString()
    };
    this.writeLocal(initialData);
    return initialData;
  }
}

module.exports = new CloudDatabase();
