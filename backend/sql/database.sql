CREATE DATABASE IF NOT EXISTS `punto_de_encuentro` CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

USE `punto_de_encuentro`;

CREATE TABLE IF NOT EXISTS `administrators` (

 `id` INT UNSIGNED NOT NULL AUTO_INCREMENT,

 `username` VARCHAR(40) NOT NULL,

 `display_name` VARCHAR(100) NOT NULL,

 `password_hash` VARCHAR(255) NOT NULL,

 `active` TINYINT(1) NOT NULL DEFAULT 1,

 `last_login_at` DATETIME NULL,

 `created_at` TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,

 PRIMARY KEY (`id`), UNIQUE KEY `uniq_admin_username` (`username`)

) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS `categories` (

 `id` INT UNSIGNED NOT NULL AUTO_INCREMENT,

 `name` VARCHAR(120) NOT NULL,

 `slug` VARCHAR(120) NOT NULL,

 `description` TEXT NOT NULL,

 `sort_order` INT NOT NULL DEFAULT 0,

 `active` TINYINT(1) NOT NULL DEFAULT 1,

 PRIMARY KEY (`id`), UNIQUE KEY `uniq_category_slug` (`slug`)

) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS `products` (

 `id` INT UNSIGNED NOT NULL AUTO_INCREMENT,

 `category_id` INT UNSIGNED NOT NULL,

 `name` VARCHAR(150) NOT NULL,

 `slug` VARCHAR(180) NOT NULL,

 `description` TEXT NOT NULL,

 `ingredients` TEXT NOT NULL,

 `price` DECIMAL(10,2) NULL,

 `photo_url` VARCHAR(1000) NOT NULL DEFAULT '',

 `badge` VARCHAR(100) NOT NULL DEFAULT '',

 `featured` TINYINT(1) NOT NULL DEFAULT 0,

 `active` TINYINT(1) NOT NULL DEFAULT 1,

 `sort_order` INT NOT NULL DEFAULT 0,

 `created_at` TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,

 `updated_at` TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,

 PRIMARY KEY (`id`), UNIQUE KEY `uniq_product_slug` (`slug`), KEY `idx_products_category` (`category_id`),KEY `idx_products_published` (`active`,`featured`,`sort_order`),

 CONSTRAINT `fk_products_category` FOREIGN KEY (`category_id`) REFERENCES `categories` (`id`) ON DELETE RESTRICT ON UPDATE CASCADE

) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS `promotions` (

 `id` INT UNSIGNED NOT NULL AUTO_INCREMENT,

 `title` VARCHAR(200) NOT NULL,

 `subtitle` VARCHAR(160) NOT NULL DEFAULT '',

 `description` TEXT NOT NULL,

 `image_url` VARCHAR(1000) NOT NULL DEFAULT '',

 `cta_label` VARCHAR(100) NOT NULL DEFAULT 'Descubrir',

 `cta_link` VARCHAR(500) NOT NULL DEFAULT '/menu',

 `starts_at` DATETIME NULL,

 `ends_at` DATETIME NULL,

 `active` TINYINT(1) NOT NULL DEFAULT 1,

 `is_demo` TINYINT(1) NOT NULL DEFAULT 0,

 `sort_order` INT NOT NULL DEFAULT 0,

 PRIMARY KEY (`id`), KEY `idx_promo_status` (`active`,`starts_at`,`ends_at`)

) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS `gallery` (

 `id` INT UNSIGNED NOT NULL AUTO_INCREMENT,

 `title` VARCHAR(200) NOT NULL,

 `caption` VARCHAR(250) NOT NULL DEFAULT '',

 `image_url` VARCHAR(1000) NOT NULL DEFAULT '',

 `active` TINYINT(1) NOT NULL DEFAULT 1,

 `sort_order` INT NOT NULL DEFAULT 0,

 PRIMARY KEY (`id`)

) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS `locations` (

 `id` INT UNSIGNED NOT NULL AUTO_INCREMENT,

 `name` VARCHAR(150) NOT NULL,

 `address` VARCHAR(500) NOT NULL,

 `phone` VARCHAR(32) NOT NULL DEFAULT '',

 `maps_url` VARCHAR(1000) NOT NULL DEFAULT '',

 `hours_note` VARCHAR(300) NOT NULL DEFAULT '',

 `active` TINYINT(1) NOT NULL DEFAULT 1,

 `sort_order` INT NOT NULL DEFAULT 0,

 PRIMARY KEY (`id`)

) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS `settings` (

 `setting_key` VARCHAR(80) NOT NULL,

 `setting_value` TEXT NOT NULL,

 PRIMARY KEY (`setting_key`)

) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Datos de platos/ubicaciones contrastados en el informe y directorios.
-- Descripciones, imágenes editoriales y promociones están marcadas como CONTENIDO DE DEMOSTRACIÓN.
-- Precios referenciales cargados para la demo visual; el administrador puede actualizarlos.
INSERT IGNORE INTO `categories` (`id`,`name`,`slug`,`description`,`sort_order`,`active`) VALUES

 (1,'Todos los sabores','todos','Nuestra carta completa.',0,1),

 (2,'Emblemas de la casa','emblemas','Platos representativos del restaurante.',1,1),

 (3,'Tradición criolla','criollos','Platos tradicionales de Cochabamba.',2,1),

 (4,'Sopas y sabores','sopas','Opciones de la tradición gastronómica.',3,1),

 (5,'Lomos y milanesas','lomos','Especialidades con carácter.',4,1);

