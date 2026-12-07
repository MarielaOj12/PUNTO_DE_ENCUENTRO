'use strict';
const pool = require('../config/database');
const COLLECTIONS = ['categories','products','promotions','gallery','locations'];
async function getContent(admin=false){
  const content={};
  for(const table of COLLECTIONS){
    const conditions= admin ? '' : ` WHERE active=1${table==='promotions' ? ' AND (starts_at IS NULL OR starts_at<=NOW()) AND (ends_at IS NULL OR ends_at>=NOW())': ''}`;
    const [rows]=await pool.query(`SELECT * FROM \`${table}\`${conditions} ORDER BY sort_order ASC,id ASC`);
    content[table]=rows;
  }
  const [settings]=await pool.query('SELECT setting_key,setting_value FROM settings');
  content.settings=Object.fromEntries(settings.map(x=>[x.setting_key,x.setting_value]));
  return content;
}
module.exports={getContent,COLLECTIONS};
