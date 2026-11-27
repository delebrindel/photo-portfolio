# Photo Portfolio

Sitio de portafolio fotográfico de Cristóbal Torres (https://photo.ctorres.lat), construido con Astro 7 en modo estático. El contenido vive en archivos YAML y las fotos se sirven desde un bucket de Cloudflare R2.

## Requisitos

- Node.js `>=22.23.4`
- Acceso al bucket de R2 (solo para subir fotos)

## Instalación

```sh
npm install
cp .env.example .env   # completar credenciales de R2
```

## Comandos

| Comando | Acción |
| :--- | :--- |
| `npm run dev` | Servidor de desarrollo en `localhost:4321` |
| `npm run build` | Genera el sitio estático en `dist/` |
| `npm run preview` | Sirve `dist/` localmente para revisar el build |
| `npm run photos:optimize -- ...` | Genera variantes WebP y las sube a R2 |

## Estructura

```text
content/
├── site.yaml                      # Nombre, bio, redes, URL base de fotos, foto destacada
└── collections/
    └── <coleccion>/
        ├── collection.yaml        # Título, descripción, portada, orden
        └── <galeria>/
            └── gallery.yaml       # Título, descripción, portada, orden, lista de fotos
src/
├── pages/                         # index, about, /[collection], /[collection]/[gallery]
├── components/                    # Hero, MasonryGrid, Lightbox, Nav, Footer, ...
├── layouts/Base.astro
└── lib/                           # content.ts (carga YAML), photos.ts (URLs de R2), types.ts
scripts/
└── optimize-photos.ts             # Script de optimización y subida
```

## Agregar una galería

1. Preparar las fotos originales (JPG, JPEG, PNG, TIFF o WebP) en una carpeta. Los nombres de archivo deben ser únicos dentro de la galería, porque las claves en R2 usan el nombre sin extensión.

2. Revisar primero con `--dry-run`:

   ```sh
   npm run photos:optimize -- --collection danza --gallery mi-galeria --input "C:/ruta/a/fotos" --dry-run
   ```

3. Subir las variantes a R2:

   ```sh
   npm run photos:optimize -- --collection danza --gallery mi-galeria --input "C:/ruta/a/fotos"
   ```

   El script imprime al final las líneas `- file:` para copiar en `gallery.yaml`.

4. Crear `content/collections/<coleccion>/<mi-galeria>/gallery.yaml`:

   ```yaml
   title: "Mi Galería"
   # el slug es el nombre de la carpeta; el campo `slug` del YAML no se usa
   description: "Descripción corta"
   cover: "IMG_0001.jpg"   # debe existir en photos
   order: 2                # orden dentro de la colección (menor primero)
   photos:
     - file: "IMG_0001.jpg"
     - file: "IMG_0002.jpg"
   ```

5. Cada carpeta de colección necesita `collection.yaml` y cada carpeta de galería necesita `gallery.yaml`. El slug de la colección y de la galería es el nombre de su carpeta.

6. Verificar con `npm run build` y revisar la página con `npm run dev`.

## Variantes en R2

Cada foto se genera en tres anchos, sin ampliar si la original es más chica:

| Variante | Ancho | Clave en R2 |
| :--- | :--- | :--- |
| `thumb` | 400 px | `<coleccion>/<galeria>/thumb/<nombre>.webp` |
| `medium` | 1200 px | `<coleccion>/<galeria>/medium/<nombre>.webp` |
| `full` | 2400 px | `<coleccion>/<galeria>/full/<nombre>.webp` |

Las URLs públicas usan `photosBaseUrl` de `content/site.yaml`.

## Variables de entorno

Definidas en `.env` (no se versiona):

| Variable | Uso |
| :--- | :--- |
| `R2_ENDPOINT` | Endpoint S3 de la cuenta de Cloudflare R2 |
| `R2_ACCESS_KEY_ID` | Clave de acceso de R2 |
| `R2_SECRET_ACCESS_KEY` | Clave secreta de R2 |
| `R2_BUCKET_NAME` | Bucket de destino (por defecto `photos`) |

Las credenciales solo se necesitan para la subida; `dev` y `build` no las usan.
