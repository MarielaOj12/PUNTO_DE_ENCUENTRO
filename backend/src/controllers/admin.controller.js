'use strict';
const pool=require('../config/database');
const {getContent}=require('../models/content.model');
const {ok,httpError}=require('../middleware/http');
const FIELDS={
  products:['category_id','name','slug','description','ingredients','price','photo_url','badge','featured','active','sort_order'],
  categories:['name','slug','description','active','sort_order'],
  promotions:['title','subtitle','description','image_url','cta_label','cta_link','starts_at','ends_at','active','is_demo','sort_order'],
  gallery:['title','caption','image_url','active','sort_order'],
  locations:['name','address','phone','maps_url','hours_note','active','sort_order']
};
const REQUIRED={products:['name','slug','category_id'],categories:['name','slug'],promotions:['title'],gallery:['title'],locations:['name','address']};
const SETTING_KEYS=['brand_tagline','hero_eyebrow','hero_title','hero_accent','hero_description','hero_image','story_title','story_body','instagram_url','facebook_url','video_url','intro_video_url','public_site_url'];
function cleanData(table,body,method) {
  const fields=FIELDS[table];
  if(!fields) throw httpError(404,'Colección desconocida.');
  if(!body || typeof body!=='object' || Array.isArray(body)) throw httpError(422,'Datos del registro inválidos.');
  const data={};
  for(const key of fields){
    if(!Object.hasOwn(body,key))continue;
    const raw=body[key];
    if(['active','featured','is_demo'].includes(key)) data[key]=(raw===true || raw===1 || raw==='1') ? 1 : 0;
    else if(['category_id','sort_order'].includes(key)){
      const number=Number(raw);if(!Number.isSafeInteger(number) || number<0) throw httpError(422,`Valor numérico inválido en ${key}.`);
      data[key]=number;
    } else if(key==='price'){
      const number=raw==null || raw==='' ? null : Number(raw);
      if(number!==null && (!Number.isFinite(number)||number<0||number>99999999)) throw httpError(422,'El precio no es válido.');
      data[key]=number;
    } else if(['starts_at','ends_at'].includes(key)){
      if(raw===null || raw==='')data[key]=null;
      else if(typeof raw==='string' && /^\d{4}-\d\d-\d\d[ T]\d\d:\d\d(?::\d\d)?$/.test(raw)) data[key]=raw;
      else throw httpError(422,`Fecha inválida en ${key}.`);
    } else {
      if(typeof raw!=='string' && raw!==null)throw httpError(422,`Formato inválido en ${key}.`);
      data[key]=(raw || '').trim();
      if(data[key].length>10000)throw httpError(422,`El campo ${key} es demasiado largo.`);
    }
  }
  if(method==='POST')for(const k of REQUIRED[table])if(data[k]===undefined || data[k]===null || data[k]==='')throw httpError(422,`Falta el campo obligatorio: ${k}.`);
  if(data.slug!==undefined && !/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(data.slug)) throw httpError(422,'El identificador debe ir en minúsculas con guiones.');
  for(const key of ['photo_url','image_url','maps_url','cta_link']){
    if(data[key] && !/^(https?:\/\/|\/|assets\/)/i.test(data[key])) throw httpError(422,`URL inválida en ${key}.`);
  }
  if(!Object.keys(data).length)throw httpError(422,'No hay campos para guardar.');
  return data;
}
async function list(_req,res){ok(res,await getContent(true));}
async function save(req,res){
  const {table}=req.params, method=req.method;
  const data=cleanData(table,req.body,method);
  const id=Number(req.query.id);
  if(method==='PUT'&&(!Number.isSafeInteger(id)||id<=0))throw httpError(422,'Identificador requerido.');
  if(table==='products' && data.category_id){
    const [cats]=await pool.execute('SELECT id FROM categories WHERE id=?',[data.category_id]);
    if(!cats.length)throw httpError(422,'La categoría seleccionada no existe.');
  }
  const keys=Object.keys(data);
  if(method==='POST'){
    const [result]=await pool.execute(`INSERT INTO \`${table}\` (${keys.map(k=>'`'+k+'`').join(',')}) VALUES (${keys.map(()=>'?').join(',')})`,Object.values(data));
    return ok(res,{id:result.insertId},201,'Registro creado.');
  }
  const [result]=await pool.execute(`UPDATE \`${table}\` SET ${keys.map(k=>'`'+k+'`=?').join(',')} WHERE id=?`,[...Object.values(data),id]);
  if(!result.affectedRows)throw httpError(404,'No se encontró el registro.');
  ok(res,{id},200,'Registro actualizado.');
}
async function remove(req,res){
  const table=req.params.table;
  if(!FIELDS[table])throw httpError(404,'Colección desconocida.');
  const id=Number(req.query.id);
  if(!Number.isSafeInteger(id)||id<=0)throw httpError(422,'Identificador requerido.');
  const [result]=await pool.execute(`DELETE FROM \`${table}\` WHERE id=?`,[id]);
  if(!result.affectedRows)throw httpError(404,'No se encontró el registro.');
  ok(res,{id},200,'Registro eliminado.');
}
async function saveSettings(req,res){
  const settings=req.body?.settings;
  if(!settings || Array.isArray(settings) || typeof settings!=='object')throw httpError(422,'El objeto settings es obligatorio.');
  const entries=Object.entries(settings).filter(([k])=>SETTING_KEYS.includes(k));
  for(const [key,value] of entries)if(typeof value!=='string'||value.length>10000)throw httpError(422,`Configuración inválida: ${key}`);
  const conn=await pool.getConnection();
  try{
    await conn.beginTransaction();
    for(const [key,value] of entries){
      await conn.execute('INSERT INTO settings(setting_key,setting_value) VALUES(?,?) ON DUPLICATE KEY UPDATE setting_value=VALUES(setting_value)',[key,value.trim()]);
    }
    await conn.commit();
    ok(res,{saved:entries.length},200,'Configuración actualizada.');
  }catch(e){await conn.rollback();throw e;}finally{conn.release();}
}
module.exports={FIELDS,cleanData,list,save,remove,saveSettings};
