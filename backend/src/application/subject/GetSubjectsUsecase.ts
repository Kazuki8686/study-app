import type { Subject } from "@/domain/subject/Subject.js";
import type { SubjectRepository } from "@/domain/subject/SubjectRepository.js";

export class GetSubjectsUsecase {
  constructor(
    private readonly subjectRepository: SubjectRepository,
  ) { }

  async exec(): Promise<Subject[]> {
    const data = await this.subjectRepository.findAll();
    return data;
  }
}
