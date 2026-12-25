// Watermark: NIM: 103122400018 | Nama: Muhammad Rasyid Ridho

export type Priority = 'low' | 'medium' | 'high';

export class Task {
  id: string;
  title: string;
  description?: string;
  dueDate?: string;
  priority: Priority;
  done: boolean;
  createdAt: string;
  updatedAt: string;
}
