"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Eye, EyeOff, Lock, Mail, ShieldCheck } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import { loginSchema, type LoginFormValues } from "@/features/auth/schemas/auth.schema";

export function AdminLoginCard() {
  const [showPassword, setShowPassword] = useState(false);
  const [statusMessage, setStatusMessage] = useState<string | null>(null);

  const form = useForm<LoginFormValues>({
    resolver: zodResolver(loginSchema),
    defaultValues: { email: "", password: "" },
  });

  // Abhi UI preview ke liye simulated submit (Backend RBAC API next phase me jodenge!)
  async function handleAdminLogin(values: LoginFormValues) {
    setStatusMessage(
      `Ready to connect Admin API — Sign in submitted for ${values.email}`
    );
  }

  return (
    <div className="w-full max-w-[420px] space-y-5">
      {/* Top Shield Badge + Heading */}
      <div className="flex flex-col items-center space-y-2.5 text-center">
        <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-admin-accent text-white shadow-md shadow-red-900/20">
          <ShieldCheck className="h-6 w-6" />
        </span>
        <div className="space-y-1">
          <h1 className="text-2xl font-bold tracking-tight text-foreground">
            Admin Login
          </h1>
          <p className="text-sm text-muted-foreground">
            Researchinfo — restricted access
          </p>
        </div>
      </div>

      {/* Login Card */}
      <div className="relative overflow-hidden rounded-2xl border border-border bg-card p-6 shadow-[0_12px_40px_-14px_rgba(15,23,42,0.14)] sm:p-8">
        {/* Top Crimson-to-Gold accent bar */}
        <div
          aria-hidden="true"
          className="absolute inset-x-0 top-0 h-1"
          style={{
            background: "linear-gradient(90deg, #991b1b 0%, #dc2626 65%, #f59e0b 100%)",
          }}
        />

        {statusMessage && (
          <div className="mb-4 rounded-lg border border-primary/20 bg-primary/5 px-3 py-2.5 text-xs font-medium text-primary">
            {statusMessage}
          </div>
        )}

        <form onSubmit={form.handleSubmit(handleAdminLogin)} className="space-y-4">
          <Input
            label="Email Address"
            type="email"
            placeholder="admin@researchinfo.com"
            leftIcon={<Mail className="h-4 w-4" />}
            error={form.formState.errors.email?.message}
            {...form.register("email")}
          />

          <Input
            label="Password"
            type={showPassword ? "text" : "password"}
            placeholder="Enter your password"
            leftIcon={<Lock className="h-4 w-4" />}
            rightElement={
              <button
                type="button"
                onClick={() => setShowPassword((prev) => !prev)}
                aria-label={showPassword ? "Hide password" : "Show password"}
                className="text-muted-foreground hover:text-foreground cursor-pointer"
              >
                {showPassword ? (
                  <EyeOff className="h-4 w-4" />
                ) : (
                  <Eye className="h-4 w-4" />
                )}
              </button>
            }
            error={form.formState.errors.password?.message}
            {...form.register("password")}
          />

          <Button
            type="submit"
            variant="admin"
            className="mt-2 w-full"
            isLoading={form.formState.isSubmitting}
          >
            Sign In
          </Button>
        </form>
      </div>

      {/* Security Notice */}
      <p className="text-center text-xs text-muted-foreground">
        Access is restricted to authorised administrators only.
      </p>
    </div>
  );
}

