import { Component, computed, effect, ElementRef, inject, OnDestroy, OnInit, signal, ViewChild } from '@angular/core';
import { RouterLink } from '@angular/router';
import { ApiService } from '../core/api.service';
import { AudioService } from '../core/audio.service';
import { Product } from '../core/models';
import { LOCAL_PHOTOS } from '../core/photo-collection';

type Scene = {
  key: string;
  kicker: string;
  title: string;
  accent: string;
  body: string;
  image: string;
  ctaLabel: string;
  ctaLink: string;
};

@Component({selector:'app-home',standalone:true,imports:[RouterLink],template:`
<div class="home-experience">
  @if(introVisible()){
    <section class="intro-overlay cinema-interaction" data-cinematic-surface
      [class.intro-leaving]="introLeaving()"
      (pointerenter)="startPeek($event,'intro')" (pointermove)="movePeek($event,'intro')" (pointerleave)="stopPeek()"
      (click)="skipIntro()" (keydown.enter)="skipIntro()" (keydown.space)="skipIntro()"
      role="button" tabindex="0" aria-label="Continuar desde el video introductorio a la portada">
      @if (introReady()) {
        <!-- Se prepara el video después de cargar ajustes o al vencer una espera breve. -->
        <video class="intro-video" autoplay muted playsinline preload="auto"
          [src]="introVideo()" [poster]="introPoster()"
          (loadedmetadata)="introMetadata($event)"
          (playing)="introPlaying($event)"
          (ended)="skipIntro()"
          (error)="introError($event)"
          aria-hidden="true"></video>
      }
      <div class="cinema-peek-layer cinema-peek-intro" [class.peek-visible]="peekVisible() && peekSurface()==='intro'"
        [style.backgroundImage]="heroSceneBackground()" [style.clipPath]="peekClip()"></div>
      <div class="cinema-video-vignette"></div>
    </section>
  }

  <section class="hero-cinematic cinema-interaction" data-cinematic-surface
    [class.intro-preparing]="introVisible() && !introLeaving()"
    [class.intro-revealing]="introLeaving()"
    [class.scene-crossfade]="sceneTransitioning()"
    [class.scene-text-out]="sceneTextFading()"
    (pointerenter)="startPeek($event,'hero')" (pointermove)="movePeek($event,'hero')" (pointerleave)="stopPeek()"
    (click)="heroClick($event)" (keydown.enter)="nextScene()" (keydown.space)="nextScene()"
    role="button" tabindex="0" aria-label="Cambiar a la siguiente escena visual de Punto de Encuentro">
    <!-- Same cover geometry on both layers: the mask shows the NEXT photograph in its
         true fullscreen position, rather than a separate cropped thumbnail cursor. -->
    <div class="cinema-reveal cinema-reveal-base" [style.backgroundImage]="heroSceneBackground()"></div>
    <div class="cinema-reveal cinema-peek-layer cinema-peek-hero"
      [class.peek-visible]="peekVisible() && peekSurface()==='hero'"
      [style.backgroundImage]="nextSceneBackground()"
      [style.clipPath]="peekClip()"></div>
    <!-- El clic conserva la forma orgánica pero expande una capa compuesta con
         transformaciones, evitando interpolar 32 vértices sobre toda la pantalla. -->
    <div class="cinema-click-reveal" [class.click-visible]="sceneTransitioning()" [class.click-fading-out]="sceneOverlayFading()" aria-hidden="true">
      <div class="cinema-click-shape" #clickShape>
        <div class="cinema-click-picture" #clickPicture></div>
      </div>
    </div>
    <div class="hero-cinematic-shade"></div>
    <div class="hero-cinematic-noise"></div>
    <div class="layout hero-cinematic-inner cinema-layout">
      <div class="hero-cinematic-copy cinema-title" [class.copy-enter]="sceneAppearing()">
        <span class="eyebrow light">{{textScene().kicker}}</span>
        <h1>{{textScene().title}}<br><em>{{textScene().accent}}</em></h1>
        <p>{{textScene().body}}</p>
      </div>
    </div>
  </section>

</div>

<div class="brand-ticker" aria-hidden="true"><div>HECHO EN COCHABAMBA <span>✦</span> SABORES QUE NOS UNEN <span>✦</span> TRADICIÓN VIVA <span>✦</span> EXPERIENCIA INMERSIVA <span>✦</span> HECHO EN COCHABAMBA <span>✦</span> SABORES QUE NOS UNEN <span>✦</span> TRADICIÓN VIVA <span>✦</span></div></div>

<section class="section-pad featured-section" id="sabores">
  <div class="layout">
    <div class="section-intro-grid"><div><span class="eyebrow"><span class="asterisk">✳</span> DESDE NUESTRA COCINA</span><h2>Platos que hablan<br><em>por sí solos.</em></h2></div><div class="section-intro-side"><p>Hay recetas que no necesitan presentación. Descubre los sabores que forman parte de nuestra identidad y de los mejores encuentros.</p><a class="text-link" routerLink="/menu">Ver la carta completa <span>↗</span></a></div></div>
    <div class="featured-grid">
      @for(product of featured(); track product.id; let i=$index){
      <a class="featured-card" [routerLink]="['/menu']" [queryParams]="{plato:product.slug}" [class.featured-main]="i===0">
        <div class="image-cover"><img [src]="product.photo_url || fallback" [alt]="'Imagen ilustrativa de '+product.name" loading="lazy" decoding="async" (error)="imageError($event)"></div>
        <div class="featured-image-tint"></div><div class="featured-card-top"><span>0{{i+1}} / SELECCIÓN DE LA CASA</span><span class="icon-round">↗</span></div>
        <div class="featured-card-bottom"><span class="featured-tag">{{product.badge||'TRADICIÓN'}}</span><h3>{{product.name}}</h3><p>{{product.description}}</p></div>
      </a>
      }
    </div>
    <div class="feature-note"><span>✦</span> FOTOGRAFÍAS PROPORCIONADAS PARA EL PROYECTO · PRECIOS DE CARTA FOTOGRAFIADA, SUJETOS A CAMBIOS.</div>
  </div>
</section>

<section class="slow-gallery" aria-label="Galería fotográfica en movimiento">
  <div class="slow-gallery-heading layout">
    <span class="eyebrow"><span class="asterisk">✳</span> MOMENTOS Y SABORES</span>
    <h2>Instantes que <em>nos reúnen.</em></h2>
    <p>Una colección visual de sabores y encuentros.</p>
  </div>
  <div class="slow-gallery-window">
    <div class="slow-gallery-track">
      @for(repeat of [0,1];track repeat){
        <div class="slow-gallery-group" [attr.aria-hidden]="repeat===1?'true':null">
          @for(photo of driftPhotos();track photo.key){
            <button class="slow-gallery-tile" type="button" [attr.tabindex]="repeat===1?-1:0"
              [attr.aria-label]="'Ampliar '+photo.title" (click)="openGallery(photo.url,photo.title)">
              <img [src]="thumbnail(photo.url)" [alt]="photo.title" loading="lazy" decoding="async" (error)="imageError($event)">
              <span>{{photo.title}}</span>
            </button>
          }
        </div>
      }
    </div>
  </div>
  <div class="slow-gallery-footnote layout">Momentos y fotografías aportados para el proyecto de Punto de Encuentro.</div>
</section>


<section class="pde-reels" aria-label="Videos reales de Punto de Encuentro">
  <div class="layout pde-reels-title"><div><span class="eyebrow light">REGISTROS DE NUESTRA CASA / 2026</span><h2>Momentos <em>en movimiento.</em></h2></div><p>Un recorrido audiovisual por nuestro ambiente, la mesa y los sabores que nos reúnen.</p></div>
  <div class="layout pde-reels-grid">
    <div class="pde-reel pde-reel-wide">@if(!ambientVideoMissing()){
      <video controls playsinline preload="metadata" poster="assets/pde/photos/fuente-jardin.webp" src="assets/pde/video/ambiente-restaurante.mp4" (error)="ambientVideoMissing.set(true)" aria-label="Recorrido en video del restaurante"></video>
    }@else{
      <img class="pde-reel-fallback" src="assets/pde/photos/fuente-jardin.webp" alt="Fuente y jardín de Punto de Encuentro" loading="lazy" decoding="async">
    }<div class="pde-reel-caption"><span>01 / NUESTRA CASA</span><strong>El ambiente</strong></div></div>
    <div class="pde-reel"><video controls playsinline preload="metadata" poster="assets/pde/photos/charque-portada.webp" src="assets/pde/video/charque-en-mesa.mp4"></video><div class="pde-reel-caption"><span>02 / ESPECIALIDAD</span><strong>Charque en primer plano</strong></div></div>
    <div class="pde-reel"><video controls playsinline preload="metadata" poster="assets/pde/photos/pique-macho.webp" src="assets/pde/video/sabores-en-video.mp4"></video><div class="pde-reel-caption"><span>03 / COMPARTIR</span><strong>Sabores en la mesa</strong></div></div>
  </div>
</section>
<section class="story-feature" id="esencia"><div class="story-visual">@if(content().settings['video_url'] && !storyVideoMissing()){<video [src]="content().settings['video_url']" controls playsinline preload="metadata" [poster]="content().settings['hero_image']" (error)="storyVideoMissing.set(true)" aria-label="Video promocional del restaurante"></video>}@else{<img src="assets/pde/photos/salon-2.webp" alt="Interior de Punto de Encuentro" loading="lazy" decoding="async" (error)="imageError($event)">}<div class="story-frame-label">LA ESENCIA / 02</div></div><div class="story-content"><div class="story-content-inner"><span class="eyebrow light">MÁS QUE GASTRONOMÍA</span><h2>{{content().settings['story_title']}}</h2><span class="story-divider">✦</span><p>{{content().settings['story_body']}}</p><a class="btn btn-outline-light" routerLink="/historia">Descubre nuestra historia <span>↗</span></a></div><div class="ghost-number">02</div></div></section>

<section class="section-pad promo-section"><div class="layout"><div class="promo-head"><div><span class="eyebrow"><span class="asterisk">✳</span> SELECCIÓN ESPECIAL</span><h2>Lo que está <em>pasando.</em></h2></div><p>Descubre nuestros destacados y novedades, elegidos para inspirar tu próxima visita.</p></div>
<div class="promo-grid">
  @for(promo of promotions(); track promo.id;let i=$index){
  <a [routerLink]="promo.cta_link.startsWith('/')?promo.cta_link:'/menu'" class="promo-card" [class.wide]="i===0"><img [src]="promo.image_url || fallback" [alt]="promo.title" loading="lazy" (error)="imageError($event)"><div class="promo-overlay"></div><div class="promo-card-content"><span class="promo-eyebrow">{{promo.subtitle}} @if(promo.is_demo){ · EDITORIAL}</span><h3>{{promo.title}}</h3><span class="promo-cta">{{promo.cta_label||'Descubrir'}} <span>↗</span></span></div></a>
  }
  @if(promotions().length===0){<div class="empty-promo"><span>✳</span><h3>Próximamente, más encuentros</h3><p>Las novedades se publicarán aquí.</p></div>}
</div></div></section>

<section class="discovery-section"><div class="layout discovery-layout"><div class="discovery-copy"><span class="eyebrow"><span class="asterisk">✳</span> UNA EXPERIENCIA DIFERENTE</span><h2>¿Y si hoy<br><em>el sabor te elige?</em></h2><p>A veces, las mejores decisiones nacen de la sorpresa. Deja que nuestra carta te proponga tu próximo favorito.</p><button class="btn btn-dark" (click)="surprise()">Sorpréndeme con un plato <span>↗</span></button><div class="discovery-micro">✦ INTERACTÚA · DESCUBRE · COMPARTE</div></div><div class="discovery-stage"><div class="discovery-halo"></div><div class="discovery-ring"><span>✳</span></div>@if(suggestion()){<div class="discovery-result"><div class="discovery-photo"><img [src]="suggestion()!.photo_url || fallback" [alt]="suggestion()!.name" (error)="imageError($event)"></div><span>HOY LA CARTA TE PROPONE</span><h3>{{suggestion()!.name}}</h3><a [routerLink]="['/menu']" [queryParams]="{plato:suggestion()!.slug}">Descubre este plato ↗</a></div>}@else{<div class="discovery-result discovery-wait"><span>UN MUNDO DE SABORES TE ESPERA</span><strong>?</strong><p>TU PRÓXIMO ANTOJO</p></div>}</div></div></section>

<section class="moment-section"><div class="layout moment-inner"><span class="eyebrow light">LA MAGIA ESTÁ EN COMPARTIR</span><div class="moment-symbol">✳</div><h2>Los mejores momentos<br>siempre tienen <em>un lugar.</em></h2><p>Encuentra nuestras ubicaciones y descubre un motivo más para reunir a quienes quieres.</p><a class="btn btn-primary" routerLink="/visitanos">Encuentra tu Punto de Encuentro <span>↗</span></a></div></section>

<section class="section-pad gallery-section"><div class="layout"><div class="gallery-heading"><div><span class="eyebrow"><span class="asterisk">✳</span> ASÍ SE SIENTE</span><h2>Postales del <em>encuentro.</em></h2></div><span class="gallery-note">INSTANTES QUE INSPIRAN ↓</span></div><div class="home-gallery">@for(g of photoWall();track g.id; let i=$index){<button type="button" class="gallery-tile" (click)="openGallery(g.image_url,g.title)" [attr.aria-label]="'Ampliar '+g.title"><img [src]="thumbnail(g.image_url)" [alt]="g.title" loading="lazy" decoding="async" (error)="imageError($event)"><span class="gallery-tile-label">{{g.title}} <span>↗</span></span></button>}</div><p class="gallery-disclaimer">Fotografías compartidas para este proyecto. <a href="https://www.facebook.com/puntoddencuentro" target="_blank" rel="noopener">Conoce las publicaciones de Punto de Encuentro ↗</a></p></div></section>

@if(lightbox()){<div class="lightbox" role="dialog" aria-modal="true" [attr.aria-label]="lightbox()!.title" (click)="lightbox.set(null)"><button (click)="lightbox.set(null)" class="lightbox-close" aria-label="Cerrar">✕</button><img [src]="lightbox()!.url" [alt]="lightbox()!.title"><p>{{lightbox()!.title}}</p></div>}
`,
styles:[`
/* Transición local, independiente de styles.css: video -> portada */
.intro-overlay {
  visibility: visible !important;
  opacity: 1;
  filter: blur(0);
  transform: scale(1);
  transform-origin: center center;
  transition:
    opacity 1.85s cubic-bezier(.21,.66,.28,1),
    filter 1.85s ease,
    transform 1.85s cubic-bezier(.21,.66,.28,1) !important;
  will-change: opacity, filter, transform;
}
.intro-overlay.intro-leaving {
  opacity: 0 !important;
  visibility: visible !important; /* Anula el visibility:hidden instantáneo del CSS antiguo */
  filter: blur(9px) !important;
  transform: scale(1.045);
  pointer-events: none;
}
/* La portada se enfoca y sus títulos emergen cuando el video se disuelve. */
.hero-cinematic .cinema-reveal-base {
  transition: transform 2.05s cubic-bezier(.19,.70,.25,1), filter 1.65s ease !important;
}
.hero-cinematic.intro-preparing .cinema-reveal-base {
  transform: scale(1.07);
  filter: blur(4px) brightness(.88) saturate(.96);
}
.hero-cinematic.intro-revealing .cinema-reveal-base {
  transform: scale(1);
  filter: blur(0) brightness(1) saturate(1.02);
}
.hero-cinematic .cinema-title {
  transition:
    opacity 1.25s ease .28s,
    transform 1.7s cubic-bezier(.2,.77,.23,1) .22s,
    filter 1.3s ease .22s;
}
.hero-cinematic.intro-preparing .cinema-title {
  opacity: 0;
  transform: translateY(28px);
  filter: blur(7px);
}
.hero-cinematic.intro-revealing .cinema-title {
  opacity: 1;
  transform: translateY(0);
  filter: blur(0);
}
/* Transición orgánica acelerada: la silueta conserva sus 32 vértices y
   las transformaciones reemplazan el costoso morph poligonal de pantalla completa. */
.cinema-click-reveal {
  position: absolute;
  inset: 0;
  z-index: 1;
  visibility: hidden;
  opacity: 0;
  transition: opacity .24s ease-out;
  pointer-events: none;
  overflow: hidden;
  contain: paint;
}
/* El usuario percibe el cambio desde el primer clic; la máscara se revela gradualmente. */
.cinema-click-reveal.click-visible { visibility: visible; opacity: 1; }
/* Al cambiar la fotografía de fondo, la imagen superpuesta se disuelve sin corte. */
.cinema-click-reveal.click-visible.click-fading-out {
  opacity: 0;
  transition: opacity .40s cubic-bezier(.22,.75,.28,1);
}
/* El titular nuevo aparece mientras la máscara orgánica sigue expandiéndose.
   Solo opacidad y desplazamiento: sin desenfoques que repinten toda la página. */
.hero-cinematic.scene-crossfade .cinema-title {
  transition: opacity .49s cubic-bezier(.25,.7,.25,1),
              transform .49s cubic-bezier(.25,.7,.25,1) !important;
  will-change: opacity, transform;
}
.hero-cinematic.scene-text-out .cinema-title {
  opacity: 0 !important;
  transform: translate3d(0,10px,0) !important;
  transition-duration: .19s !important;
}

.cinema-click-shape {
  position: absolute;
  transform-origin: 50% 50%;
  will-change: transform;
  backface-visibility: hidden;
}
.cinema-click-picture {
  position: absolute;
  background-position: center center;
  background-size: cover;
  filter: saturate(.98) contrast(1.05);
  transform-origin: 50% 50%;
  will-change: transform;
  backface-visibility: hidden;
}
@media (prefers-reduced-motion: reduce) {
  .intro-overlay, .hero-cinematic .cinema-reveal-base, .hero-cinematic .cinema-title, .cinema-click-reveal {
    transition-duration: .01ms !important;
    transition-delay: 0ms !important;
  }
}
`]
})
export class HomeComponent implements OnInit, OnDestroy{
 @ViewChild('clickShape', {static:true}) private clickShape!:ElementRef<HTMLDivElement>;
 @ViewChild('clickPicture', {static:true}) private clickPicture!:ElementRef<HTMLDivElement>;
 readonly api=inject(ApiService); readonly audio=inject(AudioService);readonly content=this.api.content;
 readonly fallback='assets/images/food-fallback.svg';
 // The preview is an irregular window in a fullscreen image layer, not an image attached to a cursor.
 readonly peekVisible=signal(false);
 readonly peekSurface=signal<'intro'|'hero'|null>(null);
 readonly peekClip=signal('polygon(0px 0px, 0px 0px, 0px 0px)');
 readonly sceneTransitioning=signal(false);
   readonly sceneTextFading=signal(false);
   readonly sceneOverlayFading=signal(false);
   private sceneFinishing=false;
   private sceneCleanupTimer?: number;
 private pointerAt={x:0,y:0,width:0,height:0};
 readonly introVisible=signal(true);
 readonly introLeaving=signal(false);
 readonly sceneAppearing=signal(true);
 private transitionTimers:number[]=[];
 private sceneFrame=0;
 private clickAnimations:Animation[]=[];
 private sceneFallbackTimer?:number;
 readonly sceneIndex=signal(0);
 readonly textSceneIndex=signal(0);
 readonly lightbox=signal<{url:string,title:string}|null>(null);
 readonly suggestion=signal<Product|null>(null);
 private introTimer?: number;
 private introWaitTimer?: number;
 readonly introForceReady=signal(false);
 readonly introFallback=signal(false);
 readonly introReady=computed(()=>!this.api.loading() || this.introForceReady());
 private morphTimer?: number;
 private blobPhase=0;
 readonly ambientVideoMissing=signal(false);
 readonly storyVideoMissing=signal(false);
 private preloadTimer?: number;
 private peekFrame=0;
 private destroyed=false;
 private readonly warmedImages=new Map<string, HTMLImageElement>();

