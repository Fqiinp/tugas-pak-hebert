# Struktur Database — MONSAKUN Kids

Dokumentasi struktur database untuk penyimpanan **Firebase Cloud Firestore (NoSQL)** dan **Relational SQL (MySQL / PostgreSQL)**.

## 1. Diagram Relasi Entitas (ERD)

```mermaid
erDiagram
    USERS ||--o{ SUBMISSIONS : melakukan
    QUESTIONS ||--o{ QUESTION_CARDS : memiliki
    QUESTIONS ||--o{ VALID_COMBINATIONS : mempunyai
    QUESTIONS ||--o{ SUBMISSIONS : dijawab_pada
    USERS ||--o{ USER_BADGES : meraih

    USERS {
        string id PK "ID unik pengguna (contoh: stu-01, admin-01)"
        string name "Nama lengkap atau panggilan"
        string role "Peran: student | admin"
        int absen "Nomor absen siswa"
        string avatar "Emoji karakter hewan"
        string bio "Motto belajar pengguna"
        string username "Username login (khusus admin/guru)"
        string password "Kata sandi / PIN login"
        int score "Akumulasi poin bintang"
        int attempts "Total percobaan menjawab"
        datetime created_at "Waktu pendaftaran"
        datetime updated_at "Waktu pembaruan terakhir"
    }

    QUESTIONS {
        string id PK "Kode soal (contoh: L1-Q1)"
        int level "Tingkat kesulitan: 1, 2, atau 3"
        int number "Nomor urut soal dalam level (1-10)"
        string topic "Topik: Penjumlahan, Pengurangan, Perkalian, Pembagian, Campuran"
        string theme "Tema cerita (contoh: Apel di Piring)"
        string emoji "Ikon tema cerita"
        string expression "Kalimat matematika (contoh: 5 + 3 = 8)"
        string goal_prompt "Instruksi penyusunan cerita untuk siswa"
        string hint "Petunjuk bantuan dari Kiko"
        datetime created_at "Waktu dibuat"
    }

    QUESTION_CARDS {
        string id PK "ID kartu (c1 s/d c6)"
        string question_id FK "Relasi ke tabel QUESTIONS"
        text card_text "Isi kalimat pada kartu"
        boolean is_distractor "Penanda apakah kartu pengecoh"
    }

    VALID_COMBINATIONS {
        int id PK "ID auto-increment kombinasi benar"
        string question_id FK "Relasi ke tabel QUESTIONS"
        int variant_number "Nomor variasi jawaban (1, 2, 3...)"
        string slot_1_card_id "ID kartu untuk Langkah 1 (Awal)"
        string slot_2_card_id "ID kartu untuk Langkah 2 (Kejadian)"
        string slot_3_card_id "ID kartu untuk Langkah 3 (Pertanyaan)"
    }

    SUBMISSIONS {
        string id PK "ID riwayat jawaban"
        string user_id FK "Relasi ke tabel USERS"
        string question_id FK "Relasi ke tabel QUESTIONS"
        string slot_1_card_id "Kartu yang dipilih di Langkah 1"
        string slot_2_card_id "Kartu yang dipilih di Langkah 2"
        string slot_3_card_id "Kartu yang dipilih di Langkah 3"
        boolean is_correct "Status kebenaran jawaban"
        string diagnosis_type "SUCCESS | STRUCTURE_SLOT3 | ORDER_SWAP | SEMANTIC_MISMATCH"
        int earned_points "Poin yang diperoleh (100 / 85 / 70 / 0)"
        datetime submitted_at "Waktu pengiriman jawaban"
    }

    USER_BADGES {
        int id PK "ID perolehan lencana"
        string user_id FK "Relasi ke tabel USERS"
        string badge_code "Kode lencana (FIRST_STEP, L1_MASTER, dll.)"
        datetime unlocked_at "Waktu lencana terbuka"
    }
```
