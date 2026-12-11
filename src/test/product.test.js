import { test, expect } from "bun:test";
import { product, PUBLIC_ORIGIN } from "../lib/product.ts";
import { CONTACT_EMAIL, MAILTO_NOTIFY, MAILTO_BUSINESS, MAILTO_DISTRIBUTOR, MAILTO_CONTACT, mailto } from "../lib/links.ts";
test("prelanzamiento no permite comprar", () => { expect(product.stage).toBe("prelaunch"); expect(product.canPurchase).toBe(false); expect(product.price).toBeNull(); });
test("la fórmula confidencial no está en el contenido público", async () => {
  const { readFileSync, readdirSync, statSync } = await import("node:fs");
  const files = (d) => readdirSync(d).flatMap((f) => { const p = d + "/" + f; return statSync(p).isDirectory() ? files(p) : [p]; });
  const banned = /melena|le[oó]n|lion|reishi|ganoderma|shiitake|lentinula|cola de pavo|turkey|trametes|hericium|col[aá]geno|collagen|astaxant|inmuno|160 ?g|frasco|jar|hongo|mushroom/i;
  for (const f of [...files("src"), ...files("public")].filter((f) => !f.includes("/test/") && !f.endsWith(".png"))) expect([f, banned.test(readFileSync(f, "utf8"))]).toEqual([f, false]);
});
test("todos los contactos van a servicioalclienteziwapets@gmail.com", () => { expect(CONTACT_EMAIL).toBe("servicioalclienteziwapets@gmail.com"); for (const href of [MAILTO_NOTIFY, MAILTO_BUSINESS, MAILTO_DISTRIBUTOR, MAILTO_CONTACT]) expect(new URL(href).pathname).toBe("servicioalclienteziwapets@gmail.com"); });
test("dominio canónico oficial ziwapets.cl", () => expect(PUBLIC_ORIGIN).toBe("https://ziwapets.cl"));
test("mensaje conserva datos y caracteres", () => { const url = new URL(mailto("Consulta & interés", "Ana\nana@example.com\n¿Lanzamiento?")); expect(url.searchParams.get("subject")).toBe("Consulta & interés"); expect(url.searchParams.get("body")).toBe("Ana\nana@example.com\n¿Lanzamiento?"); });
