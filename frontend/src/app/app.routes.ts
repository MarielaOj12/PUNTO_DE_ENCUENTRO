import { Routes } from '@angular/router';
export const routes: Routes = [
  {path:'',loadComponent:()=>import('./pages/home.component').then(m=>m.HomeComponent)},
  {path:'menu',loadComponent:()=>import('./pages/menu.component').then(m=>m.MenuComponent)},
  {path:'historia',loadComponent:()=>import('./pages/story.component').then(m=>m.StoryComponent)},
  {path:'visitanos',loadComponent:()=>import('./pages/visit.component').then(m=>m.VisitComponent)},
  {path:'admin/login',loadComponent:()=>import('./pages/admin-login.component').then(m=>m.AdminLoginComponent)},
  {path:'admin',loadComponent:()=>import('./pages/admin.component').then(m=>m.AdminComponent)},
  {path:'**',redirectTo:''}
];
