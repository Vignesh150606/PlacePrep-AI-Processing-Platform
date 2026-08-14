import { RouterProvider } from "@tanstack/react-router";
import { Loader2 } from "lucide-react";
import { router } from "./router";
import { useAuth } from "./hooks/use-auth";
import { usePwaUpdate } from "./hooks/use-pwa-update";

export function RouterShell() {
  const auth = useAuth();
  usePwaUpdate();

  if (auth.isLoading) {
    return (
      <div className="flex min-h-dvh items-center justify-center bg-background" role="status" aria-label="Loading PlacePrep">
        <Loader2 className="size-6 animate-spin text-muted-foreground" aria-hidden="true" />
      </div>
    );
  }

  return <RouterProvider router={router} context={{ auth }} />;
}
