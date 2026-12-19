# NERO PROJECT 2.1
Sitio estático bilingüe. Abrir index.html con Live Server o publicar en Vercel (Other, sin build).
Contacto: augustobraganza768@gmail.com, texto seleccionable sin formulario ni enlace. Cotizaciones por correo, sin planes ni precios publicados.
Animaciones de entrada, scroll, parallax y cursor complementario en escritorio; se respeta movimiento reducido. Portfolio conceptual, no clientes verificados. Se conservan los mockups SVG y recursos originales; no se incluyen fotografías nuevas generadas con IA.

## Versión final
Imágenes conceptuales generadas con IA en WebP; no son capturas de clientes. Textos ampliados en ES/EN. Correo visible, sin precios.

## 3.1
Tipografía editorial recuperada del original, monograma N en SVG (adaptación del concepto generado por IA) y correo más pequeño. El concepto PNG también está en img/.

### 3.3 Signature Edition
Imágenes de servicios ampliadas mediante Lanczos y enfoque moderado (no superresolución IA). Nuevo símbolo SVG cromado y musgo. Galería accesible, progreso de scroll, transiciones, introducción y efectos de puntero; se respeta movimiento reducido. Los efectos de puntero se limitan a dispositivos compatibles.

### 3.4
Transiciones de 480 ms, introducción de 1450 ms más fundido, imágenes de detalle limitadas a 680 × 440 CSS px, máscara lateral de portada y logo SVG con proporciones fijas. Imágenes remuestreadas desde 3.2 con Lanczos y nitidez; no es superresolución IA.

### 3.6
Introducción inicial de 2150 ms; navegación interna de 650 ms más salida de 220 ms. Favicon SVG y PNG con nombres nuevos. Imágenes remuestreadas desde el collage original, no resolución nativa nueva.

## 4.0 Liquid Metal
Fondo oscuro animado en CSS, compatible con movimiento reducido. Nueva sección de proyectos realizados con tarjetas conceptuales temporales. Para activar enlaces y vistas previas, completar las tres URLs HTTPS públicas en `projects.js`. La vista previa se carga a pedido; algunos servidores bloquean iframes, en cuyo caso se puede abrir el sitio con el enlace externo. Las tarjetas actuales no son capturas reales.

## 4.1 — Iridescent Metal Edition
Fondo cromado basado en la referencia proporcionada, animado mediante CSS; acentos tipográficos tornasolados y transición gradual de portada. Los enlaces de proyectos siguen pendientes.

## 4.2
Fondo cromado renovado, enlaces públicos y vistas en iframe bajo demanda. Si el sitio externo bloquea la vista, usar Visitar página.

## 4.3 — Black Titanium
Fondo geométrico reconstruido a partir de la referencia, animado con CSS. Portadas ilustrativas SVG estáticas y enlaces externos; sin iframes.

## 4.4 — Dark Liquid Chrome
Portadas de proyectos sustituidas por las imágenes aportadas, con proporciones originales y remuestreo moderado. Fondo nuevo de 1672 × 941 px, animación CSS de 8 s por tramo, degradado de portada conservado. No es simulación física ni superresolución de los logotipos.

## 5.0
Se retira la sección de proyectos destacados conceptuales y su enlace de navegación. Se mantienen los proyectos realizados y sus enlaces externos. Se amplía la sección Herramientas en español e inglés.

## Software Engineering Edition (7.0)

Featured Nero Business case study: `nero-business.html`. Includes bilingual project overview, architecture, validation and limitations. The preview is a conceptual illustration, not a screenshot.

## 7.1 — Nero Commerce integration

