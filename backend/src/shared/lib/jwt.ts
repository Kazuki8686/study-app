import jwt from "jsonwebtoken";
import { JWT_KEY } from "../utils/env.js"

export function GenerateToken(): string {
  const token = jwt.sign((new Date).toString(), JWT_KEY);
  return token;
}

export async function VerifyToken(token: string) {
  try {
    jwt.verify(token, JWT_KEY);
    return true;
  } catch (err) {
    console.log(err);
    return false;
  }
}
