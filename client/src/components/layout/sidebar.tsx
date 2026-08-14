import { Link, useRouterState } from "@tanstack/react-router";
import { NAV_SECTIONS } from "./nav-items";
import { cn } from "@/lib/utils";
import { useIsAdmin } from "@/hooks/use-profile";
import { Logo } from "@/components/ui/logo";

export function Sidebar() {
  const pathname = useRouterState({ select: (s) => s.location.pathname });
  const isAdmin = useIsAdmin();

  const visibleSections = NAV_SECTIONS.map((section) => ({
    ...section,
    items: section.items.filter((item) => !item.adminOnly || isAdmin),
  })).filter((section) => section.items.length > 0);

  return (
    <aside className="hidden w-[15.5rem] shrink-0 flex-col border-r border-border-subtle bg-surface lg:flex">
      <div className="flex h-[4.25rem] items-center gap-3 border-b border-border-subtle px-5">
        <Logo className="size-8" />
        <div className="min-w-0">
          <p className="truncate text-[0.9375rem] font-semibold tracking-[-0.02em] text-foreground">PlacePrep</p>
          <p className="truncate text-[0.6875rem] font-medium uppercase tracking-[0.12em] text-muted-foreground">Placement intelligence</p>
        </div>
      </div>

      <nav className="flex-1 overflow-y-auto px-3 py-5" aria-label="Main navigation">
        {visibleSections.map((section) => (
          <div key={section.label} className="mb-6 last:mb-0">
            <p className="mb-2 px-2.5 text-[10px] font-semibold uppercase tracking-[0.14em] text-muted-foreground/80">
              {section.label}
            </p>
            <ul className="flex flex-col gap-0.5">
              {section.items.map((item) => {
                const isActive =
                  item.href === "/" ? pathname === "/" : pathname.startsWith(item.href);
                const Icon = item.icon;
                return (
                  <li key={item.href}>
                    <Link
                      to={item.href}
                      className={cn(
                        "group relative flex items-center gap-3 rounded-[0.625rem] px-2.5 py-2 text-[0.8125rem] font-medium transition-colors",
                        isActive
                          ? "bg-accent-600/10 text-accent-700 dark:bg-accent-400/10 dark:text-accent-400"
                          : "text-muted-foreground hover:bg-surface-raised hover:text-foreground",
                      )}
                      aria-current={isActive ? "page" : undefined}
                    >
                      {isActive && (
                        <span
                          className="absolute inset-y-1.5 left-0 w-0.5 rounded-full bg-accent-600 dark:bg-accent-400"
                          aria-hidden="true"
                        />
                      )}
                      <Icon className={cn("size-4 shrink-0", isActive ? "text-accent-600 dark:text-accent-400" : "text-muted-foreground/80 group-hover:text-foreground")} />
                      <span className="truncate">{item.label}</span>
                    </Link>
                  </li>
                );
              })}
            </ul>
          </div>
        ))}
      </nav>

      <div className="border-t border-border-subtle px-5 py-3">
        <p className="text-[11px] leading-5 text-muted-foreground">
          Build a clearer path from practice to placement.
        </p>
      </div>
    </aside>
  );
}
