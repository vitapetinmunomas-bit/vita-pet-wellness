import { useState } from "react";
import { Menu, X, ArrowUpRight } from "lucide-react";
import { Logo } from "./Logo";
import { LanguageToggle } from "./LanguageToggle";
import { useI18n } from "@/lib/i18n";
import { Button } from "@/components/ui/button";
export function Navbar() {
  const { t, lang } = useI18n();
  const [open, setOpen] = useState(false);
  const links = [{ href: "#hongos", label: t.nav.ingredients }, { href: "#producto", label: t.nav.product }, { href: "#nosotros", label: t.nav.about }, { href: "#contacto", label: t.nav.contact }];
  return <header className="sticky top-0 z-50 bg-background/95 backdrop-blur-md border-b border-border">
    <nav aria-label={lang === "es" ? "Navegación principal" : "Main navigation"} className="max-w-7xl mx-auto px-5 lg:px-8 grid grid-cols-[1fr_auto_1fr] items-center h-24 gap-3">
      <div className="hidden xl:flex gap-6 text-xs">{links.slice(0,2).map(l => <Button asChild variant="link" className="px-0 text-foreground" key={l.href}><a href={l.href}>{l.label}</a></Button>)}</div>
      <div className="xl:hidden"><Button variant="ghost" size="icon" aria-expanded={open} aria-controls="mobile-navigation" aria-label={lang === "es" ? "Menú" : "Menu"} onClick={() => setOpen(!open)}>{open ? <X/> : <Menu/>}</Button></div>
      <a href="#inicio" aria-label="ZIWA PETS"><Logo/></a>
      <div className="flex justify-end gap-4 items-center"><div className="hidden xl:flex gap-5 text-xs">{links.slice(2).map(l => <Button asChild variant="link" className="px-0 text-foreground" key={l.href}><a href={l.href}>{l.label}</a></Button>)}</div><div className="hidden sm:block"><LanguageToggle variant="light"/></div></div>
    </nav>
    {open && <div id="mobile-navigation" className="xl:hidden border-t border-border px-6 py-5 bg-background"><div className="grid gap-2">{links.map(l => <Button asChild variant="ghost" className="justify-start" key={l.href}><a href={l.href} onClick={() => setOpen(false)}>{l.label}</a></Button>)}</div><div className="mt-4 flex items-center justify-between gap-3"><LanguageToggle variant="light"/><Button asChild><a href="#contacto" onClick={() => setOpen(false)}>{t.nav.notify}<ArrowUpRight/></a></Button></div></div>}
  </header>;
}