New bilingual Nero Commerce case study (`nero-commerce.html`), featured project alongside Nero Business and a related link on the online-store service page. The published [Vercel demo](https://nero-commerce.vercel.app/) uses synthetic browser-local data and simulated payments, independently of the original full-stack backend. Showcase 1.0 passed 17/17 automated tests and the Next.js production build. The case-study images are existing product artwork, not screenshots. No private source, credentials, environment configuration, CV or certification files have been changed.

Install the patch over the corresponding 7.0 site (the version with Nero Business). Open `index.html` with Live Server. The site remains static and requires no build or new environment variables.

## NERO Website Professional Edition 1.0

Parche acumulativo sobre Nero Website 7.1. La carpeta raíz del repositorio es la fuente activa. Se mantienen el fondo WebGL, el símbolo, la portada, la paleta, el CSS histórico y las interfaces bilingües. Las páginas antiguas no se eliminan; la portada las reorganiza en nueve casos de estudio y tres servicios. La copia antigua `neroProyect/` que venía en el ZIP no se modifica ni se publica con el nuevo build.

### Instalar y probar

1. Hacer una copia de seguridad del proyecto o comprobar que Git está limpio.
2. Extraer **el contenido del ZIP** encima de la carpeta raíz existente (la que tiene `index.html` y `.git`). Reemplazar archivos cuando corresponda. No borrar `.git`.
3. Desde PowerShell, con Node.js moderno:

```powershell
node --test tests/contact.test.mjs
node scripts/build.mjs
```

Para inspección visual, abrir la raíz con Live Server; el formulario no estará habilitado sin backend. El build genera `dist/`, sin código de servidor, secretos, documentación, tests ni la copia antigua.

### Publicar en Cloudflare Pages (plan gratuito de Workers)

El sitio promociona servicios; Vercel Hobby está reservado al uso personal no comercial. Cloudflare Pages/Workers Free es una opción de alojamiento inicial con funciones limitadas; revisar las condiciones y cuotas aplicables de la cuenta, sin activar planes pagos ni complementos. No se garantiza SLA ni disponibilidad de correo.

- Crear un proyecto **Pages** conectado a GitHub, repositorio Nero-Website, rama main.
- Framework preset: None. Root directory: raíz (vacío). Build command: `node scripts/build.mjs`. Build output directory: `dist`.
- Las Pages Functions de la raíz se empaquetan automáticamente. `_routes.json` limita las invocaciones a `/api/*`; la parte estática no requiere función.
- Confirmar la URL real `*.pages.dev` asignada. En Turnstile, crear un widget gratuito Managed y registrar el hostname público exacto. Si se usa dominio propio o preview, autorizar explícitamente cada hostname necesario, sin habilitar dominios ajenos.
- En Brevo, verificar un remitente válido conforme a su configuración actual; generar una clave API independiente para este sitio. No usar contraseña de Gmail. En Settings > Variables and Secrets del proyecto Pages, configurar las siguientes variables en producción (y solo si se desea, en preview):

| Variable | Valor | Tipo |
|---|---|---|
| CONTACT_TO | augustobraganza768@gmail.com | Configuración |
| CONTACT_FROM | Dirección remitente validada en Brevo | Configuración |
| BREVO_API_KEY | Clave de API de Brevo | Secret |
| TURNSTILE_SITE_KEY | Clave pública del widget | Configuración |
| TURNSTILE_SECRET_KEY | Clave privada del widget | Secret |

No pegues claves en el HTML, scripts, README, GitHub ni chats. Volver a desplegar tras configurar. Abrir el sitio, probar una consulta propia autorizada y comprobar la llegada a Gmail (también spam); responder para confirmar Reply-To. La API confirma aceptación del proveedor, no entrega garantizada. Si no se puede confirmar, el formulario mantiene el mensaje y muestra un error. No se envían copias automáticas a visitantes; no se crea base de datos de consultas. Brevo y Gmail sí procesan y almacenan los mensajes; Turnstile procesa verificación de seguridad. Revisar aviso de privacidad y conservación antes de promoción pública. Recomendado: habilitar una regla de límite de solicitudes al endpoint si el plan/dominio lo permite y vigilar las cuotas. No hay contador global de rate limiting propio; la protección implementada es verificación Turnstile individual, validación estricta, honeypot, origen, tamaño, destinatario fijo y cuotas de proveedor. No usar claves de prueba en producción.

### Verificación

- Pruebas de API con proveedores simulados (`node --test tests/contact.test.mjs`).
- La protección Turnstile se valida en servidor (hostname y acción contact), antes de contactar Brevo. El formulario no afirma éxito si el proveedor no acepta el envío.
- No se han enviado mensajes reales ni realizado un despliegue desde este parche.
- Catálogo final: seis proyectos. Las ilustraciones no son capturas reales; las funcionalidades externas no se certifican mediante este sitio.

Documentación oficial:
- https://developers.cloudflare.com/pages/get-started/git-integration/
- https://developers.cloudflare.com/pages/functions/get-started/
- https://developers.cloudflare.com/workers/platform/pricing/
- https://developers.cloudflare.com/cloudflare-challenges/challenge-types/turnstile/
- https://developers.brevo.com/docs/send-a-transactional-email
- https://vercel.com/docs/limits/fair-use-guidelines

## Professional Final 1.1
Eliminar de la raíz `unicode-studios.html`, `little-saints.html` y `puppilove.html` si existen. El build también excluye estas páginas. No se modifican los repositorios de los proyectos. Las credenciales y la prueba de correo real siguen pendientes.
