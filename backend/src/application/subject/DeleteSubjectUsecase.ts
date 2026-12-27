import type { SubjectRepository } from "@/domain/subject/SubjectRepository.js";

export class DeleteSubjectUsecase {
  constructor(
    private readonly subjectRepository: SubjectRepository,
  ) { }

  async exec(id: number): Promise<void> {
    await this.subjectRepository.delete(id);
  }
}
