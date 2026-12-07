'use strict';
const fs=require('node:fs');const path=require('node:path');const crypto=require('node:crypto');
const target=path.resolve(__dirname,'../.env');
if(fs.existsSync(target)){
  console.log('backend/.env ya existe. No se modificó para conservar tus credenciales.');
  process.exit(0);
}
const example=fs.readFileSync(path.resolve(__dirname,'../.env.example'),'utf8');
const safe=example.replace('REEMPLAZAR_POR_SECRETO_ALEATORIO',crypto.randomBytes(48).toString('hex'));
fs.writeFileSync(target,safe,{mode:0o600,flag:'wx'});
console.log('Se creó backend/.env con JWT_SECRET aleatorio. Ajusta DB_PORT y DB_PASSWORD si tu XAMPP los usa.');
