# PUNTO DE ENCUENTRO

**AplicaciÃ³n web para un restaurante de Cochabamba, Bolivia**  
**Frontend:** Angular 22 Â· **Backend:** Node.js y Express Â· **Base de datos:** MySQL/MariaDB Â· **Asistente IA:** Ollama y Gemma 3

Punto de Encuentro es una aplicaciÃ³n web que permite conocer el restaurante, explorar su carta digital, consultar informaciÃ³n de sus platos y recorrer sus espacios mediante fotografÃ­as y recursos multimedia. Incluye un panel de administraciÃ³n para actualizar el contenido y un asistente de inteligencia artificial orientado a preguntas sobre el establecimiento.

El proyecto estÃ¡ organizado mediante una **arquitectura de tres capas**. La interfaz conserva la identidad visual del sitio original, mientras que la lÃ³gica del servidor utiliza Node.js y Express en lugar del backend PHP anterior.

## Base de datos

![Esquema de la base de datos de Punto de Encuentro](docs/base_de_datos/bd.png)

La base de datos `punto_de_encuentro` contiene siete tablas: `administrators`, `categories`, `products`, `promotions`, `gallery`, `locations` y `settings`.

La relaciÃ³n mediante clave forÃ¡nea implementada es **`categories.id` â†’ `products.category_id` (1:N)**. Las demÃ¡s tablas se consultan y administran mediante la API, pero no tienen relaciones de clave forÃ¡nea declaradas entre ellas. Las conexiones discontinuas del diagrama representan vÃ­nculos funcionales del sistema, no restricciones SQL.

El script de creaciÃ³n se encuentra en [`backend/sql/database.sql`](backend/sql/database.sql).

## Funcionalidades

- **PÃ¡gina de inicio:** portada multimedia, fotografÃ­as y transiciones visuales entre escenas.
- **Carta digital:** categorÃ­as, platos, bebidas, descripciones e informaciÃ³n de precios referenciales.
- **InformaciÃ³n del restaurante:** historia, galerÃ­a, promociones, sucursales y datos de contacto.
- **Favoritos y recursos interactivos:** selecciÃ³n de contenidos y elementos multimedia en la interfaz.
- **Panel administrativo:** inicio de sesiÃ³n y gestiÃ³n de categorÃ­as, productos, promociones, galerÃ­a, ubicaciones y configuraciÃ³n.
- **Chatbot de inteligencia artificial:** preguntas por texto sobre el restaurante, con Ollama y el modelo `gemma3:1b`. La funciÃ³n opcional de conversaciÃ³n por voz no forma parte de la versiÃ³n final.

> **Nota:** los precios, horarios, promociones, ingredientes y disponibilidad deben confirmarse con el restaurante. Parte del material del proyecto tiene carÃ¡cter referencial o demostrativo.

## Arquitectura de tres capas

| Capa | TecnologÃ­a | Responsabilidad |
|---|---|---|
| PresentaciÃ³n | Angular 22 y TypeScript | Muestra la interfaz y recibe las acciones del usuario. |
| LÃ³gica de negocio | Node.js y Express | Expone la API, valida solicitudes, protege el acceso administrativo y se comunica con Ollama. |
| Datos | MySQL/MariaDB | Almacena informaciÃ³n del restaurante y de la administraciÃ³n. |

```text
Usuario / Administrador
          â”‚
          â–¼
  Angular (frontend)
          â”‚ HTTP / JSON
          â–¼
 Node.js + Express (backend)
       â”‚          â”‚
       â–¼          â–¼
 MySQL/MariaDB   Ollama (Gemma 3)
```

La interfaz **no se conecta directamente a MySQL ni a Ollama**. Las consultas pasan por el backend. El modelo de lenguaje se emplea para respuestas relacionadas con el restaurante y no sustituye la informaciÃ³n registrada en la base de datos.

## Estructura del repositorio

