import type { Metadata } from "next";
import Contact from "@/components/Contact";
import Support from "@/components/Support";
import ScrollReveal from "@/components/ScrollReveal";
import PageTransition from "@/components/PageTransition";

export const metadata: Metadata = {
  title: "Kontak & Dukungan",
  description:
    "Hubungi Fuzail Fazle Rabbi untuk peluang kerja sama rekayasa perangkat lunak atau kirimkan dukungan pengembangan.",
  openGraph: {
    title: "Kontak & Dukungan | Fuzail Fazle Rabbi",
    description:
      "Hubungi Fuzail Fazle Rabbi untuk peluang kerja sama rekayasa perangkat lunak atau kirimkan dukungan pengembangan.",
    url: "/contact",
    images: [{ url: "/og-image.png?v=3", width: 1200, height: 630, type: "image/png" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Kontak & Dukungan | Fuzail Fazle Rabbi",
    description:
      "Hubungi Fuzail Fazle Rabbi untuk peluang kerja sama rekayasa perangkat lunak atau kirimkan dukungan pengembangan.",
    images: ["/og-image.png?v=3"],
  },
};

export default function ContactPage() {
  return (
    <PageTransition>
      <div className="py-2 sm:py-6 md:pt-20 md:pb-10">
        <Contact />
        <ScrollReveal>
          <Support />
        </ScrollReveal>
      </div>
    </PageTransition>
  );
}
