import type { TokenService } from "@/application/auth/TokenService.js";
import { DomainError } from "@/domain/shared/ErrorValue.js";

const encoder = new TextEncoder();

const base64UrlEncode = (data: Uint8Array): string => {
  let binary = "";
  for (const byte of data) {
    binary += String.fromCharCode(byte);
  }

  return btoa(binary)
    .replace(/\+/g, "-")
    .replace(/\//g, "_")
    .replace(/=+$/, "");
};

const base64UrlDecode = (value: string): Uint8Array => {
  const base64 = value
    .replace(/-/g, "+")
    .replace(/_/g, "/");

  const binary = atob(base64);
  return Uint8Array.from(binary, (char) => char.charCodeAt(0));
};

export class JwtTokenService implements TokenService {
  constructor(
    private readonly jwt_key: string,
  ) { }

  private async getKey(): Promise<CryptoKey> {
    return crypto.subtle.importKey(
      "raw",
      encoder.encode(this.jwt_key),
      {
        name: "HMAC",
        hash: "SHA-256",
      },
      false,
      ["sign", "verify"],
    );
  }

  async Sign(): Promise<string> {
    try {
      const now = Math.floor(Date.now() / 1000);

      const header = {
        alg: "HS256",
        typ: "JWT",
      };

      const payload = {
        iat: now,
        exp: now + 60 * 60 * 24,
      };

      const encodedHeader = base64UrlEncode(
        encoder.encode(JSON.stringify(header)),
      );

      const encodedPayload = base64UrlEncode(
        encoder.encode(JSON.stringify(payload)),
      );

      const unsignedToken = `${encodedHeader}.${encodedPayload}`;

      const key = await this.getKey();

      const signature = await crypto.subtle.sign(
        "HMAC",
        key,
        encoder.encode(unsignedToken),
      );

      return `${unsignedToken}.${base64UrlEncode(new Uint8Array(signature))}`;
    } catch {
      throw new DomainError(
        "INTERNAL_ERROR",
        "トークン生成に失敗しました",
      );
    }
  }

  async Verify(token: string): Promise<void> {
    try {
      const parts = token.split(".");

      if (parts.length !== 3) {
        throw new Error("Invalid token");
      }

      const [headerPart, payloadPart, signaturePart] = parts;

      const header = JSON.parse(
        new TextDecoder().decode(base64UrlDecode(headerPart)),
      );

      if (header.alg !== "HS256" || header.typ !== "JWT") {
        throw new Error("Invalid algorithm");
      }

      const key = await this.getKey();

      const isValid = await crypto.subtle.verify(
        "HMAC",
        key,
        base64UrlDecode(signaturePart),
        encoder.encode(`${headerPart}.${payloadPart}`),
      );

      if (!isValid) {
        throw new Error("Invalid signature");
      }

      const payload = JSON.parse(
        new TextDecoder().decode(base64UrlDecode(payloadPart)),
      );

      if (
        typeof payload.exp !== "number" ||
        payload.exp <= Math.floor(Date.now() / 1000)
      ) {
        throw new Error("Token expired");
      }
    } catch {
      throw new DomainError(
        "UNAUTHORIZED",
        "認証に失敗しました",
      );
    }
  }
}
