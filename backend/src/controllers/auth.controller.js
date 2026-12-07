'use strict';
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const pool = require('../config/database');
const env = require('../config/env');
const {ok,httpError} = require('../middleware/http');
function sessionCookie(req,res,token) {
  res.cookie('pde_session',token,{httpOnly:true,secure:env.production||req.secure,sameSite:'lax',path:'/api',maxAge:8*60*60*1000});
}
async function login(req,res){
  const {username,password}=req.body || {};
  if(typeof username!=='string' || typeof password!=='string' || !username.trim() || !password || username.length>80 || password.length>300) throw httpError(422,'Introduce usuario y contraseña.');
  const [rows]=await pool.execute('SELECT id,username,display_name,password_hash,active FROM administrators WHERE username=? LIMIT 1',[username.trim()]);
  const user=rows[0];
  // PHP genera a veces $2y$, que bcryptjs puede verificar como $2b$.
  const hash = user?.password_hash?.replace(/^\$2y\$/,'$2b$');
  if(!user || !user.active || !(await bcrypt.compare(password, hash || '$2b$10$invalidinvalidinvalidinvalidinvalidinvalidinvalidinvalidinv'))){
    throw httpError(401,'Usuario o contraseña incorrectos.');
  }
  const token=jwt.sign({},env.jwtSecret,{algorithm:'HS256',subject:String(user.id),issuer:'punto-de-encuentro',expiresIn:'8h'});
  sessionCookie(req,res,token);
  await pool.execute('UPDATE administrators SET last_login_at=NOW() WHERE id=?',[user.id]);
  ok(res,{id:Number(user.id),username:user.username,display_name:user.display_name});
}
function me(req,res){ok(res,req.admin || null);}
function logout(_req,res){res.clearCookie('pde_session',{path:'/api'});ok(res,{logged_out:true});}
module.exports={login,me,logout};
