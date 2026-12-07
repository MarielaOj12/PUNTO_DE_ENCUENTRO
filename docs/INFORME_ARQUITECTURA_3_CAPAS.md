# INFORME TÉCNICO: PUNTO DE ENCUENTRO
## Migración a arquitectura de tres capas e integración de inteligencia artificial local

**Proyecto:** Punto de Encuentro, restaurante de Cochabamba, Bolivia  
**Área:** Programación Gráfica y Multimedia / Desarrollo web full-stack  
**Versión:** 2.0 · noviembre de 2026  
**Objeto de revisión:** archivos y código del proyecto original proporcionado para esta entrega.

### 1. Diagnóstico del proyecto original

El proyecto proporcionado contenía una aplicación Angular 22 con componentes autónomos, páginas de inicio, carta digital, historia, visita y administración. Incluía recursos visuales locales (fotografías, videos, pósteres), contenido de demostración para navegación sin conexión, filtros de platos, productos favoritos y carga multimedia. El backend estaba implementado en PHP, con PDO para MariaDB/MySQL, autenticación de administradores y operaciones de consulta y actualización sobre siete tablas.

La separación de presentación, lógica y datos ya era reconocible, aunque los nuevos requisitos académicos requieren documentar explícitamente la arquitectura de tres capas y añadir un asistente basado en IA. Para conservar las funciones del proyecto, se reemplazó la ejecución del backend PHP por una implementación equivalente en Node.js y se mantuvo el esquema SQL y el diseño visual original. Los archivos PHP se guardan en `legacy_php` solo como referencia histórica.

### 2. Arquitectura de Tres Capas (3-Tier Architecture)

Una arquitectura de tres capas distribuye responsabilidades en componentes separados y comunicados por interfaces definidas. La clasificación no depende únicamente de tener tres carpetas: cada capa debe asumir una función concreta y no invadir el ámbito de las otras.

**Primera capa: Presentación (Frontend).** Corresponde a `frontend/`, desarrollado en Angular y TypeScript. Renderiza la página, los componentes multimedia, las interacciones del usuario, los formularios de administración y la ventana del asistente. No ejecuta sentencias SQL ni se conecta directamente al servidor Ollama. Se comunica con el backend por solicitudes HTTP y recibe JSON.

**Segunda capa: Lógica de negocio (Backend).** Corresponde a `backend/`, desarrollado en Node.js con Express. Expone la API `/api`, aplica controles de acceso, valida los datos recibidos, gestiona la publicación de registros, valida las imágenes, consulta la base de datos y administra las llamadas al modelo de IA. El controlador del chatbot valida el contenido de las preguntas antes de delegarlas al modelo en Ollama.

**Tercera capa: Datos (Base de datos).** La forma de almacenamiento es MySQL/MariaDB. Contiene categorías, platos, promociones, galería, locales, configuraciones y cuentas de administración. Node.js accede a esta capa a través de `mysql2/promise`, usando consultas parametrizadas y un pool de conexiones. El navegador nunca recibe credenciales de la base de datos.

```mermaid
flowchart LR
    U[Visitante o administrador] --> A[Angular 22 - capa de presentación]
    A -- HTTP/JSON --> N[Node.js Express - capa de negocio]
    N -- SQL parametrizado --> B[(MySQL/MariaDB - capa de datos)]
    N -- HTTP /api/chat --> O[Ollama - gemma3:1b]
    B --> N
    O --> N
    N --> A
```

**Flujo de consulta:** (1) Angular solicita `/api/bootstrap`; (2) Express consulta mediante el modelo `content.model.js`; (3) MySQL devuelve registros activos; (4) Node construye la respuesta JSON; (5) Angular actualiza la interfaz. **Flujo de IA:** (1) el visitante pregunta desde el componente del chatbot; (2) Angular llama a `/api/chat`; (3) el backend verifica el tema y lee los datos públicos en MySQL; (4) construye el contexto y solicita una respuesta al modelo Gemma 3 mediante Ollama; (5) devuelve la respuesta a Angular.

### 3. Conservación funcional y modificaciones

| Componente original | Situación en la versión 2 |
|---|---|
| Identidad visual, portada, video y recursos multimedia | Conservados |
| Carta digital y búsqueda de platos | Conservadas, con API en Node.js |
| Galería, promociones, sucursales y textos de la marca | Conservados |
| Panel de administración y operaciones CRUD | Adaptados a rutas Express protegidas |
| Usuarios y autenticación | Acceso con contraseñas hash y sesión firmada en cookie HttpOnly |
| MySQL/MariaDB | Mismas siete tablas; se preserva SQL original |
| Chatbot de IA | Nuevo componente Angular y endpoint `/api/chat` |
| Modelo | Ollama con Gemma 3 1B local, configurable por `.env` |
| Backend PHP | Archivado en `legacy_php`, ya no es necesario para ejecutar |

### 4. Modelo de datos

