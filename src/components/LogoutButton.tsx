"use client";

import { useState } from "react";
import { api } from "@/lib/api";

export function LogoutButton() {
  const [failed, setFailed] = useState(false);

  async function logout() {
    try {
      await api("/auth/logout", "POST");
      // a full page load, so nothing from this student stays in memory
      window.location.replace("/login");
    } catch {
      setFailed(true);
    }
  }

  return (
    <button onClick={logout} className="min-h-11 cursor-pointer rounded-lg px-3 font-medium hover:bg-deep">
      {failed ? "Try logging out again" : "Log out"}
    </button>
  );
}
