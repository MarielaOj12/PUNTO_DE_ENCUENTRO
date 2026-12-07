import { AfterViewInit, Component, ElementRef, HostListener, OnDestroy, Renderer2, ViewChild, inject, signal } from '@angular/core';
import { DOCUMENT } from '@angular/common';
import { RouterLink, RouterLinkActive, RouterOutlet, Router, NavigationStart, NavigationEnd } from '@angular/router';
import { ApiService } from './core/api.service';
import { AudioService } from './core/audio.service';
import { ChatbotComponent } from './chatbot/chatbot.component';

@Component({
  selector:'app-root', standalone:true, imports:[RouterOutlet,RouterLink,RouterLinkActive,ChatbotComponent],
  template:`
  <!-- Cursor global independiente del diseño público y del panel de administración. -->
  <div #globalCursor class="pde-global-pointer" aria-hidden="true"
       [class.is-visible]="cursorActive()"
       [class.is-interactive]="pointerHovering()"
       [class.is-cinematic]="pointerCinematic()"
       [style.left.px]="cursorX()"
       [style.top.px]="cursorY()"><i></i></div>
  <div class="site-shell" id="top">
    @if (!adminMode()) {
    <div class="announcement"><span class="tiny-sparkle">✦</span> UNA HISTORIA QUE SE SABOREA EN COCHABAMBA <span class="tiny-sparkle">✦</span></div>
    <header class="site-header" [class.scrolled]="scrolled()" [class.menu-open]="mobileOpen()">
      <a routerLink="/" class="brand" aria-label="Punto de Encuentro, inicio" (click)="mobileOpen.set(false)">
        <span class="brand-mark"><span>PE</span><i></i></span><span class="brand-name">PUNTO <small>DE</small><br> ENCUENTRO</span>
      </a>
      <nav class="desktop-nav" aria-label="Navegación principal">
        <a routerLink="/" routerLinkActive="active" [routerLinkActiveOptions]="{exact:true}">Inicio</a>
        <a routerLink="/menu" routerLinkActive="active">Nuestra carta</a>
        <a routerLink="/historia" routerLinkActive="active">Nuestra esencia</a>
        <a routerLink="/visitanos" routerLinkActive="active">Visítanos</a>
      </nav>
      <div class="header-actions">
        <button class="sound-toggle" (click)="audio.toggle()" [attr.aria-label]="audio.enabled()?'Desactivar sonidos':'Activar sonidos'" [title]="audio.enabled()?'Desactivar sonidos':'Activar sonidos'">{{audio.enabled()?'♪':'♫'}} <span>{{audio.enabled()?'ON':'OFF'}}</span></button>
        <a routerLink="/menu" class="btn btn-header">Ver la carta <span>↗</span></a>
        <button class="mobile-trigger" (click)="mobileOpen.update(x=>!x)" [attr.aria-expanded]="mobileOpen()" aria-label="Abrir navegación">{{mobileOpen()?'✕':'☰'}}</button>
      </div>
    </header>
    @if(mobileOpen()){
      <nav class="mobile-nav" aria-label="Navegación móvil">
        <a routerLink="/" (click)="mobileOpen.set(false)">Inicio <span>01</span></a>
        <a routerLink="/menu" (click)="mobileOpen.set(false)">Nuestra carta <span>02</span></a>
        <a routerLink="/historia" (click)="mobileOpen.set(false)">Nuestra esencia <span>03</span></a>
        <a routerLink="/visitanos" (click)="mobileOpen.set(false)">Visítanos <span>04</span></a>
      </nav>
    }
    }
    <main><router-outlet /></main>
    @if (!adminMode()) {<app-chatbot />}
    @if (!adminMode()) {
    <footer class="site-footer">
      <div class="footer-top layout"><div><span class="eyebrow light">SABOR · TRADICIÓN · ENCUENTRO</span><h2>La mejor historia<br>se cuenta <em>en la mesa.</em></h2></div><a class="round-arrow" routerLink="/menu" aria-label="Descubrir menú">↗</a></div>
      <div class="footer-main layout">
        <div class="footer-brand-block"><div class="footer-logo">PUNTO <span>DE</span><br> ENCUENTRO<span class="footer-dot">.</span></div><p>{{api.content().settings['brand_tagline'] || 'El sabor que nos reúne'}}. Desde Cochabamba, con carácter y tradición.</p></div>
        <div><span class="footer-heading">Secciones</span><a routerLink="/">Inicio</a><a routerLink="/menu">Nuestra carta</a><a routerLink="/historia">Nuestra esencia</a><a routerLink="/visitanos">Sucursales</a></div>
        <div><span class="footer-heading">Conecta</span><a [href]="api.content().settings['instagram_url']" target="_blank" rel="noopener">Instagram ↗</a><a [href]="api.content().settings['facebook_url']" target="_blank" rel="noopener">Facebook ↗</a><a routerLink="/admin/login">Administración ↗</a></div>
        <div><span class="footer-heading">Casa central</span><p>Calle Cobija 345, Km 3 Blanco Galindo, Cochabamba, Bolivia.</p><a href="tel:+59144427903">(+591) 4 4427903 ↗</a></div>
      </div>
      <div class="footer-bottom layout"><span>© {{year}} PUNTO DE ENCUENTRO · HECHO PARA COMPARTIR</span><span>PROGRAMACIÓN GRÁFICA Y MULTIMEDIA · UNIFRANZ</span><a href="#top">VOLVER ARRIBA ↑</a></div>
      @if(!api.connected()) {<div class="demo-footnote">Vista con datos de referencia: para administrar información real, inicia MySQL y la API Node.js. Fotografías ilustrativas.</div>}
    </footer>
    }
  </div>`
})
export class AppComponent implements AfterViewInit, OnDestroy {
  @ViewChild('globalCursor', {static: true}) private globalCursor!: ElementRef<HTMLDivElement>;
  private readonly documentRef = inject(DOCUMENT);
  private readonly renderer = inject(Renderer2);

