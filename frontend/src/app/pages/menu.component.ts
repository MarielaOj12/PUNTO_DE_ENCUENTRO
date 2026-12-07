import { Component, computed, effect, inject, signal, OnInit } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { ApiService } from '../core/api.service';
import { AudioService } from '../core/audio.service';
import { Product } from '../core/models';

@Component({selector:'app-menu',standalone:true,imports:[FormsModule,RouterLink],template:`
<section class="sub-hero menu-hero"><div class="sub-hero-image" style="background-image:linear-gradient(90deg,rgba(19,25,20,.92),rgba(19,25,20,.42)),url('assets/pde/photos/charque-plato.webp')"></div><div class="layout sub-hero-inner"><span class="eyebrow light">01 / EXPLORA NUESTROS SABORES</span><h1>Una carta para<br><em>reencontrarnos.</em></h1><p>Recorre nuestros clásicos, encuentra tu favorito y descubre los sabores de Cochabamba.</p></div><span class="sub-hero-index">NUESTRA CARTA / 2026</span></section>
<section class="menu-body section-pad"><div class="layout"><div class="menu-topline"><div><span class="eyebrow"><span class="asterisk">✳</span> TODOS LOS SABORES</span><h2>Elige lo que <em>te inspira.</em></h2></div><div class="menu-toolbar"><label class="search-field"><span>⌕</span><input type="search" [ngModel]="search()" (ngModelChange)="search.set($event)" placeholder="Buscar un plato..." aria-label="Buscar plato"><span class="search-shortcut">BUSCAR</span></label><button class="fav-filter" [class.selected]="onlyFavorites()" (click)="onlyFavorites.update(x=>!x)" title="Mostrar favoritos">{{onlyFavorites()?'♥':'♡'}} <span>Favoritos</span></button></div></div>
<div class="pde-menu-proof"><span>Precios publicados en la carta fotografiada</span><button type="button" (click)="showMenuPhoto.set(true); photoChoice.set('platos')">Ver carta original <span>↗</span></button></div>
<div class="menu-categories" role="group" aria-label="Filtrar por categoría"><button [class.active]="selectedCategory()===0" (click)="selectedCategory.set(0)">Todos <span>{{allProducts().length}}</span></button>@for(c of categories();track c.id){<button [class.active]="selectedCategory()===c.id" (click)="selectedCategory.set(c.id)">{{c.name}} <span>{{countCategory(c.id)}}</span></button>}</div>
<div class="menu-results-line"><span>{{filtered().length}} SABORES ENCONTRADOS</span><label>ORDENAR <select [ngModel]="sort()" (ngModelChange)="sort.set($event)"><option value="featured">Destacados</option><option value="name">Nombre A–Z</option><option value="priceAsc">Precio: menor a mayor</option><option value="priceDesc">Precio: mayor a menor</option></select></label></div>
<div class="menu-grid">@for(p of filtered();track p.id){<article class="dish-card"><button class="dish-photo" (click)="selected.set(p)" [attr.aria-label]="'Ver detalle de '+p.name"><img [src]="p.photo_url || fallback" [alt]="'Fotografía del material compartido de '+p.name" loading="lazy" (error)="imageError($event)">@if(p.badge){<span class="dish-badge">{{p.badge}}</span>}<span class="dish-discover">VER DETALLE ↗</span></button><div class="dish-info"><div><span class="dish-category">{{categoryName(p.category_id)}}</span><button class="dish-fav" (click)="toggleFavorite(p.id)" [attr.aria-label]="favorites().includes(p.id)?'Quitar favorito':'Añadir favorito'">{{favorites().includes(p.id)?'♥':'♡'}}</button></div><h3><button (click)="selected.set(p)">{{p.name}}</button></h3><p>{{p.description}}</p><div class="dish-bottom"><span>{{price(p)}} <small class="estimated-label">REFERENCIAL</small></span><button (click)="selected.set(p)" aria-label="Ver detalle">↗</button></div></div></article>}</div>
@if(!filtered().length){<div class="empty-results"><span>✳</span><h3>No encontramos ese sabor</h3><p>Prueba con otro término o explora todas las categorías.</p><button class="btn btn-primary" (click)="reset()">Ver todos los platos <span>↗</span></button></div>}
<div class="menu-end"><span>✦</span><p>Precios estimados para demostración académica. Confirma importes, ingredientes y disponibilidad directamente en el restaurante.</p><a routerLink="/visitanos">¿Tienes preguntas? Visítanos ↗</a></div></div></section>
@if(showMenuPhoto()){
  <div class="pde-original-backdrop" role="dialog" aria-modal="true" aria-label="Fotografía de la carta original" (click)="showMenuPhoto.set(false)">
    <div class="pde-original-panel" (click)="$event.stopPropagation()">
      <div class="pde-original-head"><div><span>REFERENCIA FOTOGRÁFICA</span><h2>La carta de la casa.</h2></div><button (click)="showMenuPhoto.set(false)" aria-label="Cerrar">✕</button></div>
      <div class="pde-original-tabs"><button [class.active]="photoChoice()==='platos'" (click)="photoChoice.set('platos')">Platos</button><button [class.active]="photoChoice()==='bebidas'" (click)="photoChoice.set('bebidas')">Bebidas</button></div>
      <img [src]="photoChoice()==='platos'?'assets/pde/photos/carta-fotografiada-platos.webp':'assets/pde/photos/carta-fotografiada-bebidas.webp'" alt="Carta original fotografiada y aportada para el proyecto">
      <p>La fotografía documenta precios publicados en el momento de su captura. Confirma los importes actuales con el restaurante.</p>
    </div>
  </div>
}
@if(selected()){
<div class="modal-backdrop" (click)="selected.set(null)" role="presentation"><section class="dish-modal" role="dialog" aria-modal="true" [attr.aria-label]="selected()!.name" (click)="$event.stopPropagation()"><button class="modal-close" (click)="selected.set(null)" aria-label="Cerrar detalle">✕</button><div class="modal-image"><img [src]="selected()!.photo_url || fallback" [alt]="selected()!.name" (error)="imageError($event)"></div><div class="modal-copy"><span class="eyebrow"><span class="asterisk">✳</span> {{categoryName(selected()!.category_id)}}</span><h2>{{selected()!.name}}</h2><p>{{selected()!.description}}</p><div class="modal-info-label">INGREDIENTES Y ALÉRGENOS</div><p class="ingredients">{{selected()!.ingredients || 'Consulta ingredientes y alérgenos al restaurante.'}}</p><div class="modal-price">{{price(selected()!)}} <small class="estimated-label">Precio referencial · confirmar en el local</small></div><div class="modal-buttons"><button class="btn btn-primary" (click)="toggleFavorite(selected()!.id)">{{favorites().includes(selected()!.id)?'♥ En favoritos':'♡ Guardar favorito'}}</button><button class="btn btn-soft" (click)="audio.narrate(selected()!.name+'. '+selected()!.description)">♫ Escuchar descripción</button></div><div class="modal-disclaimer">Fotografía aportada para el proyecto. Precios de carta fotografiada, sujetos a modificaciones.</div></div></section></div>}
`})
export class MenuComponent implements OnInit {
 readonly api=inject(ApiService); readonly audio=inject(AudioService);private route=inject(ActivatedRoute);
 readonly selectedCategory=signal(0);readonly search=signal('');readonly sort=signal('featured');readonly onlyFavorites=signal(false);readonly selected=signal<Product|null>(null);readonly requestedSlug=signal<string|null>(null);
 readonly fallback='assets/images/food-fallback.svg';
 readonly showMenuPhoto=signal(false); readonly photoChoice=signal<'platos'|'bebidas'>('platos');
 readonly favorites=signal<number[]>(this.loadFavorites());
 readonly allProducts=computed(()=>this.api.content().products.filter(p=>+p.active===1));
 readonly categories=computed(()=>this.api.content().categories.filter(c=>+c.active===1&&c.slug!=='todos'));
 readonly filtered=computed(()=>{let a=[...this.allProducts()];const q=this.search().toLocaleLowerCase('es').trim();if(q)a=a.filter(p=>(p.name+' '+p.description+' '+p.badge).toLocaleLowerCase('es').includes(q));if(this.selectedCategory())a=a.filter(p=>p.category_id==this.selectedCategory());if(this.onlyFavorites())a=a.filter(p=>this.favorites().includes(p.id));switch(this.sort()){case 'name': a.sort((x,y)=>x.name.localeCompare(y.name,'es'));break;case 'priceAsc':a.sort((x,y)=>(x.price??Infinity)-(y.price??Infinity));break;case 'priceDesc':a.sort((x,y)=>(y.price??-1)-(x.price??-1));break;default:a.sort((x,y)=>(+y.featured)-(+x.featured)||x.sort_order-y.sort_order);}return a;});
 constructor(){effect(()=>{const slug=this.requestedSlug();if(!slug)return;const product=this.allProducts().find(x=>x.slug===slug);if(product)this.selected.set(product);});}
 ngOnInit(){this.route.queryParamMap.subscribe(p=>this.requestedSlug.set(p.get('plato')));}
 categoryName(id:number){return this.categories().find(c=>c.id==id)?.name||'Especialidad';}
 countCategory(id:number){return this.allProducts().filter(p=>p.category_id==id).length;}
 price(p:Product){const value=(p.price!==null && p.price!==undefined && Number(p.price)>0)?Number(p.price):this.estimatedPrice(p);return value?`Bs ${value.toFixed(2)}`:'Consultar precio';}
 estimatedPrice(p:Product){const bySlug:Record<string,number>={charque:150,'pique-macho':98,silpancho:52,'milanesa-de-lomo':86,'sopa-de-mani':34,'lomo-montado':78,'picante-de-lengua':74,'lomo-con-chorellana':88,'lengua-a-la-romana':72};return bySlug[p.slug]??0;}
 imageError(e:Event){const img=e.target as HTMLImageElement;if(!img.src.endsWith('food-fallback.svg'))img.src=this.fallback;}
 toggleFavorite(id:number){this.favorites.update(a=>a.includes(id)?a.filter(x=>x!==id):[...a,id]);try{localStorage.setItem('pde_favorites',JSON.stringify(this.favorites()));}catch{} this.audio.chime();}
 private loadFavorites():number[]{try {const v=JSON.parse(localStorage.getItem('pde_favorites')||'[]');return Array.isArray(v)?v.filter(x=>typeof x==='number'):[];}catch{return [];}}
 reset(){this.search.set('');this.selectedCategory.set(0);this.onlyFavorites.set(false);}
}
