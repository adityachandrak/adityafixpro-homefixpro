-- Migration: Add email and phone verification columns to users table
-- Phase 4: OTP Service Integration

ALTER TABLE users
  ADD COLUMN email_verified BOOLEAN NOT NULL DEFAULT false AFTER phone,
  ADD COLUMN phone_verified BOOLEAN NOT NULL DEFAULT false AFTER email_verified;

-- Add index for quick lookup of unverified users
CREATE INDEX idx_users_email_verified ON users(email_verified);

-- Record this migration
INSERT INTO migrations (name) VALUES ('005_add_verification_columns');
