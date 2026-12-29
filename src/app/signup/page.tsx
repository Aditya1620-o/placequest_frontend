import type { Metadata } from "next";
import { AccountForm } from "@/components/AccountForm";

export const metadata: Metadata = { title: "Sign up | PlacementQuest" };

export default function SignupPage() {
  return <AccountForm signup />;
}
