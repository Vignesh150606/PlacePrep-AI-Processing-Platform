import * as React from "react";
import { Search } from "lucide-react";
import { MobileNav } from "./mobile-nav";
import { Breadcrumbs } from "./breadcrumbs";
import { ThemeToggle } from "@/components/ui/theme-toggle";
import { NotificationCenter } from "./notification-center";
import { ProfileMenu } from "./profile-menu";
import { CommandPalette } from "@/components/search/command-palette";

export function TopNav() {
  const [paletteOpen, setPaletteOpen] = React.useState(false);

  React.useEffect(() => {
    function handleKeyDown(event: KeyboardEvent) {
      const isShortcut = (event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k";
      if (!isShortcut) return;

      const target = event.target as HTMLElement | null;
      const tag = target?.tagName;
      const isTyping = tag === "INPUT" || tag === "TEXTAREA" || target?.isContentEditable;
      if (isTyping && !paletteOpen) return;

      event.preventDefault();
      setPaletteOpen((open) => !open);
    }

    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, [paletteOpen]);

  return (
    <header className="flex h-[4.25rem] shrink-0 items-center gap-3 border-b border-border-subtle bg-background px-4 sm:px-6 lg:px-7">
      <MobileNav />
      <div className="hidden min-w-0 lg:block">
        <Breadcrumbs />
      </div>

      <div className="ml-auto flex items-center gap-1.5 sm:gap-2">
        <button
          type="button"
          onClick={() => setPaletteOpen(true)}
          aria-label="Search questions, companies, PDFs"
          className="hidden h-9 w-64 items-center gap-2 rounded-[0.625rem] border border-border bg-surface-raised px-3 text-sm text-muted-foreground shadow-sm transition-colors hover:border-accent-200 hover:bg-surface focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-1 focus-visible:ring-offset-background md:flex"
        >
          <Search className="size-4 shrink-0" />
          <span className="flex-1 text-left">Search your prep space</span>
          <kbd className="rounded border border-border-subtle bg-surface px-1.5 py-0.5 font-mono text-[10px] text-muted-foreground">⌘K</kbd>
        </button>
        <button
          type="button"
          onClick={() => setPaletteOpen(true)}
          aria-label="Search questions, companies, PDFs"
          className="flex size-10 items-center justify-center rounded-[0.625rem] text-muted-foreground transition-colors hover:bg-surface-raised hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring md:hidden"
        >
          <Search className="size-4" />
        </button>
        <ThemeToggle />
        <NotificationCenter />
        <ProfileMenu />
      </div>

      <CommandPalette open={paletteOpen} onOpenChange={setPaletteOpen} />
    </header>
  );
}
