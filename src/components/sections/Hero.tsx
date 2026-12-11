import { Texture } from "@/components/Texture";
import hero from "@/assets/ziwa/prelanzamiento_perro_gato.webp.asset.json";
import { ArrowDown, ArrowUpRight } from "lucide-react";
import { useI18n } from "@/lib/i18n";
import { Button } from "@/components/ui/button";
export function Hero() {
  const { t } = useI18n();
  return <section id="inicio" className="ziwa-hero relative overflow-hidden">
    <img src={hero.url} alt={t.hero.imgAlt} width={1536} height={1024} fetchPriority="high" className="hero-photo absolute inset-0 h-full w-full object-cover"/>
    <div className="hero-wash absolute inset-0 pointer-events-none" aria-hidden/><Texture variant="a"/>
    <div className="relative z-10 max-w-4xl mx-auto px-6 pt-9 sm:pt-12 text-center">
      <p className="text-[10px] sm:text-xs uppercase tracking-[0.2em] text-foreground">{t.hero.eyebrow}</p>
      <h1 className="font-display text-4xl sm:text-6xl lg:text-7xl font-semibold mt-3 text-forest text-balance">{t.hero.title}</h1>
      <p className="max-w-2xl mx-auto mt-4 text-sm sm:text-base text-foreground leading-relaxed">{t.hero.sub}</p>
      <p className="font-display italic text-2xl mt-3 text-forest">{t.hero.status}</p>
      <div className="mt-5 flex flex-col sm:flex-row justify-center items-center gap-2 sm:gap-4"><Button asChild className="h-auto min-h-11 py-3 whitespace-normal max-w-full"><a href="#contacto">{t.hero.ctaNotify}<ArrowUpRight/></a></Button><Button asChild variant="link" className="text-foreground"><a href="#hongos">{t.hero.ctaMore}<ArrowDown/></a></Button></div>
    </div>
  </section>;
}
