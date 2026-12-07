import { Texture } from "@/components/Texture";
import team from "@/assets/ziwa/equipo_mascotas.webp.asset.json";
import { useI18n } from "@/lib/i18n";
export function AboutUs() {
  const { t } = useI18n();
  return <section id="nosotros" className="has-texture bg-cream py-20 sm:py-24"><Texture variant="e"/><div className="max-w-7xl mx-auto px-6 grid lg:grid-cols-2 items-center gap-12"><img src={team.url} alt={t.about.imgAlt} width={1536} height={1024} loading="lazy" className="w-full reveal"/><div className="reveal"><p className="eyebrow">{t.about.eyebrow}</p><h2 className="section-title">{t.about.title}</h2><p className="mt-5 leading-relaxed text-muted-foreground">{t.about.text}</p></div></div></section>;
}