INSERT IGNORE INTO `products` (`id`,`category_id`,`name`,`slug`,`description`,`ingredients`,`price`,`photo_url`,`badge`,`featured`,`active`,`sort_order`) VALUES

 (1,2,'Charque','charque','Un clásico de nuestra tierra, protagonista de los encuentros alrededor de la mesa.','Consulta ingredientes y alérgenos con el restaurante.',150.00,'https://images.unsplash.com/photo-1546833999-b9f581a1996d?auto=format&fit=crop&w=1200&q=82','El protagonista',1,1,1),

 (2,2,'Pique macho','pique-macho','Sabor intenso, tradición y ganas de compartir en cada encuentro.','Consulta ingredientes y alérgenos con el restaurante.',98.00,'https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&w=1200&q=82','Favorito',1,1,2),

 (3,3,'Silpancho','silpancho','Un imprescindible de Cochabamba que celebra nuestra identidad gastronómica.','Consulta ingredientes y alérgenos con el restaurante.',52.00,'https://images.unsplash.com/photo-1547592180-85f173990554?auto=format&fit=crop&w=1200&q=82','Tradicional',1,1,3),

 (4,5,'Milanesa de lomo','milanesa-de-lomo','Una especialidad para disfrutar y acompañar una buena conversación.','Consulta ingredientes y alérgenos con el restaurante.',86.00,'https://images.unsplash.com/photo-1432139555190-58524dae6a55?auto=format&fit=crop&w=1200&q=82','Especial',0,1,4),

 (5,4,'Sopa de maní','sopa-de-mani','Calidez, historia y ese sabor casero que siempre apetece.','Consulta ingredientes y alérgenos con el restaurante.',34.00,'https://images.unsplash.com/photo-1547592180-85f173990554?auto=format&fit=crop&w=1200&q=82','Con tradición',0,1,5),

 (6,5,'Lomo montado','lomo-montado','Una propuesta clásica del repertorio del restaurante.','Consulta ingredientes y alérgenos con el restaurante.',78.00,'https://images.unsplash.com/photo-1546833999-b9f581a1996d?auto=format&fit=crop&w=1200&q=82','Contundente',0,1,6),

 (7,3,'Picante de lengua','picante-de-lengua','De las recetas que hacen singular a nuestra gastronomía.','Consulta ingredientes y alérgenos con el restaurante.',74.00,'https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=1200&q=82','Criollo',0,1,7),

 (8,5,'Lomo con chorellana','lomo-con-chorellana','Otro de los sabores tradicionales que puedes descubrir en la casa.','Consulta ingredientes y alérgenos con el restaurante.',88.00,'https://images.unsplash.com/photo-1546833999-b9f581a1996d?auto=format&fit=crop&w=1200&q=82','Recomendado',0,1,8),

 (9,3,'Lengua a la romana','lengua-a-la-romana','Cocina de raíz boliviana, con carácter propio.','Consulta ingredientes y alérgenos con el restaurante.',72.00,'https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&w=1200&q=82','Casa',0,1,9);

