import * as React from "react";
import {
  Bell,
  CheckCheck,
  Settings,
  Building2,
  BookOpen,
  CalendarClock,
  MessageSquare,
  Flag,
  ShieldAlert,
  CheckCircle2,
  Loader2,
  XCircle,
  ClipboardList,
  type LucideIcon,
} from "lucide-react";
import { Link, useNavigate } from "@tanstack/react-router";
import type { Notification, NotificationType } from "@placeprep/shared";
import { formatRelativeTime } from "@/lib/format";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { EmptyState } from "@/components/ui/empty-state";
import { ErrorState } from "@/components/ui/error-state";
import { Skeleton } from "@/components/ui/skeleton";
import {
  useMarkAllNotificationsRead,
  useMarkNotificationRead,
  useNotifications,
} from "@/hooks/use-notifications";

// Icon + tint per notification type — carries the "what kind of update is
// this" signal on the row itself, instead of the plain accent-only left
// border every type used to render with regardless of content.
const TYPE_STYLE: Record<NotificationType, { icon: LucideIcon; tone: string }> = {
  "new-company": { icon: Building2, tone: "bg-accent-600/10 text-accent-600 dark:text-accent-400" },
  "new-resource": { icon: BookOpen, tone: "bg-accent-600/10 text-accent-600 dark:text-accent-400" },
  "calendar-update": { icon: CalendarClock, tone: "bg-warning-500/12 text-warning-600 dark:text-warning-500" },
  "community-reply": { icon: MessageSquare, tone: "bg-accent-600/10 text-accent-600 dark:text-accent-400" },
  "community-post-reported": { icon: Flag, tone: "bg-warning-500/12 text-warning-600 dark:text-warning-500" },
  "community-comment-reported": { icon: Flag, tone: "bg-warning-500/12 text-warning-600 dark:text-warning-500" },
  "community-account-suspended": { icon: ShieldAlert, tone: "bg-incorrect-500/12 text-incorrect-600 dark:text-incorrect-500" },
  "extraction-complete": { icon: CheckCircle2, tone: "bg-correct-500/12 text-correct-600 dark:text-correct-500" },
  "extraction-started": { icon: Loader2, tone: "bg-surface text-muted-foreground" },
  "extraction-failed": { icon: XCircle, tone: "bg-incorrect-500/12 text-incorrect-600 dark:text-incorrect-500" },
  "questions-added": { icon: ClipboardList, tone: "bg-accent-600/10 text-accent-600 dark:text-accent-400" },
};

/** Buckets by calendar day so the list reads "Today / Earlier this week /
 * Older" instead of one long undifferentiated feed — purely a client-side
 * grouping of createdAt, no backend change needed. */
function groupByDay(notifications: Notification[]): Array<{ label: string; items: Notification[] }> {
  const startOfDay = (d: Date) => new Date(d.getFullYear(), d.getMonth(), d.getDate()).getTime();
  const today = startOfDay(new Date());
  const groups = new Map<string, Notification[]>();
  for (const n of notifications) {
    const day = startOfDay(new Date(n.createdAt));
    const diffDays = Math.round((today - day) / 86_400_000);
    const label = diffDays <= 0 ? "Today" : diffDays === 1 ? "Yesterday" : diffDays <= 7 ? "Earlier this week" : "Older";
    if (!groups.has(label)) groups.set(label, []);
    groups.get(label)!.push(n);
  }
  const order = ["Today", "Yesterday", "Earlier this week", "Older"];
  return order.filter((label) => groups.has(label)).map((label) => ({ label, items: groups.get(label)! }));
}

/**
 * NEW (Sprint 1A): the standalone Notifications page. hooks/use-notifications.ts
 * (list, mark-read, mark-all-read) was already fully real before this sprint
 * — only this page and the "View all" link into it were missing.
 */
