# NERO Commerce · Cierre profesional 1.7.1

## Objetivo
Publicar exclusivamente la versión Showcase educativa y preservar la implementación privada Full Stack. Presupuesto propio previsto: USD 0; no activar servicios o complementos pagos. No se promete que un proveedor mantenga sus cuotas o condiciones.

## Evidencia de revisión (copia de auditoría, 19-12-2026)
| Área | Resultado |
| --- | --- |
| Pruebas Node de catálogo, motor de demostración, políticas de seguridad y componentes | 44/44 aprobadas |
| Pruebas unitarias API seleccionadas (ocho archivos) | 30/30 aprobadas |
| TypeScript frontend | Sin errores |
| Activos WebP de products/core | 11 archivos, 573,1 KiB en conjunto (no equivale al peso de una visita) |
| Diseño | Usuario confirmó la animación tras la corrección 1.7.1 |
| Build productivo | Bloqueado en copia de auditoría por dependencias incompletas de Next.js; pendiente en equipo local |
| Git: historial, credenciales y archivos reales | Pendiente en equipo del propietario; revisión limitada de archivos actuales disponible |
| Lighthouse, pruebas móviles y HTTP del sitio publicado | Pendientes; no hay métricas de rendimiento verificadas |
| QA integral API, base de datos y hosting | No se ejecutó nuevamente durante este cierre; no se certifica seguridad de producción |

## Paso A · Verificación local (Windows, PowerShell)
Detener servidores. Desde la raíz del repositorio:
```powershell
node scripts/signature-preflight.mjs
```
Si hay FAIL/REVIEW o archivos de texto omitidos, revisar antes de publicar. La revisión no escanea el historial Git, binarios ni todos los formatos posibles; no enviar contenido de .env al chat. Mantener repositorio privado hasta completar revisión del historial. No usar git push --force.

Luego:
```powershell
$env:NEXT_PUBLIC_NERO_SHOWCASE="1"
$env:NEXT_PUBLIC_NERO_EXTERNAL_SANDBOX="0"
npm run build -w @nero-commerce/web
```
Esperar compilación exitosa; si falla, corregir el error antes de subir los archivos. No ejecutar scripts de publicación automática de versiones previas.
Para comprobar el build, con los servidores anteriores detenidos:
```powershell
npm run start -w @nero-commerce/web
```
Abrir http://localhost:3100. En otra terminal:
```powershell
(Invoke-RestMethod http://localhost:3100/api/catalog).products.Count
curl.exe -s -o NUL -w "%{http_code}" http://localhost:3100/api/account/auth/me
```
Esperado: 7 productos y HTTP 404 en la cuenta HTTP (la sesión demo opera localmente).

## Paso B · Lista de aceptación visual y funcional
- [ ] Vista desktop y móvil (320, 360, 390 y 768 px): sin scroll horizontal, texto recortado o controles inaccesibles.
- [ ] Catálogo: siete productos, búsqueda, filtros y páginas de detalle.
- [ ] Visitante: añadir producto, cambiar cantidad, eliminar, cupón NERO10, reserva.
- [ ] Pago: aprobación de tres segundos, recibo, omisión y reducción de movimiento; rechazo y pendiente resolubles; no hay checkout externo.
- [ ] Cuenta: historial después de recarga; biblioteca con muestra ZIP pública tras pagar un producto digital.
- [ ] Administración demo: solo estados sintéticos locales; no acceso a infraestructura real.
- [ ] Teclado y foco visible; revisar mensajes de consola (sin advertencia de claves duplicadas).
- [ ] Medir Lighthouse en modo móvil con build productivo; registrar resultados reales, no asumir puntuación.

## Paso C · GitHub
Ejecutar y compartir solo salida sin secretos:
```powershell
git status --short
git branch --show-current
git remote -v
```
Si el remoto tiene tokens incrustados, redactarlos antes de compartir. Revisar nombres del índice y archivos no rastreados; no añadir .env, bases, respaldos ni dependencias. Confirmar la rama y remoto real antes de commit/push. El preflight no los modifica. Conservar la rama publicada anterior hasta que el nuevo despliegue pase la aceptación.

## Paso D · Vercel
Después de verificar GitHub, configurar exclusivamente Showcase para el proyecto de Next.js (directorio apps/web dentro del monorepo), antes de desplegar:
- NEXT_PUBLIC_NERO_SHOWCASE=1
- NEXT_PUBLIC_NERO_EXTERNAL_SANDBOX=0

No requiere API externa, Docker, PostgreSQL remoto, Redis remoto ni Mercado Pago. No introducir credenciales de pago en el proyecto público. Revisar que el despliegue pertenezca al commit correcto; volver a probar rutas, HTTPS, consola, vista móvil y una compra simulada. Confirmar en el panel las cuotas y términos aplicables antes de activar servicios nuevos; mantener previsión USD 0.

## Paso E · Portfolio profesional
En Julio Augusto Braganza mostrar NERO Commerce como caso de estudio dentro del proyecto NERO, diferenciando funciones Full Stack privadas de la simulación pública. Incluir arquitectura, decisiones, seguridad del modo demo, cobertura de pruebas (alcance y fecha), URL final comprobada y repositorio solo si está revisado y apto para hacerse público. El sitio comercial de NERO Project mantendrá su identidad de estudio digital, separado de la marca personal.
