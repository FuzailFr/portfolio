import type { Metadata } from "next";
import About from "@/components/About";
import Experience from "@/components/Experience";
import ScrollReveal from "@/components/ScrollReveal";
import PageTransition from "@/components/PageTransition";

export const metadata: Metadata = {
  title: "Tentang & Pengalaman",
  description:
    "Profil profesional, keahlian teknis, riwayat pengalaman kerja, dan latar belakang pendidikan Fuzail Fazle Rabbi.",
  openGraph: {
    title: "Tentang & Pengalaman | Fuzail Fazle Rabbi",
    description:
      "Profil profesional, keahlian teknis, riwayat pengalaman kerja, dan latar belakang pendidikan Fuzail Fazle Rabbi.",
    url: "/about",
    images: [{ url: "/og-image.png?v=3", width: 1200, height: 630, type: "image/png" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Tentang & Pengalaman | Fuzail Fazle Rabbi",
    description:
      "Profil profesional, keahlian teknis, riwayat pengalaman kerja, dan latar belakang pendidikan Fuzail Fazle Rabbi.",
    images: ["/og-image.png?v=3"],
  },
};

export const revalidate = 900;

export default function AboutPage() {
  return (
    <PageTransition>
      <div className="py-2 sm:py-6 md:pt-20 md:pb-10">
        <About />
        <ScrollReveal>
          <Experience />
        </ScrollReveal>
      </div>
    </PageTransition>
  );
}
