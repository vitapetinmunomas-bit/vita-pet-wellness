# Rebranding VitaPet/Nour → ZIWA PETS y preparación de ziwapets.cl

## Decisiones confirmadas
- Marca: ZIWA PETS (razón social ZIWA PETS SpA en avisos legales). Producto "Inmuno", 160 g, frasco.
- Fórmula: Melena de León, Reishi, Shiitake, Cola de Pavo + colágeno + astaxantina. Sin Cordyceps, Creatina ni liofilización.
- Doypack oculto hasta tener su foto con la marca nueva.
- Producto en preparación: sin precio, sin "comprar". Botones pasan a "Quiero ser avisado del lanzamiento".
- Correo: ziwapets@gmail.com en todos los enlaces y formularios.
- Quiénes somos: sin nombres ni historia inventados. Texto breve y genérico sobre la misión de la marca junto a la foto del equipo con sus mascotas, listo para reemplazar cuando entregues la historia real.

## Cambios visibles
1. Encabezado: logo ZIWA PETS centrado (tipografía Cormorant), menú a los lados, selector de idioma ES/EN conservado.
2. Portada: foto del perro y el gato con el frasco (sin cambios de imagen ni etiqueta). Texto de nutrición funcional para perros y gatos.
3. Ingredientes: foto flatlay con los 6 ingredientes; tarjetas de los 4 hongos + colágeno + astaxantina con nombre científico y descripción prudente, separando qué se ha estudiado en personas, perros, gatos o laboratorio, sin dosis ni promesas de curar.
4. Producto: fotos del frasco con etiqueta nueva (frasco con hongos y frasco con plato), ficha 160 g, sin precio.
5. Quiénes somos (nueva): foto del equipo con el perro y el gato.
6. Sección de bienestar: foto del perro y el gato en el césped.
7. Contacto: tres caminos — tutores (aviso de lanzamiento), empresas y distribuidores — todos por correo a ziwapets@gmail.com.
8. Pie de página: logo, correo, © ZIWA PETS SpA. Instagram @vitapetbio se quita hasta que indiques la cuenta nueva.
9. Paleta ajustada a las fotos nuevas: crema/beige, verde oliva del logo, ámbar del frasco, texto carbón.

## SEO
- Título, descripción, H1/H2, textos alternativos y Open Graph con términos: suplementos para perros y gatos, hongos funcionales para mascotas, nutrición funcional, Chile.
- Datos estructurados Organization + Product (sin precio ni disponibilidad).
- robots.txt, sitemap y favicon a partir del logo.
- La URL canónica usa por ahora la dirección actual; se cambia a https://ziwapets.cl solo cuando el dominio esté conectado y lo autorices.

## Migración de dominio (no se ejecuta sin tu autorización)
- El sitio se aloja en Lovable. Conexión de ziwapets.cl desde Configuración → Dominios, con los registros DNS que Lovable entregue (no se inventan valores). Requiere plan de pago.
- ziwapets.cl como principal; www.ziwapets.cl redirige al principal.
- vitapetbio.cl sigue funcionando hasta validar el nuevo; luego redirección 301 conservando rutas y parámetros, desde el proveedor donde esté alojado vitapetbio.cl.
- Pasos posteriores: SSL, Search Console (nueva propiedad + cambio de dirección), envío del sitemap.

## Detalles técnicos
- Imágenes subidas a CDN con lovable-assets (pointers .asset.json); logo recortado sin fondo para encabezado y favicon (public/favicon.png).
- Edita: i18n.tsx (copia ES/EN, STORAGE_KEY → "ziwapets.lang"), links.ts (MAILTO_NOTIFY, MAILTO_BUSINESS, MAILTO_CONTACT), Logo, Navbar, Footer, Hero, Mushrooms, Product (sin selector doypack), Pricing → bloque de lanzamiento sin precio, Contact, routes/index.tsx y __root.tsx (head, JSON-LD), README (Vercel marcado como legado).
- Nueva sección AboutUs.tsx. Se eliminan assets antiguos de Nour/VitaPet ya no usados.
- Imágenes fuera de portada con loading="lazy" y dimensiones fijas.
- Validación: búsqueda global de "vitapet"/"nour", typecheck, capturas en móvil y escritorio.
- Informe final con archivos cambiados, pendientes y riesgos. No se publica.
