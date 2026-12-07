'use strict';
const env = require('../config/env');
const {httpError} = require('../middleware/http');
const {isRestaurantQuestion,messagesForOllama,OFF_TOPIC}=require('./chat.rules');

async function askOllama(message,history,content){
  if(!isRestaurantQuestion(message,content))return {reply:OFF_TOPIC,model:'filtro-temático',filtered:true};
  const controller=new AbortController();
  const timeout=setTimeout(()=>controller.abort(),env.ollamaTimeout);
  try{
    const response=await fetch(`${env.ollamaUrl}/api/chat`,{
      method:'POST',headers:{'Content-Type':'application/json'},signal:controller.signal,
      body:JSON.stringify({model:env.ollamaModel,stream:false,keep_alive:'5m',messages:messagesForOllama(message,history,content),options:{temperature:0.1,num_predict:220,num_ctx:8192}})
    });
    if(!response.ok){
      const text=await response.text();
      if(response.status===404 || /model .*not found/i.test(text))throw httpError(503,`El modelo ${env.ollamaModel} no está instalado. Ejecuta: ollama pull ${env.ollamaModel}`);
      throw httpError(503,'Ollama respondió con un error. Revisa que el modelo esté disponible.');
    }
    const body=await response.json();
    const reply=body?.message?.content?.trim();
    if(!reply)throw httpError(502,'El modelo no devolvió una respuesta. Intenta nuevamente.');
    return {reply:reply.slice(0,1400),model:env.ollamaModel,filtered:false};
  }catch(e){
    if(e.status)throw e;
    if(e.name==='AbortError')throw httpError(504,'El modelo tardó demasiado. Verifica que Ollama y Gemma 3 estén funcionando.');
    throw httpError(503,'No se puede contactar con Ollama. Abre Ollama y verifica http://localhost:11434 antes de volver a preguntar.');
  }finally{clearTimeout(timeout);}
}
async function checkOllama(){
  try{
    const controller=new AbortController(); const timer=setTimeout(()=>controller.abort(),2000);
    try{
      const response=await fetch(`${env.ollamaUrl}/api/tags`,{signal:controller.signal});
      if(!response.ok)return {available:false,model:env.ollamaModel,installed:false};
      const data=await response.json();
      const installed=(data.models||[]).some(m=>m.name===env.ollamaModel || m.model===env.ollamaModel);
      return {available:true,model:env.ollamaModel,installed};
    }finally{clearTimeout(timer);}
  }catch{return {available:false,model:env.ollamaModel,installed:false};}
}
module.exports={isRestaurantQuestion,messagesForOllama,askOllama,checkOllama,OFF_TOPIC};
