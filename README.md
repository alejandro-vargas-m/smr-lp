# Landing page — Super Materiales Regiomontanos

Sitio estático hecho con [Astro](https://astro.build). Dominio final: **https://supermaterialesregiomontanos.com** (en la raíz).

- **Producción:** hosting normal de GoDaddy (cPanel / Apache). No usa Node.js en el servidor.
- **Pruebas (QA):** https://smr-lp.vercel.app — se publica solo con cada push a `main` y Google no lo indexa (`vercel.json`).

## Comandos

| Comando           | Qué hace                                            |
| :---------------- | :-------------------------------------------------- |
| `npm install`     | Instala dependencias                                |
| `npm run dev`     | Servidor local en `localhost:4321`                  |
| `npm run build`   | Genera el sitio final en `dist/`                    |
| `npm run preview` | Sirve `dist/` en local para revisarlo antes de subir |

## Publicar en GoDaddy

1. `npm run build`.
2. En cPanel → **Administrador de archivos** → `public_html`, sube **el contenido** de `dist/` (no la carpeta `dist` en sí). También sirve FTP.
   - Incluye `.htaccess`: es un archivo oculto. En el Administrador de archivos activa *Configuración → Mostrar archivos ocultos* para verlo.
   - Al actualizar, reemplaza los archivos existentes. Si se borró o renombró una imagen, borra también la vieja del servidor.
3. Prueba en el dominio:
   - Abre la página con `http://` y con `www.`: las dos deben terminar en `https://supermaterialesregiomontanos.com/`.
   - Envía el formulario: debe llegar el lead a Conversia, abrirse WhatsApp con el mensaje y cargar `/gracias/`.
   - Revisa que aparezca el chatbot de Conversia (el dominio debe estar dado de alta en Conversia).

### Qué hace `public/.htaccess`

- Redirige todo a `https://` y sin `www` (la URL canónica).
- Comprime HTML, CSS, JS y SVG.
- Caché del navegador: HTML siempre se revisa; imágenes 1 semana; fuentes 1 año.
  Las imágenes no llevan huella en el nombre, así que si se reemplaza una foto con el **mismo nombre**,
  quien ya visitó la página puede ver la anterior hasta por una semana. Para que se vea al momento, usa un nombre nuevo.
- Bloquea el listado de carpetas y agrega encabezados de seguridad básicos.

## Formulario

No hay backend: el navegador del visitante envía el lead directo a la API de Conversia
(`CONVERSIA_LEADS_URL` en `src/consts.ts`) y abre WhatsApp con el mensaje armado. Por eso funciona en cualquier hosting estático.
Antispam: campo oculto, tiempo mínimo de 3 s y rechazo de enlaces (en `src/pages/index.astro`).

## Imágenes

Las fotos de producto y del hero son provisionales, generadas con Gemini: ver `public/img/temp/CREDITOS.md`
y los prompts en `docs/prompts-imagenes-gemini.md`.
