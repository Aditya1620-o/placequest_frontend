"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState, type SubmitEvent } from "react";
import { api } from "@/lib/api";
import { Pawn } from "./Pawn";

const rounds = [
  { name: "Communication", x: 90, y: 330, side: 1 },
  { name: "Aptitude", x: 290, y: 245, side: -1 },
  { name: "Technical", x: 110, y: 155, side: 1 },
  { name: "HR", x: 290, y: 70, side: -1 },
];
const road = "M90 330C90 275 290 300 290 245S110 210 110 155S290 125 290 70";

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
    <main className="grid w-full flex-1 md:grid-cols-2">
      <section className="flex flex-col justify-between gap-6 bg-brand px-5 py-8 text-white md:p-12">
        <p className="font-display text-2xl">PlacementQuest</p>
        <h1 className="max-w-lg font-display text-4xl leading-[1.05] text-balance md:text-6xl">
          Play your way through the hiring rounds
        </h1>
        <svg viewBox="40 10 300 365" className="hidden max-h-[50vh] w-full md:block" aria-hidden="true">
          <path d={road} fill="none" strokeWidth="30" strokeLinecap="round" className="stroke-brand-edge" />
          <path d={road} fill="none" strokeWidth="3" strokeDasharray="9 11" className="stroke-white/50" />
          {rounds.map((round, i) => (
            <g key={round.name}>
              <circle cx={round.x} cy={round.y + 5} r="27" className={i === 0 ? "fill-sun-edge" : "fill-line"} />
              <circle cx={round.x} cy={round.y} r="27" className={i === 0 ? "fill-sun" : "fill-white"} />
              <text x={round.x} y={round.y + 8} textAnchor="middle" fontSize="24" className="fill-ink font-display">
                {i + 1}
              </text>
              <text
                x={round.x + round.side * 42} y={round.y + 6} fontSize="17" fontWeight="600"
                textAnchor={round.side === 1 ? "start" : "end"} className="fill-white"
              >
                {round.name}
              </text>
            </g>
          ))}
          <Pawn x="71" y="255" width="38" height="53" />
        </svg>
      </section>

      <section className="flex items-start justify-center px-4 py-8 md:items-center md:px-8">
        <div className="w-full max-w-md">
          <form onSubmit={submit} className="card flex flex-col gap-5 p-6 sm:p-8">
            <h2 className="font-display text-3xl">{signup ? "Create your account" : "Log in"}</h2>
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
              className="btn btn-sun"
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
        </div>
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
        className="min-h-12 rounded-xl border-2 border-soft bg-white px-3 text-base font-normal"
      />
      {hint && <span className="text-sm font-normal text-soft">{hint}</span>}
    </label>
  );
}
