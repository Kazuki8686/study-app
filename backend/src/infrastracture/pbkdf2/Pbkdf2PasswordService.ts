import type { PasswordService } from "@/application/auth/PasswordService.js";
import { DomainError } from "@/domain/shared/ErrorValue.js";

const encoder = new TextEncoder();

const ITERATIONS = 100_000;
const SALT_LENGTH = 16;
const KEY_LENGTH = 256;

const toBase64 = (data: Uint8Array): string => {
  let binary = "";

  for (const byte of data) {
    binary += String.fromCharCode(byte);
  }

  return btoa(binary);
};

const fromBase64 = (value: string): Uint8Array<ArrayBuffer> => {
  const binary = atob(value);
  const bytes = new Uint8Array(binary.length);

  for (let i = 0; i < binary.length; i++) {
    bytes[i] = binary.charCodeAt(i);
  }

  return bytes;
};

export class Pbkdf2PasswordService implements PasswordService {
  private async derive(
    password: string,
    salt: Uint8Array,
  ): Promise<ArrayBuffer> {
    const key = await crypto.subtle.importKey(
      "raw",
      encoder.encode(password),
      "PBKDF2",
      false,
      ["deriveBits"],
    );

    const saltBuffer = new Uint8Array(salt).buffer;

    return crypto.subtle.deriveBits(
      {
        name: "PBKDF2",
        hash: "SHA-256",
        salt: saltBuffer,
        iterations: ITERATIONS,
      },
      key,
      KEY_LENGTH,
    );
  }

  async Hash(password: string): Promise<string> {
    try {
      const salt = crypto.getRandomValues(
        new Uint8Array(SALT_LENGTH),
      );

      const hash = await this.derive(password, salt);

      return [
        "pbkdf2",
        ITERATIONS,
        toBase64(new Uint8Array(hash)),
        toBase64(salt),
      ].join("$");
    } catch {
      throw new DomainError(
        "INTERNAL_ERROR",
        "パスワードのハッシュ化に失敗しました",
      );
    }
  }

  async Compare(
    password: string,
    hashed: string,
  ): Promise<void> {
    try {
      const [algorithm, iterations, hashValue, saltValue] =
        hashed.split("$");

      if (
        algorithm !== "pbkdf2" ||
        iterations !== String(ITERATIONS) ||
        !hashValue ||
        !saltValue
      ) {
        throw new Error("Invalid hash format");
      }

      const expectedHash = fromBase64(hashValue);
      const salt = fromBase64(saltValue);

      if (
        expectedHash.length !== KEY_LENGTH / 8 ||
        salt.length !== SALT_LENGTH
      ) {
        throw new Error("Invalid hash length");
      }

      const actualHash = new Uint8Array(
        await this.derive(password, salt),
      );

      let diff = 0;

      for (let i = 0; i < actualHash.length; i++) {
        diff |= (actualHash[i] ?? 0) ^ (expectedHash[i] ?? 0);
      }

      if (diff !== 0) {
        throw new Error("Password mismatch");
      }
    } catch (err) {
      console.log(err)
      throw new DomainError(
        "UNAUTHORIZED",
        "パスワードが一致しません",
      );
    }
  }
}
