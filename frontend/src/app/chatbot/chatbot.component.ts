import { Component, ElementRef, ViewChild, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { ApiService, ChatEntry, OllamaStatus } from '../core/api.service';

@Component({
  selector:'app-chatbot', standalone:true, imports:[FormsModule],
  template:`
  <div class="pde-chat-widget">
    @if(open()) {
      <section class="pde-chat-panel" role="dialog" aria-label="Asistente de Punto de Encuentro">
        <div class="pde-chat-header">
          <div class="pde-chat-header-icon">✳</div>
          <div class="pde-chat-heading"><strong>Asistente de la casa</strong><small>PUNTO DE ENCUENTRO · IA</small></div>
          <button class="pde-chat-close" (click)="open.set(false)" aria-label="Cerrar asistente">✕</button>
        </div>
        <div class="pde-chat-subheader">
          <span class="pde-chat-indicator" [class.online]="status()?.available && status()?.installed"></span>
          @if(status()?.available && status()?.installed) {Gemma 3 lista para conversar}
          @else if(status()?.available && !status()?.installed) {Descarga el modelo para activar la IA}
          @else {Consultas sobre carta, precios y sucursales}
        </div>
        <div class="pde-chat-conversation" #conversation aria-live="polite" aria-relevant="additions text">
          <div class="pde-chat-bubble assistant"><span class="pde-chat-name">ASISTENTE</span>¡Bienvenido a Punto de Encuentro! Puedo ayudarte con nuestra carta, los precios referenciales y dónde encontrarnos. ¿Qué deseas saber?</div>
          @for(item of messages();track $index) {
            <div class="pde-chat-bubble" [class.user]="item.role==='user'" [class.assistant]="item.role==='assistant'">
              <span class="pde-chat-name">{{item.role==='user'?'TÚ':'ASISTENTE'}}</span>{{item.content}}
            </div>
          }
          @if(waiting()) {<div class="pde-chat-typing"><span></span><span></span><span></span> Consultando a Gemma 3...</div>}
        </div>
        @if(messages().length===0) {
          <div class="pde-chat-suggestions">
            <button (click)="quickAsk('¿Cuánto cuesta el charque?')">¿Precio del charque?</button>
            <button (click)="quickAsk('¿Dónde están ubicados?')">¿Dónde están?</button>
            <button (click)="quickAsk('¿Qué platos ofrecen?')">Ver especialidades</button>
          </div>
        }
        <form class="pde-chat-form" (ngSubmit)="send()">
          <label class="visually-hidden" for="pde-chat-input">Tu pregunta sobre el restaurante</label>
          <input id="pde-chat-input" type="text" name="question" [ngModel]="draft()" (ngModelChange)="draft.set($event)" placeholder="Pregúntame sobre el restaurante..." maxlength="1200" [disabled]="waiting()" autocomplete="off" aria-label="Pregunta sobre el restaurante">
          <button type="submit" [disabled]="waiting() || !draft().trim()" aria-label="Enviar mensaje">↗</button>
        </form>
        <div class="pde-chat-disclaimer">La IA puede equivocarse. Confirma disponibilidad, precios y horarios con el local.</div>
      </section>
    }
    <button class="pde-chat-toggle" [class.expanded]="open()" (click)="toggle()" [attr.aria-expanded]="open()" [attr.aria-label]="open()?'Cerrar asistente de IA':'Abrir asistente de IA'">
      <span class="pde-chat-toggle-spark">{{open()?'✕':'✳'}}</span><span class="pde-chat-toggle-caption">{{open()?'CERRAR':'PREGÚNTANOS'}}</span>
    </button>
  </div>
  `
})
export class ChatbotComponent {
  private api=inject(ApiService);
  @ViewChild('conversation') private conversation?:ElementRef<HTMLElement>;
  readonly open=signal(false);
  readonly waiting=signal(false);
  readonly draft=signal('');
  readonly status=signal<OllamaStatus|null>(null);
  readonly messages=signal<ChatEntry[]>([]);
  toggle(){
    this.open.update(value=>!value);
    if(this.open() && !this.status())this.api.chatStatus().subscribe({next:s=>this.status.set(s),error:()=>this.status.set({available:false,installed:false,model:'gemma3:1b'})});
  }
  quickAsk(text:string){this.draft.set(text);this.send();}
  send(){
    const message=this.draft().trim();
    if(!message || this.waiting())return;
    const history=this.messages().slice(-6);
    this.messages.update(a=>[...a,{role:'user',content:message}]);
    this.draft.set('');
    this.waiting.set(true);
    this.scrollDown();
    this.api.chat(message,history).subscribe({
      next:response=>{this.messages.update(a=>[...a,{role:'assistant',content:response.reply}]);this.waiting.set(false);this.scrollDown();},
      error:e=>{
        const text= typeof e.error?.message==='string' ? e.error.message : 'No pude contactar con la API. Comprueba que Node.js y Ollama estén ejecutándose.';
        this.messages.update(a=>[...a,{role:'assistant',content:text}]);
        this.waiting.set(false);this.scrollDown();
      }
    });
  }
  private scrollDown(){setTimeout(()=>{const element=this.conversation?.nativeElement;if(element)element.scrollTop=element.scrollHeight;},50);}
}
