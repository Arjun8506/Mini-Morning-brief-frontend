"use client";

import { useRouter } from "next/navigation";
import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { AppHeader } from "@/components/app-header";
import { AUTH_KEY } from "@/redux/api/api";
import { restoreUser } from "@/redux/slices/authSlice";
import type { AppDispatch, RootState } from "@/redux/store";

// Wraps every page that needs a logged-in user (brief, watchlist).
export default function AppLayout({ children }: { children: React.ReactNode }) {
  const router = useRouter();
  const dispatch = useDispatch<AppDispatch>();
  const user = useSelector((state: RootState) => state.auth.user);

  useEffect(() => {
    if (localStorage.getItem(AUTH_KEY)) dispatch(restoreUser());
    else router.replace("/login");
  }, [dispatch, router]);

  if (!user) return null;

  return (
    <>
      <AppHeader />
      <main className="mx-auto w-full max-w-3xl p-4">{children}</main>
    </>
  );
}