 readonly featured=computed(()=>this.content().products.filter(x=>+x.active===1&&+x.featured===1).slice(0,3));
 readonly promotions=computed(()=>this.content().promotions.filter(x=>+x.active===1).slice(0,3));
 readonly gallery=computed(()=>this.content().gallery.filter(x=>+x.active===1).slice(0,5));
 readonly photoWall=computed(()=>LOCAL_PHOTOS.filter((_,i)=>i%3===0).map(x=>({...x,image_url:x.url,id:x.key})));

 readonly driftPhotos=computed(()=>{
   return LOCAL_PHOTOS.map(p=>({...p}));
 });
 readonly nextSceneBackground=computed(()=>{
   const list=this.scenes();
   const next=list[(this.sceneIndex()+1)%Math.max(1,list.length)];
   return `url("${this.heroSource(next?.image || this.fallback)}")`;
 });

 readonly scenes=computed<Scene[]>(()=>{
   const settings=this.content().settings;
   const products=this.content().products.filter(x=>+x.active===1);
   const locations=this.content().locations.filter(x=>+x.active===1);
   const gallery=this.gallery();
   const charque=products.find(x=>x.slug==='charque') || products[0];
   const pique=products.find(x=>x.slug==='pique-macho') || products[1] || products[0];
   const silpancho=products.find(x=>x.slug==='silpancho') || products[2] || products[0];
   return [
     {
       key:'bienvenida', kicker:settings['hero_eyebrow'] || '01 · COCHABAMBA', title:settings['hero_title'] || 'Punto de Encuentro', accent:settings['hero_accent'] || 'el sabor que nos reúne',
       body:settings['hero_description'] || 'Hay sabores que no se olvidan. Descubre una mesa llena de tradición, carácter y buenos momentos en Cochabamba.',
       image: settings['hero_image'] || charque?.photo_url || this.fallback, ctaLabel:'Explorar la carta', ctaLink:'/menu'
     },
     {
       key:'charque', kicker:'02 · EMBLEMA', title: charque?.name || 'Charque', accent:'que reúne generaciones',
       body: charque?.description || 'Un clásico de la casa que concentra tradición, porción generosa y el carácter cochabambino.',
       image: charque?.photo_url || this.fallback, ctaLabel:'Ver este plato', ctaLink:'/menu'
     },
     {
       key:'pique', kicker:'03 · FAVORITO', title: pique?.name || 'Pique macho', accent:'para compartir sin apuro',
       body: pique?.description || 'Una escena intensa y sabrosa para quienes disfrutan de platos con energía y presencia.',
       image: pique?.photo_url || gallery[0]?.image_url || this.fallback, ctaLabel:'Descubrir sabores', ctaLink:'/menu'
     },
     {
       key:'beijing', kicker:'04 · UBICACIONES', title:'Nos encontramos', accent:'en Cochabamba',
       body: 'Conoce las sedes de la casa, los contactos disponibles y una referencia por confirmar en la zona Beijing.',
       image: 'assets/pde/photos/fuente-jardin.webp', ctaLabel:'Ver ubicaciones', ctaLink:'/visitanos'
     },
     {
       key:'momento', kicker:'05 · NUESTRA ESENCIA', title:'Una mesa', accent:'para volver siempre',
       body:'La mejor parte de cada plato es con quién lo compartes. Nos vemos en tu próximo encuentro.',
       image: 'assets/pde/photos/salon-2.webp', ctaLabel:'Conocer la esencia', ctaLink:'/historia'
     }
   ].filter(scene=>!!scene.image);
 });

