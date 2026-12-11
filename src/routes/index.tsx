import { createFileRoute } from "@tanstack/react-router";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { Hero } from "@/components/sections/Hero";
import { Pillars } from "@/components/sections/Pillars";
import { Mushrooms } from "@/components/sections/Mushrooms";
import { Process } from "@/components/sections/Process";
import { Benefits } from "@/components/sections/Benefits";
import { Product } from "@/components/sections/Product";
import { AboutUs } from "@/components/sections/AboutUs";
import logo from "@/assets/ziwa/logo_ziwapets.png.asset.json";
import share from "@/assets/ziwa/compartir_ziwapets.jpg.asset.json";
import { PUBLIC_ORIGIN, product } from "@/lib/product";
import { Pricing } from "@/components/sections/Pricing";
import { Contact } from "@/components/sections/Contact";
import { useReveal } from "@/hooks/use-reveal";

export const Route = createFileRoute("/")({
  staticData: { sitemap: true },
  head: () => ({
    meta: [
      { title: "ZIWA PETS | Nutrición funcional para perros y gatos en Chile" },
      { name: "description", content: "Descubre ZIWA PETS, una nueva propuesta de nutrición funcional y bienestar para perros y gatos. Próximamente en Chile." },
      { property: "og:title", content: "ZIWA PETS | Nutrición funcional para perros y gatos en Chile" },
      { property: "og:description", content: "Innovación en bienestar animal: una nueva propuesta de nutrición para mascotas está tomando forma. Próximamente en Chile." },
      { property: "og:type", content: "website" },
      { property: "og:url", content: PUBLIC_ORIGIN + "/" },
      { property: "og:image", content: PUBLIC_ORIGIN + share.url },
      { name: "twitter:image", content: PUBLIC_ORIGIN + share.url },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: PUBLIC_ORIGIN + "/" }],
    scripts: [{ type: "application/ld+json", children: JSON.stringify({
      "@context": "https://schema.org", "@graph": [
        { "@type": "Organization", "@id": PUBLIC_ORIGIN + "/#organization", name: "ZIWA PETS", legalName: "ZIWA PETS SpA", url: PUBLIC_ORIGIN + "/", email: product.contactEmail, logo: PUBLIC_ORIGIN + logo.url },
        { "@type": "WebSite", "@id": PUBLIC_ORIGIN + "/#website", name: "ZIWA PETS", url: PUBLIC_ORIGIN + "/", inLanguage: "es-CL", description: "Nutrición funcional animal y bienestar de perros y gatos. ZIWA PETS Chile, próximamente.", publisher: { "@id": PUBLIC_ORIGIN + "/#organization" } },
      ],
    }) }],
  }),
  component: Index,
});

function Index() {
  useReveal();
  return (
    <main className="min-h-screen bg-background">
      <Navbar />
      <Hero />
      <Pillars />
      <Mushrooms />
      <Process />
      <Benefits />
      <Product />
      <AboutUs />
      <Pricing />
      <Contact />
      <Footer />
    </main>
  );
}
