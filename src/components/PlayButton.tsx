"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { api, type Attempt, type Level } from "@/lib/api";

// Add a game here when its screen is built.
const READY = ["RAPID_FIRE", "PATTERN_QUEST", "BUG_HUNT", "OUTPUT_GUESS"];

export function isReady(level: Level) {
  return READY.includes(level.gameType);
}

export function PlayButton({ level, main }: { level: Level; main: boolean }) {
  const router = useRouter();
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");

  if (!isReady(level)) {
    return (
      <button disabled className="min-h-12 rounded-xl border-2 border-dashed border-line px-5 text-soft">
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
        className={`btn ${main ? "btn-sun" : "btn-plain"}`}
      >
        {busy ? "Starting…" : "Play"}
      </button>
      <p role="alert" className="mt-3 text-red-700 empty:hidden">{error}</p>
    </div>
  );
}
