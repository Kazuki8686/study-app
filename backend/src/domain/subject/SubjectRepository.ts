import type { Subject } from "./Subject.js";

export interface SubjectRepository {
  findAll(): Promise<Subject[]>;
  create(name: string, color: string): Promise<Subject>;
  delete(id: number): Promise<void>;
}
