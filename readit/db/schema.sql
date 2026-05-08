-- Run with SQLcl after connecting to your Oracle database:
-- sql /nolog
-- connect USERNAME/PASSWORD@HOST:PORT/SERVICE
-- @db/schema.sql

CREATE TABLE readit_users (
  user_id VARCHAR2(36) PRIMARY KEY,
  username VARCHAR2(40) NOT NULL UNIQUE,
  display_name VARCHAR2(120) NOT NULL,
  password_hash VARCHAR2(255) NOT NULL,
  password_salt VARCHAR2(64) NOT NULL,
  created_at TIMESTAMP DEFAULT SYSTIMESTAMP NOT NULL,
  updated_at TIMESTAMP DEFAULT SYSTIMESTAMP NOT NULL
);

CREATE TABLE readit_topics (
  topic_id VARCHAR2(60) PRIMARY KEY,
  title VARCHAR2(160) NOT NULL,
  description VARCHAR2(1000),
  status VARCHAR2(30) DEFAULT 'planned' NOT NULL,
  created_at TIMESTAMP DEFAULT SYSTIMESTAMP NOT NULL,
  CONSTRAINT readit_topics_status_ck CHECK (status IN ('active', 'planned'))
);

CREATE TABLE readit_lessons (
  lesson_id VARCHAR2(80) PRIMARY KEY,
  topic_id VARCHAR2(60) NOT NULL,
  title VARCHAR2(180) NOT NULL,
  summary CLOB,
  sort_order NUMBER(5) NOT NULL,
  duration_minutes NUMBER(5),
  created_at TIMESTAMP DEFAULT SYSTIMESTAMP NOT NULL,
  CONSTRAINT readit_lessons_topic_fk
    FOREIGN KEY (topic_id) REFERENCES readit_topics(topic_id)
);

CREATE TABLE readit_user_progress (
  progress_id VARCHAR2(36) PRIMARY KEY,
  user_id VARCHAR2(36) NOT NULL,
  lesson_id VARCHAR2(80) NOT NULL,
  completed_at TIMESTAMP,
  last_opened_at TIMESTAMP DEFAULT SYSTIMESTAMP NOT NULL,
  CONSTRAINT readit_progress_user_fk
    FOREIGN KEY (user_id) REFERENCES readit_users(user_id) ON DELETE CASCADE,
  CONSTRAINT readit_progress_lesson_fk
    FOREIGN KEY (lesson_id) REFERENCES readit_lessons(lesson_id) ON DELETE CASCADE,
  CONSTRAINT readit_progress_unique_uk UNIQUE (user_id, lesson_id)
);

CREATE INDEX readit_lessons_topic_ix ON readit_lessons(topic_id, sort_order);
CREATE INDEX readit_progress_user_ix ON readit_user_progress(user_id, completed_at);

CREATE OR REPLACE TRIGGER readit_users_updated_trg
BEFORE UPDATE ON readit_users
FOR EACH ROW
BEGIN
  :NEW.updated_at := SYSTIMESTAMP;
END;
/
