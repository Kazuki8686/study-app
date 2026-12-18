export interface ParsedDateTime {
  year: number;
  month: number; // 1-12
  day: number;   // 1-31
  hour: number;  // 0-23
  minute: number; // 0-59
}

export interface Subject {
  id: number;
  subject: string;
  color: string;
  createdAt: string;
}

export interface StudyPlan {
  id: number;
  startAt: string;
  endAt: string;
  subjectId: number | null;
  memo: string;
  isCompleted: boolean;
  createdAt: string;
  updatedAt: string;
}
