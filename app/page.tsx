"use client";

import { useRouter } from "next/navigation";
import { useEffect } from "react";
import { AUTH_KEY } from "@/redux/api/api";

// New visitors see the login screen; logged-in users go straight to the app.
export default function Home() {
  const router = useRouter();

  useEffect(() => {
    router.replace(localStorage.getItem(AUTH_KEY) ? "/brief" : "/login");
  }, [router]);

  return null;
}
