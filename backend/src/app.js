'use strict';
const express=require('express');
const cors=require('cors');
const helmet=require('helmet');
const cookieParser=require('cookie-parser');
const env=require('./config/env');
const routes=require('./routes/api.routes');
const {httpError,errorHandler}=require('./middleware/http');
const app=express();
if(env.production)app.set('trust proxy',1);
app.disable('x-powered-by');
app.use(helmet({crossOriginResourcePolicy:{policy:'cross-origin'}}));
app.use(cors({origin:(origin,cb)=>{
  if(!origin || env.allowedOrigins.includes(origin))return cb(null,true);
  cb(httpError(403,'Origen no autorizado.'));
},credentials:true,methods:['GET','POST','PUT','DELETE','OPTIONS']}));
// Bloquea solicitudes de modificación desde un origen no autorizado (defensa complementaria a SameSite).
app.use((req,_res,next)=>{
  const origin=req.get('origin');
  if(['POST','PUT','DELETE','PATCH'].includes(req.method) && origin && !env.allowedOrigins.includes(origin)) return next(httpError(403,'Origen no autorizado.'));
  next();
});
app.use(express.json({limit:'32kb'}));
app.use(cookieParser());
app.use('/api',routes);
app.use((_req,_res,next)=>next(httpError(404,'Ruta no encontrada.')));
app.use(errorHandler);
if(require.main===module){
  app.listen(env.port,'0.0.0.0',()=>{
    console.log(`PUNTO DE ENCUENTRO · API Node.js: http://localhost:${env.port}/api/health`);
    console.log(`Chatbot Ollama: ${env.ollamaModel} · ${env.ollamaUrl}`);
  });
}
module.exports=app;