 constructor(){
   effect(()=>{
     const urls=this.scenes().map(scene=>this.heroSource(scene.image));
     // Cinco imágenes de portada (~2.4 MB en conjunto): iniciar la decodificación
     // de todas desde el arranque y evitar una solicitud tardía en el primer clic.
     for(const url of urls)this.warmScene(url);
   });
 }
 ngOnInit(){
   // No comenzamos la cuenta regresiva de 4 segundos antes de reproducir el MP4.
   this.introVisible.set(true);
   // Si la API tarda o no está disponible, se utiliza el archivo local igualmente.
   this.introWaitTimer=window.setTimeout(()=>this.introForceReady.set(true),1700);
   // Un límite de seguridad evita que la pantalla introductoria quede bloqueada.
   this.scheduleIntroExit(15000);

   this.morphTimer=window.setInterval(()=>{
     if(!this.peekVisible() || this.sceneTransitioning() || window.matchMedia('(prefers-reduced-motion: reduce)').matches)return;
     this.blobPhase+=.09;
     this.peekClip.set(this.organicClip(this.pointerAt.x,this.pointerAt.y,this.peekRadius(this.pointerAt.width)));
   },70);
 }
 ngOnDestroy(){
   this.destroyed=true;
   if(this.preloadTimer)clearTimeout(this.preloadTimer);
   if(this.peekFrame)cancelAnimationFrame(this.peekFrame);
   if(this.introTimer) clearTimeout(this.introTimer);
   if(this.introWaitTimer) clearTimeout(this.introWaitTimer);
   if(this.morphTimer) clearInterval(this.morphTimer);
   for(const timer of this.transitionTimers) clearTimeout(timer);
   if(this.sceneFrame)cancelAnimationFrame(this.sceneFrame);
   this.cancelClickAnimations();
   if(this.sceneFallbackTimer)clearTimeout(this.sceneFallbackTimer);
   if(this.sceneCleanupTimer)clearTimeout(this.sceneCleanupTimer);
 }
 private readonly localIntro='/assets/video/Punto_de_Encuentro_Intro_4s.mp4';
 introVideo(){
   if(this.introFallback() || this.api.loading())return this.localIntro;
   const configured=String(this.content().settings['intro_video_url']||'').trim();
   // El antiguo video de ambiente ya no se utiliza como intro predeterminada.
   if(!configured || configured==='assets/pde/video/ambiente-restaurante.mp4' || configured==='/assets/pde/video/ambiente-restaurante.mp4')return this.localIntro;
   if(configured.startsWith('assets/'))return '/'+configured;
   return configured;
 }
 introPoster(){return '/assets/video/intro-poster.jpg';}
 private scheduleIntroExit(milliseconds:number){
   if(this.introTimer)window.clearTimeout(this.introTimer);
   this.introTimer=window.setTimeout(()=>this.skipIntro(),milliseconds);
 }
 introMetadata(event:Event){
   const video=event.target as HTMLVideoElement;
   // muted + playsinline habilitan autoplay en la mayoría de navegadores.
   video.muted=true;
   void video.play().catch(()=>{
     console.warn('[PDE] Chrome bloqueó o no pudo iniciar el video de entrada.');
     this.scheduleIntroExit(5000);
   });
 }
 introPlaying(event:Event){
   const video=event.target as HTMLVideoElement;
   const duration=Number.isFinite(video.duration) && video.duration>0 ? video.duration : 4;
   // Contar desde la reproducción efectiva, no desde ngOnInit.
   this.scheduleIntroExit(Math.min(18000,Math.max(4500,Math.round(duration*1000)+1500)));
 }
 introError(event:Event){
   const video=event.target as HTMLVideoElement;
   console.warn('[PDE] No se pudo cargar el video de entrada:',video.currentSrc || this.introVideo());
   if(!this.introFallback() && this.introVideo()!==this.localIntro){
     this.introFallback.set(true);
     return;
   }
   // Si tampoco funciona el MP4 local, mostrar brevemente el póster.
   this.scheduleIntroExit(3500);
 }
 skipIntro(){
   if(this.introLeaving())return;
   this.introLeaving.set(true);
   if(this.introTimer) clearTimeout(this.introTimer);
   // No retirar el video antes de acabar el fundido. En accesibilidad, transición inmediata.
   const reduced=window.matchMedia('(prefers-reduced-motion: reduce)').matches;
   this.transitionTimers.push(window.setTimeout(()=>{
     this.introVisible.set(false);
     this.introLeaving.set(false);
     this.stopPeek();
   },reduced?80:1900));
 }

