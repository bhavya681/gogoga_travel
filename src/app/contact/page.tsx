import { Metadata } from "next";
import { createPageMetadata, faqSchema } from "@/lib/seo";
import ContactPage from "./ContactPage";

export const metadata: Metadata = createPageMetadata({
  title: "Contact GoGaga Holidays | B2B Travel Platform Support",
  description: "Get in touch with GoGaga Holidays for demos, support, and partnership inquiries. WhatsApp and email support available.",
  path: "/contact",
});

const contactFaqs = [
  { question: "How do I get a demo?", answer: "Book a demo through our contact form or WhatsApp support. Our team responds within 24 hours." },
  { question: "Do you offer WhatsApp support?", answer: "Yes. GoGaga provides WhatsApp Business integration and dedicated support via WhatsApp." },
];

export default function Page() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema(contactFaqs)) }} />
      <ContactPage />
    </>
  );
}
