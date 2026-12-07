# Arquitectura técnica · PUNTO_DE_ENCUENTRO

## Modelo - Vista - Controlador (MVC)

El documento de investigación requiere una arquitectura MVC. La API adopta la separación de responsabilidades, mientras que Angular utiliza componentes standalone en la capa de presentación. Esto evita mezclar SQL, controladores e interfaces en un mismo archivo.

```mermaid
flowchart LR
    U[Cliente / Administrador] --> V[Angular 22 · Vista UI/UX]
    V --> H[HttpClient + ApiService]
    H --> R[PHP · Router]
    R --> C[Controllers · lógica/validación]
    C --> M[Repositories · modelo]
    M --> D[(MariaDB · XAMPP)]
    C --> S[Sesiones y archivos multimedia]
    C --> H
```

## Endpoints

Todas las rutas se consultan bajo `backend/public/index.php?route=...` para evitar depender de `mod_rewrite`.

| Método | Ruta | Acceso | Descripción |
|---|---|---|---|
| GET | `health` | Público | Estado de API y conexión BD. |
| GET | `bootstrap` | Público | Carga categorías, productos, promos vigentes, galería, sucursales y ajustes activos. |
| POST | `auth/login` | Público | Abre sesión autenticada con contraseña hash. |
| GET | `auth/me` | Público | Estado actual de sesión (nulo si no existe). |
| POST | `auth/logout` | Público | Destruye la sesión. |
| GET | `admin/data` | Administrador | Todos los registros, incluso inactivos. |
| POST | `admin/products` | Administrador | Inserta un plato (aplica también a otras colecciones). |
| PUT | `admin/products&id=ID` | Administrador | Modifica un plato. |
| DELETE | `admin/products&id=ID` | Administrador | Elimina un plato. |
| PUT | `admin/settings` | Administrador | Actualiza la configuración editable de marca. |
| POST | `media/upload` | Administrador | Guarda imagen validada por MIME/tamaño. |

Las otras colecciones CRUD son `categories`, `promotions`, `gallery` y `locations`.

## Modelo de datos

```mermaid
erDiagram
    CATEGORIES ||--o{ PRODUCTS : clasifica
    CATEGORIES { int id PK string name string slug boolean active }
    PRODUCTS { int id PK int category_id FK string name decimal price boolean featured boolean active }
    PROMOTIONS { int id PK string title datetime starts_at datetime ends_at boolean active }
    GALLERY { int id PK string title string image_url boolean active }
    LOCATIONS { int id PK string name string address string maps_url }
    SETTINGS { string setting_key PK text setting_value }
    ADMINISTRATORS { int id PK string username string password_hash }
```

## Seguridad

- Contraseñas con `password_hash` / `password_verify` (nunca en texto plano).
- Cookies de sesión HttpOnly, SameSite=Lax y Secure en HTTPS.
- Renovación del ID al iniciar sesión.
- Restricción por origen exacto en CORS (no comodín) y métodos HTTP previstos.
- SQL con consultas preparadas; colecciones y columnas SQL dentro de listas permitidas.
- Carga de archivos con nombre aleatorio, tipos de imagen restringidos, limitación de 8 MB y bloqueo de ejecución PHP desde `uploads` mediante `.htaccess`.
- Errores internos registrados en el log del servidor sin imprimir trazas sensibles en JSON.

**Para publicar en producción:** configurar HTTPS, contraseñas fuertes, usuario de base de datos con permisos mínimos, variables de entorno, políticas de seguridad de cabeceras, limitación de intentos de login y copias de seguridad. Esta entrega está preparada para trabajo local en XAMPP; desplegar en internet requiere revisar además políticas de privacidad y derechos sobre fotografías.

## Criterios de rendimiento y UX

Catálogo con filtros reactivos y búsqueda local después de una carga JSON, `loading=lazy` en fotografías, imágenes externas con `w` y `q` para optimizar peso, animaciones CSS que respetan `prefers-reduced-motion`, interfaz responsiva, foco accesible y salida alternativa en SVG si una imagen no está disponible.

## Interacción distintiva

La portada incorpora un **descubridor aleatorio de platos**, además del catálogo tradicional. Al activar «Sorpréndeme con un plato», Angular selecciona un producto activo diferente del anterior, lo presenta mediante una transición visual y ofrece un acceso directo a su detalle. No modifica inventarios ni crea pedidos; es una experiencia visual alineada con los contenidos de Programación Gráfica y Multimedia.
