"use client";
import { useSession } from "next-auth/react";

export function useAuth() {
  const { data: session, status } = useSession();

  return {
    user: session?.user,
    token: session?.token,
    isLoading: status === "loading",
    isAuthenticated: status === "authenticated"
  };
}
