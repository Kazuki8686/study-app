import { Subject } from "@/domain/subject/Subject.js";
import type { SubjectRepository } from "@/domain/subject/SubjectRepository.js";

export class CreateSubjectUsecase {
  constructor(
    private readonly subjectRepository: SubjectRepository,
  ) { }

  async exec(name: string, color: string): Promise<Subject> {
    Subject.ValidateColor(color);
    const data = await this.subjectRepository.create(name, color);
    return data;
  }
}
