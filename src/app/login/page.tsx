import type { Metadata } from "next";
import { AccountForm } from "@/components/AccountForm";

export const metadata: Metadata = { title: "Log in | PlacementQuest" };

export default function LoginPage() {
  return <AccountForm />;
}