  ngAfterViewInit(): void {
    // Fuera de app-root: evita que el layout/admin recorte u oculte el cursor.
    this.renderer.appendChild(this.documentRef.body, this.globalCursor.nativeElement);
  }

  ngOnDestroy(): void {
    const node = this.globalCursor?.nativeElement;
    if (node?.parentNode) this.renderer.removeChild(node.parentNode, node);
  }
  readonly api=inject(ApiService); readonly audio=inject(AudioService); readonly mobileOpen=signal(false); readonly scrolled=signal(false);
  readonly year=new Date().getFullYear();
  readonly cursorActive=signal(false);
  readonly pointerHovering=signal(false);
  readonly pointerCinematic=signal(false);
  readonly cursorX=signal(-100);
  readonly cursorY=signal(-100);
  @HostListener('window:pointermove',['$event']) handlePointer(event:PointerEvent){
    if(event.pointerType==='touch')return;
    this.cursorX.set(event.clientX);
    this.cursorY.set(event.clientY);
    this.cursorActive.set(true);
    const el=event.target instanceof Element?event.target:null;
    this.pointerHovering.set(!!el?.closest('button,a,input,textarea,select,[role="button"]'));
    this.pointerCinematic.set(!!el?.closest('[data-cinematic-surface]'));
  }
  @HostListener('window:blur') hidePointer(){this.cursorActive.set(false);}
  @HostListener('window:pointerout', ['$event']) pointerLeftWindow(event: PointerEvent) {
    if (!event.relatedTarget) this.cursorActive.set(false);
  }

  private router=inject(Router);
  // El sitio público y el área privada comparten el router, no el encabezado ni el pie.
  readonly adminMode=signal(this.router.url.startsWith('/admin') || window.location.pathname.startsWith('/admin'));
  constructor(){
    this.api.load();
    this.router.events.subscribe(event=>{
      if(event instanceof NavigationStart){
        // Oculta la cabecera pública antes de pintar /admin o /admin/login.
        this.adminMode.set(event.url.split('?')[0].startsWith('/admin'));
        this.mobileOpen.set(false);
      }
      if(event instanceof NavigationEnd){
        this.adminMode.set(event.urlAfterRedirects.split('?')[0].startsWith('/admin'));
      }
    });
  }
  @HostListener('window:scroll') onScroll(){ this.scrolled.set(window.scrollY>30); }
}
