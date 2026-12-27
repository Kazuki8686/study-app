import bcrypt from "bcrypt";
import type { PasswordService } from "@/application/auth/PasswordService.js";
import { DomainError } from "@/domain/shared/ErrorValue.js";

export class BcryptPasswordService implements PasswordService {
  HASH_SALT = 10;
  constructor() { }

  async Compare(password: string, hashed: string): Promise<void> {
    const isMatch = await bcrypt.compare(password, hashed);
    if (!isMatch) throw new DomainError("UNAUTHORIZED", "パスワードが一致しません");
  }
  async Hash(password: string): Promise<string> {
    try {
      const hashed = await bcrypt.hash(password, this.HASH_SALT);
      return hashed;
    } catch (err) {
      throw new DomainError("INTERNAL_ERROR", "パスワードのハッシュ化に失敗しました");
    }
  }
}
