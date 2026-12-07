import { Texture } from "@/components/Texture";
import flatlay from "@/assets/ziwa/ingredientes_flatlay.webp.asset.json";
import { useI18n } from "@/lib/i18n";
const names = ["Hericium erinaceus", "Ganoderma lucidum", "Lentinula edodes", "Trametes versicolor", "", ""];
export function Mushrooms() {
  const { t } = useI18n();
  return <section id="hongos" className="has-texture py-20 sm:py-24 bg-cream"><Texture variant="a"/>
    <div className="max-w-7xl mx-auto px-6"><div className="max-w-3xl reveal"><p className="eyebrow">{t.ingredients.eyebrow}</p><h2 className="section-title">{t.ingredients.title}</h2><p className="mt-4 text-muted-foreground leading-relaxed">{t.ingredients.sub}</p></div>
      <div className="grid lg:grid-cols-2 mt-10 gap-10 items-start"><img src={flatlay.url} alt={t.ingredients.flatlayAlt} width={1536} height={1024} loading="lazy" className="w-full object-contain reveal"/>
        <div className="grid sm:grid-cols-2 gap-x-7 gap-y-6">{t.ingredients.list.map((item, i) => <article key={item.name} className="border-t border-primary/25 pt-4 reveal"><div className="flex items-center gap-3"><span className="text-xs text-primary">0{i+1}</span><h3 className="font-display text-2xl">{item.name}</h3></div>{names[i] && <p className="text-xs italic text-primary mt-1">{names[i]}</p>}<p className="text-sm mt-3 text-muted-foreground leading-relaxed">{item.desc}</p></article>)}</div>
      </div>
      <div className="reveal border-t border-border mt-12 pt-6 max-w-4xl"><h3 className="font-display text-2xl">{t.ingredients.evidenceLabel}</h3><p className="text-sm text-muted-foreground leading-relaxed mt-3">{t.ingredients.evidence}</p></div>
    </div>
  </section>;
}
