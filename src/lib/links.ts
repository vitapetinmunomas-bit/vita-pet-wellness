import { product } from "./product";

export const CONTACT_EMAIL = product.contactEmail;

export function mailto(subject: string, body: string) {
  return (
    `mailto:${CONTACT_EMAIL}?subject=` +
    encodeURIComponent(subject) +
    "&body=" +
    encodeURIComponent(body)
  );
}

export const MAILTO_NOTIFY = mailto(
  "Quiero saber más de ZIWA PETS",
  "Hola, quiero recibir las novedades de ZIWA PETS.\n\nNombre: ___\nCiudad: ___\nMascota (perro / gato): ___\n"
);

export const MAILTO_BUSINESS = mailto(
  "Contacto comercial ZIWA PETS",
  "Hola, mi empresa quiere saber más de ZIWA PETS.\n\nEmpresa: ___\nNombre: ___\nTeléfono: ___\n"
);

export const MAILTO_DISTRIBUTOR = mailto(
  "Solicitud de información para distribuidores ZIWA PETS",
  "Hola, quiero información para distribuir ZIWA PETS.\n\nEmpresa: ___\nZona: ___\nNombre: ___\nTeléfono: ___\n"
);

export const MAILTO_CONTACT = `mailto:${CONTACT_EMAIL}`;