export function NotificationsPage() {
  const { data, isLoading, isError, refetch } = useNotifications();
  const markRead = useMarkNotificationRead();
  const markAllRead = useMarkAllNotificationsRead();
  const navigate = useNavigate();
  const [tab, setTab] = React.useState<"all" | "unread">("all");

  const notifications = data?.items ?? [];
  const unreadCount = data?.unreadCount ?? 0;
  const visible = tab === "unread" ? notifications.filter((n) => !n.isRead) : notifications;
  const groups = groupByDay(visible);

  function activate(notification: Notification) {
    if (!notification.isRead) markRead.mutate(notification.id);
    if (notification.linkUrl) navigate({ to: notification.linkUrl });
  }

  return (
    <div className="flex flex-col gap-6">
      <header className="flex flex-wrap items-end justify-between gap-4 border-b border-border-subtle pb-6">
        <div>
          <p className="mb-2 text-[10px] font-semibold uppercase tracking-[0.14em] text-accent-600 dark:text-accent-400">Your updates</p>
          <h1 className="text-2xl font-semibold tracking-[-0.04em] text-foreground">Notifications</h1>
          <p className="mt-2 text-sm leading-6 text-muted-foreground">
            {isLoading
              ? "Loading…"
              : unreadCount > 0
                ? `${unreadCount} unread notification${unreadCount === 1 ? "" : "s"}.`
                : "You're all caught up."}
          </p>
        </div>
        <div className="flex shrink-0 flex-wrap gap-2">
          {unreadCount > 0 && (
            <Button variant="secondary" size="sm" onClick={() => markAllRead.mutate()}>
              <CheckCheck className="size-3.5" />
              Mark all read
            </Button>
          )}
          <Button asChild variant="outline" size="sm">
            <Link to="/settings">
              <Settings className="size-3.5" />
              Preferences
            </Link>
          </Button>
        </div>
      </header>

      {!isLoading && !isError && notifications.length > 0 && (
        <Tabs value={tab} onValueChange={(v) => setTab(v as "all" | "unread")}>
          <TabsList>
            <TabsTrigger value="all">All</TabsTrigger>
            <TabsTrigger value="unread">Unread{unreadCount > 0 ? ` (${unreadCount})` : ""}</TabsTrigger>
          </TabsList>
        </Tabs>
      )}

      {isLoading ? (
        <div className="flex flex-col gap-2">
          {[...Array(5)].map((_, i) => (
            <Skeleton key={i} className="h-16 w-full rounded-[0.75rem]" />
          ))}
        </div>
      ) : isError ? (
        <ErrorState description="We couldn't load your notifications." onRetry={() => refetch()} />
      ) : visible.length === 0 ? (
        <EmptyState
          icon={Bell}
          title={tab === "unread" ? "You're all caught up" : "No notifications yet"}
          description={
            tab === "unread"
              ? "Nothing unread right now."
              : "You'll see updates about new companies, resources, and community activity here."
          }
        />
      ) : (
        <div className="flex flex-col gap-5">
          {groups.map((group) => (
            <div key={group.label} className="flex flex-col gap-2">
              <span className="text-[10px] font-semibold uppercase tracking-[0.14em] text-muted-foreground">{group.label}</span>
              <Card className="overflow-hidden p-0">
                <ul>
                  {group.items.map((notification, index) => {
                    const style = TYPE_STYLE[notification.type];
                    const Icon = style?.icon ?? Bell;
                    return (
                      <li
                        key={notification.id}
                        role="button"
                        tabIndex={0}
                        onClick={() => activate(notification)}
                        // FIX (Sprint 1A): keyboard users previously had no way to
                        // activate a role="button" list item — Enter/Space now
                        // trigger the same action as a click.
                        onKeyDown={(event) => {
                          if (event.key === "Enter" || event.key === " ") {
                            event.preventDefault();
                            activate(notification);
                          }
                        }}
                        className={cn(
                          "flex cursor-pointer items-start gap-3.5 px-4 py-3.5 transition-colors hover:bg-surface focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-inset",
                          index > 0 && "border-t border-border-subtle",
                          !notification.isRead && "bg-accent-600/[0.03] dark:bg-accent-400/[0.03]",
                        )}
                      >
                        <span className={cn("flex size-10 shrink-0 items-center justify-center rounded-[0.625rem]", style?.tone ?? "bg-surface text-muted-foreground")}>
                          <Icon className="size-[18px]" />
                        </span>
                        <div className="min-w-0 flex-1">
                          <p className="text-sm font-medium text-foreground">{notification.title}</p>
                          <p className="text-sm text-muted-foreground">{notification.message}</p>
                          <p className="mt-0.5 text-xs tabular-nums text-muted">{formatRelativeTime(notification.createdAt)}</p>
                        </div>
                        {!notification.isRead && <span className="mt-1.5 size-2 shrink-0 rounded-full bg-accent-600" />}
                      </li>
                    );
                  })}
                </ul>
              </Card>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
