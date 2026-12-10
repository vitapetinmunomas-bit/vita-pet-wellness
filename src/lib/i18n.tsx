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
    nav: { home: "Inicio", ingredients: "Concepto", product: "Próximamente", about: "Quiénes somos", approach: "Enfoque", contact: "Contacto", notify: "Quiero saber más", notifyLong: "Sé parte de lo que viene" },
    hero: {
      eyebrow: "ZIWA PETS · Nutrición funcional animal · Chile",
      title: "Una nueva forma de cuidar a quienes amas.",
      sub: "Estamos desarrollando una nueva propuesta de nutrición funcional para perros y gatos, donde la naturaleza y la ciencia se encuentran para explorar nuevas posibilidades de bienestar animal.",
      status: "Próximamente en Chile.",
      ctaNotify: "Sé parte de lo que viene",
      ctaMore: "Descubrir más",
      imgAlt: "Golden retriever y gato atigrado comiendo en sus platos, en una cocina cálida",
    },
    pillars: {
      eyebrow: "Por qué ZIWA PETS",
      title: "Innovación en bienestar animal",
      sub: "Una marca chilena de nutrición para mascotas que está tomando forma con calma, cuidado y una mirada responsable sobre la ciencia.",
      items: [
        { t: "Naturaleza", d: "Inspiración en lo que la naturaleza ofrece, mirada con respeto." },
        { t: "Ciencia responsable", d: "Investigación leída con prudencia, sin exagerar ni prometer." },
        { t: "Cuidado en cada detalle", d: "Cada paso se está desarrollando sin apuro." },
        { t: "Vínculo", d: "Pensado para acompañar a perros y gatos junto a sus familias." },
      ],
    },
    ingredients: {
      eyebrow: "Nuestro origen",
      title: "Donde la naturaleza se encuentra con la ciencia.",
      p1: "Cada gran innovación comienza con una pregunta. La nuestra nació del deseo de explorar nuevas posibilidades para el bienestar de quienes nos acompañan incondicionalmente.",
      p2: "Estamos trabajando en una propuesta que reúne investigación, naturaleza y una visión diferente de la nutrición animal.",
      p3: "Muy pronto descubrirás lo que estamos preparando.",
    },
    approach: {
      eyebrow: "Nuestro enfoque",
      titleA: "Ciencia y naturaleza,",
      titleB: "con transparencia",
      sub: "Así entendemos la nutrición funcional para mascotas.",
      steps: [
        { t: "Investigación", d: "Partimos de lo que la ciencia conoce, y de lo que aún no." },
        { t: "Lectura responsable", d: "Diferenciamos la evidencia en personas, perros, gatos y modelos experimentales." },
        { t: "Comunicación honesta", d: "Sin promesas de curación ni beneficios que no estén respaldados." },
        { t: "Paciencia", d: "Nada sale antes de estar listo." },
      ],
    },
    wellbeing: {
      eyebrow: "Bienestar animal",
      title: "Ellos nos acompañan en cada etapa. Nosotros queremos acompañarlos en las suyas.",
      sub: "Están en los primeros pasos de la mañana, en la vuelta a casa y en los silencios de cada día. Crecen con nosotros, cambian con nosotros y nos enseñan a cuidar.",
      sub2: "ZIWA PETS nace de ese vínculo: el deseo de devolverles un poco de todo lo que nos entregan.",
      imgAlt: "Golden retriever y gato atigrado descansando juntos en el césped",
    },
    product: {
      eyebrow: "Próximamente",
      title: "Algo extraordinario está por llegar.",
      subtitle: "Una nueva manera de entender el bienestar animal está tomando forma.",
      desc: "Cada detalle está siendo cuidadosamente desarrollado. Porque quienes nos entregan tanto merecen que sigamos buscando nuevas formas de cuidarlos.",
      status: "Próximamente.",
      imgAlt: "Silueta desenfocada e iluminada en tonos dorados",
      cta: "Sé parte de lo que viene",
    },
    about: {
      eyebrow: "Quiénes somos",
      title: "Una marca chilena hecha por amantes de los animales",
      text: "ZIWA PETS es una marca chilena dedicada a la nutrición funcional para perros y gatos. Nos mueve el bienestar animal y una comunicación cercana, transparente y responsable.",
      imgAlt: "Equipo de ZIWA PETS sentado en el césped junto a un golden retriever y un gato atigrado",
    },
    launch: {
      eyebrow: "Prelanzamiento",
      title: "Próximamente en Chile",
      sub: "Sé de los primeros en conocer lo que estamos preparando.",
      cta: "Sé parte de lo que viene",
    },
    contact: {
      eyebrow: "Contacto",
      title: "Lo mejor está por venir.",
      sub: "Estamos preparando algo especial para quienes comparten nuestra pasión por el bienestar animal. Si quieres conocer nuestras novedades o formar parte de esta nueva etapa, nos encantará saber de ti.",
      paths: [
        { t: "Tutores", d: "Recibe nuestras novedades antes que nadie.", cta: "Quiero saber más" },
        { t: "Empresas", d: "Clínicas veterinarias, tiendas y alianzas.", cta: "Quiero saber más" },
        { t: "Distribuidores", d: "Conversemos sobre esta nueva etapa.", cta: "Quiero saber más" },
      ],
      name: "Nombre", namePh: "Tu nombre", email: "Email", emailPh: "tu@email.cl",
      message: "Mensaje", messagePh: "Cuéntanos de tu mascota o tu empresa…",
      send: "Quiero saber más",
      sent: "Se abrió tu correo para enviar el mensaje",
      reply: "Tu mensaje se envía desde tu aplicación de correo.",
    },
    footer: { tagline: "Nutrición funcional para perros y gatos. Próximamente en Chile.", madeWith: "Innovación en bienestar animal · Chile", rights: "Todos los derechos reservados." },
    misc: { langLabel: "Idioma" },
  },
  en: {
    nav: { home: "Home", ingredients: "Concept", product: "Coming soon", about: "About us", approach: "Approach", contact: "Contact", notify: "Tell me more", notifyLong: "Be part of what's next" },
    hero: {
      eyebrow: "ZIWA PETS · Functional animal nutrition · Chile",
      title: "A new way to care for those you love.",
      sub: "We are developing a new functional nutrition proposal for dogs and cats, where nature and science meet to explore new possibilities for animal wellbeing.",
      status: "Coming soon in Chile.",
      ctaNotify: "Be part of what's next",
      ctaMore: "Discover more",
      imgAlt: "Golden retriever and tabby cat eating from their bowls in a warm kitchen",
    },
    pillars: {
      eyebrow: "Why ZIWA PETS",
      title: "Innovation in animal wellbeing",
      sub: "A Chilean pet nutrition brand taking shape with patience, care and a responsible view of science.",
      items: [
        { t: "Nature", d: "Inspired by what nature offers, approached with respect." },
        { t: "Responsible science", d: "Research read with care, without hype or promises." },
        { t: "Care in every detail", d: "Every step is being developed unhurriedly." },
        { t: "Bond", d: "Made to accompany dogs and cats and their families." },
      ],
    },
    ingredients: {
      eyebrow: "Our origin",
      title: "Where nature meets science.",
      p1: "Every great innovation starts with a question. Ours was born from the wish to explore new possibilities for the wellbeing of those who stand by us unconditionally.",
      p2: "We are working on a proposal that brings together research, nature and a different vision of animal nutrition.",
      p3: "Very soon you'll discover what we're preparing.",
    },
    approach: {
      eyebrow: "Our approach",
      titleA: "Science and nature,",
      titleB: "with transparency",
      sub: "How we understand functional nutrition for pets.",
      steps: [
        { t: "Research", d: "We start from what science knows, and what it doesn't yet." },
        { t: "Responsible reading", d: "We separate evidence in people, dogs, cats and experimental models." },
        { t: "Honest communication", d: "No promises of cures or benefits that are not supported." },
        { t: "Patience", d: "Nothing comes out before it's ready." },
      ],
    },
    wellbeing: {
      eyebrow: "Animal wellbeing",
      title: "They stand by us at every stage. We want to stand by them in theirs.",
      sub: "They are there for the first steps of the morning, the walk back home and the quiet moments of every day. They grow with us, change with us and teach us to care.",
      sub2: "ZIWA PETS is born from that bond: the wish to give back a little of everything they give us.",
      imgAlt: "Golden retriever and tabby cat resting together on the grass",
    },
    product: {
      eyebrow: "Coming soon",
      title: "Something extraordinary is on its way.",
      subtitle: "A new way of understanding animal wellbeing is taking shape.",
      desc: "Every detail is being carefully developed. Because those who give us so much deserve that we keep looking for new ways to care for them.",
      status: "Coming soon.",
      imgAlt: "Blurred silhouette lit in golden tones",
      cta: "Be part of what's next",
    },
    about: {
      eyebrow: "About us",
      title: "A Chilean brand made by animal lovers",
      text: "ZIWA PETS is a Chilean brand dedicated to functional nutrition for dogs and cats. We are driven by animal wellbeing and by clear, transparent and responsible communication.",
      imgAlt: "ZIWA PETS team sitting on the grass with a golden retriever and a tabby cat",
    },
    launch: {
      eyebrow: "Pre-launch",
      title: "Coming soon in Chile",
      sub: "Be among the first to discover what we're preparing.",
      cta: "Be part of what's next",
    },
    contact: {
      eyebrow: "Contact",
      title: "The best is yet to come.",
      sub: "We're preparing something special for those who share our passion for animal wellbeing. If you'd like to hear our news or be part of this new stage, we'd love to hear from you.",
      paths: [
        { t: "Pet parents", d: "Get our news before anyone else.", cta: "Tell me more" },
        { t: "Businesses", d: "Vet clinics, stores and partnerships.", cta: "Tell me more" },
        { t: "Distributors", d: "Let's talk about this new stage.", cta: "Tell me more" },
      ],
      name: "Name", namePh: "Your name", email: "Email", emailPh: "you@email.com",
      message: "Message", messagePh: "Tell us about your pet or your business…",
      send: "Tell me more",
      sent: "Your email app opened to send the message",
      reply: "Your message is sent from your email app.",
    },
    footer: { tagline: "Functional nutrition for dogs and cats. Coming soon in Chile.", madeWith: "Innovation in animal wellbeing · Chile", rights: "All rights reserved." },
    misc: { langLabel: "Language" },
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

      }
    } catch {
      /* ignore */
    }
  }, []);

  useEffect(() => {
    if (typeof document !== "undefined") {
      document.documentElement.lang = lang === "es" ? "es-CL" : "en";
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
