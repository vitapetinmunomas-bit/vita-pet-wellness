import { Texture } from "@/components/Texture";
import garden from "@/assets/ziwa/perro_gato_cesped.webp.asset.json";
import bowl from "@/assets/ziwa/frasco_plato.webp.asset.json";
import { useI18n } from "@/lib/i18n";
export function Benefits() {
  const { t } = useI18n();
  return <section id="ciencia" className="has-texture py-20 sm:py-24 bg-background"><Texture variant="c"/><div className="max-w-7xl mx-auto px-6"><div className="grid lg:grid-cols-2 gap-12 items-center"><div className="reveal"><p className="eyebrow">{t.wellbeing.eyebrow}</p><h2 className="section-title">{t.wellbeing.title}</h2><p className="mt-5 leading-relaxed text-muted-foreground">{t.wellbeing.sub}</p></div><img src={garden.url} alt={t.wellbeing.imgAlt} width={1536} height={1024} loading="lazy" className="w-full reveal"/></div><div className="grid lg:grid-cols-2 gap-12 items-center mt-16"><img src={bowl.url} alt={t.wellbeing.useAlt} width={1536} height={1024} loading="lazy" className="w-full reveal"/><div className="reveal"><h3 className="font-display text-4xl">{t.wellbeing.useTitle}</h3><p className="mt-5 leading-relaxed text-muted-foreground">{t.wellbeing.useText}</p></div></div></div></section>;
}
