"use client";

import { useState, useMemo } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import {
  CheckCircle2,
  Loader2,
  MessageCircle,
  Shield,
  Sparkles,
} from "lucide-react";
import { Input } from "@/components/ui/input";
import { Select } from "@/components/ui/select";
import { Checkbox } from "@/components/ui/checkbox";
import { PasswordInput } from "@/components/ui/password-input";
import { Button } from "@/components/ui/button";
import { BUSINESS_TYPES } from "@/constants/register-data";
import { RegisterFormData } from "@/types";
import { usePlatformStore } from "@/store/platform-store";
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

const empty: RegisterFormData = {
  name: "",
  agencyName: "",
  email: "",
  phone: "",
  city: "",
  businessType: BUSINESS_TYPES[0],
  password: "",
  confirmPassword: "",
};

function validField(f: keyof RegisterFormData, form: RegisterFormData): boolean {
  switch (f) {
    case "name":
    case "agencyName":
    case "city":
      return form[f].trim().length >= 2;
    case "email":
      return /\S+@\S+\.\S+/.test(form.email);
    case "phone":
      return form.phone.replace(/\D/g, "").length >= 10;
    case "password":
      return form.password.length >= 8;
    case "confirmPassword":
      return form.confirmPassword.length >= 8 && form.password === form.confirmPassword;
    default:
      return !!form[f];
  }
}

