"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { api, type Attempt, type Level } from "@/lib/api";

// Add a game here when its screen is built.
const READY = ["RAPID_FIRE", "PATTERN_QUEST", "BUG_HUNT", "OUTPUT_GUESS"];

export function PlayButton({ level }: { level: Level }) {
  const router = useRouter();
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");

  if (!READY.includes(level.gameType)) {
    return (
      <button disabled className="min-h-12 rounded-lg bg-line px-5 font-semibold text-soft">
        Play (coming soon)
      </button>
    );
  }

  async function play() {
    setBusy(true);
    setError("");
    try {
      const attempt = await api<Attempt>(`/levels/${level.id}/attempts`, "POST");
      router.push(`/play/${attempt.attemptId}`);
    } catch (e) {
      setError((e as Error).message);
      setBusy(false);
    }
  }

  return (
    <div>
      <button
        onClick={play}
        disabled={busy}
        aria-label={`Play ${level.name}`}
        className="min-h-12 cursor-pointer rounded-lg bg-brand px-7 font-semibold text-white hover:bg-deep disabled:cursor-wait disabled:opacity-60"
      >
        {busy ? "Starting…" : "Play"}
      </button>
      <p role="alert" className="mt-2 text-red-700 empty:hidden">{error}</p>
    </div>
  );
}
