import { Texture } from "@/components/Texture";
import { Leaf, Microscope, Heart, Check } from "lucide-react";
import { useI18n } from "@/lib/i18n";
const icons = [Leaf, Microscope, Heart, Check];
export function Process() {
  const { t } = useI18n();
  return <section id="proceso" className="has-texture py-20 sm:py-24 bg-forest text-cream"><Texture variant="b" dark/><div className="max-w-7xl mx-auto px-6"><p className="eyebrow text-gold">{t.approach.eyebrow}</p><h2 className="section-title text-cream">{t.approach.titleA}<br/><span className="italic">{t.approach.titleB}</span></h2><p className="text-cream/75 mt-4">{t.approach.sub}</p><ol className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8 mt-12">{t.approach.steps.map((step,i) => {const Icon = icons[i] ?? Leaf; return <li key={step.t} className="reveal border-t border-cream/25 pt-6"><Icon className="text-gold w-6 h-6"/><h3 className="font-display text-2xl mt-5">{step.t}</h3><p className="text-sm text-cream/75 leading-relaxed mt-3">{step.d}</p></li>;})}</ol></div></section>;
}
