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

export interface Plan {
  id: number;
  startAt: string;
  endAt: string;
  subjectId: number | null;
  memo: string;
  isCompleted: boolean;
  createdAt: string;
  updatedAt: string;
  subject: Subject | null;
}

export interface CreatePlanInput {
  startAt: string
  endAt: string;
  subjectId: number | null;
  memo: string;
}


export interface WeekDay {
  dateKey: string;
  day: string;
  isToday: boolean;
}

export interface WeeklyRecord {
  date: string;
  records: {
    id: number;
    subjectId: number;
    date: string;
    minutes: number;
    createdAt: string;
    updatedAt: string;
    subject: Subject;
  }[]
}

export interface YearlyRecord {
  month: string;
  records: {
    id: number;
    subjectId: number;
    month: string;
    minutes: number;
    createdAt: string;
    updatedAt: string;
    subject: Subject;
  }[]
}
