import { Texture } from "@/components/Texture";
import silhouette from "@/assets/ziwa/silueta_proximamente.webp.asset.json";
import { ArrowUpRight } from "lucide-react";
import { useI18n } from "@/lib/i18n";
import { Button } from "@/components/ui/button";
export function Product() {
  const { t } = useI18n();
  return <section id="producto" className="has-texture py-20 sm:py-28 bg-forest text-cream"><Texture variant="d" dark/><div className="max-w-7xl mx-auto px-6 grid lg:grid-cols-2 gap-12 items-center">
    <div className="reveal silhouette-stage"><img src={silhouette.url} alt={t.product.imgAlt} width={1536} height={1024} loading="lazy" className="w-full"/></div>
    <div className="reveal"><p className="eyebrow text-gold">{t.product.eyebrow}</p><h2 className="section-title text-cream text-balance">{t.product.title}</h2><p className="mt-5 font-display italic text-2xl text-gold">{t.product.subtitle}</p><p className="mt-5 leading-relaxed text-cream/80">{t.product.desc}</p><p className="mt-5 text-xs uppercase tracking-[0.25em] text-gold">{t.product.status}</p>
    <Button asChild variant="secondary" className="mt-7 h-auto min-h-11 whitespace-normal py-3"><a href="#contacto">{t.product.cta}<ArrowUpRight/></a></Button></div>
  </div></section>;
}
