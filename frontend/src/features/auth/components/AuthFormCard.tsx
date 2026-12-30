"use client";

import { useState } from "react";
import Link from "next/link";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { ArrowLeft, Eye, EyeOff, KeyRound, Lock, Mail, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import { siteConfig } from "@/config/site";
import { type AuthMode } from "@/features/auth/types/auth.types";
import {
  loginSchema,
  forgotPasswordSchema,
  resetPasswordSchema,
  type LoginFormValues,
  type ForgotPasswordValues,
  type ResetPasswordValues,
} from "@/features/auth/schemas/auth.schema";

export function AuthFormCard() {
  const [mode, setMode] = useState<AuthMode>("login");
  const [showPassword, setShowPassword] = useState(false);
  const [resetEmailSentTo, setResetEmailSentTo] = useState<string | null>(null);
  const [statusMessage, setStatusMessage] = useState<string | null>(null);

  // 1. Login Form
  const loginForm = useForm<LoginFormValues>({
    resolver: zodResolver(loginSchema),
    defaultValues: { email: "", password: "" },
  });

  // 2. Forgot Password (Step 1: Email)
  const forgotForm = useForm<ForgotPasswordValues>({
    resolver: zodResolver(forgotPasswordSchema),
    defaultValues: { email: "" },
  });

  // 3. Reset Password (Step 2: 6-digit OTP + New Password)
  const resetForm = useForm<ResetPasswordValues>({
    resolver: zodResolver(resetPasswordSchema),
    defaultValues: { otp: "", newPassword: "" },
  });

  function switchMode(nextMode: AuthMode) {
    setMode(nextMode);
    setStatusMessage(null);
    setShowPassword(false);
    if (nextMode !== "forgot") {
      setResetEmailSentTo(null);
    }
  }

  // Abhi UI preview ke liye simulated submit (Backend next phase me jodenge!)
  async function handleLogin(values: LoginFormValues) {
    setStatusMessage(`Ready to connect API — Login submitted for ${values.email}`);
  }

  async function handleForgot(values: ForgotPasswordValues) {
    setResetEmailSentTo(values.email);
    setStatusMessage(`6-digit reset code will be sent to ${values.email} once backend is connected.`);
  }

  async function handleReset() {
    setStatusMessage("Password reset verified! (Backend connection pending)");
    setResetEmailSentTo(null);
    setMode("login");
  }

  const passwordToggleButton = (
    <button
      type="button"
      onClick={() => setShowPassword((prev) => !prev)}
      aria-label={showPassword ? "Hide password" : "Show password"}
      className="text-muted-foreground hover:text-foreground cursor-pointer"
    >
      {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
    </button>
  );

  return (
    <div className="space-y-5">
      <div className="relative overflow-hidden rounded-2xl border border-border bg-card p-6 shadow-[0_12px_40px_-14px_rgba(15,23,42,0.14)] sm:p-8">
        {/* Thin Crimson-to-Gold brand accent bar matching Researchinfo logo */}
        <div
          aria-hidden="true"
          className="absolute inset-x-0 top-0 h-1"
          style={{
            background: "linear-gradient(90deg, #b91c1c 0%, #dc2626 65%, #f59e0b 100%)",
          }}
        />
        {/* Heading */}
        <div className="mb-6 space-y-1">
          <h2 className="text-2xl font-semibold tracking-tight text-foreground">
            {mode === "login" ? "Welcome back" : "Reset your password"}
          </h2>
          <p className="text-sm text-muted-foreground">
            {mode === "login"
              ? "Sign in to access your portfolio, risk metrics, and research."
              : resetEmailSentTo
              ? `Enter the 6-digit code sent to ${resetEmailSentTo}.`
              : "Enter your registered email and we will send a 6-digit reset code."}
          </p>
        </div>

        {/* Status Banner */}
        {statusMessage && (
          <div className="mb-4 rounded-lg border border-primary/20 bg-primary/5 px-3 py-2.5 text-xs font-medium text-primary">
            {statusMessage}
          </div>
        )}

        {/* LOGIN FORM */}
        {mode === "login" && (
          <form onSubmit={loginForm.handleSubmit(handleLogin)} className="space-y-4">
            <Input
              label="Email address"
              type="email"
              placeholder="you@example.com"
              leftIcon={<Mail className="h-4 w-4" />}
              error={loginForm.formState.errors.email?.message}
              {...loginForm.register("email")}
            />

            <div className="space-y-1">
              <Input
                label="Password"
                type={showPassword ? "text" : "password"}
                placeholder="Enter your password"
                leftIcon={<Lock className="h-4 w-4" />}
                rightElement={passwordToggleButton}
                error={loginForm.formState.errors.password?.message}
                {...loginForm.register("password")}
              />
              <div className="flex justify-end">
                <button
                  type="button"
                  onClick={() => switchMode("forgot")}
                  className="text-xs font-medium text-primary hover:underline cursor-pointer"
                >
                  Forgot password?
                </button>
              </div>
            </div>

            <Button type="submit" className="w-full" isLoading={loginForm.formState.isSubmitting}>
              Log in
            </Button>
          </form>
        )}

        {/* FORGOT PASSWORD — STEP 1: Email */}
        {mode === "forgot" && !resetEmailSentTo && (
          <form onSubmit={forgotForm.handleSubmit(handleForgot)} className="space-y-4">
            <Input
              label="Email address"
              type="email"
              placeholder="you@example.com"
              leftIcon={<Mail className="h-4 w-4" />}
              error={forgotForm.formState.errors.email?.message}
              {...forgotForm.register("email")}
            />

            <Button type="submit" className="w-full" isLoading={forgotForm.formState.isSubmitting}>
              Send reset code
            </Button>

            <button
              type="button"
              onClick={() => switchMode("login")}
              className="flex w-full items-center justify-center gap-1.5 text-sm font-medium text-muted-foreground hover:text-foreground cursor-pointer"
            >
              <ArrowLeft className="h-4 w-4" />
              Back to login
            </button>
          </form>
        )}

        {/* FORGOT PASSWORD — STEP 2: OTP + New Password */}
        {mode === "forgot" && resetEmailSentTo && (
          <form onSubmit={resetForm.handleSubmit(handleReset)} className="space-y-4">
            <Input
              label="6-digit OTP code"
              type="text"
              inputMode="numeric"
              maxLength={6}
              placeholder="123456"
              leftIcon={<KeyRound className="h-4 w-4" />}
              error={resetForm.formState.errors.otp?.message}
              {...resetForm.register("otp")}
            />

            <Input
              label="New password"
              type={showPassword ? "text" : "password"}
              placeholder="Enter a new password"
              hint="At least 8 characters, with a letter and a number."
              leftIcon={<Lock className="h-4 w-4" />}
              rightElement={passwordToggleButton}
              error={resetForm.formState.errors.newPassword?.message}
              {...resetForm.register("newPassword")}
            />

            <Button type="submit" className="w-full" isLoading={resetForm.formState.isSubmitting}>
              Reset password
            </Button>

            <button
              type="button"
              onClick={() => switchMode("login")}
              className="flex w-full items-center justify-center gap-1.5 text-sm font-medium text-muted-foreground hover:text-foreground cursor-pointer"
            >
              <ArrowLeft className="h-4 w-4" />
              Back to login
            </button>
          </form>
        )}
      </div>

      {/* QuantFolio-style Demo CTA */}
      <button
        type="button"
        onClick={() =>
          setStatusMessage("Demo mode portfolio dashboard will be built in the next milestone!")
        }
        className="flex w-full items-center justify-center gap-2 rounded-xl border border-dashed border-primary/40 bg-primary/5 py-3 text-sm font-medium text-primary transition-colors hover:bg-primary/10 cursor-pointer"
      >
        <Sparkles className="h-4 w-4" />
        Try the demo — no sign-up
      </button>

      {/* Legal Footer */}
      <p className="text-center text-xs text-muted-foreground">
        By continuing, you agree to our{" "}
        <Link href={siteConfig.routes.terms} className="underline hover:text-foreground">
          Terms of Use
        </Link>{" "}
        and{" "}
        <Link href={siteConfig.routes.privacy} className="underline hover:text-foreground">
          Privacy Policy
        </Link>
        .
      </p>
    </div>
  );
}
