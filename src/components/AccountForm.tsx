"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState, type SubmitEvent } from "react";
import { api } from "@/lib/api";

const rounds = [
  { name: "Communication", x: 70, y: 330 },
  { name: "Aptitude", x: 200, y: 250 },
  { name: "Technical", x: 90, y: 160 },
  { name: "HR", x: 220, y: 75 },
];

export function AccountForm({ signup = false }: { signup?: boolean }) {
  const router = useRouter();
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  async function submit(event: SubmitEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = Object.fromEntries(new FormData(event.currentTarget));
    setBusy(true);
    setError("");
    try {
      if (signup) await api("/auth/signup", "POST", form);
      await api("/auth/login", "POST", { email: form.email, password: form.password });
      router.replace("/companies");
    } catch (e) {
      setError((e as Error).message);
      setBusy(false);
    }
  }

  return (
    <main className="grid flex-1 md:grid-cols-2">
      <section className="flex flex-col justify-between gap-6 bg-brand px-5 py-8 text-white md:p-12">
        <p className="text-lg font-semibold">PlacementQuest</p>
        <h1 className="max-w-md text-3xl leading-tight font-semibold md:text-5xl">
          Play your way through the hiring rounds
        </h1>
        <svg viewBox="-90 30 420 350" className="hidden max-h-[46vh] w-full md:block" aria-hidden="true">
          <path
            d="M70 330 C160 340 230 310 200 250 S50 220 90 160 S240 140 220 75"
            fill="none" stroke="#172a96" strokeWidth="26" strokeLinecap="round"
          />
          <path
            d="M70 330 C160 340 230 310 200 250 S50 220 90 160 S240 140 220 75"
            fill="none" stroke="#fff" strokeWidth="3" strokeDasharray="2 12" strokeLinecap="round"
          />
          {rounds.map((round, i) => (
            <g key={round.name}>
              <ellipse cx={round.x} cy={round.y + 9} rx="27" ry="25" fill="#101e70" />
              <circle cx={round.x} cy={round.y} r="27" fill={i === 0 ? "#ffd23f" : "#fff"} />
              <text x={round.x} y={round.y + 7} textAnchor="middle" fontSize="20" fontWeight="600" fill="#12183a">
                {i + 1}
              </text>
              <text x={round.x + (i % 2 ? 40 : -40)} y={round.y + 6} textAnchor={i % 2 ? "start" : "end"} fontSize="16" fill="#fff">{round.name}</text>
            </g>
          ))}
        </svg>
      </section>

      <section className="flex items-start justify-center px-5 py-10 md:items-center">
        <form onSubmit={submit} className="flex w-full max-w-sm flex-col gap-5">
          <h2 className="text-2xl font-semibold">{signup ? "Create your account" : "Log in"}</h2>
          {signup && <Field label="Name" name="name" autoComplete="name" maxLength={100} />}
          <Field label="Email" name="email" type="email" autoComplete="email" maxLength={255} />
          <Field
            label="Password" name="password" type="password"
            autoComplete={signup ? "new-password" : "current-password"}
            minLength={signup ? 8 : undefined}
            hint={signup ? "At least 8 characters" : undefined}
          />
          <p role="alert" className="text-red-700 empty:hidden">{error}</p>
          <button
            disabled={busy}
            className="min-h-12 cursor-pointer rounded-lg bg-brand px-5 font-semibold text-white hover:bg-deep disabled:cursor-wait disabled:opacity-60"
          >
            {busy ? "Please wait…" : signup ? "Sign up" : "Log in"}
          </button>
          <p className="text-soft">
            {signup ? "Already have an account? " : "New here? "}
            <Link href={signup ? "/login" : "/signup"} className="font-semibold text-brand underline">
              {signup ? "Log in" : "Create an account"}
            </Link>
          </p>
        </form>
      </section>
    </main>
  );
}

function Field({ label, hint, ...input }: { label: string; hint?: string } & React.ComponentProps<"input">) {
  return (
    <label className="flex flex-col gap-1.5 font-medium">
      {label}
      <input
        required {...input}
        className="min-h-12 rounded-lg border border-soft px-3 text-base font-normal"
      />
      {hint && <span className="text-sm font-normal text-soft">{hint}</span>}
    </label>
  );
}