Las siete tablas principales son `administrators`, `categories`, `products`, `promotions`, `gallery`, `locations` y `settings`. La relación `categories (1) → (N) products` se materializa con `products.category_id`, clave foránea que impide guardar platos en categorías inexistentes. Los contenidos de portada y las sucursales se consultan mediante la misma API que consume Angular. El chatbot utiliza estos registros; no incorpora una base de datos paralela ni necesita recopilar conversaciones personales para responder.

### 5. Chatbot IA con Ollama

El proyecto configura por defecto el modelo `gemma3:1b` mediante la variable `OLLAMA_MODEL` y el endpoint HTTP de Ollama con `OLLAMA_URL`. El flujo está implementado en `backend/src/services/chat.service.js`. El servidor aplica un filtro temático antes de llamar al modelo, limita la longitud del texto y del historial, construye instrucciones de sistema con datos actuales de la BD y evita acceder directamente al modelo desde el frontend.

Las preguntas válidas se refieren a carta, platos, precios referenciales, sucursales, direcciones, contacto o información del restaurante. Las ajenas al ámbito se rechazan con un mensaje predeterminado. El filtro temático y las instrucciones del modelo reducen desvíos, pero no garantizan el cumplimiento de todas las consultas adversariales. Por ello, los resultados requieren verificación cuando se trate de decisiones reales (precios, horarios, promociones, alérgenos o disponibilidad).

La API **no inventa una respuesta del modelo** si Ollama no está operativo: devuelve una indicación explícita de error. El chatbot no gestiona pedidos ni confirma reservas porque el proyecto original no incluye un módulo transaccional de venta o reservas.

### 6. Rutas de API

- `GET /api/health`: conectividad con la base de datos y estado básico de API.
- `GET /api/bootstrap`: obtiene la información pública vigente para la web.
- `POST /api/auth/login`, `GET /api/auth/me`, `POST /api/auth/logout`: autenticación.
- `GET /api/admin/data`: contenido administrativo.
- `POST`, `PUT`, `DELETE /api/admin/:table`: administración de entidades permitidas.
- `PUT /api/admin/settings`: edición de identidad de marca.
- `POST /api/media/upload`: subida de imágenes con comprobación de firmas binarias y tope de 8 MB.
- `GET /api/chat/status`, `POST /api/chat`: disponibilidad del modelo y consultas del asistente.

### 7. Seguridad y restricciones

La conexión a MySQL utiliza credenciales de `backend/.env`, no entregadas al navegador. El proyecto aplica CORS por lista permitida, JWT con tiempo de caducidad y cookie HttpOnly, validación de campos, consultas SQL parametrizadas, limitación de solicitudes de login y chatbot, y verificación de tipo real de imágenes. La configuración local de XAMPP no debe trasladarse sin cambios a un servidor público: será necesario configurar HTTPS, dominio, orígenes permitidos, usuario SQL con privilegios mínimos y gestión segura de los secretos.

### 8. Verificación técnica y limitaciones

**Comprobaciones realizadas en esta entrega:** inspección del archivo ZIP original, revisión de componentes Angular y del esquema MySQL, creación de módulos Node.js, validación sintáctica de JavaScript, compilación de tipado TypeScript y revisión estática de rutas y dependencias. La ejecución integral del frontend, la base de datos y el modelo local se debe validar en el equipo Windows del grupo porque este entorno no contiene una instancia MySQL ni Ollama con Gemma 3; la compilación completa de Angular requiere además Node 24.15+ y dependencias nativas de la plataforma de ejecución.

**Pruebas de aceptación pendientes en Windows:** importar SQL; iniciar API; verificar `/api/health` y `/api/bootstrap`; iniciar sesión; crear, editar y eliminar un plato de prueba; subir una fotografía; probar preguntas dentro y fuera de tema; apagar Ollama y comprobar manejo de error; registrar el funcionamiento real en video. Estas verificaciones no se presentan como ejecutadas.

### 9. Entrega y evidencia

El ZIP contiene `frontend/`, `backend/`, archivo SQL, documentación técnica, guion de video y comandos de GitHub. Los recursos de video de la portada son parte del sitio original. **Un video real de demostración de la aplicación en funcionamiento debe capturarse en Windows después de iniciar MySQL, Node, Angular y Ollama**; una animación de portada no sustituye esa evidencia.

### Referencias técnicas consultables

- Angular. (s. f.). *Angular documentation*. https://angular.dev/
- Node.js. (s. f.). *Node.js documentation*. https://nodejs.org/docs/latest/api/
- Oracle. (s. f.). *MySQL reference manual*. https://dev.mysql.com/doc/
- Ollama. (s. f.). *Gemma 3 model library*. https://ollama.com/library/gemma3
- Ollama. (s. f.). *API documentation*. https://docs.ollama.com/api/introduction

> Nota metodológica: se trata de documentación de ingeniería de software y no de un estudio empírico. Las verificaciones ausentes se señalan como pendientes y no se presentan como resultados experimentales.
