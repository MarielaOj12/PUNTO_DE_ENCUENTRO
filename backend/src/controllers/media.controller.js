'use strict';
const fs=require('node:fs/promises');
const path=require('node:path');
const crypto=require('node:crypto');
const {ok,httpError}=require('../middleware/http');
const UPLOAD_DIR=path.resolve(__dirname,'../../uploads');
function detectImage(buffer){
  if(buffer.length>=3 && buffer.subarray(0,3).equals(Buffer.from([0xff,0xd8,0xff])))return 'jpg';
  if(buffer.length>=8 && buffer.subarray(0,8).equals(Buffer.from([137,80,78,71,13,10,26,10])))return 'png';
  if(buffer.length>=12 && buffer.toString('ascii',0,4)==='RIFF'&&buffer.toString('ascii',8,12)==='WEBP')return 'webp';
  if(buffer.length>=6 && ['GIF87a','GIF89a'].includes(buffer.toString('ascii',0,6)))return 'gif';
  return null;
}
async function upload(req,res){
  if(!req.file?.buffer)throw httpError(422,'Selecciona una imagen.');
  const ext=detectImage(req.file.buffer);
  if(!ext)throw httpError(422,'Solo se admiten archivos JPEG, PNG, WebP y GIF auténticos.');
  const name=crypto.randomBytes(16).toString('hex')+'.'+ext;
  await fs.mkdir(UPLOAD_DIR,{recursive:true});
  await fs.writeFile(path.join(UPLOAD_DIR,name),req.file.buffer,{flag:'wx'});
  const host=req.get('host');
  const protocol=req.secure?'https':'http';
  ok(res,{url:`${protocol}://${host}/api/uploads/${name}`},201,'Imagen subida correctamente.');
}
module.exports={upload,detectImage};
