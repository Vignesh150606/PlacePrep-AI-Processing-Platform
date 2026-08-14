import * as React from "react";
import { Loader2, ArrowUpRight, CheckCircle2 } from "lucide-react";
import { toast } from "sonner";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Logo } from "@/components/ui/logo";
import { useAuth } from "@/hooks/use-auth";

function GoogleLogo() {
  return (
    <svg viewBox="0 0 24 24" className="size-4" aria-hidden="true">
      <path fill="#4285F4" d="M23.49 12.27c0-.79-.07-1.54-.19-2.27H12v4.51h6.47c-.29 1.48-1.14 2.73-2.43 3.58v2.98h3.86c2.26-2.09 3.59-5.17 3.59-8.8z" />
      <path fill="#34A853" d="M12 24c3.24 0 5.95-1.08 7.93-2.91l-3.86-2.98c-1.08.72-2.45 1.16-4.07 1.16-3.13 0-5.78-2.11-6.73-4.96H1.29v3.09C3.26 21.3 7.31 24 12 24z" />
      <path fill="#FBBC05" d="M5.27 14.31A7.14 7.14 0 0 1 4.9 12c0-.8.14-1.57.37-2.31V6.6H1.29A11.96 11.96 0 0 0 0 12c0 1.93.46 3.76 1.29 5.4l3.98-3.09z" />
      <path fill="#EA4335" d="M12 4.75c1.77 0 3.35.61 4.6 1.8l3.42-3.42C17.94 1.19 15.24 0 12 0 7.31 0 3.26 2.7 1.29 6.6l3.98 3.09C6.22 6.86 8.87 4.75 12 4.75z" />
    </svg>
  );
}

export function LoginPage() {
  const { signInWithGoogle } = useAuth();
  const [isSigningIn, setIsSigningIn] = React.useState(false);

  async function handleGoogleSignIn() {
    setIsSigningIn(true);
    try {
      await signInWithGoogle();
    } catch {
      toast.error("Couldn't start Google sign-in. Please try again.");
      setIsSigningIn(false);
    }
  }

  return (
    <div className="flex min-h-dvh items-center justify-center bg-background px-5 py-10 sm:px-8">
      <div className="grid w-full max-w-4xl overflow-hidden rounded-2xl border border-border-subtle bg-surface-raised shadow-soft lg:grid-cols-[1.05fr_0.95fr]">
        <div className="flex flex-col justify-between bg-surface p-7 sm:p-10 lg:p-12">
          <div className="flex items-center gap-3">
            <Logo className="size-9" />
            <div>
              <p className="text-base font-semibold tracking-[-0.02em] text-foreground">PlacePrep</p>
              <p className="text-[10px] font-semibold uppercase tracking-[0.14em] text-muted-foreground">Placement intelligence</p>
            </div>
          </div>
          <div className="mt-12 max-w-sm lg:mt-0">
            <p className="mb-3 text-[10px] font-semibold uppercase tracking-[0.15em] text-accent-600 dark:text-accent-400">Your preparation workspace</p>
            <h1 className="text-3xl font-semibold tracking-[-0.05em] text-foreground sm:text-4xl">Prepare with more signal and less noise.</h1>
            <p className="mt-4 text-sm leading-6 text-muted-foreground">Bring your question bank, quiz practice, company research, and placement material into one focused space.</p>
            <div className="mt-7 flex flex-col gap-3 text-sm text-muted-foreground">
              <p className="flex items-center gap-2"><CheckCircle2 className="size-4 text-correct-600 dark:text-correct-500" /> Practice from real placement questions</p>
              <p className="flex items-center gap-2"><CheckCircle2 className="size-4 text-correct-600 dark:text-correct-500" /> Keep your preparation organized</p>
              <p className="flex items-center gap-2"><CheckCircle2 className="size-4 text-correct-600 dark:text-correct-500" /> Return to what needs work</p>
            </div>
          </div>
          <p className="mt-12 text-xs text-muted-foreground lg:mt-10">A calmer path from practice to placement.</p>
        </div>

        <div className="flex flex-col justify-center border-t border-border-subtle p-7 sm:p-10 lg:border-l lg:border-t-0 lg:p-12">
          <div className="max-w-sm">
            <p className="text-sm font-semibold text-foreground">Welcome back</p>
            <h2 className="mt-2 text-2xl font-semibold tracking-[-0.04em] text-foreground">Sign in to continue</h2>
            <p className="mt-2 text-sm leading-6 text-muted-foreground">Your preparation history and saved work will be waiting for you.</p>
            <Card className="mt-8 border-border-subtle shadow-none">
              <CardContent className="p-5">
                <Button type="button" variant="outline" size="lg" onClick={handleGoogleSignIn} disabled={isSigningIn} className="w-full bg-surface-raised">
                  {isSigningIn ? <Loader2 className="size-4 animate-spin" /> : <GoogleLogo />}
                  {isSigningIn ? "Opening Google…" : "Continue with Google"}
                  {!isSigningIn && <ArrowUpRight className="ml-auto size-4 text-muted-foreground" />}
                </Button>
                <p className="mt-4 text-center text-xs leading-5 text-muted-foreground">By continuing, you agree to use PlacePrep for placement preparation purposes.</p>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}
