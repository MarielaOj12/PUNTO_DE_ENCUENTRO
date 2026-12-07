'use strict';
const jwt = require('jsonwebtoken');
const env = require('../config/env');
const pool = require('../config/database');

function httpError(status, message) {
  const e = new Error(message); e.status = status; return e;
}
function ok(res, data, status=200, message) { res.status(status).json({ok:true,data,...(message ? {message}: {})}); }
async function requireAdmin(req, _res, next) {
  try {
    const token = req.cookies?.pde_session;
    if (!token) return next(httpError(401,'Inicia sesión para continuar.'));
    const payload = jwt.verify(token, env.jwtSecret, { algorithms: ['HS256'], issuer: 'punto-de-encuentro' });
    const [rows] = await pool.execute('SELECT id,username,display_name,active FROM administrators WHERE id=? LIMIT 1', [payload.sub]);
    const u = rows[0];
    if (!u || !u.active) return next(httpError(401,'La sesión ya no está activa.'));
    req.admin = {id:Number(u.id), username:u.username, display_name:u.display_name};
    next();
  } catch (e) { next(e.name === 'JsonWebTokenError' || e.name === 'TokenExpiredError' ? httpError(401,'Sesión no válida o vencida.') : e); }
}
function errorHandler(err, _req, res, _next) {
  if(res.headersSent) return;
  if(err.code==='ER_DUP_ENTRY') return res.status(409).json({ok:false,message:'Ya existe un registro con ese identificador.'});
  if(err.code==='ER_ROW_IS_REFERENCED_2') return res.status(409).json({ok:false,message:'No puedes eliminar un registro vinculado a otros.'});
  if(err.code==='ER_NO_REFERENCED_ROW_2') return res.status(422).json({ok:false,message:'La categoría indicada no existe.'});
  if(err.code === 'ECONNREFUSED' || err.code === 'ER_BAD_DB_ERROR' || err.code === 'ER_ACCESS_DENIED_ERROR'){
    console.error('Conexión de base de datos:',err.message);
    return res.status(503).json({ok:false,message:'No se pudo conectar a MySQL/MariaDB. Revisa XAMPP, la base de datos y backend/.env.'});
  }
  if(err.type === 'entity.too.large') return res.status(413).json({ok:false,message:'Solicitud demasiado grande.'});
  const status = err.status && err.status>=400 && err.status<600 ? err.status : 500;
  if(status === 500) console.error('Error de API:',err);
  return res.status(status).json({ok:false,message:status===500?'Se produjo un error interno en el servidor.':err.message});
}
module.exports = {ok,httpError,requireAdmin,errorHandler};
