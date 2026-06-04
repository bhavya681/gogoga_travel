import { create } from "zustand";

export type AuthView = "login" | "register" | "otp" | "forgot" | "verify-email";

interface PlatformState {
  loginOpen: boolean;
  registerOpen: boolean;
  searchOpen: boolean;
  chatOpen: boolean;
  onboardingOpen: boolean;
  authView: AuthView;
  activeMegaMenu: string | null;
  mobileMenuOpen: boolean;
  openLogin: (view?: AuthView) => void;
  closeLogin: () => void;
  openRegister: () => void;
  closeRegister: () => void;
  openSearch: () => void;
  closeSearch: () => void;
  openChat: () => void;
  closeChat: () => void;
  toggleChat: () => void;
  openOnboarding: () => void;
  closeOnboarding: () => void;
  setAuthView: (view: AuthView) => void;
  setActiveMegaMenu: (id: string | null) => void;
  setMobileMenuOpen: (open: boolean) => void;
  toggleMobileMenu: () => void;
}

export const usePlatformStore = create<PlatformState>((set) => ({
  loginOpen: false,
  registerOpen: false,
  searchOpen: false,
  chatOpen: false,
  onboardingOpen: false,
  authView: "login",
  activeMegaMenu: null,
  mobileMenuOpen: false,
  openLogin: (view = "login") => set({ loginOpen: true, authView: view, registerOpen: false }),
  closeLogin: () => set({ loginOpen: false, authView: "login" }),
  openRegister: () => set({ registerOpen: true, loginOpen: false }),
  closeRegister: () => set({ registerOpen: false }),
  openSearch: () => set({ searchOpen: true }),
  closeSearch: () => set({ searchOpen: false }),
  openChat: () => set({ chatOpen: true }),
  closeChat: () => set({ chatOpen: false }),
  toggleChat: () => set((s) => ({ chatOpen: !s.chatOpen })),
  openOnboarding: () => set({ onboardingOpen: true }),
  closeOnboarding: () => set({ onboardingOpen: false }),
  setAuthView: (view) => set({ authView: view }),
  setActiveMegaMenu: (id) => set({ activeMegaMenu: id }),
  setMobileMenuOpen: (open) => set({ mobileMenuOpen: open }),
  toggleMobileMenu: () => set((s) => ({ mobileMenuOpen: !s.mobileMenuOpen })),
}));
