# Estado de verificación técnica al generar el paquete

**Revisiones realizadas sin acceso al entorno Windows del usuario:**

- Sintaxis `php -l` pasada en los 10 archivos PHP del backend.
- Todos los archivos TypeScript procesados por el parser/transpilador TypeScript sin errores de sintaxis.
- Referencias relativas de módulos TypeScript verificadas: no hay importaciones locales faltantes.
- Configuraciones JSON de Angular y npm comprobadas.
- Archivo SQL revisado estructuralmente: siete tablas, claves foráneas y datos de demostración.
- El MP4 local se generó y pasó `ffprobe`: H.264 de 5 segundos con póster JPEG.
- Archivo ZIP validado por CRC y completitud de rutas.

**Pruebas todavía necesarias en tu equipo:**

- Ejecutar `npm.cmd install && npm.cmd run build` con Node 24.15+. Este entorno no pudo acceder al registro npm, por lo que **no se pudo verificar una compilación Angular real**.
- Para instalación nueva importar `database.sql`; para la instalación existente ejecutar **ACTUALIZAR_INSTALACION_EXISTENTE.sql**, con respaldo previo, y `tools/verificar_api.py` contra XAMPP.
- Verificar login, cambios CRUD, carga de fotografías, enlace y escaneo QR, comportamiento responsivo en navegador, audio y video.
- Confirmar precios, fotografías y promociones oficiales con el negocio antes de publicación.

El sitio incluye un fallback funcional de consulta pública con datos de referencia cuando la API no responde, pero ese fallback **no sustituye** la validación con MariaDB ni habilita un administrador ficticio.
