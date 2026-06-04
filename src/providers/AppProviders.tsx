"use client";

import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { useState, useEffect } from "react";
import { usePlatformStore } from "@/store/platform-store";
import { ThemeProvider } from "@/providers/ThemeProvider";

export function AppProviders({ children }: { children: React.ReactNode }) {
  const [queryClient] = useState(
    () =>
      new QueryClient({
        defaultOptions: {
          queries: { staleTime: 60 * 1000, refetchOnWindowFocus: false },
        },
      })
  );

  const closeLogin = usePlatformStore((s) => s.closeLogin);
  const closeChat = usePlatformStore((s) => s.closeChat);
  const closeSearch = usePlatformStore((s) => s.closeSearch);
  const closeRegister = usePlatformStore((s) => s.closeRegister);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        closeLogin();
        closeChat();
        closeSearch();
        closeRegister();
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [closeLogin, closeChat, closeSearch, closeRegister]);

  return (
    <QueryClientProvider client={queryClient}>
      <ThemeProvider>{children}</ThemeProvider>
    </QueryClientProvider>
  );
}
