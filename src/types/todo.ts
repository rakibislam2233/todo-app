export interface Todo {
  id: number;
  title: string;
  description: string;
  completed: number; // SQLite stored as 0 or 1
  created_at: string;
  updated_at: string;
}