```text
PUNTO_DE_ENCUENTRO/
â”œâ”€â”€ backend/
â”‚   â”œâ”€â”€ scripts/            # ConfiguraciÃ³n y administraciÃ³n
â”‚   â”œâ”€â”€ sql/                # Base de datos MySQL/MariaDB
â”‚   â”œâ”€â”€ src/                # API, controladores, modelos, servicios y rutas
â”‚   â”œâ”€â”€ tests/              # Pruebas del backend
â”‚   â”œâ”€â”€ uploads/            # Archivos multimedia cargados en ejecuciÃ³n
â”‚   â”œâ”€â”€ .env.example        # Ejemplo de configuraciÃ³n
â”‚   â”œâ”€â”€ package.json
â”‚   â””â”€â”€ package-lock.json
â”œâ”€â”€ frontend/
â”‚   â”œâ”€â”€ public/             # ImÃ¡genes, videos y otros recursos estÃ¡ticos
â”‚   â”œâ”€â”€ src/                # Componentes, pÃ¡ginas y servicios Angular
â”‚   â”œâ”€â”€ angular.json
â”‚   â”œâ”€â”€ package.json
â”‚   â””â”€â”€ package-lock.json
â”œâ”€â”€ docs/
â”‚   â””â”€â”€ archivo_original/
â”‚       â””â”€â”€ bd.png          # Imagen del esquema de base de datos
â”œâ”€â”€ .gitignore
â””â”€â”€ README.md
```

`node_modules`, `.angular`, `dist` y `backend/.env` se generan o utilizan localmente, por lo que no deben incluirse en el repositorio.

## Requisitos

- **Windows 11** (entorno empleado durante el desarrollo).
- **Node.js 24.15.0 o posterior** y npm 10 o posterior, segÃºn los requisitos declarados por el frontend Angular.
- **MySQL o MariaDB**. Para el entorno local se puede utilizar XAMPP.
- **Ollama** y el modelo **`gemma3:1b`** para las respuestas conversacionales del chatbot.
- **Visual Studio Code**, recomendado para ejecutar el frontend y el backend en terminales separadas.

