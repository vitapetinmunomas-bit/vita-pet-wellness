import { Texture } from "@/components/Texture";
import jar from "@/assets/ziwa/frasco_hongos.webp.asset.json";
import { ArrowUpRight } from "lucide-react";
import { useI18n } from "@/lib/i18n";
import { Button } from "@/components/ui/button";
import { product } from "@/lib/product";
export function Product() {
  const { t } = useI18n();
  return <section id="producto" className="has-texture py-20 sm:py-24 bg-background"><Texture variant="d"/><div className="max-w-7xl mx-auto px-6 grid lg:grid-cols-2 gap-12 items-center">
    <div className="reveal"><img src={jar.url} alt={t.product.imgAlt} width={1536} height={1024} loading="lazy" className="w-full object-contain"/></div>
    <div className="reveal"><p className="eyebrow">{t.product.eyebrow}</p><h2 className="section-title">{product.name}</h2><p className="inline-block mt-4 text-xs uppercase text-primary border-b border-primary pb-1">{t.product.status}</p><p className="mt-5 leading-relaxed text-muted-foreground">{t.product.desc}</p>
    <dl className="mt-7 divide-y divide-border">{t.product.specs.map(([k,v],i) => <div key={k} className="grid grid-cols-[minmax(0,1fr)_minmax(0,1.3fr)] gap-4 py-4"><dt className="text-sm text-muted-foreground">{k}</dt><dd className="text-sm font-medium">{i === 0 ? `${product.netWeightGrams} g` : v}</dd></div>)}</dl>
    {!product.canPurchase && <Button asChild className="mt-6 h-auto min-h-11 whitespace-normal py-3"><a href="#contacto">{t.product.cta}<ArrowUpRight/></a></Button>}<p className="mt-3 text-xs text-muted-foreground leading-relaxed">{t.product.note}</p></div>
  </div></section>;
}
