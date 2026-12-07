import { SiteContent } from './models';
const photo = (id:string, width=1200) => `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${width}&q=82`;

export const DEMO: SiteContent = {
  demo:true,
  categories:[
    {id:1,name:'Todos los sabores',slug:'todos',description:'Descubre nuestro menú',sort_order:0,active:1},
    {id:2,name:'Emblemas de la casa',slug:'emblemas',description:'Los esenciales',sort_order:1,active:1},
    {id:3,name:'Tradición criolla',slug:'criollos',description:'Cocina que nos une',sort_order:2,active:1},
    {id:4,name:'Sopas y sabores',slug:'sopas',description:'Algo para comenzar',sort_order:3,active:1},
    {id:5,name:'Lomos y milanesas',slug:'lomos',description:'Especialidades de la casa',sort_order:4,active:1}
  ],
  products:[
    {id:1,category_id:2,name:'Charque',slug:'charque',description:'Un clásico de nuestra tierra, protagonista de los encuentros alrededor de la mesa.',ingredients:'Consulta los ingredientes y acompañamientos con el restaurante.',price:150,photo_url:photo('photo-1546833999-b9f581a1996d'),badge:'El protagonista',featured:1,active:1,sort_order:1},
    {id:2,category_id:2,name:'Pique macho',slug:'pique-macho',description:'Sabor intenso, tradición y ganas de compartir en cada encuentro.',ingredients:'Consulta los ingredientes y acompañamientos con el restaurante.',price:98,photo_url:photo('photo-1504674900247-0877df9cc836'),badge:'Favorito',featured:1,active:1,sort_order:2},
    {id:3,category_id:3,name:'Silpancho',slug:'silpancho',description:'Un imprescindible de Cochabamba que celebra nuestra identidad gastronómica.',ingredients:'Consulta los ingredientes y acompañamientos con el restaurante.',price:52,photo_url:photo('photo-1547592180-85f173990554'),badge:'Tradicional',featured:1,active:1,sort_order:3},
    {id:4,category_id:5,name:'Milanesa de lomo',slug:'milanesa-de-lomo',description:'Una especialidad para disfrutar a tu ritmo y acompañar una buena conversación.',ingredients:'Consulta los ingredientes y acompañamientos con el restaurante.',price:86,photo_url:photo('photo-1432139555190-58524dae6a55'),badge:'Especial',featured:0,active:1,sort_order:4},
    {id:5,category_id:4,name:'Sopa de maní',slug:'sopa-de-mani',description:'Calidez, historia y ese sabor casero que siempre apetece.',ingredients:'Consulta los ingredientes y acompañamientos con el restaurante.',price:34,photo_url:photo('photo-1547592180-85f173990554'),badge:'Con tradición',featured:0,active:1,sort_order:5},
    {id:6,category_id:5,name:'Lomo montado',slug:'lomo-montado',description:'Una propuesta clásica del repertorio del restaurante.',ingredients:'Consulta los ingredientes y acompañamientos con el restaurante.',price:78,photo_url:photo('photo-1546833999-b9f581a1996d'),badge:'Contundente',featured:0,active:1,sort_order:6},
    {id:7,category_id:3,name:'Picante de lengua',slug:'picante-de-lengua',description:'De las recetas que hacen singular a nuestra gastronomía.',ingredients:'Consulta los ingredientes y acompañamientos con el restaurante.',price:74,photo_url:photo('photo-1544025162-d76694265947'),badge:'Criollo',featured:0,active:1,sort_order:7},
    {id:8,category_id:5,name:'Lomo con chorellana',slug:'lomo-con-chorellana',description:'Otro de los sabores tradicionales que puedes descubrir en la casa.',ingredients:'Consulta los ingredientes y acompañamientos con el restaurante.',price:88,photo_url:photo('photo-1546833999-b9f581a1996d'),badge:'Recomendado',featured:0,active:1,sort_order:8},
    {id:9,category_id:3,name:'Lengua a la romana',slug:'lengua-a-la-romana',description:'Cocina de raíz boliviana, con carácter propio.',ingredients:'Consulta los ingredientes y acompañamientos con el restaurante.',price:72,photo_url:photo('photo-1504674900247-0877df9cc836'),badge:'Casa',featured:0,active:1,sort_order:9}
  ],
  promotions:[
    {id:1,title:'Nuestra esencia, en cada plato',subtitle:'Lo que nos hace únicos',description:'El charque y los clásicos cochabambinos merecen un lugar especial. Esta tarjeta editorial es editable desde el panel.',image_url:photo('photo-1517248135467-4c7edcad34c4'),cta_label:'Conoce el menú',cta_link:'/menu',starts_at:null,ends_at:null,active:1,sort_order:1,is_demo:1},
    {id:2,title:'Momentos para compartir',subtitle:'Aquí comienza la historia',description:'Reúne a quienes más quieres alrededor de una buena mesa.',image_url:photo('photo-1414235077428-338989a2e8c0'),cta_label:'Dónde encontrarnos',cta_link:'/visitanos',starts_at:null,ends_at:null,active:1,sort_order:2,is_demo:1},
    {id:3,title:'Lo mejor es compartir',subtitle:'Tradición y encuentro',description:'Una invitación editorial a reunirnos alrededor de nuestros sabores, no es una promoción comercial.',image_url:photo('photo-1514933651103-005eec06c04b'),cta_label:'Ver portada',cta_link:'/',starts_at:null,ends_at:null,active:1,sort_order:3,is_demo:1}
  ],
  gallery:[
    {id:1,title:'Sabor para compartir',caption:'Fotografía editorial',image_url:photo('photo-1517248135467-4c7edcad34c4'),sort_order:1,active:1},
    {id:2,title:'Momento Punto de Encuentro',caption:'Fotografía editorial',image_url:photo('photo-1414235077428-338989a2e8c0'),sort_order:2,active:1},
    {id:3,title:'Una mesa, mil historias',caption:'Fotografía editorial',image_url:photo('photo-1552566626-52f8b828add9'),sort_order:3,active:1},
    {id:4,title:'Escena gastronómica',caption:'Fotografía editorial',image_url:photo('photo-1514933651103-005eec06c04b'),sort_order:4,active:1},
    {id:5,title:'Apetito y encuentro',caption:'Fotografía editorial',image_url:photo('photo-1473093295043-cdd812d0e601'),sort_order:5,active:1}
  ],
  locations:[
    {id:1,name:'Casa central',address:'Calle Cobija 345, Cochabamba, Bolivia.',phone:'4427903',maps_url:'https://maps.app.goo.gl/CxiGhsKdy7Fie48YA',hours_note:'Referencia pública: martes a domingo, atención desde el mediodía. Confirma horarios por teléfono.',sort_order:1,active:1},
    {id:2,name:'Sucursal Parque Demetrio Canelas',address:'Parque Demetrio Canelas 1544, casi avenida Medinacelli, Cochabamba.',phone:'4028000',maps_url:'https://goo.gl/maps/fvUWsZZRBPRftu7J6',hours_note:'Ubicación publicada por el restaurante. Confirma horarios antes de visitar.',sort_order:2,active:1},
    {id:3,name:'Zona Beijing (por confirmar)',address:'Referencia en la zona Beijing, Cochabamba. Dirección exacta y condición de sucursal pendientes de confirmación.',phone:'',maps_url:'https://maps.google.com/?q=Punto+de+Encuentro+Beijing+Cochabamba',hours_note:'Referencia mencionada públicamente, no confirmada en los canales oficiales consultados. Verifica antes de acudir.',sort_order:3,active:1}
  ],
  settings:{brand_tagline:'El sabor que nos reúne',hero_eyebrow:'COCHABAMBA · BOLIVIA',hero_title:'Punto de Encuentro',hero_accent:'el sabor que nos reúne',hero_description:'Nuestra mesa celebra lo mejor de la gastronomía cochabambina. Tradición, carácter y momentos que se quedan contigo.',hero_image:photo('photo-1504674900247-0877df9cc836',1800),story_title:'No es solo comer. Es encontrarnos.',story_body:'Punto de Encuentro es una invitación a compartir los sabores que nos representan. Del charque al silpancho, cada especialidad es parte de una historia que sigue reuniendo generaciones.',instagram_url:'https://www.instagram.com/punto_de_encuentro_bo/',facebook_url:'https://www.facebook.com/puntoddencuentro',public_site_url:'',video_url:'',intro_video_url:''}
};
