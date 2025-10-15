import Link from "next/link";
import { Button } from "@/components/ui/button";

export function Header() {
  return (
    <header className="sticky top-0 z-40 w-full backdrop-blur supports-[backdrop-filter]:bg-background/70 border-b border-black/5 dark:border-white/10">
      <div className="mx-auto max-w-6xl px-4 py-3 flex items-center justify-between gap-3">
        <Link href="/" className="font-semibold tracking-tight text-base">Your Name</Link>
        <nav className="hidden md:flex items-center gap-6 text-sm">
          <Link href="/projects" className="hover:underline underline-offset-4">Projects</Link>
          <Link href="/blog" className="hover:underline underline-offset-4">Blog</Link>
          <Link href="/about" className="hover:underline underline-offset-4">About</Link>
        </nav>
        <div className="flex items-center gap-2">
          <Button asChild variant="secondary" size="sm">
            <Link href="/contact">Contact</Link>
          </Button>
        </div>
      </div>
    </header>
  );
}
