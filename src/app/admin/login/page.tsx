"use client";

import { useActionState } from "react";
import { loginAction } from "@/lib/actions/auth";

export default function AdminLoginPage() {
  const [state, formAction, pending] = useActionState(loginAction, undefined);

  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-6">
      <div className="w-full max-w-sm rounded-2xl border border-border bg-surface p-8">
        <h1 className="font-serif-heading text-2xl">لوحة التحكم</h1>
        <p className="mt-1 text-sm text-muted">
          أدخل كلمة المرور للوصول إلى لوحة التحكم.
        </p>

        <form action={formAction} className="mt-6 space-y-4">
          <div>
            <label htmlFor="password" className="mb-2 block text-sm text-muted">
              كلمة المرور
            </label>
            <input
              id="password"
              name="password"
              type="password"
              required
              autoFocus
              dir="ltr"
              className="w-full rounded-lg border border-border bg-background px-4 py-3 text-foreground outline-none transition-colors focus:border-accent"
            />
          </div>

          {state?.error && (
            <p className="text-sm text-red-600">{state.error}</p>
          )}

          <button
            type="submit"
            disabled={pending}
            className="w-full rounded-full bg-accent px-6 py-3 text-sm text-white transition-colors hover:bg-accent-dark disabled:opacity-60"
          >
            {pending ? "جارٍ الدخول..." : "دخول"}
          </button>
        </form>
      </div>
    </div>
  );
}
