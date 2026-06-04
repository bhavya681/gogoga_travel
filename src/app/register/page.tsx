import { Metadata } from "next";
import { createPageMetadata } from "@/lib/seo";
import { RegisterShell } from "@/components/register/RegisterShell";
import RegisterPage from "@/features/register/RegisterPage";

export const metadata: Metadata = createPageMetadata({
  title: "Register | GoGaga AI Travel Business Platform",
  description:
    "Join 3,000+ travel agents on India's most advanced AI-powered white-label travel platform. Free registration.",
  path: "/register",
});

export default function RegisterRoute() {
  return (
    <RegisterShell>
      <RegisterPage />
    </RegisterShell>
  );
}
