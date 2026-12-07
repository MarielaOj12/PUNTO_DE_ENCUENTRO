import { Injectable, inject, signal } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { catchError, map, Observable, of, tap } from 'rxjs';
import { CollectionName, SessionUser, SiteContent } from './models';
import { DEMO } from './demo-content';
import { withRestaurantMedia } from './restaurant-media';


export const API_URL = `${window.location.protocol}//${window.location.hostname}:4000/api`;
interface ApiResult<T> { ok: boolean; data: T; message?: string; }
export interface ChatEntry { role: 'user' | 'assistant'; content: string; }
export interface ChatAnswer { reply: string; model: string; filtered: boolean; }
export interface OllamaStatus { available: boolean; model: string; installed: boolean; }
@Injectable({providedIn:'root'})
export class ApiService {
  private http = inject(HttpClient);
  readonly content = signal<SiteContent>(withRestaurantMedia(DEMO));
  readonly connected = signal(false);
  readonly loading = signal(true);
  readonly adminUser = signal<SessionUser|null>(null);
  readonly error = signal('');

  load(): void {
    this.loading.set(true);
    this.http.get<ApiResult<SiteContent>>(`${API_URL}/bootstrap`,{withCredentials:true}).pipe(
      map(res => res.data),
      tap(data => { this.content.set(withRestaurantMedia({...data,demo:false})); this.connected.set(true); this.error.set(''); }),
      catchError(() => { this.connected.set(false); this.content.set(withRestaurantMedia(DEMO)); this.error.set('La API local no está conectada; se muestran contenidos referenciales.'); return of(DEMO); })
    ).subscribe({next:()=>this.loading.set(false)});
  }
  login(username:string,password:string): Observable<SessionUser> {
    return this.http.post<ApiResult<SessionUser>>(`${API_URL}/auth/login`,{username,password},{withCredentials:true}).pipe(map(r=>r.data),tap(u=>this.adminUser.set(u)));
  }
  me():Observable<SessionUser|null> {
    return this.http.get<ApiResult<SessionUser|null>>(`${API_URL}/auth/me`,{withCredentials:true}).pipe(map(r=>r.data),tap(u=>this.adminUser.set(u)),catchError(()=>of(null)));
  }
  logout():Observable<unknown> {
    return this.http.post(`${API_URL}/auth/logout`,{},{withCredentials:true}).pipe(tap(()=>this.adminUser.set(null)));
  }
  adminData():Observable<SiteContent> {
    return this.http.get<ApiResult<SiteContent>>(`${API_URL}/admin/data`,{withCredentials:true}).pipe(map(r=>r.data));
  }
  save(collection:CollectionName,payload:Record<string,unknown>,id?:number):Observable<unknown> {
    const url = `${API_URL}/admin/${collection}${id ? `?id=${id}`:''}`;
    return this.http.request(id?'PUT':'POST',url,{body:payload,withCredentials:true});
  }
  delete(collection:CollectionName,id:number):Observable<unknown> {
    return this.http.delete(`${API_URL}/admin/${collection}?id=${id}`,{withCredentials:true});
  }
  saveSettings(settings:Record<string,string>):Observable<unknown> {
    return this.http.put(`${API_URL}/admin/settings`,{settings},{withCredentials:true});
  }
  chat(message:string,history:ChatEntry[]):Observable<ChatAnswer> {
    return this.http.post<ApiResult<ChatAnswer>>(`${API_URL}/chat`,{message,history}).pipe(map(r=>r.data));
  }
  chatStatus():Observable<OllamaStatus> {
    return this.http.get<ApiResult<OllamaStatus>>(`${API_URL}/chat/status`).pipe(map(r=>r.data));
  }
  upload(file:File):Observable<string> {
    const fd = new FormData(); fd.append('file',file);
    return this.http.post<ApiResult<{url:string}>>(`${API_URL}/media/upload`,fd,{withCredentials:true}).pipe(map(r=>r.data.url));
  }
}
