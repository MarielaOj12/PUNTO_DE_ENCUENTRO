# PUNTO DE ENCUENTRO

**Proyecto de Programación Gráfica y Multimedia I**  
Ingeniería de Sistemas · Unifranz · Cochabamba, Bolivia · 2026

**Angular 22 · TypeScript · Node.js · Express · MySQL/MariaDB · Ollama · Gemma 3**

Punto de Encuentro es una aplicación web multimedia para un restaurante de Cochabamba. Permite explorar su carta digital, conocer sus especialidades, consultar información del establecimiento y visualizar fotografías y videos. También incorpora un panel administrativo y un asistente de inteligencia artificial.

El sistema está organizado mediante una arquitectura de tres capas. El backend original en PHP fue reemplazado por una API desarrollada con Node.js y Express.

## Diagrama de la base de datos

![Punto de Encuentro - Base de datos](docs/base_de_datos/bd.png)

[Ver diagrama completo](docs/base_de_datos/bd.png)

La base de datos `punto_de_encuentro` contiene siete tablas:

| Tabla | Descripción |
|---|---|
| `administrators` | Usuarios administradores y autenticación. |
| `categories` | Categorías de la carta. |
| `products` | Productos, platos, bebidas, descripciones y precios. |
| `promotions` | Promociones y ofertas. |
| `gallery` | Fotografías de la galería. |
| `locations` | Sucursales y datos de contacto. |
| `settings` | Configuración y textos del sitio. |

La relación de clave foránea implementada es `categories.id` hacia `products.category_id` (1:N). Las conexiones funcionales del diagrama no representan necesariamente claves foráneas.

El script SQL se encuentra en `backend/sql/database.sql`.

## Funcionalidades principales

- Portada multimedia con fotografías, videos y transiciones visuales.
- Carta digital con categorías, platos, bebidas y precios referenciales.
- Galería fotográfica de ambientes y especialidades.
- Historia, promociones y sucursales del restaurante.
- Favoritos y elementos interactivos.
- Panel administrativo para gestionar el contenido.
- Chatbot de inteligencia artificial mediante Ollama y Gemma 3.

## Chatbot con inteligencia artificial

El sistema incorpora un asistente denominado **Asistente de la casa**, desarrollado mediante Ollama y el modelo `gemma3:1b`.

Permite realizar preguntas como:

- ¿Qué platos ofrecen?
- ¿Cuánto cuesta el pique macho?
- ¿Dónde están ubicados?
- ¿Qué promociones tienen?

### Funcionamiento del chatbot

1. El visitante escribe una pregunta desde Angular.
2. La consulta se envía al endpoint `POST /api/chat`.
3. Node.js valida la consulta y obtiene información del restaurante desde MySQL.
4. Ollama genera respuestas mediante Gemma 3 cuando corresponde.
5. Angular muestra la respuesta en la interfaz.

El asistente está orientado a consultas sobre Punto de Encuentro. Las restricciones temáticas reducen las respuestas fuera del ámbito del restaurante, aunque no ofrecen una garantía absoluta frente a cualquier pregunta.

**La versión final utiliza interacción por texto. La función experimental de voz no está incluida.**

## Arquitectura de tres capas

| Capa | Tecnología | Función |
|---|---|---|
| Presentación | Angular 22 y TypeScript | Interfaz, navegación y experiencia multimedia. |
| Lógica de negocio | Node.js y Express | API REST, autenticación, validaciones y chatbot. |
| Datos | MySQL/MariaDB | Almacenamiento de la información. |

```text
Visitante / Administrador
           |
           v
   Angular / TypeScript
           |
        HTTP/JSON
           |
           v
    Node.js / Express
       /          \
      v            v
 MySQL/MariaDB   Ollama
                 Gemma 3
```

## Estructura del proyecto

```text
PUNTO_DE_ENCUENTRO/
|
|-- backend/
|   |-- scripts/
|   |-- sql/
|   |   |-- database.sql
|   |-- src/
|   |-- tests/
|   |-- .env.example
|   |-- package.json
|
|-- frontend/
|   |-- public/
|   |   |-- assets/
|   |-- src/
|   |-- angular.json
|   |-- package.json
|
|-- docs/
|   |-- base_de_datos/
|   |   |-- bd.png
|   |-- archivo_original/
|   |-- INFORME_ARQUITECTURA_3_CAPAS.md
|
|-- tools/
|-- .gitignore
|-- README.md
```

