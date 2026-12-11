import { Texture } from "@/components/Texture";
import { useI18n } from "@/lib/i18n";
export function Mushrooms() {
  const { t } = useI18n();
  return <section id="hongos" className="has-texture py-24 sm:py-32 bg-cream"><Texture variant="a"/>
    <div className="max-w-3xl mx-auto px-6 text-center reveal"><p className="eyebrow">{t.ingredients.eyebrow}</p><h2 className="section-title text-balance">{t.ingredients.title}</h2>
      <div className="mx-auto mt-8 h-px w-24 bg-gold" aria-hidden/>
      <p className="mt-8 text-lg leading-relaxed text-muted-foreground">{t.ingredients.p1}</p>
      <p className="mt-5 leading-relaxed text-muted-foreground">{t.ingredients.p2}</p>
      <p className="mt-8 font-display italic text-2xl text-forest">{t.ingredients.p3}</p>
    </div>
  </section>;
}
