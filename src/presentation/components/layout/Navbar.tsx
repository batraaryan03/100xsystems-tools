import Link from "next/link";

export function Navbar() {
  return (
    <header className="border-b border-border">
      <nav
        aria-label="Primary"
        className="mx-auto flex w-full max-w-5xl flex-col gap-2 px-5 py-3 sm:h-16 sm:flex-row sm:items-center sm:justify-between sm:gap-6 sm:px-8 sm:py-0"
      >
        <Link href="/" className="whitespace-nowrap text-[15px] font-medium tracking-tight">
          Browser tools
        </Link>
        <div className="flex flex-wrap items-center gap-x-5 gap-y-1 text-sm text-muted-foreground">
          <Link href="/" className="whitespace-nowrap transition-colors hover:text-foreground">
            All tools
          </Link>
          <Link href="/browser-ai" className="whitespace-nowrap transition-colors hover:text-foreground">
            Browser AI
          </Link>
          <Link href="/engineering" className="whitespace-nowrap transition-colors hover:text-foreground">
            Engineering
          </Link>
          <a
            href="https://aryanbatras.com"
            target="_blank"
            rel="noopener noreferrer"
            className="hidden whitespace-nowrap transition-colors hover:text-foreground sm:inline"
          >
            aryanbatras.com <span aria-hidden="true">↗</span>
          </a>
        </div>
      </nav>
    </header>
  );
}