## Requisitos

- Windows 11.
- Node.js compatible con Angular 22.
- MySQL o MariaDB mediante XAMPP.
- Ollama y el modelo `gemma3:1b`.
- Visual Studio Code.
- Navegador actualizado.

## Instalación

### 1. Base de datos

Iniciar MySQL desde XAMPP.

Para una instalación nueva, importar `backend/sql/database.sql` mediante MySQL o phpMyAdmin.

Si ya existe una base con información actualizada, no importar nuevamente el SQL sin realizar un respaldo.

### 2. Dependencias

Desde la carpeta principal:

```powershell
npm.cmd --prefix backend ci
npm.cmd --prefix backend run setup
npm.cmd --prefix frontend ci
```

Revisar la configuración privada de conexión a MySQL en `backend/.env`.

### 3. Ollama

```powershell
ollama pull gemma3:1b
ollama list
```

El servicio utiliza normalmente `http://localhost:11434`.

### 4. Administrador

Con MySQL activo:

```powershell
npm.cmd --prefix backend run admin:create -- admin "CAMBIA_ESTA_CLAVE_SEGURA" "Administrador"
```

La contraseña del ejemplo debe reemplazarse por una propia.

## Ejecutar el proyecto en VS Code

Mantener MySQL y Ollama activos.

### Terminal 1: Backend

```powershell
cd C:\xampp\htdocs\PUNTO_DE_ENCUENTRO\PUNTO_DE_ENCUENTRO\backend
npm.cmd run dev
```

### Terminal 2: Frontend

```powershell
cd C:\xampp\htdocs\PUNTO_DE_ENCUENTRO\PUNTO_DE_ENCUENTRO\frontend
npm.cmd start
```

## Direcciones locales

| Servicio | URL |
|---|---|
| Página web | http://localhost:4200 |
| Panel administrativo | http://localhost:4200/admin/login |
| API | http://localhost:4000/api/health |
| Datos públicos | http://localhost:4000/api/bootstrap |
| Estado del chatbot | http://localhost:4000/api/chat/status |
| Ollama | http://localhost:11434 |

## API principal

| Método | Endpoint | Función |
|---|---|---|
| GET | `/api/health` | Comprobar backend y base de datos. |
| GET | `/api/bootstrap` | Consultar contenido público. |
| POST | `/api/auth/login` | Iniciar sesión administrativa. |
| GET | `/api/auth/me` | Consultar usuario autenticado. |
| POST | `/api/auth/logout` | Cerrar sesión. |
| GET | `/api/admin/data` | Consultar datos administrativos. |
| POST/PUT/DELETE | `/api/admin/:table` | Administrar registros autorizados. |
| PUT | `/api/admin/settings` | Actualizar configuración. |
| POST | `/api/media/upload` | Subir fotografías validadas. |
| GET | `/api/chat/status` | Consultar disponibilidad de Ollama. |
| POST | `/api/chat` | Enviar preguntas al chatbot. |

## Pruebas

Desde la carpeta principal:

```powershell
npm.cmd --prefix backend test
npm.cmd --prefix backend run check
npm.cmd --prefix frontend run build:prod
```

La verificación también debe incluir navegación, fotografías, videos, administración, datos de MySQL y preguntas al chatbot.

## Documentación

- [Diagrama de base de datos](docs/base_de_datos/bd.png)
- [Script SQL](backend/sql/database.sql)
- [Arquitectura de tres capas](docs/INFORME_ARQUITECTURA_3_CAPAS.md)
- [Guía de publicación](docs/GUIA_VIDEO_Y_GITHUB.md)

## Consideraciones finales

Punto de Encuentro es un proyecto académico preparado para ejecutarse en un entorno local. Publicar el código en GitHub no significa que la aplicación esté desplegada en internet.

Los precios y horarios son referenciales. Antes de utilizar el sitio comercialmente deben verificarse los contenidos, la seguridad de producción y los derechos de uso de las fotografías y videos.

Los archivos `.env`, las contraseñas y los datos privados no deben subirse al repositorio.