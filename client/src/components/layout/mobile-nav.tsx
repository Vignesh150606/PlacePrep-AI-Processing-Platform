import * as React from "react";
import { Link, useRouterState } from "@tanstack/react-router";
import { Menu, X } from "lucide-react";
import { NAV_SECTIONS } from "./nav-items";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Logo } from "@/components/ui/logo";
import { useIsAdmin } from "@/hooks/use-profile";
import { useDialogA11y } from "@/hooks/use-dialog-a11y";
import { useMobileNavContext } from "@/hooks/use-mobile-nav-context";

export function MobileNav() {
  const { open, setOpen } = useMobileNavContext();
  const pathname = useRouterState({ select: (s) => s.location.pathname });
  const isAdmin = useIsAdmin();
  const { containerRef: panelRef } = useDialogA11y({ open, onClose: () => setOpen(false) });

  React.useEffect(() => {
    setOpen(false);
  }, [pathname, setOpen]);

  const visibleSections = NAV_SECTIONS.map((section) => ({
    ...section,
    items: section.items.filter((item) => !item.adminOnly || isAdmin),
  })).filter((section) => section.items.length > 0);

  return (
    <div className="lg:hidden">
      <Button
        variant="ghost"
        size="icon"
        aria-label="Open navigation menu"
        aria-expanded={open}
        onClick={() => setOpen(true)}
      >
        <Menu className="size-5" />
      </Button>

      {open && (
        <div className="fixed inset-0 z-50 flex">
          <div
            className="fixed inset-0 bg-slate-950/55 animate-fade-in"
            onClick={() => setOpen(false)}
            aria-hidden="true"
          />
          <div
            ref={panelRef}
            role="dialog"
            aria-modal="true"
            aria-label="Navigation menu"
            tabIndex={-1}
            className="relative flex h-full w-[min(19rem,calc(100vw-2rem))] flex-col border-r border-border-subtle bg-surface-raised shadow-popover animate-slide-in-left focus-visible:outline-none"
          >
            <div className="flex h-[4.25rem] items-center justify-between border-b border-border-subtle px-5">
              <div className="flex items-center gap-3">
                <Logo className="size-8" />
                <div>
                  <p className="text-[0.9375rem] font-semibold tracking-[-0.02em] text-foreground">PlacePrep</p>
                  <p className="text-[10px] font-semibold uppercase tracking-[0.12em] text-muted-foreground">Your prep space</p>
                </div>
              </div>
              <Button
                variant="ghost"
                size="icon"
                aria-label="Close navigation menu"
                onClick={() => setOpen(false)}
              >
                <X className="size-5" />
              </Button>
            </div>
            <nav className="flex-1 overflow-y-auto px-3 py-5" aria-label="Mobile navigation">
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
                            aria-current={isActive ? "page" : undefined}
                            className={cn(
                              "relative flex items-center gap-3 rounded-[0.625rem] px-2.5 py-2.5 text-sm font-medium transition-colors",
                              isActive
                                ? "bg-accent-600/10 text-accent-700 dark:bg-accent-400/10 dark:text-accent-400"
                                : "text-muted-foreground hover:bg-surface hover:text-foreground",
                            )}
                          >
                            {isActive && <span className="absolute inset-y-2 left-0 w-0.5 rounded-full bg-accent-600 dark:bg-accent-400" aria-hidden="true" />}
                            <Icon className={cn("size-4 shrink-0", isActive ? "text-accent-600 dark:text-accent-400" : "text-muted-foreground/80")} />
                            {item.label}
                          </Link>
                        </li>
                      );
                    })}
                  </ul>
                </div>
              ))}
            </nav>
          </div>
        </div>
      )}
    </div>
  );
}
