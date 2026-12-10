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
import share from "@/assets/ziwa/share_ziwapets.jpg.asset.json";
import { PUBLIC_ORIGIN, product } from "@/lib/product";
import { Pricing } from "@/components/sections/Pricing";
import { Contact } from "@/components/sections/Contact";
import { useReveal } from "@/hooks/use-reveal";

export const Route = createFileRoute("/")({
  staticData: { sitemap: true },
  head: () => ({
    meta: [
      { title: "ZIWA PETS · Suplementos funcionales para perros y gatos en Chile" },
      { name: "description", content: "ZIWA PETS Inmuno: suplemento alimenticio para perros y gatos con 4 hongos funcionales, colágeno y astaxantina. Frasco de 160 g, en preparación en Chile." },
      { property: "og:title", content: "ZIWA PETS · Ciencia y naturaleza para su bienestar" },
      { property: "og:description", content: "Nutrición funcional para mascotas en Chile. Conoce los ingredientes de ZIWA PETS Inmuno y solicita un aviso del lanzamiento." },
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
        { "@type": "WebSite", "@id": PUBLIC_ORIGIN + "/#website", name: "ZIWA PETS", url: PUBLIC_ORIGIN + "/", inLanguage: "es-CL", publisher: { "@id": PUBLIC_ORIGIN + "/#organization" } },
        { "@type": "Product", name: product.name, description: "Suplemento alimenticio de cuatro hongos funcionales, colágeno y astaxantina para perros y gatos. En preparación.", brand: { "@type": "Brand", name: "ZIWA PETS" }, weight: { "@type": "QuantitativeValue", value: product.netWeightGrams, unitCode: "GRM" } },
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
