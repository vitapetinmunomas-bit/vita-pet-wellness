# Cambio de correo de contacto a servicioalclienteziwapets@gmail.com

## Cambios visibles
- Todos los botones de contacto (tutores, empresas, distribuidores), el formulario, el pie de página y la ficha para buscadores usarán servicioalclienteziwapets@gmail.com.
- El mensaje de respaldo del formulario ("si no se abrió, escribe a…") muestra el nuevo correo en español e inglés.

## Detalles técnicos
- src/lib/product.ts: contactEmail → "servicioalclienteziwapets@gmail.com" (los enlaces mailto y el JSON-LD lo leen de aquí).
- src/components/sections/Contact.tsx: reemplazar el correo escrito a mano por product.contactEmail.
- src/test/product.test.js: actualizar la prueba al nuevo correo y ejecutarla.
- Búsqueda final de "ziwapets@gmail.com" para confirmar que no quedan restos.
