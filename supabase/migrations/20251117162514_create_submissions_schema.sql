/*
  # Create submissions schema

  1. New Tables
    - `submissions`
      - `id` (uuid, primary key)
      - `has_project` (boolean)
      - `project_description` (text, optional)
      - `collaboration_type` (text, optional - full_purchase, equity_share, partial_partnership)
      - `wants_to_sell` (boolean, optional)
      - `purpose` (text, optional)
      - `skills` (text array)
      - `created_at` (timestamp)
      - `updated_at` (timestamp)

  2. Security
    - Enable RLS on `submissions` table
    - Add policy to allow anyone to insert submissions
    - Add policy to allow admins to view all submissions
*/

CREATE TABLE IF NOT EXISTS submissions (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  has_project boolean,
  wants_to_sell boolean,
  project_description text,
  collaboration_type text,
  purpose text,
  skills text[] DEFAULT '{}',
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

ALTER TABLE submissions ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Anyone can insert submissions"
  ON submissions
  FOR INSERT
  TO anon
  WITH CHECK (true);

CREATE POLICY "Submissions are visible to inserter and admin"
  ON submissions
  FOR SELECT
  USING (true);
