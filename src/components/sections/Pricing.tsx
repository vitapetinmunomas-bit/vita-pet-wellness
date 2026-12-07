import { Texture } from "@/components/Texture";
import { ArrowUpRight } from "lucide-react";
import { useI18n } from "@/lib/i18n";
import { Button } from "@/components/ui/button";
export function Pricing() {
  const { t } = useI18n();
  return <section id="precio" className="has-texture py-16 bg-primary text-primary-foreground"><Texture variant="f" dark/><div className="max-w-7xl mx-auto px-6 grid md:grid-cols-[1fr_auto] gap-8 items-center"><div><p className="text-xs uppercase">{t.launch.eyebrow}</p><h2 className="font-display text-4xl mt-3">{t.launch.title}</h2><p className="mt-4 text-sm max-w-xl leading-relaxed">{t.launch.sub}</p></div><Button asChild variant="secondary" className="min-h-12"><a href="#contacto">{t.launch.cta}<ArrowUpRight/></a></Button></div></section>;
}
