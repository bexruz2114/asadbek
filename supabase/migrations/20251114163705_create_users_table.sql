/*
  # Create Users Table

  1. New Tables
    - `users`
      - `id` (uuid, primary key) - Unique user identifier
      - `username` (text, unique) - Developer handle (ends with .dev or _dev)
      - `password_hash` (text) - Hashed password for authentication
      - `role` (text) - Either 'job_seeker' or 'employer'
      - `email` (text, nullable) - User email address
      - `phone` (text, nullable) - User phone number
      - `avatar_url` (text, nullable) - Profile picture URL
      - `bio` (text, nullable) - User bio/description
      - `location` (text, nullable) - User location
      - `skills` (text[], nullable) - Array of user skills
      - `joined_group` (boolean, default false) - Whether user joined the group
      - `added_friends` (boolean, default false) - Whether user added friends
      - `created_at` (timestamptz) - Account creation timestamp
      - `updated_at` (timestamptz) - Last update timestamp

  2. Security
    - Enable RLS on `users` table
    - Add policies for authenticated users to read their own data
    - Add policies for authenticated users to update their own data
    - Add policy for anyone to insert (for registration)
    - Add policy for authenticated users to read other users' public data

  3. Important Notes
    - Passwords will be hashed on the client side before storage
    - Username must end with .dev or _dev (enforced in application layer)
    - At least one of email or phone must be provided
    - joined_group is required to be true for successful signup
*/

CREATE TABLE IF NOT EXISTS users (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  username text UNIQUE NOT NULL,
  password_hash text NOT NULL,
  role text NOT NULL CHECK (role IN ('job_seeker', 'employer')),
  email text,
  phone text,
  avatar_url text,
  bio text,
  location text,
  skills text[],
  joined_group boolean DEFAULT false NOT NULL,
  added_friends boolean DEFAULT false,
  created_at timestamptz DEFAULT now() NOT NULL,
  updated_at timestamptz DEFAULT now() NOT NULL,
  CONSTRAINT email_or_phone_required CHECK (email IS NOT NULL OR phone IS NOT NULL)
);

ALTER TABLE users ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can read own data"
  ON users
  FOR SELECT
  TO authenticated
  USING (auth.uid() = id);

CREATE POLICY "Users can read public profile data"
  ON users
  FOR SELECT
  TO authenticated
  USING (true);

CREATE POLICY "Anyone can register"
  ON users
  FOR INSERT
  TO anon
  WITH CHECK (true);

CREATE POLICY "Users can update own data"
  ON users
  FOR UPDATE
  TO authenticated
  USING (auth.uid() = id)
  WITH CHECK (auth.uid() = id);

CREATE INDEX IF NOT EXISTS users_username_idx ON users(username);
CREATE INDEX IF NOT EXISTS users_email_idx ON users(email);
CREATE INDEX IF NOT EXISTS users_created_at_idx ON users(created_at DESC);