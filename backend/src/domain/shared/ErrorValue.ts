type Code = "NOT_FOUND" | "VALIDATION_ERROR" | "UNAUTHORIZED" | "INTERNAL_ERROR";

export class DomainError extends Error {
  constructor(
    public readonly code: Code,
    message: string,
  ) {
    super(message);
  }
}
