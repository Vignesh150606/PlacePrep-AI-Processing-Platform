import { Link } from "@tanstack/react-router";
import { FileQuestion, Home } from "lucide-react";
import { Button } from "@/components/ui/button";

export function NotFoundPage() {
  return (
    <div className="flex min-h-[60vh] flex-col items-center justify-center p-6 text-center">
      <div className="flex size-16 items-center justify-center rounded-2xl bg-accent-600/10 text-accent-600 dark:bg-accent-400/10 dark:text-accent-400">
        <FileQuestion className="size-8" />
      </div>
      <h1 className="mt-6 text-2xl font-semibold tracking-tight text-foreground">Page not found</h1>
      <p className="mt-2 max-w-sm text-sm text-muted-foreground">
        We couldn't find the page you're looking for. It might have been moved or deleted.
      </p>
      <Button asChild className="mt-8" variant="primary">
        <Link to="/">
          <Home className="size-4" />
          Back to dashboard
        </Link>
      </Button>
    </div>
  );
}
