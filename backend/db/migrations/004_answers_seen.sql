-- Adds the "new answer" highlight for the parent app to an existing database:
--   psql -U postgres -d clinic -f db\migrations\004_answers_seen.sql
-- Safe to run again: scripts/setup_local.py runs every migration each time.
-- (A fresh database made from the current schema.sql already has all of this.)

CREATE TABLE IF NOT EXISTS parent_answers_seen (
    guardian_id     uuid NOT NULL REFERENCES guardians(id) ON DELETE CASCADE,
    patient_id      uuid NOT NULL REFERENCES patients(id) ON DELETE CASCADE,
    seen_at         timestamptz NOT NULL,
    PRIMARY KEY (guardian_id, patient_id)
);

CREATE INDEX IF NOT EXISTS idx_questions_answered
    ON parent_questions (patient_id, answered_at) WHERE answered_at IS NOT NULL;
