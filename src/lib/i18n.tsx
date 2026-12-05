import {
  createContext,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";

export type Lang = "es" | "en";

export const translations = {
  es: {
    nav: {
      home: "Inicio",
      ingredients: "Ingredientes",
      product: "Producto",
      about: "Quiénes somos",
      approach: "Enfoque",
      contact: "Contacto",
      notify: "Avísame",
      notifyLong: "Quiero ser avisado",
    },
    hero: {
      eyebrow: "Nutrición funcional para perros y gatos · Chile",
      titleA: "Bienestar diario,",
      titleB: "con ciencia y naturaleza",
      sub: "ZIWA PETS Inmuno es un suplemento alimenticio para perros y gatos con cuatro hongos funcionales, colágeno y astaxantina.",
      status: "En preparación · Frasco 160 g",
      ctaNotify: "Quiero ser avisado del lanzamiento",
      ctaMore: "Conocer los ingredientes",
      imgAlt: "Golden retriever y gato atigrado comiendo junto al frasco de ZIWA PETS Inmuno",
    },
    pillars: {
      eyebrow: "Por qué ZIWA PETS",
      title: "Nutrición funcional, con responsabilidad",
      sub: "Una marca chilena enfocada en suplementos para perros y gatos, basada en ingredientes seleccionados y en una lectura honesta de la investigación disponible.",
      items: [
        { t: "Ingredientes seleccionados", d: "Cuatro hongos funcionales, colágeno y astaxantina en una sola fórmula." },
        { t: "Ciencia, sin exagerar", d: "Comunicamos qué se ha estudiado y en quién: personas, perros, gatos o laboratorio." },
        { t: "Pensado para su rutina", d: "Un polvo que se mezcla con su comida habitual." },
        { t: "Bienestar compartido", d: "Acompañar a quienes nos acompañan, con transparencia y cariño." },
      ],
    },
    ingredients: {
      eyebrow: "Seis ingredientes · una fórmula",
      title: "Ingredientes de ZIWA PETS Inmuno",
      sub: "Cuatro hongos funcionales —Melena de León, Reishi, Shiitake y Cola de Pavo— junto a colágeno y astaxantina.",
      flatlayAlt: "Frasco de ZIWA PETS Inmuno rodeado de shiitake, reishi, melena de león, cola de pavo, astaxantina y colágeno",
      evidenceLabel: "Sobre la evidencia",
      evidence: "La mayor parte de la investigación sobre estos ingredientes proviene de estudios en personas y en modelos experimentales (laboratorio y animales de investigación). La evidencia específica en perros y gatos es más limitada, y los resultados en personas no se trasladan automáticamente a las mascotas. ZIWA PETS Inmuno es un suplemento alimenticio: no reemplaza la alimentación ni la consulta veterinaria.",
      list: [
        { name: "Melena de León", desc: "Hongo de aspecto característico, estudiado principalmente en personas y modelos experimentales por sus compuestos bioactivos." },
        { name: "Reishi", desc: "Hongo de uso tradicional en Asia, investigado por sus polisacáridos y triterpenos, sobre todo en estudios de laboratorio y en personas." },
        { name: "Shiitake", desc: "Hongo comestible conocido por su contenido de beta-glucanos, estudiado principalmente en personas y modelos experimentales." },
        { name: "Cola de Pavo", desc: "Hongo investigado por sus polisacáridos; la mayoría de los estudios se han realizado en personas y en laboratorio." },
        { name: "Colágeno", desc: "Proteína estructural presente en piel, articulaciones y tejidos conectivos, incorporada como ingrediente complementario." },
        { name: "Astaxantina", desc: "Pigmento natural de la familia de los carotenoides, conocido por su actividad antioxidante en estudios experimentales." },
      ],
    },
    approach: {
      eyebrow: "Nuestro enfoque",
      titleA: "Ciencia y naturaleza,",
      titleB: "con transparencia",
      sub: "Así entendemos la nutrición funcional para mascotas.",
      steps: [
        { t: "Ingredientes seleccionados", d: "Elegimos cada ingrediente por su papel en la fórmula." },
        { t: "Lectura responsable de la ciencia", d: "Diferenciamos la evidencia en personas, perros, gatos y modelos experimentales." },
        { t: "Comunicación honesta", d: "Sin promesas de curación ni beneficios que no estén respaldados." },
        { t: "Validación antes del lanzamiento", d: "El producto se encuentra en preparación antes de su comercialización." },
      ],
    },
    wellbeing: {
      eyebrow: "Bienestar",
      title: "Vitalidad y conexión con quienes queremos",
      sub: "Creemos en una vida activa y cercana junto a nuestras mascotas. ZIWA PETS nace para acompañar ese vínculo cada día.",
      imgAlt: "Golden retriever y gato atigrado descansando en el césped junto al frasco de ZIWA PETS",
      useTitle: "Un gesto simple",
      useText: "Polvo que se mezcla con la comida habitual de tu perro o gato. Las indicaciones de uso se informarán en la etiqueta al momento del lanzamiento.",
      useAlt: "Plato con alimento y polvo ZIWA PETS junto al frasco abierto",
    },
    product: {
      eyebrow: "El producto",
      title: "ZIWA PETS Inmuno",
      desc: "Suplemento alimenticio de 4 hongos, colágeno y astaxantina para mascotas. Polvo en frasco de 160 g.",
      status: "En preparación",
      imgAlt: "Frasco de ZIWA PETS Inmuno de 160 g rodeado de hongos funcionales",
      specs: [
        ["Contenido neto", "160 g"],
        ["Presentación", "Frasco"],
        ["Fórmula", "4 hongos + colágeno + astaxantina"],
        ["Para", "Perros y gatos"],
      ],
      cta: "Quiero ser avisado del lanzamiento",
      note: "El producto aún no está a la venta. Déjanos tu correo y te avisamos cuando esté disponible.",
    },
    about: {
      eyebrow: "Quiénes somos",
      title: "Una marca chilena hecha por amantes de los animales",
      text: "ZIWA PETS nace en Chile de la convicción de que la nutrición funcional puede contribuir al bienestar de perros y gatos. Unimos ingredientes seleccionados, investigación científica y un profundo cariño por los animales que comparten nuestra vida.",
      imgAlt: "Equipo de ZIWA PETS sentado en el césped junto a un golden retriever, un gato atigrado y el frasco del producto",
    },
    launch: {
      eyebrow: "Lanzamiento",
      title: "ZIWA PETS Inmuno está en preparación",
      sub: "Estamos preparando el lanzamiento en Chile. Sé de los primeros en saber cuándo estará disponible.",
      cta: "Quiero ser avisado",
    },
    contact: {
      eyebrow: "Contacto",
      titleA: "Conversemos",
      titleB: "sobre ZIWA PETS",
      sub: "Elige el motivo de tu mensaje y te responderemos por correo.",
      paths: [
        { t: "Tutores", d: "Recibe un aviso cuando lancemos ZIWA PETS Inmuno.", cta: "Quiero ser avisado" },
        { t: "Empresas", d: "Clínicas veterinarias, tiendas y alianzas comerciales.", cta: "Contacto comercial" },
        { t: "Distribuidores", d: "Solicita información para distribuir ZIWA PETS.", cta: "Solicitar información" },
      ],
      name: "Nombre",
      namePh: "Tu nombre",
      email: "Email",
      emailPh: "tu@email.cl",
      message: "Mensaje",
      messagePh: "Cuéntanos de tu mascota o tu empresa…",
      send: "Enviar mensaje",
      sent: "Se abrió tu correo para enviar el mensaje",
      reply: "Tu mensaje se envía desde tu aplicación de correo.",
    },
    footer: {
      tagline: "Nutrición funcional para perros y gatos. Ciencia y naturaleza, con transparencia.",
      madeWith: "Hecho en Chile 🇨🇱",
      rights: "Todos los derechos reservados.",
    },
    misc: {
      langLabel: "Idioma",
    },
  },
  en: {
    nav: {
      home: "Home",
      ingredients: "Ingredients",
      product: "Product",
      about: "About us",
      approach: "Approach",
      contact: "Contact",
      notify: "Notify me",
      notifyLong: "Get notified",
    },
    hero: {
      eyebrow: "Functional nutrition for dogs and cats · Chile",
      titleA: "Everyday wellbeing,",
      titleB: "with science and nature",
      sub: "ZIWA PETS Inmuno is a food supplement for dogs and cats with four functional mushrooms, collagen and astaxanthin.",
      status: "Coming soon · 160 g jar",
      ctaNotify: "Notify me at launch",
      ctaMore: "See the ingredients",
      imgAlt: "Golden retriever and tabby cat eating next to the ZIWA PETS Inmuno jar",
    },
    pillars: {
      eyebrow: "Why ZIWA PETS",
      title: "Functional nutrition, responsibly",
      sub: "A Chilean brand focused on supplements for dogs and cats, built on selected ingredients and an honest reading of the available research.",
      items: [
        { t: "Selected ingredients", d: "Four functional mushrooms, collagen and astaxanthin in one formula." },
        { t: "Science, no hype", d: "We say what has been studied and in whom: people, dogs, cats or the lab." },
        { t: "Made for their routine", d: "A powder that mixes into their usual food." },
        { t: "Shared wellbeing", d: "Caring for those who care for us, with transparency and love." },
      ],
    },
    ingredients: {
      eyebrow: "Six ingredients · one formula",
      title: "ZIWA PETS Inmuno ingredients",
      sub: "Four functional mushrooms — Lion's Mane, Reishi, Shiitake and Turkey Tail — together with collagen and astaxanthin.",
      flatlayAlt: "ZIWA PETS Inmuno jar surrounded by shiitake, reishi, lion's mane, turkey tail, astaxanthin and collagen",
      evidenceLabel: "About the evidence",
      evidence: "Most research on these ingredients comes from studies in people and experimental models (lab and research animals). Specific evidence in dogs and cats is more limited, and results in people do not automatically apply to pets. ZIWA PETS Inmuno is a food supplement: it does not replace a balanced diet or veterinary care.",
      list: [
        { name: "Lion's Mane", desc: "A distinctive mushroom, studied mainly in people and experimental models for its bioactive compounds." },
        { name: "Reishi", desc: "A mushroom with traditional use in Asia, researched for its polysaccharides and triterpenes, mostly in lab studies and in people." },
        { name: "Shiitake", desc: "An edible mushroom known for its beta-glucan content, studied mainly in people and experimental models." },
        { name: "Turkey Tail", desc: "A mushroom researched for its polysaccharides; most studies have been done in people and in the lab." },
        { name: "Collagen", desc: "A structural protein found in skin, joints and connective tissue, included as a complementary ingredient." },
        { name: "Astaxanthin", desc: "A natural carotenoid pigment, known for its antioxidant activity in experimental studies." },
      ],
    },
    approach: {
      eyebrow: "Our approach",
      titleA: "Science and nature,",
      titleB: "with transparency",
      sub: "How we understand functional nutrition for pets.",
      steps: [
        { t: "Selected ingredients", d: "Each ingredient is chosen for its role in the formula." },
        { t: "Responsible reading of science", d: "We separate evidence in people, dogs, cats and experimental models." },
        { t: "Honest communication", d: "No promises of cures or benefits that are not supported." },
        { t: "Validation before launch", d: "The product is being prepared before going on sale." },
      ],
    },
    wellbeing: {
      eyebrow: "Wellbeing",
      title: "Vitality and connection with those we love",
      sub: "We believe in an active, close life with our pets. ZIWA PETS was born to support that bond every day.",
      imgAlt: "Golden retriever and tabby cat resting on the grass next to the ZIWA PETS jar",
      useTitle: "One simple gesture",
      useText: "A powder that mixes into your dog's or cat's usual food. Directions for use will be on the label at launch.",
      useAlt: "Bowl of food with ZIWA PETS powder next to the open jar",
    },
    product: {
      eyebrow: "The product",
      title: "ZIWA PETS Inmuno",
      desc: "Food supplement with 4 mushrooms, collagen and astaxanthin for pets. Powder in a 160 g jar.",
      status: "Coming soon",
      imgAlt: "160 g ZIWA PETS Inmuno jar surrounded by functional mushrooms",
      specs: [
        ["Net weight", "160 g"],
        ["Presentation", "Jar"],
        ["Formula", "4 mushrooms + collagen + astaxanthin"],
        ["For", "Dogs and cats"],
      ],
      cta: "Notify me at launch",
      note: "The product is not on sale yet. Leave us your email and we'll let you know when it's available.",
    },
    about: {
      eyebrow: "About us",
      title: "A Chilean brand made by animal lovers",
      text: "ZIWA PETS was born in Chile from the belief that functional nutrition can contribute to the wellbeing of dogs and cats. We bring together selected ingredients, scientific research and a deep love for the animals who share our lives.",
      imgAlt: "ZIWA PETS team sitting on the grass with a golden retriever, a tabby cat and the product jar",
    },
    launch: {
      eyebrow: "Launch",
      title: "ZIWA PETS Inmuno is coming soon",
      sub: "We're preparing the launch in Chile. Be among the first to know when it's available.",
      cta: "Notify me",
    },
    contact: {
      eyebrow: "Contact",
      titleA: "Let's talk",
      titleB: "about ZIWA PETS",
      sub: "Pick the reason for your message and we'll reply by email.",
      paths: [
        { t: "Pet parents", d: "Get notified when ZIWA PETS Inmuno launches.", cta: "Notify me" },
        { t: "Businesses", d: "Vet clinics, stores and commercial partnerships.", cta: "Business contact" },
        { t: "Distributors", d: "Request information to distribute ZIWA PETS.", cta: "Request information" },
      ],
      name: "Name",
      namePh: "Your name",
      email: "Email",
      emailPh: "you@email.com",
      message: "Message",
      messagePh: "Tell us about your pet or your business…",
      send: "Send message",
      sent: "Your email app opened to send the message",
      reply: "Your message is sent from your email app.",
    },
    footer: {
      tagline: "Functional nutrition for dogs and cats. Science and nature, with transparency.",
      madeWith: "Made in Chile 🇨🇱",
      rights: "All rights reserved.",
    },
    misc: {
      langLabel: "Language",
    },
  },
};

export type Dict = (typeof translations)["es"];

type Ctx = {
  lang: Lang;
  setLang: (l: Lang) => void;
  t: Dict;
};

const I18nContext = createContext<Ctx | null>(null);

const STORAGE_KEY = "ziwapets.lang";

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [lang, setLangState] = useState<Lang>("es");

  useEffect(() => {
    try {
      const stored = window.localStorage.getItem(STORAGE_KEY) as Lang | null;
      if (stored === "es" || stored === "en") {
        setLangState(stored);
      } else if (typeof navigator !== "undefined" && navigator.language?.startsWith("en")) {
        setLangState("en");
      }
    } catch {
      /* ignore */
    }
  }, []);

  useEffect(() => {
    if (typeof document !== "undefined") {
      document.documentElement.lang = lang;
    }
  }, [lang]);

  const value = useMemo<Ctx>(
    () => ({
      lang,
      setLang: (l: Lang) => {
        setLangState(l);
        try {
          window.localStorage.setItem(STORAGE_KEY, l);
        } catch {
          /* ignore */
        }
      },
      t: translations[lang],
    }),
    [lang]
  );

  return <I18nContext.Provider value={value}>{children}</I18nContext.Provider>;
}

export function useI18n() {
  const ctx = useContext(I18nContext);
  if (!ctx) throw new Error("useI18n must be used within LanguageProvider");
  return ctx;
}
