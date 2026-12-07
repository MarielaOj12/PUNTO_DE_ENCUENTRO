# Plan de verificación funcional, visual y multimedia

**Preparación:** importar la BD, iniciar Apache/MariaDB, arrancar Angular, crear un administrador. Pruebas pendientes de ejecutar por el equipo en el entorno real del restaurante.

| ID | Prueba | Procedimiento | Resultado esperado |
|---|---|---|---|
| P01 | BD conectada | Abrir la ruta `health`. | Respuesta JSON 200, `db=connected`. |
| P02 | Portada | Abrir `/`. | Hero, emblemas y destacados sin error de consola. |
| P03 | Catálogo por categoría | Abrir `/menu`; pulsar «Tradición criolla». | Solo aparecen platos de esa categoría. |
| P04 | Buscador | Buscar `charque`. | El catálogo se reduce a coincidencias. |
| P05 | Orden | Cambiar «Ordenar por nombre». | Lista en orden alfabético. |
| P06 | Favoritos | Marcar corazón, recargar y usar filtro Favoritos. | Persiste selección local. |
| P07 | Detalle | Abrir plato. | Modal con título, descripción y precio/consulta. |
| P08 | Accesibilidad | Usar tabulador y Enter, y ajustar preferencias de movimiento. | Navegación posible; sin animaciones forzadas. |
| P09 | Audio | Activar sonido y pulsar descripción. | Sonido y/o lectura cuando el navegador lo permite. |
| P10 | QR | Pulsar «Generar QR» y descargar. | QR PNG con URL hacia `/menu`. |
| P11 | QR móvil | Acceder desde la IP LAN en la misma Wi‑Fi. | Abre la carta en un dispositivo distinto. |
| P12 | Sesión | Entrar con clave válida. | Panel accesible. |
| P13 | Sesión inválida | Probar una contraseña equivocada. | Mensaje de error sin autenticación. |
| P14 | Protección | Intentar `POST admin/products` sin sesión. | HTTP 401. |
| P15 | Alta de plato | Crear un plato, con categoría válida, y publicarlo. | Registro persistido y visible tras actualizar. |
| P16 | Precio | Cambiar precio de un plato y guardar. | Se muestra Bs X.XX en carta. |
| P17 | Visibilidad | Desactivar un plato. | No se muestra al público, pero permanece en panel. |
| P18 | Integridad | Intentar borrar categoría con platos. | Error de integridad sin borrado. |
| P19 | Promoción | Activar una tarjeta con vigencia actual. | Aparece en portada. |
| P20 | Vigencia | Crear promo con fecha pasada de finalización. | No aparece en portada. |
| P21 | Multimedia | Subir JPG/WebP y abrir URL creada. | Imagen guardada, sin archivo PHP ejecutable. |
| P22 | Identidad | Cambiar textos, guardar y actualizar portada. | Sitio refleja modificaciones. |
| P23 | Sesión cerrada | Cerrar sesión e intentar volver al panel. | Solicita login. |
| P24 | Responsividad | Revisar 375px, 768px, 1440px. | No hay pérdida de contenido ni desbordamientos. |

## Pruebas de usuario propuestas (del informe)

Se recomienda realizar una navegación observada con clientes para comprobar localización de platos y precios, acceso desde QR, claridad y facilidad de uso. Con el administrador evaluar los tiempos para cambiar un precio o fotografía antes y después. **No se incluyen métricas de satisfacción inventadas**: estas pruebas deben ejecutarse con usuarios reales.

## Verificaciones automáticas de código

- Sintaxis PHP: `php -l archivo.php` en cada archivo PHP.
- Sintaxis TypeScript: `npm install && npm run build` en un entorno Node compatible.
- Integridad SQL: importar el script desde phpMyAdmin, sin errores.
- API: `python tools/verificar_api.py` (se ejecuta con el servidor local iniciado).
