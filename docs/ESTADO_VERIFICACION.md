# Estado de verificación técnica · versión 2.0

- **Realizado:** inspección del ZIP original, conservación de la UI Angular y multimedia, adaptación de API Node.js, desarrollo del chatbot y documentación.
- **Completado:** verificación sintáctica JavaScript con `node --check`.
- **Completado:** comprobación Angular con `ngc -p frontend/tsconfig.app.json --noEmit`.
- **Completado:** cuatro pruebas unitarias de reglas conversacionales con `node --test backend/tests/*.test.js`.
- **No completado aquí:** instalación real de dependencias Node para Express/MySQL, compilación de Angular (Node mínimo 24.15 y binarios Linux esbuild incompatibles con archivos Windows del proyecto original), pruebas de integración con MySQL y Gemma 3.
- **Pendiente en Windows:** ejecutar `INSTALAR_WINDOWS.bat`, importar SQL, probar flujos y grabar video.

Estas diferencias deben mantenerse explícitas al presentar el proyecto y no confundirse con pruebas de ejecución verificadas.
