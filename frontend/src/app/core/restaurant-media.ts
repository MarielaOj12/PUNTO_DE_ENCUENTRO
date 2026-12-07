import { SiteContent } from './models';

const root = 'assets/pde/photos/';
const productPhotos: Record<string,string> = {"charque": "charque-portada", "pique-macho": "pique-macho", "silpancho": "plato-tradicional", "milanesa-de-lomo": "milanesa-lomo-carta", "sopa-de-mani": "sopa-mani-carta", "lomo-montado": "lomo-montado-carta", "picante-de-lengua": "picante-lengua", "lomo-con-chorellana": "chorellana-carta", "lengua-a-la-romana": "lengua-romana-carta", "lomito-a-la-paila": "sabor-cbba", "lomo-borracho": "plato-53"};
const photographedPrices: Record<string,{start:number,full?:number,legacy?:number[]}> = {"charque": {"start": 105, "full": 135, "legacy": [150]}, "pique-macho": {"start": 105, "full": 135, "legacy": [98]}, "silpancho": {"start": 70, "full": 80, "legacy": [52]}, "milanesa-de-lomo": {"start": 70, "full": 80, "legacy": [86]}, "sopa-de-mani": {"start": 17, "legacy": [34]}, "lomo-montado": {"start": 70, "full": 80, "legacy": [78]}, "picante-de-lengua": {"start": 70, "full": 80, "legacy": [74]}, "lomo-con-chorellana": {"start": 70, "full": 80, "legacy": [88]}, "lengua-a-la-romana": {"start": 70, "full": 80, "legacy": [72]}, "lomito-a-la-paila": {"start": 80, "legacy": []}, "lomo-borracho": {"start": 80, "legacy": []}};
const promotionPhotos = ['salon','charque-mesa','fuente-jardin'];
const galleryPhotos = ['charque-portada','pique-macho','fuente-jardin','salon-2','jardin-patio'];
const startsWithStock = (url:string|undefined|null) => !url || url.includes('images.unsplash.com');

/** Only replaces initial illustration URLs and known demonstration prices.
 * Changes made by the restaurant administrator are deliberately preserved.
 */
export function withRestaurantMedia(source:SiteContent):SiteContent{
  return {
    ...source,
    products:source.products.map(product=>{
      const mapping=photographedPrices[product.slug];
      const cover=productPhotos[product.slug];
      const p=Number(product.price);
      const isSeedPrice=product.price===null || (mapping?.legacy||[]).includes(p);
      let description=product.description;
      if(mapping && isSeedPrice && !description.includes('Carta fotografiada:')){
        const sizes=mapping.full ? `medio Bs ${mapping.start}; entero Bs ${mapping.full}` : `Bs ${mapping.start}`;
        const note=product.slug==='sopa-de-mani'?' (solo domingos)':'';
        description=`${description} Carta fotografiada: ${sizes}${note}. Valores sujetos a confirmación.`;
      }
      return {...product,
        description,
        price:mapping && isSeedPrice ? mapping.start : product.price,
        photo_url:cover && startsWithStock(product.photo_url) ? `${root}${cover}.webp` : product.photo_url
      };
    }),
    gallery:source.gallery.map((photo,i)=>({...photo,image_url:startsWithStock(photo.image_url)?`${root}${galleryPhotos[i%galleryPhotos.length]}.webp`:photo.image_url})),
    promotions:source.promotions.map((promo,i)=>({...promo,image_url:startsWithStock(promo.image_url)?`${root}${promotionPhotos[i%promotionPhotos.length]}.webp`:promo.image_url})),
    settings:{...source.settings,
      hero_image:startsWithStock(source.settings['hero_image'])?`${root}charque-tradicion.webp`:source.settings['hero_image'],
      video_url:source.settings['video_url']||'assets/pde/video/ambiente-restaurante.mp4'
    }
  };
}
