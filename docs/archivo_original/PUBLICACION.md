# Publicación de Angular y PHP en Apache

Esta guía es para cuando la aplicación ya esté funcionando localmente. No publiques datos de demostración como contenido oficial del restaurante.

## Compilar

```powershell
cd C:\xampp\htdocs\PUNTO_DE_ENCUENTRO\frontend
npm install
npm run build -- --configuration production --base-href /PUNTO_DE_ENCUENTRO/web/
```

Copia el contenido de `frontend/dist/punto-de-encuentro/browser/` a la carpeta `C:\xampp\htdocs\PUNTO_DE_ENCUENTRO\web\`. Si Angular cambia la estructura del directorio `dist`, utiliza la subcarpeta que contiene `index.html`.

Crea el archivo `web/.htaccess`:

```apacheconf
<IfModule mod_rewrite.c>
RewriteEngine On
RewriteBase /PUNTO_DE_ENCUENTRO/web/
RewriteRule ^index\.html$ - [L]
RewriteCond %{REQUEST_FILENAME} !-f
RewriteCond %{REQUEST_FILENAME} !-d
RewriteRule . /PUNTO_DE_ENCUENTRO/web/index.html [L]
</IfModule>
```

La URL del sitio compilado será `http://localhost/PUNTO_DE_ENCUENTRO/web/`. La API continuará en `http://localhost/PUNTO_DE_ENCUENTRO/backend/public/index.php`. El código determina automáticamente el hostname actual, por lo que sirve en `localhost` o en la IP del equipo, siempre que Apache esté en puerto 80.

Para publicar en un hosting distinto de XAMPP, modifica la URL de API en `frontend/src/app/core/api.service.ts` antes de compilar y ajusta orígenes permitidos en el backend. Utiliza **HTTPS** y una base de datos segura. Después, en el panel, define la dirección pública con HTTPS para la generación del QR.
