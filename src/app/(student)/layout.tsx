import Link from "next/link";
import { LogoutButton } from "@/components/LogoutButton";

export default function StudentLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <header className="bg-white shadow-[0_4px_0_var(--color-line)]">
        <div className="mx-auto flex max-w-5xl items-center justify-between px-5 py-3">
          <Link href="/companies" className="py-2 font-display text-2xl text-brand">PlacementQuest</Link>
          <LogoutButton />
        </div>
      </header>
      <main className="flex-1">{children}</main>
      <footer className="mt-8 border-t-2 border-line px-5 py-6 text-sm text-soft">
        <p className="mx-auto max-w-5xl">
          Practice levels based on public reports, not official patterns. PlacementQuest is not linked
          to any of these companies and does not promise selection.
        </p>
      </footer>
    </>
  );
}
