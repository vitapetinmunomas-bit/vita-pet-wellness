import { Logo } from "./Logo";
import { LanguageToggle } from "./LanguageToggle";
import { useI18n } from "@/lib/i18n";
import { MAILTO_CONTACT, CONTACT_EMAIL } from "@/lib/links";
export function Footer() {
  const { t } = useI18n();
  return <footer className="bg-cream py-12 border-t border-border"><div className="max-w-7xl mx-auto px-6 grid md:grid-cols-3 gap-9"><div><Logo/><p className="mt-5 text-sm text-muted-foreground max-w-xs leading-relaxed">{t.footer.tagline}</p></div><nav className="grid gap-3 text-sm" aria-label="Footer"><a href="#hongos">{t.nav.ingredients}</a><a href="#producto">{t.nav.product}</a><a href="#nosotros">{t.nav.about}</a><a href="#contacto">{t.nav.contact}</a></nav><div><a href={MAILTO_CONTACT} className="text-sm text-primary">{CONTACT_EMAIL}</a><p className="mt-4 text-xs text-muted-foreground">{t.footer.madeWith}</p><div className="mt-5"><LanguageToggle variant="light"/></div></div></div><div className="max-w-7xl mx-auto px-6 mt-10 border-t border-border pt-6 text-xs text-muted-foreground">© {new Date().getFullYear()} ZIWA PETS SpA. {t.footer.rights}</div></footer>;
}
