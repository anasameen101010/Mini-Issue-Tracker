// src/app/issue.model.ts

export interface Issue {
  id?: number;        // optional because backend generates it
  title: string;
  description: string;
  status: string;
  createdAt?: string; // optional because backend generates it
}
