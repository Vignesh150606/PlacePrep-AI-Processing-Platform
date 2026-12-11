import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "@fontsource/geist/400.css";
import "@fontsource/geist/500.css";
import "@fontsource/geist/600.css";
import "@fontsource/geist/700.css";
import "@fontsource-variable/geist-mono/index.css";
import "@fontsource-variable/bricolage-grotesque/index.css";
import "./index.css";
import { ThemeProvider } from "./providers/theme-provider";
import { AccessibilityProvider } from "./providers/accessibility-provider";
import { QueryProvider } from "./providers/query-provider";
import { AuthProvider } from "./providers/auth-provider";
import { AppErrorBoundary } from "./components/layout/error-boundary";
import { BootGate } from "./components/boot-gate";
import { RouterShell } from "./router-shell";

const rootElement = document.getElementById("root");
if (!rootElement) {
  throw new Error("Root element not found");
}

createRoot(rootElement).render(
  <StrictMode>
    <AppErrorBoundary>
      <ThemeProvider>
        <AccessibilityProvider>
          <QueryProvider>
            <BootGate>
              <AuthProvider>
                <RouterShell />
              </AuthProvider>
            </BootGate>
          </QueryProvider>
        </AccessibilityProvider>
      </ThemeProvider>
    </AppErrorBoundary>
  </StrictMode>,
);
