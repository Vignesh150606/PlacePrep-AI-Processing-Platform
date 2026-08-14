import * as React from "react";
import { Outlet } from "@tanstack/react-router";
import { Sidebar } from "./sidebar";
import { TopNav } from "./top-nav";
import { Toaster } from "sonner";
import { BottomTabBar } from "./bottom-tab-bar";
import { RouteLoadingFallback } from "./route-loading-fallback";
import { OfflineBanner } from "@/components/pwa/offline-banner";
import { InstallPrompt } from "@/components/pwa/install-prompt";
import { SlowRequestBanner } from "./slow-request-banner";
import { MobileNavProvider } from "@/providers/mobile-nav-provider";

export function AppLayout() {
  return (
    <MobileNavProvider>
      <div className="flex h-dvh flex-col overflow-hidden bg-background text-foreground">
        <OfflineBanner />
        <SlowRequestBanner />
        <div className="flex min-h-0 flex-1 overflow-hidden">
          <Sidebar />
          <div className="flex min-w-0 flex-1 flex-col">
            <TopNav />
            <main className="flex-1 overflow-y-auto px-4 pb-[calc(5rem+env(safe-area-inset-bottom))] pt-5 sm:px-6 lg:px-8 lg:pb-10 lg:pt-7">
              <div className="mx-auto w-full max-w-7xl animate-fade-in">
                <React.Suspense fallback={<RouteLoadingFallback />}>
                  <Outlet />
                </React.Suspense>
              </div>
            </main>
          </div>
        </div>
        <BottomTabBar />
        <InstallPrompt />
        <Toaster position="bottom-right" richColors closeButton />
      </div>
    </MobileNavProvider>
  );
}
