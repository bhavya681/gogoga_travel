import { Metadata } from "next";
import { createPageMetadata } from "@/lib/seo";
import PricingPage from "./PricingPage";

export const metadata: Metadata = createPageMetadata({
  title: "Pricing & Register | Start Free B2B Travel Portal",
  description:
    "Register free for GoGaga Holidays — India's B2B white-label travel portal. AI itineraries, CRM, and WhatsApp automation included.",
  path: "/pricing",
});

export default PricingPage;
