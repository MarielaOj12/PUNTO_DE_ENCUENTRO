# Calidad de fotografías y videos — Punto de Encuentro

Este proyecto utiliza las fotografías y videos aportados para el restaurante.

- Las 47 fotografías WebP del catálogo se reprocesaron en una copia de mayor tamaño de presentación, con contraste, enfoque y color moderados. Los recortes y platos no se alteraron.
- En `frontend/public/assets/pde/hero/` hay cinco fotografías ampliadas para los fondos de pantalla completa. El inicio Angular selecciona esas versiones sin afectar al resto de la carta.
- `ambiente-restaurante.mp4` tiene salida a 1920 × 1098; `charque-en-mesa.mp4` a 840 × 1960; y `sabores-en-video.mp4` a 840 × 1920. Se limpiaron ligeramente, ajustaron y codificaron con H.264 para la web, conservando la cadencia de los videos de origen.
- El video de introducción alternativo se reprocesó a 1920 × 1080. Se actualizaron los fotogramas de poster.
- El nombre y las rutas de los recursos anteriores se mantienen, por lo que no hace falta actualizar MariaDB.

**Importante:** esta es una optimización/reescala de archivos originales de baja resolución, NO una captura nativa en 4K/8K ni una restauración de detalles invisibles. Si el restaurante facilita originales HD, reemplazarlos será lo que más aumente la calidad.

## Actualizar la instalación

1. Realizar copia de seguridad de la carpeta y la base MariaDB.
2. Reemplazar el proyecto actual por este, conservando las fotos subidas por los administradores y los archivos de configuración personalizada.
3. Desde `frontend/` ejecutar `npm.cmd install` (si faltan dependencias) y `npm.cmd start`.
4. En Chrome recargar con `Ctrl + Shift + R`.

Se conserva el parche que oculta cabecera y pie públicos al visitar el administrador.
