'use strict';
const {getContent}=require('../models/content.model');
const {askOllama,checkOllama}=require('../services/chat.service');
const {ok,httpError}=require('../middleware/http');
async function status(_req,res){ok(res,await checkOllama());}
async function chat(req,res){
  const {message,history=[]}=req.body||{};
  if(typeof message!=='string'||!message.trim()||message.length>1200)throw httpError(422,'La pregunta debe tener entre 1 y 1200 caracteres.');
  if(!Array.isArray(history)||history.length>20)throw httpError(422,'Historial de conversación inválido.');
  const content=await getContent(false); // ¡siempre consulta el contenido activo, no la demo del frontend!
  const result=await askOllama(message.trim(),history,content);
  ok(res,result);
}
module.exports={chat,status};
