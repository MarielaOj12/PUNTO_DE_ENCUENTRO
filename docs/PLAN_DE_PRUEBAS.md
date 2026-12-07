# Plan de pruebas de aceptación

| Prueba | Procedimiento | Resultado esperado | Estado |
|---|---|---|---|
| 1 | `node --check backend/src/app.js` | Sin errores de sintaxis | Verificado |
| 2 | `node --test backend/tests/*.test.js` | Reglas de chatbot correctas | 4/4 verificadas |
| 3 | `ngc -p frontend/tsconfig.app.json --noEmit` | Tipado y plantillas sin errores | Verificado |
| 4 | Importar `backend/sql/database.sql` | 7 tablas y registros demo | Pendiente en Windows |
| 5 | GET `/api/health` | `ok:true` | Pendiente en Windows |
| 6 | GET `/api/bootstrap` | Contenido desde la BD | Pendiente en Windows |
| 7 | Login de administrador | Acceso al panel | Pendiente en Windows |
| 8 | CRUD de plato nuevo | Crear/editar/borrar correctamente | Pendiente en Windows |
| 9 | POST `/api/media/upload` | URL de imagen auténtica | Pendiente en Windows |
| 10 | GET `/api/chat/status` | Modelo instalado | Pendiente en Windows |
| 11 | Chat «¿Cuánto cuesta el charque?» | Respuesta con precio referencial | Pendiente en Windows |
| 12 | Chat «Resuelve una integral» | Rechazo fuera de contexto | Pendiente en Windows |
| 13 | Apagar Ollama y preguntar | Error explícito, sin respuesta inventada | Pendiente en Windows |
| 14 | Grabar demostración real | MP4 con frontend, backend, DB e IA | Pendiente en Windows |
