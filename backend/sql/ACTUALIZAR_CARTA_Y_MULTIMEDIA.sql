-- PUNTO_DE_ENCUENTRO · INTEGRACIÓN MULTIMEDIA / CARTA FOTOGRAFIADA
-- Para una base existente, importar ESTE archivo desde phpMyAdmin luego del respaldo.
-- Solo ajusta precios anteriores de demostración o vacíos. Respeta precios personalizados.
-- Precios transcritos de la fotografía de la carta entregada para el proyecto:
-- NO garantizan precios vigentes; confirmar con restaurante.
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

-- Enlaces locales a fotografías recortadas del material entregado.
-- Nunca reemplaza imágenes cargadas por el administrador.
UPDATE `products` SET `photo_url`='assets/pde/photos/charque-portada.webp' WHERE `slug`='charque' AND (`photo_url`='' OR `photo_url` LIKE 'https://images.unsplash.com/%');
UPDATE `products` SET `photo_url`='assets/pde/photos/pique-macho.webp' WHERE `slug`='pique-macho' AND (`photo_url`='' OR `photo_url` LIKE 'https://images.unsplash.com/%');
UPDATE `products` SET `photo_url`='assets/pde/photos/plato-tradicional.webp' WHERE `slug`='silpancho' AND (`photo_url`='' OR `photo_url` LIKE 'https://images.unsplash.com/%');
UPDATE `products` SET `photo_url`='assets/pde/photos/milanesa-lomo-carta.webp' WHERE `slug`='milanesa-de-lomo' AND (`photo_url`='' OR `photo_url` LIKE 'https://images.unsplash.com/%');
UPDATE `products` SET `photo_url`='assets/pde/photos/sopa-mani-carta.webp' WHERE `slug`='sopa-de-mani' AND (`photo_url`='' OR `photo_url` LIKE 'https://images.unsplash.com/%');
UPDATE `products` SET `photo_url`='assets/pde/photos/lomo-montado-carta.webp' WHERE `slug`='lomo-montado' AND (`photo_url`='' OR `photo_url` LIKE 'https://images.unsplash.com/%');
UPDATE `products` SET `photo_url`='assets/pde/photos/picante-lengua.webp' WHERE `slug`='picante-de-lengua' AND (`photo_url`='' OR `photo_url` LIKE 'https://images.unsplash.com/%');
UPDATE `products` SET `photo_url`='assets/pde/photos/chorellana-carta.webp' WHERE `slug`='lomo-con-chorellana' AND (`photo_url`='' OR `photo_url` LIKE 'https://images.unsplash.com/%');
UPDATE `products` SET `photo_url`='assets/pde/photos/lengua-romana-carta.webp' WHERE `slug`='lengua-a-la-romana' AND (`photo_url`='' OR `photo_url` LIKE 'https://images.unsplash.com/%');

-- Detalle de tamaños publicado en la fotografía de la carta.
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