Enlaces oficiales: [Node.js](https://nodejs.org/) Â· [XAMPP](https://www.apachefriends.org/) Â· [Ollama](https://ollama.com/download/windows) Â· [VS Code](https://code.visualstudio.com/).

## InstalaciÃ³n inicial en Windows

### 1. Obtener el cÃ³digo

Descarga o clona el repositorio y abre en VS Code la carpeta que contiene `frontend`, `backend` y `README.md`.

### 2. Preparar la base de datos

1. Inicia **MySQL** desde XAMPP.
2. Si utilizas phpMyAdmin, inicia tambiÃ©n Apache para acceder a `http://localhost/phpmyadmin`.
3. Importa **`backend/sql/database.sql`** en MySQL/MariaDB.

**Si ya tienes la base con informaciÃ³n actualizada, no vuelvas a importar el SQL sin antes realizar un respaldo.** El proyecto reutiliza las siete tablas existentes.

### 3. Instalar las dependencias

Desde la raÃ­z del repositorio, ejecuta:

```powershell
npm.cmd --prefix backend ci
npm.cmd --prefix backend run setup
npm.cmd --prefix frontend ci
```

El comando `setup` crea `backend/.env` a partir de `.env.example` con un secreto de sesiÃ³n aleatorio, **solo si no existe ya**. Revisa los valores de conexiÃ³n con MySQL en ese archivo.

ConfiguraciÃ³n de ejemplo (sin contraseÃ±as reales):

```dotenv
PORT=4000
DB_HOST=127.0.0.1
DB_PORT=3306
DB_USER=root
DB_PASSWORD=
DB_NAME=punto_de_encuentro
ALLOWED_ORIGINS=http://localhost:4200,http://127.0.0.1:4200
OLLAMA_URL=http://127.0.0.1:11434
OLLAMA_MODEL=gemma3:1b
```

El archivo real tambiÃ©n requiere `JWT_SECRET`, generado por `setup`. **No publiques `.env` ni copies el secreto al README.** Si tu MySQL utiliza otra contraseÃ±a o puerto, configura los valores correspondientes.

### 4. Preparar Ollama

```powershell
ollama pull gemma3:1b
ollama list
```

Si PowerShell no reconoce `ollama`, puede ejecutarse directamente desde su ruta habitual de instalaciÃ³n:

```powershell
& "$env:LOCALAPPDATA\Programs\Ollama\ollama.exe" pull gemma3:1b
```

Ollama debe estar activo en `http://localhost:11434`. Si ya funciona en segundo plano, no necesitas abrir otra instancia de `ollama serve`.

### 5. Crear o actualizar el administrador

Con MySQL activo y `backend/.env` correctamente configurado:

```powershell
npm.cmd --prefix backend run admin:create -- admin "CAMBIAR_POR_UNA_CLAVE_DE_12_O_MAS" "Administrador"
```

Sustituye el ejemplo por una contraseÃ±a propia de **al menos 12 caracteres**. El script crea o actualiza el usuario `admin` sin borrar los productos y las demÃ¡s tablas. No publiques ni grabes contraseÃ±as reales en videos, capturas o repositorios.

## Ejecutar en Visual Studio Code

Abre **dos terminales** desde la carpeta principal. MantÃ©n MySQL encendido y comprueba que Ollama estÃ© activo.

**Terminal 1 â€” Backend:**

```powershell
cd backend
npm.cmd run dev
```

**Terminal 2 â€” Frontend** (desde otra terminal ubicada en la raÃ­z del proyecto):

```powershell
cd frontend
npm.cmd start
```

Luego abre:

| Servicio | DirecciÃ³n local |
|---|---|
| AplicaciÃ³n web | http://localhost:4200 |
| AdministraciÃ³n | http://localhost:4200/admin/login |
| Estado de la API | http://localhost:4000/api/health |
| Datos pÃºblicos | http://localhost:4000/api/bootstrap |
| Estado de Ollama desde la API | http://localhost:4000/api/chat/status |
| Servicio de Ollama | http://localhost:11434/api/tags |

**Importante:** `npm.cmd run dev` y `npm.cmd start` son procesos distintos. Deben permanecer abiertos mientras se utiliza el sistema.

## Chatbot: Ollama y Gemma 3

El visitante escribe una pregunta desde la ventana **Â«Asistente de la casaÂ»**. Angular la envÃ­a a `POST /api/chat`. El backend valida el Ã¡mbito de la consulta y utiliza el contenido disponible en MySQL; cuando corresponde, se comunica con Ollama para generar una respuesta mediante `gemma3:1b`.

El chatbot estÃ¡ orientado a la carta, los precios referenciales, las especialidades, las ubicaciones y los servicios del restaurante. Las preguntas ajenas a ese Ã¡mbito deben rechazarse. **El filtrado temÃ¡tico reduce las respuestas fuera de contexto, pero no constituye una garantÃ­a absoluta frente a todas las consultas posibles.**

Si Ollama no estÃ¡ disponible, el frontend puede seguir mostrando el sitio, aunque las respuestas conversacionales de IA no funcionarÃ¡n hasta restablecer el servicio.

## API principal

| MÃ©todo | Ruta | FunciÃ³n |
|---|---|---|
| GET | `/api/health` | Comprobar API y conexiÃ³n con la base de datos. |
| GET | `/api/bootstrap` | Cargar contenido pÃºblico del restaurante. |
| POST | `/api/auth/login` | Iniciar sesiÃ³n como administrador. |
| GET | `/api/auth/me` | Consultar la sesiÃ³n administrativa. |
| POST | `/api/auth/logout` | Cerrar sesiÃ³n. |
| GET | `/api/admin/data` | Consultar registros para administraciÃ³n. |
| POST / PUT / DELETE | `/api/admin/:table` | Gestionar colecciones autorizadas. |
| PUT | `/api/admin/settings` | Actualizar configuraciÃ³n del sitio. |
| POST | `/api/media/upload` | Subir imÃ¡genes validadas de hasta 8 MB. |
| GET | `/api/chat/status` | Consultar disponibilidad del modelo. |
| POST | `/api/chat` | Enviar preguntas al asistente. |

Las rutas administrativas requieren autenticaciÃ³n. El acceso a los datos se efectÃºa desde el backend, no desde el navegador.

## Pruebas y comprobaciones

Desde la raÃ­z del proyecto:

```powershell
npm.cmd --prefix backend test
npm.cmd --prefix backend run check
npm.cmd --prefix frontend run build:prod
```

AdemÃ¡s de las pruebas automatizadas, conviene comprobar manualmente la navegaciÃ³n, la carga de fotografÃ­as, el cambio de escenas, las consultas a MySQL, el inicio de sesiÃ³n administrativo y el comportamiento del chatbot con preguntas permitidas y ajenas al restaurante.

## Problemas frecuentes

| Problema | ComprobaciÃ³n recomendada |
|---|---|
| `Failed to fetch` al iniciar sesiÃ³n | Revisar si Node.js responde en `http://localhost:4000/api/health`. |
| No hay conexiÃ³n con MySQL | Iniciar MySQL y comprobar `DB_HOST`, `DB_PORT`, `DB_USER` y `DB_PASSWORD`. |
| Angular no abre en el puerto 4200 | Comprobar la terminal del frontend y posibles errores de compilaciÃ³n. |
| El chatbot no responde | Verificar `http://localhost:11434/api/tags` y el modelo `gemma3:1b`. |
| Se muestran contenidos referenciales | Comprobar `GET /api/bootstrap` y la conexiÃ³n del frontend con el backend. |
| Faltan imÃ¡genes | Revisar los archivos de `frontend/public/assets` y sus rutas. |
| Un puerto ya estÃ¡ en uso | Detener el proceso duplicado antes de iniciar otra instancia. |

## PublicaciÃ³n en GitHub

Antes de subir el proyecto, revisa que `.gitignore` excluya al menos:

```gitignore
**/node_modules/
**/.angular/
**/dist/
**/.env
**/.env.*
!**/.env.example
**/*.log
**/coverage/
backend/uploads/*
!backend/uploads/.gitkeep
```

El repositorio debe contener el cÃ³digo fuente, los recursos multimedia que tengas derecho a compartir, los archivos `package.json` y `package-lock.json`, los scripts SQL, el diagrama `bd.png` y la documentaciÃ³n. **No debe contener contraseÃ±as, claves privadas, modelos descargados de Ollama ni archivos privados de configuraciÃ³n.**

Desde la carpeta raÃ­z:

```powershell
git init
git branch -M main
git add .
git status --short
```

Revisa los archivos preparados antes de continuar. Si es el primer commit y no hay datos sensibles:

```powershell
git commit -m "Proyecto final Punto de Encuentro"
git remote add origin https://github.com/TU_USUARIO/PUNTO_DE_ENCUENTRO.git
git push -u origin main
```

Reemplaza `TU_USUARIO` por tu usuario de GitHub. Si ya hay un remoto configurado, revisa `git remote -v` antes de ejecutar `git remote add origin`.

## DocumentaciÃ³n y consideraciones finales

- [Diagrama de la base de datos](docs/base_de_datos/bd.png).
- [Informe de arquitectura de tres capas](docs/INFORME_ARQUITECTURA_3_CAPAS.md).
- [GuÃ­a de video y publicaciÃ³n](docs/GUIA_VIDEO_Y_GITHUB.md).
- [Script SQL de la base de datos](backend/sql/database.sql).

Punto de Encuentro estÃ¡ preparado para su demostraciÃ³n en un entorno local con Angular, Node.js, MySQL y Ollama. Para desplegarlo pÃºblicamente es necesario revisar HTTPS, permisos de base de datos, protecciÃ³n de credenciales y derechos de uso de los recursos multimedia. Las fotografÃ­as ilustrativas de los platos no deben presentarse como fotografÃ­as oficiales del restaurante si proceden de fuentes externas.

