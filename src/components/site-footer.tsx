export function SiteFooter() {
  return (
    <footer className="mt-auto border-t">
      <div className="mx-auto flex max-w-5xl flex-col gap-2 px-6 py-8 text-sm text-muted-foreground sm:flex-row sm:items-center sm:justify-between">
        <p>© {new Date().getFullYear()} Jing. Built with Next.js.</p>
        <div className="flex gap-4">
          <a
            href="mailto:eddisonso@gmail.com"
            className="transition-colors hover:text-foreground"
          >
            Email
          </a>
          <a
            href="https://github.com/jingsnx"
            target="_blank"
            rel="noreferrer"
            className="transition-colors hover:text-foreground"
          >
            GitHub
          </a>
        </div>
      </div>
    </footer>
  );
}
