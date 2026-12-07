import { Texture } from "@/components/Texture";
import hero from "@/assets/ziwa/hero_perro_gato_frasco.webp.asset.json";
import { ArrowDown, ArrowUpRight } from "lucide-react";
import { useI18n } from "@/lib/i18n";
import { Button } from "@/components/ui/button";
export function Hero() {
  const { t } = useI18n();
  return <section id="inicio" className="ziwa-hero relative overflow-hidden">
    <img src={hero.url} alt={t.hero.imgAlt} width={1536} height={1024} fetchPriority="high" className="hero-photo absolute inset-0 h-full w-full object-cover"/>
    <div className="hero-wash absolute inset-0 pointer-events-none" aria-hidden/><Texture variant="a"/>
    <div className="relative z-10 max-w-7xl mx-auto px-6 pt-9 sm:pt-12 text-center">
      <p className="text-[10px] sm:text-xs uppercase text-foreground">{t.hero.eyebrow}</p>
      <h1 className="font-display text-6xl sm:text-7xl lg:text-8xl font-semibold mt-2 text-forest">ZIWA PETS</h1>
      <p className="font-display text-2xl sm:text-3xl mt-1 text-foreground">{t.hero.titleA} <span className="italic">{t.hero.titleB}</span></p>
      <p className="max-w-xl mx-auto mt-3 text-xs sm:text-sm text-foreground leading-relaxed">{t.hero.sub}</p>
      <div className="mt-5 flex flex-col sm:flex-row justify-center items-center gap-2 sm:gap-4"><Button asChild className="h-auto min-h-11 py-3 whitespace-normal max-w-full"><a href="#contacto">{t.hero.ctaNotify}<ArrowUpRight/></a></Button><Button asChild variant="link" className="text-foreground"><a href="#hongos">{t.hero.ctaMore}<ArrowDown/></a></Button></div>
    </div>
    <p className="absolute bottom-5 left-6 z-10 bg-background/95 px-3 py-2 text-xs text-foreground border-l-2 border-primary">{t.hero.status}</p>
  </section>;
}
