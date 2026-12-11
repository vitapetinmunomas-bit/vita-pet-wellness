import { Texture } from "@/components/Texture";
import garden from "@/assets/ziwa/vinculo_perro_gato.webp.asset.json";
import { useI18n } from "@/lib/i18n";
export function Benefits() {
  const { t } = useI18n();
  return <section id="ciencia" className="has-texture py-20 sm:py-24 bg-background"><Texture variant="c"/><div className="max-w-7xl mx-auto px-6"><div className="grid lg:grid-cols-2 gap-12 items-center"><div className="reveal"><p className="eyebrow">{t.wellbeing.eyebrow}</p><h2 className="section-title text-balance">{t.wellbeing.title}</h2><p className="mt-5 leading-relaxed text-muted-foreground">{t.wellbeing.sub}</p><p className="mt-4 leading-relaxed text-muted-foreground">{t.wellbeing.sub2}</p></div><img src={garden.url} alt={t.wellbeing.imgAlt} width={1536} height={1024} loading="lazy" className="w-full reveal"/></div></div></section>;
}
