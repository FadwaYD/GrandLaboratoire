import 'dotenv/config'; import bcrypt from 'bcrypt'; import db from './db.js';
const h=await bcrypt.hash(process.env.ADMIN_PASSWORD,10);
await db.query('INSERT INTO users(name,email,password_hash) VALUES(?,?,?) ON DUPLICATE KEY UPDATE password_hash=VALUES(password_hash)',['Admin',process.env.ADMIN_EMAIL,h]);
console.log('Admin prêt:',process.env.ADMIN_EMAIL); process.exit();
