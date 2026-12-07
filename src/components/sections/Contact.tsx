import { product } from "@/lib/product";
import { Texture } from "@/components/Texture";
import { Mail, ArrowUpRight, Send } from "lucide-react";
import { useState } from "react";
import { useI18n } from "@/lib/i18n";
import { CONTACT_EMAIL, MAILTO_CONTACT, MAILTO_NOTIFY, MAILTO_BUSINESS, MAILTO_DISTRIBUTOR, mailto } from "@/lib/links";
import { Button } from "@/components/ui/button";
const paths = [MAILTO_NOTIFY, MAILTO_BUSINESS, MAILTO_DISTRIBUTOR];
export function Contact() {
  const { t, lang } = useI18n();
  const [prepared, setPrepared] = useState(false);
  return <section id="contacto" className="has-texture py-20 sm:py-24 bg-background"><Texture variant="b"/><div className="max-w-7xl mx-auto px-6"><p className="eyebrow">{t.contact.eyebrow}</p><h2 className="section-title">{t.contact.titleA}<br/><span className="italic">{t.contact.titleB}</span></h2><p className="text-muted-foreground mt-5">{t.contact.sub}</p>
    <div className="grid md:grid-cols-3 gap-8 mt-10">{t.contact.paths.map((path,i) => <article key={path.t} className="border-t border-border pt-5"><h3 className="font-display text-3xl">{path.t}</h3><p className="text-sm text-muted-foreground mt-3 leading-relaxed">{path.d}</p><Button asChild variant="link" className="px-0 mt-3"><a href={paths[i]}>{path.cta}<ArrowUpRight/></a></Button></article>)}</div>
    <div className="mt-14 grid md:grid-cols-2 gap-10 border-t border-border pt-10"><div><Button asChild variant="link" className="px-0 text-base"><a href={MAILTO_CONTACT}><Mail/>{CONTACT_EMAIL}</a></Button></div>
    <form onSubmit={e => {e.preventDefault(); const data = new FormData(e.currentTarget); const name = String(data.get("name") ?? ""); const email = String(data.get("email") ?? ""); const message = String(data.get("message") ?? ""); window.location.href = mailto(lang === "es" ? "Contacto ZIWA PETS" : "ZIWA PETS enquiry", `${name}\n${email}\n\n${message}`); setPrepared(true);}} className="grid gap-5">
      <label className="text-sm">{t.contact.name}<input name="name" autoComplete="name" required maxLength={100} placeholder={t.contact.namePh} className="contact-input"/></label>
      <label className="text-sm">{t.contact.email}<input name="email" autoComplete="email" type="email" required maxLength={254} placeholder={t.contact.emailPh} className="contact-input"/></label>
      <label className="text-sm">{t.contact.message}<textarea name="message" required maxLength={2000} rows={4} placeholder={t.contact.messagePh} className="contact-input resize-y"/></label>
      <Button type="submit" className="min-h-11"><Send/>{t.contact.send}</Button><p role="status" className="text-xs text-muted-foreground leading-relaxed">{prepared ? (lang === "es" ? "Mensaje preparado. Completa el envío desde tu aplicación de correo; si no se abrió, escribe a " + product.contactEmail + "." : "Message prepared. Send it from your email app; if it did not open, email " + product.contactEmail + ".") : t.contact.reply}</p>
    </form></div>
  </div></section>;
}
