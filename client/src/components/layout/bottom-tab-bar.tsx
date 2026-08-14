import { Link, useRouterState } from "@tanstack/react-router";
import { LayoutDashboard, BookOpenText, ClipboardList, Bookmark, Menu } from "lucide-react";
import { cn } from "@/lib/utils";
import { useMobileNavContext } from "@/hooks/use-mobile-nav-context";

const TABS = [
  { label: "Home", href: "/", icon: LayoutDashboard },
  { label: "Questions", href: "/questions", icon: BookOpenText },
  { label: "Quiz", href: "/quiz", icon: ClipboardList },
  { label: "Saved", href: "/bookmarks", icon: Bookmark },
] as const;

export function BottomTabBar() {
  const pathname = useRouterState({ select: (s) => s.location.pathname });
  const { setOpen } = useMobileNavContext();

  return (
    <nav
      aria-label="Primary"
      className="fixed inset-x-0 bottom-0 z-40 flex border-t border-border-subtle bg-surface-raised/98 shadow-[0_-6px_20px_rgb(15_17_30_/_0.05)] backdrop-blur-sm lg:hidden"
      style={{ paddingBottom: "env(safe-area-inset-bottom)" }}
    >
      {TABS.map((tab) => {
        const isActive = tab.href === "/" ? pathname === "/" : pathname.startsWith(tab.href);
        const Icon = tab.icon;
        return (
          <Link
            key={tab.href}
            to={tab.href}
            aria-current={isActive ? "page" : undefined}
            className={cn(
              "relative flex min-h-[3.5rem] flex-1 flex-col items-center justify-center gap-1 py-2 text-[10px] font-semibold transition-colors",
              isActive ? "text-accent-600 dark:text-accent-400" : "text-muted-foreground hover:text-foreground",
            )}
          >
            {isActive && <span className="absolute inset-x-5 top-0 h-0.5 rounded-full bg-accent-600 dark:bg-accent-400" aria-hidden="true" />}
            <Icon className="size-[1.125rem]" />
            {tab.label}
          </Link>
        );
      })}
      <button
        type="button"
        onClick={() => setOpen(true)}
        aria-label="Open full navigation menu"
        className="flex min-h-[3.5rem] flex-1 flex-col items-center justify-center gap-1 py-2 text-[10px] font-semibold text-muted-foreground transition-colors hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-ring"
      >
        <Menu className="size-[1.125rem]" />
        More
      </button>
    </nav>
  );
}
