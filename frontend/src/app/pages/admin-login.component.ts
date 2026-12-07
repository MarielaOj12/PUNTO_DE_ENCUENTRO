import { Component, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { ApiService } from '../core/api.service';
import { HttpErrorResponse } from '@angular/common/http';

@Component({selector:'app-admin-login',standalone:true,imports:[FormsModule,RouterLink],template:`
<section class="auth-section auth-section-premium">
  <div class="auth-premium-bg"></div>
  <div class="auth-premium-grain"></div>
  <div class="auth-premium-card">
    <a routerLink="/" class="auth-back auth-back-premium">← VOLVER AL SITIO</a>
    <div class="auth-premium-brand">P</div>
    <span class="eyebrow light">PANEL PRIVADO · PUNTO DE ENCUENTRO</span>
    <h1>Inicia sesión<br><em>y administra la experiencia.</em></h1>
    <p>Accede al panel para actualizar platos, promociones, imágenes y contenido visual del restaurante.</p>

    <form class="auth-premium-form" (ngSubmit)="submit()">
      <label>
        <span>USUARIO</span>
        <input type="text" autocomplete="username" required name="username" [ngModel]="username()" (ngModelChange)="username.set($event)" placeholder="admin">
      </label>

      <label>
        <span>CONTRASEÑA</span>
        <input [type]="showPassword()?'text':'password'" autocomplete="current-password" required name="password" [ngModel]="password()" (ngModelChange)="password.set($event)" placeholder="Tu contraseña">
      </label>

      <label class="password-check premium-check"><input type="checkbox" [checked]="showPassword()" (change)="showPassword.set(!showPassword())"> Mostrar contraseña</label>
      @if(error()){<p class="auth-error" role="alert">{{error()}}</p>}
      <button type="submit" class="btn btn-primary btn-full" [disabled]="loading()">{{loading()?'INGRESANDO...':'Ingresar al panel'}} <span>↗</span></button>
    </form>

    <div class="auth-premium-help">
      <span>ACCESO LOCAL</span>
      <p>Usa el administrador creado desde Node.js. El sistema no expone contraseñas por defecto y mantiene el acceso de forma segura.</p>
    </div>
  </div>
</section>
`})
export class AdminLoginComponent {
 readonly username=signal('');readonly password=signal('');readonly showPassword=signal(false);readonly error=signal('');readonly loading=signal(false);
 private api=inject(ApiService);private router=inject(Router);
 submit(){if(!this.username()||!this.password())return;this.loading.set(true);this.error.set('');this.api.login(this.username(),this.password()).subscribe({next:()=>{this.loading.set(false);this.router.navigateByUrl('/admin');},error:(e:HttpErrorResponse)=>{this.loading.set(false);this.error.set(e.error?.message||'No se pudo iniciar sesión. Comprueba que la API Node.js esté iniciada y revisa tus datos de acceso.');}});}
}
