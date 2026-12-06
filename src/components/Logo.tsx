import logo from "@/assets/ziwa/logo_ziwapets.png.asset.json";
export function Logo({ className = "", variant = "light" }: { className?: string; variant?: "dark" | "light" }) {
  return <img src={logo.url} width={600} height={246} alt="ZIWA PETS" className={`w-36 sm:w-44 h-auto object-contain ${variant === "dark" ? "brand-on-dark" : ""} ${className}`} />;
}
