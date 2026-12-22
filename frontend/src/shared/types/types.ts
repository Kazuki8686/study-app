export interface Subject {
  id: number;
  name: string;
  color: string;
  createdAt: string;
}

export interface CreateSubjectInput {
  name: string;
  color: string;
}
