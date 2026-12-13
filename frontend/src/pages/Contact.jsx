import {useState} from 'react'; import {useSearchParams} from 'react-router-dom'; import api from '../api.js';
export default function Contact(){const[sp]=useSearchParams();const[f,setF]=useState({full_name:'',organization:'',city:'',email:'',phone:'',subject:sp.get('produit')?'Demande d’information : '+sp.get('produit'):'',message:''});const[st,setSt]=useState('');
 const set=k=>e=>setF({...f,[k]:e.target.value});
 const send=async e=>{e.preventDefault();try{await api.post('/contact',f);setSt('ok')}catch(x){setSt(x.response?.data?.error||'Erreur')}};
 const F=(k,l,t='text',req)=><label className="block text-sm font-medium">{l}<input type={t} required={req} value={f[k]} onChange={set(k)} className="inp mt-1"/></label>;
 return <div className="mx-auto grid max-w-6xl gap-10 px-4 py-14 md:grid-cols-5">
  <form onSubmit={send} className="grid gap-4 md:col-span-3 sm:grid-cols-2"><h1 className="font-display text-3xl font-bold sm:col-span-2">Contactez-nous</h1>
   {F('full_name','Nom et prénom','text',1)}{F('organization','Laboratoire / Établissement')}{F('city','Ville')}{F('email','E-mail','email',1)}{F('phone','Téléphone','tel')}{F('subject','Objet')}
   <label className="block text-sm font-medium sm:col-span-2">Message<textarea required rows={5} value={f.message} onChange={set('message')} className="inp mt-1"/></label>
   <div className="sm:col-span-2"><button className="btn">Envoyer le message</button>{st==='ok'?<p className="mt-3 text-green-700">Message envoyé. Nous vous répondons rapidement.</p>:st&&<p className="mt-3 text-bordeaux">{st}</p>}</div></form>
  <aside className="space-y-3 rounded-xl bg-mist p-6 text-sm md:col-span-2"><p><b>Adresse</b><br/>Résidence Oum El Koraa, Rue de Lille, N°46, Belvédère, Casablanca</p><p><b>Téléphone</b><br/>+212 522 441 783</p><p><b>GSM / WhatsApp</b><br/><a className="text-bordeaux" href="https://wa.me/212661514673">+212 661 514 673</a></p><p><b>E-mail</b><br/>contact@grandlaboratoire.com</p>
   <iframe title="Carte" className="h-56 w-full rounded-lg border-0" loading="lazy" src="https://www.google.com/maps?q=Belv%C3%A9d%C3%A8re+Casablanca&output=embed"/></aside></div>}
