"use client";

import { useRouter } from "next/navigation";
import { useCallback } from "react";

export function useRegisterNav() {
  const router = useRouter();
  return useCallback(() => router.push("/register"), [router]);
}
