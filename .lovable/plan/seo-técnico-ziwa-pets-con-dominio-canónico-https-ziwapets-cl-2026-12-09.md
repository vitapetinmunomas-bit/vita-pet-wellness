# SEO técnico ZIWA PETS con dominio canónico https://ziwapets.cl

## Situación actual (verificada)
- Única página pública indexable: la portada `/`. El sitio es de una sola página con secciones (#hongos, #producto, #nosotros, #contacto), que no son URLs separadas.
- El dominio usado en canonical, og:url, imágenes Open Graph, JSON-LD y sitemap es https://ziwapets.lovable.app (definido en un solo lugar).
- robots.txt permite todo, pero apunta a https://ziwapets.lovable.app/sitemap.xml.
- No hay etiquetas noindex en el sitio.
- Idioma declarado: `es` (no `es-CL`).
- JSON-LD: Organization y Product; falta WebSite.
- Aviso: ziwapets.cl todavía no está conectado a este proyecto en Lovable. El dominio principal registrado hoy es ziwapets.lovable.app.

## Cambios
1. Dominio canónico: cambiar el origen público a https://ziwapets.cl. Así canonical, og:url, og:image, twitter:image, JSON-LD y sitemap usan ziwapets.cl de una sola vez.
2. sitemap.xml: lista solo `https://ziwapets.cl/` (la única página real). Sin fecha de modificación inventada.
3. robots.txt: `User-agent: *`, `Allow: /`, `Sitemap: https://ziwapets.cl/sitemap.xml`.
4. Canonical: `https://ziwapets.cl/` en la portada. Ninguna en la plantilla general, para evitar duplicados.
5. Limpieza de referencias antiguas: quitar el correo y la marca Vitapet del README. No quedan otras referencias públicas a Lovable ni a Vitapet.
6. noindex: confirmar que no existe ninguno y no agregar ninguno.
7. Títulos y descripciones:
   - Título: "ZIWA PETS · Suplementos funcionales para perros y gatos en Chile".
   - Descripción: ZIWA PETS Inmuno, 4 hongos funcionales, colágeno y astaxantina, frasco de 160 g, en preparación en Chile. Sin beneficios clínicos ni disponibilidad.
   - Añadir `og:locale` es_CL y `og:site_name` ZIWA PETS.
8. Idioma: `<html lang="es-CL">`. Si el visitante cambia a inglés, el atributo pasa a `en`.
9. JSON-LD:
   - Organization: name, legalName ZIWA PETS SpA, url, email servicioalclienteziwapets@gmail.com y logo.
   - WebSite: name, url, inLanguage es-CL y publisher → Organization.
   - Se mantiene Product sin precio ni disponibilidad.
   - No se añaden redes sociales, dirección, teléfono ni certificaciones.
10. Verificación: pedir /sitemap.xml y /robots.txt al servidor y confirmar HTTP 200, el tipo de contenido correcto y que todas las URLs son ziwapets.cl. Revisar también el HTML de la portada: canonical, lang, ausencia de noindex y JSON-LD válido. Luego, informe detallado.

No se toca el diseño, las imágenes, las funciones, el DNS ni Vercel. No se publica.

## Riesgo a considerar
Mientras ziwapets.cl no apunte a este sitio, Google verá canonical y sitemap hacia un dominio que no sirve esta página. Google Search Console debe verificarse sobre ziwapets.cl una vez conectado. Los cambios llegan al sitio en vivo solo al publicar.

## Detalles técnicos
- `src/lib/product.ts`: `PUBLIC_ORIGIN = "https://ziwapets.cl"`.
- `src/test/product.test.js`: actualizar la prueba del dominio a ziwapets.cl y ejecutarla.
- `public/robots.txt`: actualizar la directiva Sitemap.
- `src/routes/__root.tsx`: lang `es-CL`, og:site_name y og:locale.
- `src/lib/i18n.tsx`: sincronizar `document.documentElement.lang` con el idioma elegido (es-CL / en).
- `src/routes/index.tsx`: título y descripción, más WebSite y logo en el `@graph`.
- `README.md`: quitar las referencias a Vitapet.
- AGENTS.md: registrar que el origen público canónico es ziwapets.cl.