INSERT IGNORE INTO `promotions` (`id`,`title`,`subtitle`,`description`,`image_url`,`cta_label`,`cta_link`,`starts_at`,`ends_at`,`active`,`is_demo`,`sort_order`) VALUES

 (1,'Nuestra esencia, en cada plato','Lo que nos hace únicos','Tarjeta editorial de ejemplo, editable por el administrador. NO es un descuento oficial.','https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=1200&q=82','Conoce el menú','/menu',NULL,NULL,1,1,1),

 (2,'Momentos para compartir','Aquí comienza la historia','Tarjeta editorial de ejemplo, editable por el administrador. NO es una promoción comercial.','https://images.unsplash.com/photo-1414235077428-338989a2e8c0?auto=format&fit=crop&w=1200&q=82','Dónde encontrarnos','/visitanos',NULL,NULL,1,1,2),

 (3,'Lo mejor es compartir','Tradición y encuentro','Una invitación editorial a reunirnos alrededor de nuestros sabores, no es una promoción comercial.','https://images.unsplash.com/photo-1514933651103-005eec06c04b?auto=format&fit=crop&w=1200&q=82','Ver portada','/',NULL,NULL,1,1,3);

INSERT IGNORE INTO `gallery` (`id`,`title`,`caption`,`image_url`,`active`,`sort_order`) VALUES

 (1,'El placer de compartir','Fotografía ilustrativa','https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=1200&q=82',1,1),

 (2,'Detalles que cuentan','Fotografía ilustrativa','https://images.unsplash.com/photo-1414235077428-338989a2e8c0?auto=format&fit=crop&w=1200&q=82',1,2),

 (3,'Sabores con carácter','Fotografía ilustrativa','https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&w=1200&q=82',1,3),

 (4,'Una mesa, mil historias','Fotografía ilustrativa','https://images.unsplash.com/photo-1552566626-52f8b828add9?auto=format&fit=crop&w=1200&q=82',1,4),

 (5,'Apetito y encuentro','Fotografía ilustrativa','https://images.unsplash.com/photo-1473093295043-cdd812d0e601?auto=format&fit=crop&w=1200&q=82',1,5);

INSERT IGNORE INTO `locations` (`id`,`name`,`address`,`phone`,`maps_url`,`hours_note`,`active`,`sort_order`) VALUES

 (1,'Casa central','Calle Cobija 345, entre Moisés Monroy y Manuel Rodríguez. Km 3 de la av. Blanco Galindo, Cochabamba.','4427903','https://maps.app.goo.gl/CxiGhsKdy7Fie48YA','Confirma los horarios por teléfono antes de visitar.',1,1),

 (2,'Sucursal Parque Demetrio Canelas','Parque Demetrio Canelas 1544, casi avenida Medinacelli, Cochabamba.','4028000','https://goo.gl/maps/fvUWsZZRBPRftu7J6','Ubicación publicada por el restaurante. Confirma horarios antes de visitar.',1,2),

 (3,'Zona Beijing (por confirmar)','Referencia en la zona Beijing, Cochabamba. Dirección exacta y condición de sucursal pendientes de confirmación.','','https://maps.google.com/?q=Punto+de+Encuentro+Beijing+Cochabamba','Referencia mencionada públicamente, no confirmada en los canales oficiales consultados. Verifica antes de acudir.',1,3);

INSERT IGNORE INTO `settings` (`setting_key`,`setting_value`) VALUES

 ('brand_tagline','El sabor que nos reúne'),

 ('hero_eyebrow','COCHABAMBA · BOLIVIA'),

 ('hero_title','Punto de Encuentro'),

 ('hero_accent','el sabor que nos reúne'),

 ('hero_description','Nuestra mesa celebra lo mejor de la gastronomía cochabambina. Tradición, carácter y momentos que se quedan contigo.'),

 ('hero_image','https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&w=1800&q=82'),

 ('story_title','No es solo comer. Es encontrarnos.'),

 ('story_body','Punto de Encuentro es una invitación a compartir los sabores que nos representan. Del charque al silpancho, cada especialidad es parte de una historia que sigue reuniendo generaciones.'),

 ('instagram_url','https://www.instagram.com/punto_de_encuentro_bo/'),

 ('facebook_url','https://www.facebook.com/puntoddencuentro'),

 ('public_site_url',''),

 ('video_url',''),

 ('intro_video_url','');


-- -------------------------------------------------------------
-- ACTUALIZACIÓN COMPATIBLE CON INSTALACIONES EXISTENTES
-- No borra tablas, administradores ni datos personalizados.
-- Se puede ejecutar más de una vez (migración idempotente).
-- -------------------------------------------------------------
START TRANSACTION;