 private organicClip(x:number,y:number,radius:number):string {
   // La silueta mantiene las siete ondulaciones originales. Con 32 vértices
   // se percibe igual de suave, pero la animación de clip-path interpola
   // la mitad de coordenadas por fotograma.
   const vertices=32;
   const points:string[]=[];
   for(let i=0;i<vertices;i++){
     const angle=i*2*Math.PI/vertices;
     const organic=1 + .155*Math.sin(3*angle+.52+this.blobPhase*.55) + .105*Math.cos(5*angle-.65-this.blobPhase*.33) + .065*Math.sin(7*angle+1.15+this.blobPhase*.25);
     const px=x+Math.cos(angle)*radius*organic*1.10;
     const py=y+Math.sin(angle)*radius*organic*.93;
     points.push(`${px.toFixed(2)}px ${py.toFixed(2)}px`);
   }
   return `polygon(${points.join(',')})`;
 }
 private surfacePoint(event:PointerEvent, surface:'hero'|'intro'){
   const rect=(event.currentTarget as HTMLElement).getBoundingClientRect();
   const point={x:event.clientX-rect.left,y:event.clientY-rect.top,width:rect.width,height:rect.height};
   this.pointerAt=point;
   this.peekSurface.set(surface);
   return point;
 }
 startPeek(event:PointerEvent,surface:'hero'|'intro'){
   if(event.pointerType==='touch' || this.sceneTransitioning())return;
   const pt=this.surfacePoint(event,surface);
   this.peekClip.set(this.organicClip(pt.x,pt.y,this.peekRadius(pt.width)));
   this.peekVisible.set(true);
 }
 movePeek(event:PointerEvent,surface:'hero'|'intro'){
   if(event.pointerType==='touch' || this.sceneTransitioning())return;
   this.surfacePoint(event,surface);
   if(this.peekFrame)return;
   this.peekFrame=requestAnimationFrame(()=>{
     this.peekFrame=0;
     if(this.destroyed || this.sceneTransitioning())return;
     const pt=this.pointerAt;
     this.peekClip.set(this.organicClip(pt.x,pt.y,this.peekRadius(pt.width)));
     this.peekVisible.set(true);
   });
 }
 private peekRadius(width:number){return Math.min(230,Math.max(125,width*.112));}
 stopPeek(){
   if(this.sceneTransitioning())return;
   if(this.peekFrame){cancelAnimationFrame(this.peekFrame);this.peekFrame=0;}
   this.peekVisible.set(false);
   this.peekSurface.set(null);
 }
 heroClick(event:MouseEvent){
   if((event.target as Element)?.closest('a,button'))return;
   const rect=(event.currentTarget as HTMLElement).getBoundingClientRect();
   this.advanceScene(event.clientX-rect.left,event.clientY-rect.top,rect.width,rect.height);
 }
 activeScene(){ return this.scenes()[this.sceneIndex()] || this.scenes()[0] || {key:'fallback',kicker:'PUNTO DE ENCUENTRO',title:'Bienvenidos',accent:'',body:'',image:this.fallback,ctaLabel:'Ver menú',ctaLink:'/menu'}; }
 heroSource(url:string){
   // Enhanced fullscreen variants, same original photograph/framing at a higher display resolution.
   const match=/^assets\/pde\/photos\/(charque-tradicion|charque-portada|pique-macho|fuente-jardin|salon-2)\.webp$/.exec(url);
   return match ? `assets/pde/hero/${match[1]}-hero.webp` : url;
 }
 heroSceneBackground(){return `url("${this.heroSource(this.activeScene().image)}")`;}
 textScene(){return this.scenes()[this.textSceneIndex()] || this.activeScene();}
 private warmScene(url:string){
   if(!url || this.warmedImages.has(url))return;
   const img=new Image();
   img.decoding='async';
   img.src=url;
   this.warmedImages.set(url,img);
   if(typeof img.decode==='function')void img.decode().catch(()=>undefined);
 }
 thumbnail(url:string){
   return url?.startsWith('assets/pde/photos/')
     ? url.replace('assets/pde/photos/','assets/pde/thumbs/') : (url || this.fallback);
 }

