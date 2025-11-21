/*
  # Create Contact Form Submissions Table

  1. New Tables
    - `contact_submissions`
      - `id` (uuid, primary key) - Unique identifier for each submission
      - `name` (text) - Contact person's name
      - `email` (text) - Contact person's email address
      - `service` (text) - Selected service option
      - `company_name` (text, optional) - Company name if provided
      - `problems` (text) - Description of problems to solve
      - `additional_info` (text, optional) - Additional information
      - `created_at` (timestamptz) - Timestamp of submission
      
  2. Security
    - Enable RLS on `contact_submissions` table
    - Add policy for public insert access (form submissions)
    - Add policy for authenticated admin read access
    
  3. Notes
    - This table stores all contact form submissions from the website
    - Public can insert (submit forms) but cannot read
    - Only authenticated users can view submissions (for admin access)
*/

CREATE TABLE IF NOT EXISTS contact_submissions (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL,
  email text NOT NULL,
  service text NOT NULL,
  company_name text DEFAULT '',
  problems text NOT NULL,
  additional_info text DEFAULT '',
  created_at timestamptz DEFAULT now()
);

ALTER TABLE contact_submissions ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Anyone can submit contact form"
  ON contact_submissions
  FOR INSERT
  TO anon
  WITH CHECK (true);

CREATE POLICY "Authenticated users can view submissions"
  ON contact_submissions
  FOR SELECT
  TO authenticated
  USING (true);