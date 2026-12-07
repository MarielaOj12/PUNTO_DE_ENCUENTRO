import { Injectable, signal } from '@angular/core';
@Injectable({providedIn:'root'})
export class AudioService {
  readonly enabled = signal(false);
  toggle(){this.enabled.update(x=>!x); if(this.enabled()) this.chime();}
  chime(){
    if(!this.enabled()) return;
    try {
      const ctx = new AudioContext();
      [0,0.12,0.24].forEach((delay,i)=>{const osc=ctx.createOscillator(); const gain=ctx.createGain(); osc.type='sine';osc.frequency.value=[523.25,659.25,783.99][i];gain.gain.setValueAtTime(0,ctx.currentTime+delay);gain.gain.linearRampToValueAtTime(0.035,ctx.currentTime+delay+0.014);gain.gain.exponentialRampToValueAtTime(0.001,ctx.currentTime+delay+0.26);osc.connect(gain);gain.connect(ctx.destination);osc.start(ctx.currentTime+delay);osc.stop(ctx.currentTime+delay+0.3);});
      window.setTimeout(()=>ctx.close(),850);
    }catch { /* Audio opcional */ }
  }
  narrate(text:string){ if(!('speechSynthesis' in window)) return; window.speechSynthesis.cancel(); const v=new SpeechSynthesisUtterance(text); v.lang='es-BO';v.rate=0.94; window.speechSynthesis.speak(v); }
}
