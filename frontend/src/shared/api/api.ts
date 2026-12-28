import type { CreatePlanInput, CreateSubjectInput, Plan, Subject, WeeklyRecord, YearlyRecord } from "../types/types";

const BASE_URL = import.meta.env.VITE_API_URL;
console.log(BASE_URL)

type Methods = "GET" | "POST" | "PUT" | "DELETE";
interface ErrorRes {
  message: string;
}

async function apiHandler<I>(method: Methods, url: string, opts?: { token?: string; headers?: any, body?: any }): Promise<I> {
  const res = await fetch(`${BASE_URL}${url}`, {
    method,
    headers: {
      ...opts?.headers,
      "Content-Type": opts?.body ? "application/json" : "",
      authorization: opts?.token ? `Bearer ${opts.token}` : "",
    },
    body: JSON.stringify(opts?.body),
  });
  const data = await res.json();
  if (!res.ok) throw new Error((data as ErrorRes).message);
  return data as I;
};

export async function LoginApi(password: string): Promise<string> {
  const data = await apiHandler<{ token: string }>("POST", "/auth/login", { body: { password } });
  return data.token;
}

export async function VerifyToken(token: string): Promise<boolean> {
  const data = await apiHandler<{ authorized: boolean }>("GET", "/auth/verify", { token });
  return data.authorized;
}

export async function GetSubjects(token: string): Promise<Subject[]> {
  const data = await apiHandler<Subject[]>("GET", "/subject", { token });
  return data;
}

export async function CreateSubject(token: string, subject: CreateSubjectInput): Promise<Subject> {
  const data = await apiHandler<Subject>("POST", "/subject", { token, body: subject });
  return data;
}

export async function DeleteSubject(token: string, id: number): Promise<void> {
  await apiHandler("DELETE", `/subject/${id}`, { token });
}

export async function GetPlans(token: string): Promise<Plan[]> {
  const data = await apiHandler<Plan[]>("GET", "/plan", { token });
  return data;
}

export async function CreatePlan(token: string, plan: CreatePlanInput): Promise<Plan> {
  const data = await apiHandler<Plan>("POST", "/plan", { token, body: { ...plan } });
  return data;
}

export async function DeletePlan(token: string, id: number): Promise<void> {
  await apiHandler("DELETE", `/plan/${id}`, { token });
}

export async function CompletePlan(token: string, data: { id: number; isCompleted: boolean }): Promise<void> {
  await apiHandler("PUT", "/plan/complete", { token, body: data });
}

export async function GetWeeklyRecords(token: string): Promise<WeeklyRecord[]> {
  const data = await apiHandler<WeeklyRecord[]>("GET", "/record/week", { token });
  return data;
}

export async function GetYearlyRecords(token: string): Promise<YearlyRecord[]> {
  const data = await apiHandler<YearlyRecord[]>("GET", "/record/year", { token });
  return data;
}

export async function CreateRecord(token: string, data: { subjectId: number, deltaMin: number }) {
  await apiHandler("POST", "/record", { token, body: data });
}
