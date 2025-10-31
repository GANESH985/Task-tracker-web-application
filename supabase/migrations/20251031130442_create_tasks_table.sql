/*
  # Task Tracker Schema

  ## Overview
  Creates a comprehensive task management system with proper constraints and indexes.

  ## 1. New Tables
    - `tasks`
      - `id` (uuid, primary key) - Unique identifier for each task
      - `title` (text, required) - Task title
      - `description` (text, optional) - Detailed task description
      - `priority` (text, required) - Task priority level (Low, Medium, High)
      - `due_date` (date, required) - When the task is due
      - `status` (text, required) - Current task status (Open, In Progress, Done)
      - `created_at` (timestamptz) - Timestamp of task creation
      - `updated_at` (timestamptz) - Timestamp of last update

  ## 2. Security
    - Enable RLS on `tasks` table
    - Add policy for public access (no auth required per assessment spec)

  ## 3. Indexes
    - Index on `status` for filtering
    - Index on `priority` for filtering
    - Index on `due_date` for sorting and filtering
*/

CREATE TABLE IF NOT EXISTS tasks (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  title text NOT NULL,
  description text DEFAULT '',
  priority text NOT NULL CHECK (priority IN ('Low', 'Medium', 'High')) DEFAULT 'Medium',
  due_date date NOT NULL,
  status text NOT NULL CHECK (status IN ('Open', 'In Progress', 'Done')) DEFAULT 'Open',
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

ALTER TABLE tasks ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Allow public read access"
  ON tasks
  FOR SELECT
  TO anon
  USING (true);

CREATE POLICY "Allow public insert access"
  ON tasks
  FOR INSERT
  TO anon
  WITH CHECK (true);

CREATE POLICY "Allow public update access"
  ON tasks
  FOR UPDATE
  TO anon
  USING (true)
  WITH CHECK (true);

CREATE POLICY "Allow public delete access"
  ON tasks
  FOR DELETE
  TO anon
  USING (true);

CREATE INDEX IF NOT EXISTS idx_tasks_status ON tasks(status);
CREATE INDEX IF NOT EXISTS idx_tasks_priority ON tasks(priority);
CREATE INDEX IF NOT EXISTS idx_tasks_due_date ON tasks(due_date);
CREATE INDEX IF NOT EXISTS idx_tasks_created_at ON tasks(created_at DESC);