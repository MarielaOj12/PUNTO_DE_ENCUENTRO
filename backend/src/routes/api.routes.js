'use strict';
const express=require('express');
const multer=require('multer');
const rateLimit=require('express-rate-limit');
const path=require('node:path');
const {ok,requireAdmin,httpError}=require('../middleware/http');
const {getContent}=require('../models/content.model');
const db=require('../config/database');
const auth=require('../controllers/auth.controller');
const admin=require('../controllers/admin.controller');
const chat=require('../controllers/chat.controller');
const media=require('../controllers/media.controller');
const router=express.Router();
const asyncHandler=fn=>(req,res,next)=>Promise.resolve(fn(req,res,next)).catch(next);
const protect=requireAdmin;
const slowDownLogin=rateLimit({windowMs:15*60*1000,limit:12,standardHeaders:'draft-7',legacyHeaders:false,message:{ok:false,message:'Demasiados intentos. Intenta más tarde.'}});
const slowDownChat=rateLimit({windowMs:60*1000,limit:15,standardHeaders:'draft-7',legacyHeaders:false,message:{ok:false,message:'Demasiadas preguntas. Espera un momento.'}});
router.get('/health',asyncHandler(async(_req,res)=>{
  await db.query('SELECT 1');ok(res,{status:'ok',database:'MySQL/MariaDB',architecture:'3-tier',backend:'Node.js'});
}));
router.get('/bootstrap',asyncHandler(async(_req,res)=>ok(res,await getContent(false))));
router.post('/auth/login',slowDownLogin,asyncHandler(auth.login));
router.get('/auth/me',(req,res,next)=>{
  if(!req.cookies?.pde_session)return ok(res,null);
  protect(req,res,err=>{
    if(err?.status===401)return ok(res,null);
    if(err)return next(err);
    auth.me(req,res);
  });
});
router.post('/auth/logout',auth.logout);
router.get('/admin/data',protect,asyncHandler(admin.list));
router.put('/admin/settings',protect,asyncHandler(admin.saveSettings));
router.post('/admin/:table',protect,asyncHandler(admin.save));
router.put('/admin/:table',protect,asyncHandler(admin.save));
router.delete('/admin/:table',protect,asyncHandler(admin.remove));
const storage=multer({storage:multer.memoryStorage(),limits:{fileSize:8*1024*1024,files:1},fileFilter:(_req,file,cb)=>cb(null,/^image\/(jpeg|png|webp|gif)$/.test(file.mimetype))}).single('file');
router.post('/media/upload',protect,(req,res,next)=>storage(req,res,err=>{
  if(err)return next(err instanceof multer.MulterError?httpError(422,'Error de imagen: máximo 8 MB y un solo archivo.'):err);
  asyncHandler(media.upload)(req,res,next);
}));
router.use('/uploads',express.static(path.resolve(__dirname,'../../uploads'),{index:false,fallthrough:false,setHeaders:(res)=>res.set('X-Content-Type-Options','nosniff')}));
router.get('/chat/status',asyncHandler(chat.status));
router.post('/chat',slowDownChat,asyncHandler(chat.chat));
router.use((_req,_res,next)=>next(httpError(404,'Ruta no encontrada.')));
module.exports=router;