-- Completa precios de referencia SOLO si el precio todavía es NULL.
UPDATE `products`
SET `price` = CASE `slug`
  WHEN 'charque' THEN 150.00
  WHEN 'pique-macho' THEN 98.00
  WHEN 'silpancho' THEN 52.00
  WHEN 'milanesa-de-lomo' THEN 86.00
  WHEN 'sopa-de-mani' THEN 34.00
  WHEN 'lomo-montado' THEN 78.00
  WHEN 'picante-de-lengua' THEN 74.00
  WHEN 'lomo-con-chorellana' THEN 88.00
  WHEN 'lengua-a-la-romana' THEN 72.00
  ELSE `price`
END
WHERE `price` IS NULL
  AND `slug` IN (
    'charque', 'pique-macho', 'silpancho', 'milanesa-de-lomo',
    'sopa-de-mani', 'lomo-montado', 'picante-de-lengua',
    'lomo-con-chorellana', 'lengua-a-la-romana'
  );

UPDATE `locations`
SET `name` = 'Sucursal Parque Demetrio Canelas',
    `address` = 'Parque Demetrio Canelas 1544, casi avenida Medinacelli, Cochabamba.',
    `phone` = '4028000',
    `maps_url` = 'https://goo.gl/maps/fvUWsZZRBPRftu7J6',
    `hours_note` = 'Ubicación publicada por el restaurante. Confirma horarios antes de visitar.'
WHERE `id` = 2
  AND `name` IN ('Sucursal', 'Sucursal Beijing');

INSERT INTO `locations`
  (`name`, `address`, `phone`, `maps_url`, `hours_note`, `active`, `sort_order`)
SELECT
  'Zona Beijing (por confirmar)',
  'Referencia en la zona Beijing, Cochabamba. Dirección exacta y condición de sucursal pendientes de confirmación.',
  '',
  'https://maps.google.com/?q=Punto+de+Encuentro+Beijing+Cochabamba',
  'Referencia mencionada públicamente, no confirmada en los canales oficiales consultados. Verifica antes de acudir.',
  1, 3
WHERE NOT EXISTS (
  SELECT 1 FROM `locations` WHERE `name` LIKE '%Beijing%'
);

INSERT INTO `gallery`
  (`title`, `caption`, `image_url`, `active`, `sort_order`)
SELECT
  'Apetito y encuentro',
  'Fotografía editorial referencial',
  'https://images.unsplash.com/photo-1473093295043-cdd812d0e601?auto=format&fit=crop&w=1200&q=82',
  1, 5
WHERE NOT EXISTS (
  SELECT 1 FROM `gallery` WHERE `title` = 'Apetito y encuentro'
);


INSERT IGNORE INTO `settings` (`setting_key`, `setting_value`) VALUES
  ('intro_video_url', ''),
  ('hero_accent', 'el sabor que nos reúne');


UPDATE `settings`
SET `setting_value` = 'Punto de Encuentro'
WHERE `setting_key` = 'hero_title'
  AND `setting_value` = 'Hay sabores que nos vuelven a encontrar.';

COMMIT;

USE `punto_de_encuentro`;
START TRANSACTION;

INSERT IGNORE INTO `categories` (`id`,`name`,`slug`,`description`,`sort_order`,`active`)
VALUES (6,'Bebidas y refrescos','bebidas','Bebidas mencionadas en la carta fotografiada.',6,1);

UPDATE `products` SET `price`=CASE `slug`
 WHEN 'charque' THEN 105.00 WHEN 'pique-macho' THEN 105.00
 WHEN 'silpancho' THEN 70.00 WHEN 'milanesa-de-lomo' THEN 70.00
 WHEN 'sopa-de-mani' THEN 17.00 WHEN 'lomo-montado' THEN 70.00
 WHEN 'picante-de-lengua' THEN 70.00 WHEN 'lomo-con-chorellana' THEN 70.00
 WHEN 'lengua-a-la-romana' THEN 70.00 ELSE `price` END
WHERE (`price` IS NULL) OR
 (`slug`='charque' AND `price`=150.00) OR (`slug`='pique-macho' AND `price`=98.00) OR
 (`slug`='silpancho' AND `price`=52.00) OR (`slug`='milanesa-de-lomo' AND `price`=86.00) OR
 (`slug`='sopa-de-mani' AND `price`=34.00) OR (`slug`='lomo-montado' AND `price`=78.00) OR
 (`slug`='picante-de-lengua' AND `price`=74.00) OR
 (`slug`='lomo-con-chorellana' AND `price`=88.00) OR
 (`slug`='lengua-a-la-romana' AND `price`=72.00);

