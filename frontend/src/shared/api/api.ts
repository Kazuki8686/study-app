import { BASE_URL } from "../constants/constants";

export async function LoginApi(password: string): Promise<string> {
  const res = await fetch(`${BASE_URL}/login`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ password }),
  });
  if (!res.ok) {
    throw new Error("failed to authorize");
  }
  const data: { token: string } = await res.json();
  return data.token;
}
