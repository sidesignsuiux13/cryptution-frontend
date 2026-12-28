import { createFileRoute } from "@tanstack/react-router";
import { seoUrlMeta } from "@/lib/site";
import { seo } from "@/lib/content";
import { PageShell } from "@/components/landing/PageShell";
import { Contact } from "@/components/landing/Contact";
function ContactPage() {
  return (
    <PageShell>
      <Contact standalone />
    </PageShell>
  );
}
export const Route = createFileRoute("/contact")({
  head: () => {
    const { ogUrl, canonical } = seoUrlMeta("/contact");
    return {
      meta: [
        { title: "Contact CrypTution" },
        {
          name: "description",
          content:
            "Enquire about crypto trading education, certification, and learning tracks in India.",
        },
        {
          name: "keywords",
          content:
            "CrypTution contact, crypto trading course enquiry India, BitDelta India contact",
        },
        { property: "og:title", content: "Contact CrypTution" },
        { property: "og:description", content: seo.defaultDescription },
        ogUrl,
      ],
      links: [canonical],
    };
  },
  component: ContactPage,
});