 private cancelClickAnimations(){
   for(const animation of this.clickAnimations)animation.cancel();
   this.clickAnimations=[];
 }

 private advanceScene(x:number,y:number,width:number,height:number){
   if(this.sceneTransitioning() || this.scenes().length<2)return;
   const next=this.scenes()[(this.sceneIndex()+1)%this.scenes().length];
   const src=this.heroSource(next.image);
   this.warmScene(src);
   if(this.peekFrame){cancelAnimationFrame(this.peekFrame);this.peekFrame=0;}
   if(this.sceneFrame){cancelAnimationFrame(this.sceneFrame);this.sceneFrame=0;}
   if(this.sceneFallbackTimer){clearTimeout(this.sceneFallbackTimer);this.sceneFallbackTimer=undefined;}
   this.cancelClickAnimations();
   this.sceneFinishing=false;
   this.sceneOverlayFading.set(false);
   this.sceneAppearing.set(false);
   this.sceneTextFading.set(true);

   // Congelar una ventana idéntica a la que seguía al cursor antes del clic.
   // La geometría y el fondo quedan alineados: la fotografía NO se agranda
   // con la máscara, por eso el encuadre se conserva durante la expansión.
   const r=this.peekRadius(width);
   const diameter=r*3.1;
   const left=x-diameter/2;
   const top=y-diameter/2;
   const mask=this.clickShape.nativeElement;
   const picture=this.clickPicture.nativeElement;
   mask.style.left=`${left}px`;
   mask.style.top=`${top}px`;
   mask.style.width=`${diameter}px`;
   mask.style.height=`${diameter}px`;
   mask.style.clipPath=this.organicClip(diameter/2,diameter/2,r);
   mask.style.transform='scale(1)';
   picture.style.left=`${-left}px`;
   picture.style.top=`${-top}px`;
   picture.style.width=`${width}px`;
   picture.style.height=`${height}px`;
   picture.style.transformOrigin=`${x}px ${y}px`;
   picture.style.transform='scale(1)';
   // Asignación directa: la textura está disponible en el primer fotograma.
   picture.style.backgroundImage=`url("${src}")`;
   // La vista previa ya contiene la próxima imagen: mantenerla visible hasta
   // que la expansión la cubra evita un salto en el mismo fotograma del clic.
   this.peekSurface.set('hero');
   this.sceneTransitioning.set(true);

   // Mantener el texto anterior hasta que se desvanezca. Antes de que termine
   // el movimiento de la fotografía, reemplazar el contenido del titular y
   // comenzar su entrada. No hay un intervalo largo con la portada vacía.
   const incomingTextIndex=(this.sceneIndex()+1)%this.scenes().length;
   this.transitionTimers.push(window.setTimeout(()=>{
     if(this.destroyed || !this.sceneTransitioning() || this.sceneFinishing)return;
     this.textSceneIndex.set(incomingTextIndex);
     this.sceneFrame=requestAnimationFrame(()=>{
       this.sceneFrame=0;
       if(!this.destroyed && this.sceneTransitioning())this.sceneTextFading.set(false);
     });
   },205));

   // Renderizar la siguiente imagen en el mismo clic, sin esperar al siguiente ciclo
   // de detección de cambios de Angular.
   const clickLayer=mask.parentElement as HTMLElement|null;
   if(clickLayer)clickLayer.style.visibility='visible';
   const reduced=window.matchMedia('(prefers-reduced-motion: reduce)').matches;
   if(reduced){this.finishScene();return;}

   // Animaciones nativas del navegador: ningún cambio de style.transform
   // dentro de requestAnimationFrame. La ventana orgánica sigue siendo la misma.
   // Escalas recíprocas mantienen la fotografía en su posición original.
   const maxDistance=Math.hypot(Math.max(x,width-x),Math.max(y,height-y));
   const maxScale=Math.max(2,maxDistance/(r*.66)*1.06);
   const duration=820;
   const count=32;
   const shapeFrames:Keyframe[]=[];
   const pictureFrames:Keyframe[]=[];
   for(let i=0;i<=count;i++){
     const progress=i/count;
     const eased=1-Math.pow(1-progress,3);
     const scale=1+(maxScale-1)*eased;
     shapeFrames.push({offset:progress,transform:`scale(${scale.toFixed(5)})`});
     pictureFrames.push({offset:progress,transform:`scale(${(1/scale).toFixed(6)})`});
   }
   const options:KeyframeAnimationOptions={duration,fill:'forwards',easing:'linear'};
   const reveal=mask.animate(shapeFrames,options);
   const stablePicture=picture.animate(pictureFrames,options);
   this.clickAnimations=[reveal,stablePicture];
   void Promise.all(this.clickAnimations.map(animation=>animation.finished)).then(()=>{
     if(!this.destroyed)this.finishScene();
   }).catch(()=>undefined);
   this.sceneFallbackTimer=window.setTimeout(()=>this.finishScene(),1280);
   this.transitionTimers.push(window.setTimeout(()=>this.audio.chime(),60));
 }
 private finishScene(){
   if(!this.sceneTransitioning() || this.destroyed || this.sceneFinishing)return;
   this.sceneFinishing=true;
   if(this.sceneFallbackTimer){clearTimeout(this.sceneFallbackTimer);this.sceneFallbackTimer=undefined;}
   if(this.sceneFrame){cancelAnimationFrame(this.sceneFrame);this.sceneFrame=0;}
   // Si falla o se retrasa la animación, completar primero la máscara.
   // No puede desaparecer una capa a medio expandir: eso causaría un salto.
   for(const animation of this.clickAnimations){
     try { if(animation.playState!=='finished')animation.finish(); } catch { /* No interrumpir el fundido. */ }
   }
   // La máscara final mantiene la foto nueva en pantalla mientras Angular
   // actualiza la escena subyacente. El texto anterior ya es invisible.
   this.peekVisible.set(false);
   this.sceneIndex.update(i=>(i+1)%this.scenes().length);
   this.textSceneIndex.set(this.sceneIndex());
   this.sceneTextFading.set(false);
   const upcoming=this.scenes()[(this.sceneIndex()+1)%this.scenes().length];
   if(upcoming)this.warmScene(this.heroSource(upcoming.image));

   // Permitir pintar la fotografía definitiva antes de disolver la máscara.
   // El titular nuevo ya entró suavemente durante la expansión.
   this.sceneFrame=requestAnimationFrame(()=>{
     this.sceneFrame=requestAnimationFrame(()=>{
       this.sceneFrame=0;
       if(this.destroyed)return;
       this.sceneOverlayFading.set(true);
       this.sceneCleanupTimer=window.setTimeout(()=>{
         this.sceneCleanupTimer=undefined;
         if(this.destroyed)return;
         this.sceneTransitioning.set(false);
         this.sceneOverlayFading.set(false);
         this.sceneFinishing=false;
         this.cancelClickAnimations();
         const clickLayer=this.clickShape.nativeElement.parentElement as HTMLElement|null;
         if(clickLayer)clickLayer.style.visibility='';
         this.peekVisible.set(false);
         this.peekSurface.set(null);
       },450);
     });
   });
 }

 nextScene(){
   const surface=document.querySelector('.hero-cinematic') as HTMLElement|null;
   const box=surface?.getBoundingClientRect();
   const width=box?.width||window.innerWidth;
   const height=box?.height||window.innerHeight;
   this.advanceScene(width/2,height/2,width,height);
 }

 surprise(){const products=this.content().products.filter(x=>+x.active===1);if(!products.length)return;const alternatives=products.filter(x=>x.id!==this.suggestion()?.id);const pool=alternatives.length?alternatives:products;this.suggestion.set(pool[Math.floor(Math.random()*pool.length)]);this.audio.chime();}
 imageError(e:Event){const img=e.target as HTMLImageElement;if(!img.src.endsWith('food-fallback.svg'))img.src=this.fallback;}
 openGallery(url:string,title:string){this.lightbox.set({url,title});}
}
