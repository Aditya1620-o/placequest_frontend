import Link from "next/link";
import { LogoutButton } from "@/components/LogoutButton";

export default function StudentLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <header className="bg-white shadow-[0_4px_0_var(--color-line)]">
        <div className="mx-auto flex max-w-5xl items-center justify-between px-5 py-3">
          <Link href="/companies" className="py-2 font-display text-xl text-brand sm:text-2xl">PlacementQuest</Link>
          <nav className="flex items-center">
            <Link
              href="/dashboard"
              className="flex min-h-11 items-center rounded-xl px-2 font-medium text-soft hover:bg-board hover:text-ink sm:px-3"
            >
              Dashboard
            </Link>
            <LogoutButton />
          </nav>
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
