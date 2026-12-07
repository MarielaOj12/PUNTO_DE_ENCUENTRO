# PUNTO_DE_ENCUENTRO

Proyecto de **Programación Gráfica y Multimedia I** de Ingeniería de Sistemas — Unifranz, Cochabamba (2026).

Sitio web multimedia para el restaurante **Punto de Encuentro**, desarrollado con **Angular**, **TypeScript**, **PHP** y **MariaDB (XAMPP)**. El desarrollo del frontend contó con apoyo de herramientas de IA.

## Funcionalidades

- Portada interactiva con video de introducción y transición entre fotografías mediante una máscara orgánica que sigue al cursor.
- Galería horizontal animada y diseño adaptable a celulares y computadoras.
- Carta digital con categorías, búsqueda, precios, fotografías y favoritos.
- Información de sucursales, promociones y menú mediante código QR.
- Panel administrativo para actualizar productos e imágenes.

## Ejecutar el proyecto

1. Colocar la carpeta `PUNTO_DE_ENCUENTRO` en `C:\xampp\htdocs\`.
2. Iniciar **Apache** y **MySQL** desde XAMPP (MariaDB en el puerto **3306**).
3. **Solo en una instalación nueva:** importar `backend/sql/database.sql` desde phpMyAdmin. Si la base ya existe, conservarla.
4. Desde la terminal de VS Code:

```powershell
cd C:\xampp\htdocs\PUNTO_DE_ENCUENTRO\frontend
npm.cmd install
npm.cmd start
```

Abrir **http://localhost:4200**. El panel administrativo está en **http://localhost:4200/admin/login**.

## Estructura principal

- `frontend/`: aplicación Angular y archivos multimedia.
- `backend/`: API PHP, configuración y scripts SQL.
- `docs/`: documentación complementaria.
- `DESCRIPCION_AGENTE_IA_PUNTO_DE_ENCUENTRO.md`: instrucciones del agente de IA (archivo separado).

> Las fotografías y los precios de referencia deben verificarse con el restaurante antes de publicar la web como sitio oficial.
