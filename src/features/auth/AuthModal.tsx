"use client";

import { useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { X, Bot, Lock, Loader2, Mail, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Checkbox } from "@/components/ui/checkbox";
import { usePlatformStore, AuthView } from "@/store/platform-store";
import { useTypingEffect } from "@/hooks/useAnimations";
import { cn } from "@/lib/utils";

function GoogleIcon() {
  return (
    <svg className="h-4 w-4" viewBox="0 0 24 24" aria-hidden>
      <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" />
      <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" />
      <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" />
      <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" />
    </svg>
  );
}

const otpInputClass = cn(
  "h-12 w-12 rounded-xl border border-border bg-card text-center text-lg font-semibold text-foreground shadow-[inset_0_1px_2px_rgba(15,23,42,0.04)]",
  "transition-all duration-200 hover:border-emerald-500/35",
  "focus:border-emerald-500/60 focus:outline-none focus:ring-[3px] focus:ring-emerald-500/15"
);

export function AuthModal() {
  const { loginOpen, closeLogin, authView, setAuthView } = usePlatformStore();
  const [loading, setLoading] = useState(false);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [remember, setRemember] = useState(false);
  const [otp, setOtp] = useState(["", "", "", "", "", ""]);
  const typedMessage = useTypingEffect(
    ["Your AI travel assistant is ready.", "Let's build smarter packages today."],
    40,
    25,
    2500
  );

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    await new Promise((r) => setTimeout(r, 1500));
    setLoading(false);
    if (authView === "forgot") setAuthView("otp");
    else if (authView === "otp") closeLogin();
    else closeLogin();
  };

  const titles: Record<AuthView, string> = {
    login: "Sign in to GoGaga",
    register: "Create your account",
    otp: "Verify OTP",
    forgot: "Reset password",
    "verify-email": "Verify your email",
  };

  if (!loginOpen) return null;

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 z-[100] flex items-center justify-center p-4"
        role="dialog"
        aria-modal="true"
        aria-labelledby="auth-modal-title"
      >
        <motion.div
          className="absolute inset-0 bg-background/80 backdrop-blur-md"
          onClick={closeLogin}
        />
        <motion.div
          initial={{ opacity: 0, scale: 0.9, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95 }}
          transition={{ type: "spring", damping: 25, stiffness: 300 }}
          className="relative w-full max-w-4xl overflow-hidden rounded-3xl border border-border bg-card shadow-elevated backdrop-blur-2xl"
        >
          <button
            onClick={closeLogin}
            className="absolute right-4 top-4 z-10 rounded-lg p-2 text-muted-foreground transition-colors hover:bg-secondary/80 hover:text-foreground"
            aria-label="Close"
          >
            <X className="h-5 w-5" />
          </button>

          <div className="grid md:grid-cols-5">
            <div className="hidden border-r border-border bg-gradient-to-br from-emerald-500/10 via-card to-cyan-500/5 p-8 md:col-span-2 md:flex md:flex-col md:justify-between">
              <div>
                <motion.div
                  animate={{ scale: [1, 1.05, 1] }}
                  transition={{ duration: 3, repeat: Infinity }}
                  className="mb-6 flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br from-emerald-500 to-cyan-500 shadow-glow"
                >
                  <Bot className="h-8 w-8 text-white" />
                </motion.div>
                <h3 className="text-xl font-bold text-foreground">Welcome back</h3>
                <p className="mt-3 min-h-[3rem] text-sm leading-relaxed text-muted-foreground">
                  {typedMessage}
                  <span className="text-emerald-600 dark:text-emerald-400">|</span>
                </p>
              </div>
              <div className="space-y-3">
                {["AI itineraries synced", "CRM leads updated", "WhatsApp connected"].map(
                  (item) => (
                    <div
                      key={item}
                      className="flex items-center gap-2 text-xs font-medium text-foreground/80"
                    >
                      <Sparkles className="h-3 w-3 shrink-0 text-emerald-600 dark:text-emerald-400" />
                      {item}
                    </div>
                  )
                )}
              </div>
            </div>

            <div className="bg-card p-6 sm:p-8 md:col-span-3">
              <p className="text-sm font-medium text-muted-foreground">Account access</p>
              <h2 id="auth-modal-title" className="mt-1 text-2xl font-bold text-foreground">
                {titles[authView]}
              </h2>

              <form onSubmit={handleSubmit} className="mt-6 space-y-4">
                {(authView === "login" ||
                  authView === "forgot" ||
                  authView === "verify-email") && (
                  <Input
                    label="Email Address"
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                    autoComplete="email"
                  />
                )}

                {authView === "login" && (
                  <Input
                    label="Password"
                    type="password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    required
                    autoComplete="current-password"
                  />
                )}

                {authView === "otp" && (
                  <div>
                    <p className="mb-3 text-sm font-medium text-foreground">
                      Enter the 6-digit code sent to your email
                    </p>
                    <div className="flex flex-wrap gap-2">
                      {otp.map((digit, i) => (
                        <input
                          key={i}
                          maxLength={1}
                          inputMode="numeric"
                          value={digit}
                          onChange={(e) => {
                            const next = [...otp];
                            next[i] = e.target.value.replace(/\D/g, "").slice(-1);
                            setOtp(next);
                            if (e.target.value && i < 5) {
                              const el = document.getElementById(`otp-${i + 1}`);
                              el?.focus();
                            }
                          }}
                          id={`otp-${i}`}
                          className={otpInputClass}
                          aria-label={`Digit ${i + 1}`}
                        />
                      ))}
                    </div>
                  </div>
                )}

                {authView === "login" && (
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <Checkbox
                      label="Remember me"
                      checked={remember}
                      onChange={(e) => setRemember(e.target.checked)}
                    />
                    <button
                      type="button"
                      onClick={() => setAuthView("forgot")}
                      className="text-sm font-medium text-emerald-700 hover:underline dark:text-emerald-400"
                    >
                      Forgot password?
                    </button>
                  </div>
                )}

                <Button type="submit" variant="glow" className="w-full" disabled={loading}>
                  {loading ? (
                    <>
                      <Loader2 className="h-4 w-4 animate-spin" />
                      Processing...
                    </>
                  ) : (
                    <>
                      {authView === "otp" ? (
                        <>
                          <Mail className="h-4 w-4" />
                          Verify OTP
                        </>
                      ) : (
                        <>
                          <Lock className="h-4 w-4" />
                          {authView === "forgot" ? "Send Reset Link" : "Sign In"}
                        </>
                      )}
                    </>
                  )}
                </Button>
              </form>

              {authView === "login" && (
                <>
                  <div className="relative my-6">
                    <div className="absolute inset-0 flex items-center">
                      <div className="w-full border-t border-border" />
                    </div>
                    <div className="relative flex justify-center text-xs">
                      <span className="bg-card px-3 font-medium text-muted-foreground">
                        or continue with
                      </span>
                    </div>
                  </div>
                  <div className="grid grid-cols-2 gap-3">
                    <Button variant="secondary" type="button">
                      <GoogleIcon />
                      Google
                    </Button>
                    <Button variant="secondary" type="button">
                      WhatsApp
                    </Button>
                  </div>
                  <p className="mt-6 text-center text-sm text-muted-foreground">
                    Don&apos;t have an account?{" "}
                    <Link
                      href="/register"
                      onClick={closeLogin}
                      className="font-semibold text-emerald-700 hover:underline dark:text-emerald-400"
                    >
                      Start free trial
                    </Link>
                  </p>
                </>
              )}
            </div>
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
}
