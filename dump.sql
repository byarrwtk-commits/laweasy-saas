-- Database Dump for documents table
-- Generated at 2026-02-08T18:22:28.184Z

CREATE TABLE IF NOT EXISTS documents (
  id CHAR(36) PRIMARY KEY,
  user_id CHAR(36) NOT NULL,
  type TEXT NOT NULL,
  title TEXT NOT NULL,
  prompt TEXT,
  content TEXT,
  pdf_url TEXT,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

