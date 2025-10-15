export function Footer() {
  return (
    <footer className="border-t border-black/5 dark:border-white/10">
      <div className="mx-auto max-w-6xl px-4 py-10 text-sm text-muted-foreground flex items-center justify-between">
        <p>© {new Date().getFullYear()} Your Name</p>
        <div className="flex items-center gap-4">
          <a href="https://github.com/yourname" target="_blank" rel="noreferrer" className="hover:underline underline-offset-4">GitHub</a>
          <a href="https://www.linkedin.com/in/yourname" target="_blank" rel="noreferrer" className="hover:underline underline-offset-4">LinkedIn</a>
          <a href="/rss.xml" className="hover:underline underline-offset-4">RSS</a>
        </div>
      </div>
    </footer>
  );
}
