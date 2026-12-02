export interface Job {
  id: string;
  title: string;
  timing: string;
  type: string;
  area: string;
  description: string;
  budget: number | null;
  deadline: string; // ISO date from <input type="date">, or ''
  createdAt: number;
}

export type NewJob = Omit<Job, 'id' | 'createdAt'>;