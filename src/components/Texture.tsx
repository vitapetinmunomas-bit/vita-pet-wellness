type Variant = "a" | "b" | "c" | "d" | "e" | "f";
/** Recurring brand texture: slow gold particles + mycelium lines, varied per section. */
export function Texture({ variant, dark = false }: { variant: Variant; dark?: boolean }) {
  return <div className={`texture texture-${variant}${dark ? " texture-dark" : ""}`} aria-hidden><div className="mycelium"/><div className="gold-particles"/></div>;
}
