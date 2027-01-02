import { useEffect, useState } from "react";

export type Company = { name: string; slug: string; checkedOn: string; levelCount: number };

export type Level = {
  id: number;
  orderNo: number;
  name: string;
  gameType: string;
  timeLimitSec: number;
  passPercent: number;
  topics: string[];
  bestPercent: number | null;
};

export type CompanyMap = { company: Company; levels: Level[] };

export type Question = {
  no: number;
  topic: string;
  prompt: string;
  code: string | null;
  options: { key: string; text: string }[] | null;
  answer: string | null;
  marks: number | null;
  maxMarks: number;
  correctAnswer: string | null;
  feedback: string | null;
};

export type Attempt = {
  attemptId: number;
  companySlug: string;
  levelName: string;
  gameType: string;
  status: "IN_PROGRESS" | "COMPLETED";
  secondsLeft: number;
  passPercent: number;
  percent: number | null;
  questions: Question[];
};

export type RecentAttempt = {
  attemptId: number;
  companyName: string;
  levelName: string;
  status: "IN_PROGRESS" | "COMPLETED";
  percent: number | null;
  passPercent: number;
  startedAt: string;
};

export type Dashboard = {
  weakTopics: { topic: string; percent: number }[];
  recentAttempts: RecentAttempt[];
};

export class ApiError extends Error {
  constructor(message: string, readonly code?: string) {
    super(message);
  }
}

const FAILED = "Can't reach the server. Please try again.";

/** Calls the backend. Throws an ApiError whose message can be shown to the student. */
export async function api<T>(path: string, method = "GET", body?: unknown): Promise<T> {
  let response: Response;
  try {
    response = await fetch(`/api${path}`, {
      method,
      headers: body ? { "Content-Type": "application/json" } : undefined,
      body: body ? JSON.stringify(body) : undefined,
    });
  } catch {
    throw new ApiError(FAILED);
  }
  if (response.status === 204) return undefined as T;
  const data = await response.json().catch(() => null);
  if (response.ok && data !== null) return data;
  if (data?.code === "LOGIN_REQUIRED") window.location.replace("/login");
  throw new ApiError(data?.message ?? FAILED, data?.code);
}

/** Loads data when a screen opens. */
export function useApi<T>(path: string): { data?: T; error?: string } {
  const [result, setResult] = useState<{ path: string; data?: T; error?: string }>();
  useEffect(() => {
    let open = true;
    api<T>(path)
      .then((data) => open && setResult({ path, data }))
      .catch((e: Error) => open && setResult({ path, error: e.message }));
    return () => {
      open = false;
    };
  }, [path]);
  return result?.path === path ? result : {};
}