export function RegisterFormSection() {
  const openLogin = usePlatformStore((s) => s.openLogin);
  const [form, setForm] = useState(empty);
  const [touched, setTouched] = useState<Partial<Record<keyof RegisterFormData, boolean>>>({});
  const [errors, setErrors] = useState<Partial<Record<keyof RegisterFormData | "terms", string>>>({});
  const [terms, setTerms] = useState(false);
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [showOtp, setShowOtp] = useState(false);
  const [otp, setOtp] = useState(["", "", "", "", "", ""]);

  const set = (field: keyof RegisterFormData, v: string) => {
    setForm((p) => ({ ...p, [field]: v }));
    if (errors[field]) setErrors((e) => ({ ...e, [field]: undefined }));
  };

  const progress = useMemo(() => {
    let n = 0;
    if (form.name && form.agencyName) n++;
    if (form.email && form.phone && form.city) n++;
    if (form.password.length >= 8 && form.password === form.confirmPassword) n++;
    return Math.round((n / 3) * 100);
  }, [form]);

  const showValid = (f: keyof RegisterFormData) => touched[f] && validField(f, form);

  const validate = () => {
    const next: typeof errors = {};
    (["name", "agencyName", "email", "phone", "city", "password", "confirmPassword"] as const).forEach((f) => {
      if (!validField(f, form)) next[f] = "Required";
    });
    if (!terms) next.terms = "Accept terms to continue";
    setErrors(next);
    setTouched(Object.fromEntries((Object.keys(form) as (keyof RegisterFormData)[]).map((k) => [k, true])) as typeof touched);
    return Object.keys(next).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;
    setLoading(true);
    await new Promise((r) => setTimeout(r, 1600));
    setLoading(false);
    setShowOtp(true);
  };

  const verifyOtp = async () => {
    setLoading(true);
    await new Promise((r) => setTimeout(r, 1200));
    setLoading(false);
    setSuccess(true);
    setShowOtp(false);
  };

  return (
    <section id="register-form" className="relative scroll-mt-24 px-4 py-10 sm:px-6">
      <div className="mx-auto max-w-xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="gradient-border-wrap"
        >
          <div className="gradient-border-inner p-6 sm:p-8">
            <AnimatePresence mode="wait">
              {success ? (
                <motion.div
                  key="success"
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="py-8 text-center"
                >
                  <motion.div
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ type: "spring" }}
                    className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-emerald-500/15"
                  >
                    <CheckCircle2 className="h-8 w-8 text-emerald-600 dark:text-emerald-400" />
                  </motion.div>
                  <h3 className="text-xl font-bold text-foreground">Welcome to GoGaga</h3>
                  <p className="mt-2 text-sm text-muted-foreground">Your AI travel workspace is ready.</p>
                  <Button variant="glow" className="mt-6" asChild>
                    <Link href="/">Enter Dashboard</Link>
                  </Button>
                </motion.div>
              ) : showOtp ? (
                <motion.div key="otp" initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="py-4">
                  <h3 className="text-lg font-bold text-foreground">Verify your email</h3>
                  <p className="mt-1 text-sm text-muted-foreground">Enter the 6-digit code sent to {form.email}</p>
                  <div className="mt-4 flex justify-center gap-2">
                    {otp.map((d, i) => (
                      <input
                        key={i}
                        maxLength={1}
                        value={d}
                        onChange={(e) => {
                          const n = [...otp];
                          n[i] = e.target.value.replace(/\D/g, "").slice(-1);
                          setOtp(n);
                        }}
                        className="h-11 w-10 rounded-lg border border-border bg-secondary/30 text-center text-lg font-semibold text-foreground focus:border-emerald-500/55 focus:outline-none focus:ring-2 focus:ring-emerald-500/12"
                      />
                    ))}
                  </div>
                  <Button variant="glow" className="mt-6 w-full" onClick={verifyOtp} disabled={loading}>
                    {loading ? <Loader2 className="h-4 w-4 animate-spin" /> : "Verify & Continue"}
                  </Button>
                </motion.div>
              ) : (
                <motion.div key="form" initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
                  <div className="mb-5 flex items-center justify-between">
                    <div>
                      <h2 className="text-xl font-bold text-foreground">Create your account</h2>
                      <p className="text-xs text-muted-foreground">Free forever to start · No credit card</p>
                    </div>
                    <div className="flex items-center gap-1 text-[10px] text-muted-foreground">
                      <Shield className="h-3.5 w-3.5 text-emerald-500" />
                      Secure
                    </div>
                  </div>

                  <div className="mb-5">
                    <div className="mb-1 flex justify-between text-[10px] font-medium text-muted-foreground">
                      <span>Setup progress</span>
                      <span className="text-emerald-600 dark:text-emerald-400">{progress}%</span>
                    </div>
                    <div className="h-1 overflow-hidden rounded-full bg-secondary">
                      <motion.div
                        className="h-full rounded-full bg-gradient-to-r from-emerald-500 to-cyan-500"
                        animate={{ width: `${progress}%` }}
                        transition={{ duration: 0.4 }}
                      />
                    </div>
                  </div>

                  <div className="mb-4 grid grid-cols-2 gap-2">
                    <Button type="button" variant="secondary" size="sm" className="h-9 text-xs">
                      <GoogleIcon /> Google
                    </Button>
                    <Button type="button" variant="secondary" size="sm" className="h-9 text-xs">
                      <MessageCircle className="h-3.5 w-3.5 text-emerald-500" /> WhatsApp
                    </Button>
                  </div>

                  <form onSubmit={handleSubmit} className="space-y-3">
                    <div className="grid gap-3 sm:grid-cols-2">
                      <Input label="Full Name" inputSize="compact" value={form.name} onChange={(e) => set("name", e.target.value)} onBlur={() => setTouched((t) => ({ ...t, name: true }))} error={errors.name} valid={showValid("name")} required />
                      <Input label="Agency Name" inputSize="compact" value={form.agencyName} onChange={(e) => set("agencyName", e.target.value)} onBlur={() => setTouched((t) => ({ ...t, agencyName: true }))} error={errors.agencyName} valid={showValid("agencyName")} required />
                    </div>
                    <div className="grid gap-3 sm:grid-cols-2">
                      <Input label="Email" type="email" inputSize="compact" value={form.email} onChange={(e) => set("email", e.target.value)} onBlur={() => setTouched((t) => ({ ...t, email: true }))} error={errors.email} valid={showValid("email")} required />
                      <Input label="Phone" type="tel" inputSize="compact" value={form.phone} onChange={(e) => set("phone", e.target.value)} onBlur={() => setTouched((t) => ({ ...t, phone: true }))} error={errors.phone} valid={showValid("phone")} required />
                    </div>
                    <div className="grid gap-3 sm:grid-cols-2">
                      <Input label="City" inputSize="compact" value={form.city} onChange={(e) => set("city", e.target.value)} onBlur={() => setTouched((t) => ({ ...t, city: true }))} error={errors.city} valid={showValid("city")} required />
                      <Select label="Business Type" inputSize="compact" value={form.businessType} onChange={(e) => set("businessType", e.target.value)} options={BUSINESS_TYPES.map((t) => ({ value: t, label: t }))} />
                    </div>
                    <div className="grid gap-3 sm:grid-cols-2">
                      <PasswordInput label="Password" showStrength value={form.password} onChange={(e) => set("password", e.target.value)} onBlur={() => setTouched((t) => ({ ...t, password: true }))} error={errors.password} valid={showValid("password")} required />
                      <PasswordInput label="Confirm Password" value={form.confirmPassword} onChange={(e) => set("confirmPassword", e.target.value)} onBlur={() => setTouched((t) => ({ ...t, confirmPassword: true }))} error={errors.confirmPassword} valid={showValid("confirmPassword")} required />
                    </div>
                    <Checkbox checked={terms} onChange={(e) => { setTerms(e.target.checked); if (errors.terms) setErrors((p) => ({ ...p, terms: undefined })); }} label={<span className="text-xs">I agree to <Link href="#" className="text-emerald-600 dark:text-emerald-400">Terms</Link> & <Link href="#" className="text-emerald-600 dark:text-emerald-400">Privacy</Link></span>} />
                    {errors.terms && <p className="text-[11px] text-red-500">{errors.terms}</p>}
                    <Button type="submit" variant="glow" className="relative h-11 w-full overflow-hidden" disabled={loading}>
                      <span className={cn("flex items-center justify-center gap-2", loading && "opacity-0")}>
                        <Sparkles className="h-4 w-4" /> Start Free — Create Account
                      </span>
                      {loading && (
                        <span className="absolute inset-0 flex items-center justify-center">
                          <Loader2 className="h-5 w-5 animate-spin" />
                        </span>
                      )}
                    </Button>
                    <p className="text-center text-xs text-muted-foreground">
                      Have an account?{" "}
                      <button type="button" className="font-semibold text-emerald-600 dark:text-emerald-400" onClick={() => openLogin()}>Sign in</button>
                    </p>
                  </form>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
