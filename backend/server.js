import 'dotenv/config'; import express from 'express'; import cors from 'cors'; import jwt from 'jsonwebtoken'; import bcrypt from 'bcrypt';
import multer from 'multer'; import path from 'path'; import crypto from 'crypto'; import nodemailer from 'nodemailer'; import db from './db.js';
const app=express(); app.use(cors(),express.json()); app.use('/uploads',express.static('uploads'));
// --- Upload sécurisé (images + PDF, 10 Mo)
const ok={'image/jpeg':1,'image/png':1,'image/webp':1,'application/pdf':1};
const upload=multer({storage:multer.diskStorage({destination:'uploads',filename:(r,f,cb)=>cb(null,crypto.randomUUID()+path.extname(f.originalname).toLowerCase())}),
 limits:{fileSize:10*1024*1024},fileFilter:(r,f,cb)=>cb(ok[f.mimetype]?null:new Error('Format refusé'),!!ok[f.mimetype])});
const files=upload.fields([{name:'image',maxCount:1},{name:'pdf',maxCount:1}]);
// --- JWT
const auth=(req,res,next)=>{try{req.user=jwt.verify((req.headers.authorization||'').replace('Bearer ',''),process.env.JWT_SECRET);next()}catch{res.status(401).json({error:'Non autorisé'})}};
const wrap=f=>(q,s,n)=>f(q,s,n).catch(e=>{console.error(e);s.status(500).json({error:e.message})});
app.post('/api/auth/login',wrap(async(q,s)=>{const[[u]]=await db.query('SELECT * FROM users WHERE email=?',[q.body.email]);
 if(!u||!await bcrypt.compare(q.body.password||'',u.password_hash))return s.status(401).json({error:'Identifiants invalides'});
 s.json({token:jwt.sign({id:u.id,role:u.role},process.env.JWT_SECRET,{expiresIn:'8h'}),name:u.name})}));
// --- Public
app.get('/api/categories',wrap(async(q,s)=>s.json((await db.query('SELECT * FROM categories'))[0])));
app.get('/api/partners',wrap(async(q,s)=>s.json((await db.query('SELECT * FROM partners'))[0])));
app.get('/api/services',wrap(async(q,s)=>s.json((await db.query('SELECT * FROM services ORDER BY display_order'))[0])));
app.get('/api/products',wrap(async(q,s)=>{const{type,category,partner,search}=q.query;let w=['1'],p=[];
 if(type){w.push('p.type=?');p.push(type)} if(category){w.push('p.category_id=?');p.push(category)} if(partner){w.push('p.partner_id=?');p.push(partner)}
 if(search){w.push('(p.name LIKE ? OR p.reference LIKE ?)');p.push(`%${search}%`,`%${search}%`)}
 s.json((await db.query(`SELECT p.*,c.name category,pa.name partner FROM products p LEFT JOIN categories c ON c.id=p.category_id LEFT JOIN partners pa ON pa.id=p.partner_id WHERE ${w.join(' AND ')} ORDER BY p.id`,p))[0])}));
app.get('/api/products/:id',wrap(async(q,s)=>{const[[r]]=await db.query('SELECT p.*,c.name category,pa.name partner FROM products p LEFT JOIN categories c ON c.id=p.category_id LEFT JOIN partners pa ON pa.id=p.partner_id WHERE p.id=?',[q.params.id]);r?s.json(r):s.status(404).json({error:'Introuvable'})}));
app.post('/api/contact',wrap(async(q,s)=>{const b=q.body;if(!b.full_name||!b.email||!b.message)return s.status(400).json({error:'Champs requis manquants'});
 await db.query('INSERT INTO contact_messages(full_name,organization,city,email,phone,subject,message) VALUES(?,?,?,?,?,?,?)',[b.full_name,b.organization,b.city,b.email,b.phone,b.subject,b.message]);
 if(process.env.SMTP_HOST)nodemailer.createTransport({host:process.env.SMTP_HOST,port:+process.env.SMTP_PORT,auth:{user:process.env.SMTP_USER,pass:process.env.SMTP_PASS}})
  .sendMail({from:process.env.SMTP_USER,to:process.env.MAIL_TO,replyTo:b.email,subject:`[Site] ${b.subject||'Contact'}`,text:`${b.full_name} (${b.organization||''}, ${b.city||''}) ${b.phone||''}\n\n${b.message}`}).catch(console.error);
 s.json({ok:true})}));
// --- Admin
app.get('/api/admin/stats',auth,wrap(async(q,s)=>{const c=async t=>(await db.query(t))[0][0].n;
 s.json({equipments:await c("SELECT COUNT(*) n FROM products WHERE type='equipment'"),reagents:await c("SELECT COUNT(*) n FROM products WHERE type='reagent'"),partners:await c('SELECT COUNT(*) n FROM partners'),unread:await c('SELECT COUNT(*) n FROM contact_messages WHERE is_read=0')})}));
const cols=['type','category_id','partner_id','name','reference','packaging','short_description','full_description','is_featured'];
app.post('/api/admin/products',auth,files,wrap(async(q,s)=>{const b=q.body,f=q.files||{};
 const v=cols.map(k=>b[k]===''?null:b[k]??null);
 const[r]=await db.query(`INSERT INTO products(${cols.join(',')},technical_specs,image_url,pdf_url) VALUES(${cols.map(()=>'?').join(',')},?,?,?)`,[...v,b.technical_specs||'{}',f.image?'/uploads/'+f.image[0].filename:null,f.pdf?'/uploads/'+f.pdf[0].filename:null]);s.json({id:r.insertId})}));
app.put('/api/admin/products/:id',auth,files,wrap(async(q,s)=>{const b=q.body,f=q.files||{};
 const sets=cols.filter(k=>k in b).map(k=>[k+'=?',b[k]===''?null:b[k]]);if('technical_specs' in b)sets.push(['technical_specs=?',b.technical_specs]);
 if(f.image)sets.push(['image_url=?','/uploads/'+f.image[0].filename]);if(f.pdf)sets.push(['pdf_url=?','/uploads/'+f.pdf[0].filename]);
 if(sets.length)await db.query(`UPDATE products SET ${sets.map(x=>x[0]).join(',')} WHERE id=?`,[...sets.map(x=>x[1]),q.params.id]);s.json({ok:true})}));
app.delete('/api/admin/products/:id',auth,wrap(async(q,s)=>{await db.query('DELETE FROM products WHERE id=?',[q.params.id]);s.json({ok:true})}));
app.get('/api/admin/messages',auth,wrap(async(q,s)=>s.json((await db.query('SELECT * FROM contact_messages ORDER BY created_at DESC'))[0])));
app.patch('/api/admin/messages/:id',auth,wrap(async(q,s)=>{await db.query('UPDATE contact_messages SET is_read=? WHERE id=?',[q.body.is_read?1:0,q.params.id]);s.json({ok:true})}));
app.delete('/api/admin/messages/:id',auth,wrap(async(q,s)=>{await db.query('DELETE FROM contact_messages WHERE id=?',[q.params.id]);s.json({ok:true})}));
app.use((e,q,s,n)=>s.status(400).json({error:e.message}));
app.listen(process.env.PORT||5000,()=>console.log('API sur http://localhost:'+(process.env.PORT||5000)));