UPDATE `products` SET `photo_url`='assets/pde/photos/charque-portada.webp' WHERE `slug`='charque' AND (`photo_url`='' OR `photo_url` LIKE 'https://images.unsplash.com/%');
UPDATE `products` SET `photo_url`='assets/pde/photos/pique-macho.webp' WHERE `slug`='pique-macho' AND (`photo_url`='' OR `photo_url` LIKE 'https://images.unsplash.com/%');
UPDATE `products` SET `photo_url`='assets/pde/photos/plato-tradicional.webp' WHERE `slug`='silpancho' AND (`photo_url`='' OR `photo_url` LIKE 'https://images.unsplash.com/%');
UPDATE `products` SET `photo_url`='assets/pde/photos/milanesa-lomo-carta.webp' WHERE `slug`='milanesa-de-lomo' AND (`photo_url`='' OR `photo_url` LIKE 'https://images.unsplash.com/%');
UPDATE `products` SET `photo_url`='assets/pde/photos/sopa-mani-carta.webp' WHERE `slug`='sopa-de-mani' AND (`photo_url`='' OR `photo_url` LIKE 'https://images.unsplash.com/%');
UPDATE `products` SET `photo_url`='assets/pde/photos/lomo-montado-carta.webp' WHERE `slug`='lomo-montado' AND (`photo_url`='' OR `photo_url` LIKE 'https://images.unsplash.com/%');
UPDATE `products` SET `photo_url`='assets/pde/photos/picante-lengua.webp' WHERE `slug`='picante-de-lengua' AND (`photo_url`='' OR `photo_url` LIKE 'https://images.unsplash.com/%');
UPDATE `products` SET `photo_url`='assets/pde/photos/chorellana-carta.webp' WHERE `slug`='lomo-con-chorellana' AND (`photo_url`='' OR `photo_url` LIKE 'https://images.unsplash.com/%');
UPDATE `products` SET `photo_url`='assets/pde/photos/lengua-romana-carta.webp' WHERE `slug`='lengua-a-la-romana' AND (`photo_url`='' OR `photo_url` LIKE 'https://images.unsplash.com/%');

UPDATE `products` SET `description`=CONCAT(`description`, ' Carta fotografiada: medio Bs 105; entero Bs 135. Precios sujetos a confirmación.') WHERE `slug`='charque' AND `description` NOT LIKE '%Carta fotografiada:%';
UPDATE `products` SET `description`=CONCAT(`description`, ' Carta fotografiada: medio Bs 105; entero Bs 135. Precios sujetos a confirmación.') WHERE `slug`='pique-macho' AND `description` NOT LIKE '%Carta fotografiada:%';
UPDATE `products` SET `description`=CONCAT(`description`, ' Carta fotografiada: medio Bs 70; entero Bs 80. Precios sujetos a confirmación.') WHERE `slug`='silpancho' AND `description` NOT LIKE '%Carta fotografiada:%';
UPDATE `products` SET `description`=CONCAT(`description`, ' Carta fotografiada: medio Bs 70; entero Bs 80. Precios sujetos a confirmación.') WHERE `slug`='milanesa-de-lomo' AND `description` NOT LIKE '%Carta fotografiada:%';
UPDATE `products` SET `description`=CONCAT(`description`, ' Carta fotografiada: Bs 17, solo domingos. Precios sujetos a confirmación.') WHERE `slug`='sopa-de-mani' AND `description` NOT LIKE '%Carta fotografiada:%';
UPDATE `products` SET `description`=CONCAT(`description`, ' Carta fotografiada: medio Bs 70; entero Bs 80. Precios sujetos a confirmación.') WHERE `slug`='lomo-montado' AND `description` NOT LIKE '%Carta fotografiada:%';
UPDATE `products` SET `description`=CONCAT(`description`, ' Carta fotografiada: medio Bs 70; entero Bs 80. Precios sujetos a confirmación.') WHERE `slug`='picante-de-lengua' AND `description` NOT LIKE '%Carta fotografiada:%';
UPDATE `products` SET `description`=CONCAT(`description`, ' Carta fotografiada: medio Bs 70; entero Bs 80. Precios sujetos a confirmación.') WHERE `slug`='lomo-con-chorellana' AND `description` NOT LIKE '%Carta fotografiada:%';
UPDATE `products` SET `description`=CONCAT(`description`, ' Carta fotografiada: medio Bs 70; entero Bs 80. Precios sujetos a confirmación.') WHERE `slug`='lengua-a-la-romana' AND `description` NOT LIKE '%Carta fotografiada:%';

