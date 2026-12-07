# Grabación de video y entrega del proyecto en GitHub

## Video de demostración (3-5 minutos)

El video exigido debe demostrar **la ejecución real del aplicativo**. El archivo `frontend/public/assets/pde/video/Punto_de_Encuentro_Intro_4s.mp4` es un video de presentación del sitio, **no** una prueba de funcionamiento full-stack.

### Preparación

1. En XAMPP, inicia MySQL y confirma que existen las siete tablas de `punto_de_encuentro`.
2. En una terminal, comprueba `ollama list` y verifica que `gemma3:1b` esté descargado. Si es necesario, abre `ollama serve`.
3. En la raíz del proyecto, ejecuta `INICIAR_PROYECTO.bat`.
4. Abre `http://localhost:4000/api/health` y `http://localhost:4000/api/chat/status` y confirma el resultado.
5. Abre `http://localhost:4200` en Chrome o Edge.

### Guion sugerido

| Tiempo | Evidencia en pantalla | Qué explicar |
|---|---|---|
| 00:00-00:30 | Portada y video original | Nombre del proyecto, propuesta y mejora realizada |
| 00:30-01:10 | Menú, búsqueda, precios, detalles | Datos publicados desde MySQL mediante API Node.js |
| 01:10-01:35 | Historia, fotografías, sucursales | Preservación del diseño y recursos originales |
| 01:35-02:10 | VS Code: `frontend/`, `backend/`, `backend/sql/` | Arquitectura de presentación, negocio y datos |
| 02:10-02:50 | Admin: login + edición de un registro de prueba | CRUD protegido y actualización visible en web |
| 02:50-03:40 | Chatbot: precio del charque / dirección / pregunta ajena | Ollama, contexto MySQL, restricción temática |
| 03:40-04:15 | Endpoint `/api/health`, `/api/chat/status`, MySQL | Evidencia de los servicios y verificación final |

Para grabar, usa OBS Studio (https://obsproject.com/) o la Herramienta Recortes de Windows 11 en modo video. Activa captura de pantalla, micrófono opcional, resolución 1920x1080 y exporta MP4. Guarda el resultado como `VIDEO_DEMOSTRACION_PUNTO_DE_ENCUENTRO.mp4` y comparte el archivo por Drive o en GitHub Releases si es demasiado grande para el repositorio.

Durante la prueba del chatbot, pregunta «¿Cuánto cuesta el charque?» y «¿Dónde está la casa central?». Después pregunta «Resuelve una integral», para comprobar que el filtro rechaza asuntos externos al restaurante. La respuesta sobre el charque debe señalar que el precio es **referencial**, no oficial.

## Publicar frontend y backend en GitHub

1. Crea un repositorio vacío, por ejemplo `PUNTO_DE_ENCUENTRO`, en https://github.com/new .
2. En PowerShell, desde la carpeta raíz `PUNTO_DE_ENCUENTRO`, ejecuta:

   ```powershell
   git init
   git branch -M main
   git add .
   git commit -m "Migración 3 capas Angular Node MySQL y chatbot Ollama"
   git remote add origin https://github.com/TU_USUARIO/PUNTO_DE_ENCUENTRO.git
   git push -u origin main
   ```

3. El enlace de tu repositorio será `https://github.com/TU_USUARIO/PUNTO_DE_ENCUENTRO` (reemplaza `TU_USUARIO`). Las carpetas `frontend/` y `backend/` quedarán separadas en el mismo repositorio. Si el docente pide dos enlaces, puedes hacer dos repositorios adicionales sin cambiar el proyecto local.
4. No subas `backend/.env`, `node_modules`, contraseñas, respaldos SQL con información privada ni archivos de modelos; `.gitignore` ya los excluye.
5. En la descripción del repositorio, indica el enlace al informe de arquitectura y al video de demostración. Verifica que el video no muestre contraseñas reales.

**No se ha subido el código a GitHub automáticamente:** para hacerlo se requiere autenticación en una cuenta con permiso de creación de repositorios. El ZIP sí incluye los archivos listos para subir.
