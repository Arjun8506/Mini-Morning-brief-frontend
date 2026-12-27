"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState, type FormEvent } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { login, signup } from "@/redux/slices/authSlice";
import type { AppDispatch, RootState } from "@/redux/store";

export function AuthForm({ mode }: { mode: "login" | "signup" }) {
  const isSignup = mode === "signup";
  const router = useRouter();
  const dispatch = useDispatch<AppDispatch>();
  const loading = useSelector((state: RootState) => state.auth.isLoading[mode]);
  const [form, setForm] = useState({ name: "", email: "", password: "" });

  async function handleSubmit(event: FormEvent) {
    event.preventDefault();
    const action = isSignup ? signup(form) : login(form);
    const result = await dispatch(action);
    // Success and error messages are shown as toasts by the middleware.
    if (result.meta.requestStatus === "fulfilled") router.replace("/brief");
  }

  return (
    <main className="flex min-h-screen items-center justify-center p-4">
      <Card className="w-full max-w-sm">
        <CardHeader>
          <CardTitle>{isSignup ? "Create your account" : "Welcome back"}</CardTitle>
          <CardDescription>
            {isSignup ? "Sign up to build your watchlist." : "Log in to see your morning brief."}
          </CardDescription>
        </CardHeader>
        <form onSubmit={handleSubmit}>
          <CardContent className="space-y-4">
            {isSignup && (
              <div className="space-y-2">
                <Label htmlFor="name">Name</Label>
                <Input id="name" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} />
              </div>
            )}
            <div className="space-y-2">
              <Label htmlFor="email">Email</Label>
              <Input id="email" type="email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} />
            </div>
            <div className="space-y-2">
              <Label htmlFor="password">Password</Label>
              <Input id="password" type="password" value={form.password} onChange={(e) => setForm({ ...form, password: e.target.value })} />
            </div>
          </CardContent>
          <CardFooter className="flex-col gap-3 pt-4">
            <Button type="submit" className="w-full" disabled={loading}>
              {isSignup ? "Sign up" : "Log in"}
            </Button>
            <p className="text-sm text-muted-foreground">
              {isSignup ? "Already have an account? " : "New here? "}
              <Link href={isSignup ? "/login" : "/signup"} className="font-medium text-foreground underline">
                {isSignup ? "Log in" : "Create an account"}
              </Link>
            </p>
          </CardFooter>
        </form>
      </Card>
    </main>
  );
}