INSERT IGNORE INTO `products` (`category_id`,`name`,`slug`,`description`,`ingredients`,`price`,`photo_url`,`badge`,`featured`,`active`,`sort_order`) VALUES
(5,'Lomito a la paila','lomito-a-la-paila','Especialidad de la carta fotografiada. Precio publicado: entero Bs 80, sujeto a confirmación.','Consultar ingredientes y alérgenos en el restaurante.',80.00,'assets/pde/photos/sabor-cbba.webp','De la carta',0,1,10),
(5,'Lomo borracho','lomo-borracho','Especialidad de la carta fotografiada. Precio publicado: entero Bs 80, sujeto a confirmación.','Consultar ingredientes y alérgenos en el restaurante.',80.00,'assets/pde/photos/plato-53.webp','De la carta',0,1,11),
(6,'Coca-Cola 500 cc','coca-cola-500','Refresco. Precio publicado en carta fotografiada, sujeto a confirmación.','Consultar disponibilidad.',12.00,'assets/pde/photos/brindis.webp','',0,1,30),
(6,'Pepsi 500 cc','pepsi-500','Refresco. Precio publicado en carta fotografiada, sujeto a confirmación.','Consultar disponibilidad.',10.00,'assets/pde/photos/brindis.webp','',0,1,31),
(6,'Agua Vital 600 cc','agua-vital-600','Agua con o sin gas. Precio publicado en carta fotografiada, sujeto a confirmación.','Consultar disponibilidad.',10.00,'assets/pde/photos/brindis.webp','',0,1,32),
(6,'Jugo del Valle 1 L','jugo-del-valle-1l','Jugo embotellado. Precio publicado en carta fotografiada, sujeto a confirmación.','Consultar disponibilidad.',17.00,'assets/pde/photos/brindis.webp','',0,1,33);

UPDATE `gallery` SET `image_url`='assets/pde/photos/charque-portada.webp',`title`='Charque tradicional',`caption`='Fotografía proporcionada para el proyecto' WHERE `id`=1 AND (`image_url`='' OR `image_url` LIKE 'https://images.unsplash.com/%');
UPDATE `gallery` SET `image_url`='assets/pde/photos/salon.webp',`title`='El comedor',`caption`='Fotografía proporcionada para el proyecto' WHERE `id`=2 AND (`image_url`='' OR `image_url` LIKE 'https://images.unsplash.com/%');
UPDATE `gallery` SET `image_url`='assets/pde/photos/fuente-jardin.webp',`title`='Nuestra fuente',`caption`='Fotografía proporcionada para el proyecto' WHERE `id`=3 AND (`image_url`='' OR `image_url` LIKE 'https://images.unsplash.com/%');
UPDATE `gallery` SET `image_url`='assets/pde/photos/salon-2.webp',`title`='La casa',`caption`='Fotografía proporcionada para el proyecto' WHERE `id`=4 AND (`image_url`='' OR `image_url` LIKE 'https://images.unsplash.com/%');
UPDATE `gallery` SET `image_url`='assets/pde/photos/jardin-patio.webp',`title`='Patio y jardín',`caption`='Fotografía proporcionada para el proyecto' WHERE `id`=5 AND (`image_url`='' OR `image_url` LIKE 'https://images.unsplash.com/%');
UPDATE `promotions` SET `image_url`='assets/pde/photos/charque-mesa.webp' WHERE `id`=1 AND (`image_url`='' OR `image_url` LIKE 'https://images.unsplash.com/%');
UPDATE `promotions` SET `image_url`='assets/pde/photos/salon-2.webp' WHERE `id`=2 AND (`image_url`='' OR `image_url` LIKE 'https://images.unsplash.com/%');
UPDATE `promotions` SET `image_url`='assets/pde/photos/fuente-jardin.webp' WHERE `id`=3 AND (`image_url`='' OR `image_url` LIKE 'https://images.unsplash.com/%');

UPDATE `settings` SET `setting_value`='assets/pde/photos/charque-tradicion.webp'
 WHERE `setting_key`='hero_image' AND (`setting_value`='' OR `setting_value` LIKE 'https://images.unsplash.com/%');
INSERT INTO `settings` (`setting_key`,`setting_value`)
VALUES ('intro_video_url','assets/pde/video/ambiente-restaurante.mp4')
ON DUPLICATE KEY UPDATE `setting_value`=IF(`setting_value`='',VALUES(`setting_value`),`setting_value`);
UPDATE `settings` SET `setting_value`='assets/pde/video/ambiente-restaurante.mp4'
WHERE `setting_key`='video_url' AND `setting_value`='';
COMMIT;
