-- ============================================================================
-- SKEMA DATABASE RELASIONAL (MySQL / PostgreSQL) - MONSAKUN KIDS
-- ============================================================================

CREATE TABLE users (
    id VARCHAR(50) PRIMARY KEY,
    name VARCHAR(100) NOT NULL,
    role VARCHAR(20) NOT NULL DEFAULT 'student',
    absen INT NULL,
    avatar VARCHAR(16) NOT NULL DEFAULT '🦁',
    bio VARCHAR(255) NULL,
    username VARCHAR(50) UNIQUE NULL,
    password VARCHAR(255) NOT NULL,
    score INT NOT NULL DEFAULT 0,
    attempts INT NOT NULL DEFAULT 0,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE questions (
    id VARCHAR(30) PRIMARY KEY,
    level INT NOT NULL,
    number INT NOT NULL,
    topic VARCHAR(60) NOT NULL,
    theme VARCHAR(100) NOT NULL,
    emoji VARCHAR(16) NOT NULL DEFAULT '🌟',
    expression VARCHAR(60) NOT NULL,
    goal_prompt TEXT NOT NULL,
    hint TEXT NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE question_cards (
    id VARCHAR(10) NOT NULL,
    question_id VARCHAR(30) NOT NULL,
    card_text TEXT NOT NULL,
    is_distractor BOOLEAN NOT NULL DEFAULT FALSE,
    PRIMARY KEY (question_id, id),
    CONSTRAINT fk_cards_question
        FOREIGN KEY (question_id) REFERENCES questions(id)
        ON DELETE CASCADE
);

CREATE TABLE valid_combinations (
    id INT AUTO_INCREMENT PRIMARY KEY,
    question_id VARCHAR(30) NOT NULL,
    variant_number INT NOT NULL DEFAULT 1,
    slot_1_card_id VARCHAR(10) NOT NULL,
    slot_2_card_id VARCHAR(10) NOT NULL,
    slot_3_card_id VARCHAR(10) NOT NULL,
    CONSTRAINT fk_combo_question
        FOREIGN KEY (question_id) REFERENCES questions(id)
        ON DELETE CASCADE
);

CREATE TABLE submissions (
    id VARCHAR(50) PRIMARY KEY,
    user_id VARCHAR(50) NOT NULL,
    question_id VARCHAR(30) NOT NULL,
    slot_1_card_id VARCHAR(10) NOT NULL,
    slot_2_card_id VARCHAR(10) NOT NULL,
    slot_3_card_id VARCHAR(10) NOT NULL,
    is_correct BOOLEAN NOT NULL,
    diagnosis_type VARCHAR(30) NOT NULL,
    earned_points INT NOT NULL DEFAULT 0,
    submitted_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT fk_sub_user FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
    CONSTRAINT fk_sub_question FOREIGN KEY (question_id) REFERENCES questions(id) ON DELETE CASCADE
);

CREATE TABLE user_badges (
    id INT AUTO_INCREMENT PRIMARY KEY,
    user_id VARCHAR(50) NOT NULL,
    badge_code VARCHAR(40) NOT NULL,
    unlocked_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    UNIQUE KEY uq_user_badge (user_id, badge_code),
    CONSTRAINT fk_badge_user FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
);

CREATE INDEX idx_users_score ON users(score DESC);
CREATE INDEX idx_questions_level ON questions(level, number);
CREATE INDEX idx_submissions_user ON submissions(user_id, question_id);
