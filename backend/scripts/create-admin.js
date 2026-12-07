'use strict';
// Ejemplo: npm run admin:create -- admin "MiClaveSegura123!" "Administración Punto de Encuentro"
const bcrypt=require('bcryptjs');
const pool=require('../src/config/database');
async function main(){
  const [username,password,displayName='Administrador']=process.argv.slice(2);
  if(!username || !/^[A-Za-z0-9_.-]{3,40}$/.test(username)||!password||password.length<12){
    console.error('Uso: npm run admin:create -- USUARIO "CONTRASEÑA_DE_12_O_MAS" "NOMBRE_VISIBLE"');process.exitCode=1;return;
  }
  const hash=await bcrypt.hash(password,12);
  await pool.execute('INSERT INTO administrators(username,display_name,password_hash,active) VALUES(?,?,?,1) ON DUPLICATE KEY UPDATE display_name=VALUES(display_name),password_hash=VALUES(password_hash),active=1',[username,displayName,hash]);
  console.log('Administrador configurado:',username);
}
main().catch(e=>{console.error('Error al crear administrador:',e.message);process.exitCode=1;}).finally(()=>pool.end());
