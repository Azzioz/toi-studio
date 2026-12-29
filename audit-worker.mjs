/* Toi Studio: single Worker, D1 persistence, dispatch-owned authentication. */
const TYPES=['Үйлену тойы','Қыз ұзату','Сүндет той','Бесік той','Тұсаукесер','Мерейтой','Туған күн','Құдалық','Шілдехана','Неке қию','Беташар','Үй той','Бітіру кеші','Басқа той'];
const LAYOUTS=["classic","woven","arch","frame","medallion","ribbon","minimal"];
const THEMES=['ivory','rose','forest','sky','noir','peach','lilac','teal','sultan','satin','moon','silk','jade','orchid','oasis','pearl'];
const MUSIC_IDS=["original", "wedding", "bride", "cradle", "kuy", "anniversary", "ethno", "family", "firststeps", "steppe"];
const EFFECTS=['none','envelope','curtain','bloom','starlight'];
const STATUSES=['new','quoted','working','complete','cancelled'];
const ID=/^[a-zA-Z0-9-]{10,100}$/;
const SLUG=/^[a-f0-9]{32}$/;
const now=()=>new Date().toISOString();
const newSlug=()=>crypto.randomUUID().replaceAll('-','');
const clean=(v,n)=>typeof v==='string'?v.trim().slice(0,n):'';
const headers={
 'Cache-Control':'no-store','X-Content-Type-Options':'nosniff','Referrer-Policy':'no-referrer',
 'Permissions-Policy':'camera=(), microphone=(), geolocation=()',
 'Content-Security-Policy':"default-src 'self'; script-src 'self'; style-src 'self'; img-src 'self' data: blob:; media-src 'self' data: blob:; connect-src 'self'; font-src 'self'; frame-src 'none'; worker-src 'none'; object-src 'none'; base-uri 'none'; form-action 'self'; frame-ancestors 'self' https://chatgpt.com https://*.chatgpt.com"
};
function reply(data,status=200){return new Response(JSON.stringify(data),{status,headers:{...headers,'Content-Type':'application/json; charset=utf-8','X-Robots-Tag':'noindex, nofollow'}})}
function fail(status,error){return reply({error},status)}
// Enable ONLY after a trusted gateway strips caller-supplied identity headers.
function user(req,env){
 if(env.AUTH_TRUSTED_DISPATCH!=='1')return null;
 const id=req.headers.get('oai-authenticated-user-id');
 if(!id)return null;
 const email=req.headers.get('oai-authenticated-user-email')||'';
 return {id,email,admin:Boolean(email&&env.ADMIN_EMAIL&&email.trim().toLowerCase()===env.ADMIN_EMAIL.trim().toLowerCase())};
}
function validOrigin(req){const origin=req.headers.get('origin');return origin===new URL(req.url).origin}
async function body(req,max=1000000){
 const contentType=req.headers.get('content-type')||'';
 if(!contentType.toLowerCase().startsWith('application/json'))throw Object.assign(new Error('JSON қажет'),{status:415});
 const size=Number(req.headers.get('content-length')||0);
 if(size>max)throw Object.assign(new Error('Файл көлемі тым үлкен'),{status:413});
 const reader=req.body?.getReader();if(!reader)throw Object.assign(new Error('Деректер қажет'),{status:400});
 let bytes=0,chunks=[];
 while(true){const {done,value}=await reader.read();if(done)break;bytes+=value.byteLength;if(bytes>max){await reader.cancel();throw Object.assign(new Error('Файл көлемі тым үлкен'),{status:413})}chunks.push(value)}
 const all=new Uint8Array(bytes);let offset=0;for(const c of chunks){all.set(c,offset);offset+=c.byteLength}
 try{const val=JSON.parse(new TextDecoder().decode(all));if(!val||typeof val!=='object'||Array.isArray(val))throw Error();return val}catch{throw Object.assign(new Error('Деректер форматы қате'),{status:400})}
}
function normalize(input){
 if(!input||!ID.test(input.id||''))throw Object.assign(new Error('Жоба ID жарамсыз'),{status:400});
 const d={id:input.id,type:TYPES.includes(input.type)?input.type:'Басқа той',theme:THEMES.includes(input.theme)?input.theme:'ivory',layout:LAYOUTS.includes(input.layout)?input.layout:'classic'};
 for(const [k,n] of Object.entries({name:100,title:90,hosts:150,venue:150,address:250,message:1200,phone:22,date:10,time:5}))d[k]=clean(input[k],n);
 if(!d.name)throw Object.assign(new Error('Той иесінің есімін енгізіңіз'),{status:400});
 if(!/^\d{4}-\d{2}-\d{2}$/.test(d.date)||!/^\d{2}:\d{2}$/.test(d.time)||!Number.isFinite(Date.parse(d.date+'T'+d.time+':00+05:00')))throw Object.assign(new Error('Той күнін және уақытын енгізіңіз'),{status:400});
 const p=d.phone.replace(/\D/g,'');if(p&&!/^[1-9]\d{9,14}$/.test(p))throw Object.assign(new Error('WhatsApp нөмірін тексеріңіз'),{status:400});
 for(const k of ['countdown','map','calendar','rsvp'])d[k]=input[k]!==false;
 const photo=typeof input.photo==='string'?input.photo:'';
 if(photo&&(!/^data:image\/(jpeg|png|webp|gif);base64,[A-Za-z0-9+/=]+$/.test(photo)||photo.length>880000))throw Object.assign(new Error('Фото серверге сақтау үшін тым үлкен немесе форматы жарамсыз. Кішірек фото таңдаңыз.'),{status:413});
 d.photo=photo;d.effect=EFFECTS.includes(input.effect)?input.effect:'none';d.music=input.music===true;d.musicTrack=MUSIC_IDS.includes(input.musicTrack)?input.musicTrack:'original';d.updated=now();return d;
}
function project(row){return {draft:JSON.parse(row.data),slug:row.slug||null,published:Boolean(row.public_data),publishedAt:row.published_at||null,updatedAt:row.updated_at}}
const PUBLIC_ORDER='id,invitation_id,event_name,type,note,status,amount,admin_note,created_at,updated_at';
function order(row,admin=false){if(!row)return null;return Object.fromEntries((PUBLIC_ORDER+(admin?',customer_email':'')).split(',').map(k=>[k,row[k]??null]))}
async function quotaInfo(db,owner){
 const r=await db.prepare("SELECT (SELECT count(*) FROM invitation_usage WHERE owner_id=?) AS used, (SELECT COALESCE(sum(quantity),0) FROM credit_requests WHERE owner_id=? AND status='granted') AS extra").bind(owner,owner).first();
 const used=Number(r.used),extra=Number(r.extra);
 return {free:5,extra,used,remaining:Math.max(0,5+extra-used)};
}
async function api(req,env,path){
 const u=user(req,env),method=req.method,db=env.DB;
 if(method!=='GET'&&method!=='HEAD'&&!validOrigin(req))return fail(403,'Сұрау рұқсат етілмеген');
 if(path==='/api/me'&&method==='GET')return reply({user:u?{email:u.email,admin:u.admin}:null});
 if(!db)return fail(503,'Дерекқор әзірге қолжетімсіз');
 let m=path.match(/^\/api\/public\/([a-f0-9]{32})(?:\/(rsvp))?$/);
 if(m){
  const row=await db.prepare('SELECT public_data FROM invitations WHERE slug=? AND public_data IS NOT NULL').bind(m[1]).first();
  if(!row)return fail(404,'Бұл шақырту жарияланбаған немесе өшірілген');
  const draft=JSON.parse(row.public_data);
  if(method==='GET'&&!m[2])return reply({draft});
  if(method==='POST'&&m[2]==='rsvp'){
   if(!draft.rsvp)return fail(403,'Жауап қабылдау өшірілген');
   const b=await body(req,4096);if(b.trap)return fail(400,'Жауап қабылданбады');
   const name=clean(b.guest,80),answer=b.answer,count=answer==='no'?0:Number(b.guests);
   if(!name||!['yes','no','maybe'].includes(answer)||!Number.isInteger(count)||count<0||count>10||(answer==='yes'&&count<1))return fail(400,'Жауап мәліметтерін тексеріңіз');
   const recent=await db.prepare('SELECT COUNT(*) AS count FROM rsvps WHERE invitation_slug=? AND created_at>?').bind(m[1],new Date(Date.now()-3600000).toISOString()).first();
   if(Number(recent?.count)>=100)return fail(429,'Қазір жауаптар көп. Кейінірек қайта көріңіз.');
   const total=await db.prepare('SELECT COUNT(*) AS count FROM rsvps WHERE invitation_slug=?').bind(m[1]).first();
   if(Number(total?.count)>=2000)return fail(429,'Жауаптар шегі толды. Той иесімен байланысыңыз.');
   await db.prepare('INSERT INTO rsvps(id,invitation_slug,guest,answer,guests,created_at) VALUES(?,?,?,?,?,?)').bind(crypto.randomUUID(),m[1],name,answer,count,now()).run();
   return reply({ok:true},201);
  }
  return fail(405,'Әдіс қолдау таппайды');
 }
 if(!u)return fail(401,'Жеке кабинетке кіріңіз');
 if(path==='/api/quota'&&method==='GET')return reply({quota:await quotaInfo(db,u.id)});
 if(path==='/api/credits/requests'&&method==='GET'){
  const r=await db.prepare('SELECT id,quantity,status,created_at,updated_at FROM credit_requests WHERE owner_id=? ORDER BY created_at DESC LIMIT 100').bind(u.id).all();
  return reply({requests:r.results});
 }
 if(path==='/api/credits/request'&&method==='POST'){
  const b=await body(req,4096),q=b.quantity;
  if(!Number.isInteger(q)||q<1||q>100)return fail(400,'Саны 1–100 аралығында болуы керек');
  const id=crypto.randomUUID(),ts=now();
  try{await db.prepare('INSERT INTO credit_requests(id,owner_id,quantity,created_at,updated_at) VALUES(?,?,?,?,?)').bind(id,u.id,q,ts,ts).run()}
  catch(e){if(/unique|constraint/i.test(String(e)))return fail(409,'Қаралуда тұрған сұранысыңыз бар');throw e}
  return reply({id,status:'pending'},201);
 }
 if(path==='/api/invitations'&&method==='GET'){
  // Metadata only: photos are loaded individually in the editor.
  const rows=await db.prepare("SELECT id,slug,published_at,updated_at,public_data IS NOT NULL AS published,json_remove(data,'$.photo') AS draft FROM invitations WHERE owner_id=? ORDER BY updated_at DESC LIMIT 100").bind(u.id).all();
  return reply({projects:rows.results.map(r=>({draft:JSON.parse(r.draft),slug:r.slug,published:Boolean(r.published),publishedAt:r.published_at,updatedAt:r.updated_at}))});
 }
 if(path==='/api/invitations'&&method==='POST'){
  const d=normalize(await body(req));const previous=await db.prepare('SELECT id FROM invitations WHERE owner_id=? AND id=?').bind(u.id,d.id).first();
  if(!previous&&(await quotaInfo(db,u.id)).remaining<=0)return fail(402,'Тегін лимит аяқталды. Қосымша шақырту сұраңыз.');
  try{await db.prepare('INSERT INTO invitations(id,owner_id,data,updated_at) VALUES(?,?,?,?) ON CONFLICT(owner_id,id) DO UPDATE SET data=excluded.data,updated_at=excluded.updated_at').bind(d.id,u.id,JSON.stringify(d),d.updated).run()}
  catch(e){if(String(e).includes('TOI_QUOTA_EXHAUSTED'))return fail(402,'Шақырту лимиті аяқталды');if(String(e).includes('TOI_ID_RETIRED'))return fail(409,'Өшірілген шақырту ID қайта пайдаланылмайды');throw e}
  const row=await db.prepare('SELECT * FROM invitations WHERE owner_id=? AND id=?').bind(u.id,d.id).first();return reply({project:project(row)})
 }
 m=path.match(/^\/api\/invitations\/([a-zA-Z0-9-]{10,100})(?:\/(publish|unpublish|rsvps))?$/);
 if(m){
  const id=m[1],action=m[2]||'';
  const row=await db.prepare('SELECT * FROM invitations WHERE owner_id=? AND id=?').bind(u.id,id).first();if(!row)return fail(404,'Шақырту табылмады');
  if(!action&&method==='GET')return reply({project:project(row)});
  if(!action&&method==='DELETE'){
   // Orders retain their minimal receipt fields; no invitation contents are leaked.
   await db.batch([db.prepare('DELETE FROM rsvps WHERE invitation_slug=?').bind(row.slug||''),db.prepare('DELETE FROM invitations WHERE owner_id=? AND id=?').bind(u.id,id)]);
   return reply({ok:true})
  }
  if(action==='publish'&&method==='POST'){
   const b=await body(req,4096);if(b.consent!==true)return fail(400,'Ашық жариялауға келісім қажет');
   const draft=JSON.parse(row.data);delete draft.id;delete draft.updated;
   const slug=row.slug||newSlug();
   await db.prepare('UPDATE invitations SET slug=?, public_data=?, published_at=? WHERE owner_id=? AND id=?').bind(slug,JSON.stringify(draft),now(),u.id,id).run();
   return reply({slug,url:new URL('/i/'+slug,req.url).href,published:true})
  }
  if(action==='unpublish'&&method==='POST'){
   await db.prepare('UPDATE invitations SET public_data=NULL,published_at=NULL WHERE owner_id=? AND id=?').bind(u.id,id).run();return reply({ok:true})
  }
  if(action==='rsvps'&&method==='GET'){
   if(!row.slug)return reply({responses:[]});
   const res=await db.prepare('SELECT guest,answer,guests,created_at FROM rsvps WHERE invitation_slug=? ORDER BY created_at DESC LIMIT 2000').bind(row.slug).all();return reply({responses:res.results})
  }
  return fail(405,'Әдіс қолдау таппайды');
 }
 if(path==='/api/orders'&&method==='GET'){
  const res=await db.prepare('SELECT '+PUBLIC_ORDER+' FROM orders WHERE owner_id=? ORDER BY created_at DESC LIMIT 100').bind(u.id).all();
  return reply({orders:res.results.map(r=>order(r))});
 }
 if(path==='/api/orders'&&method==='POST'){
  const b=await body(req,8192);if(b.consent!==true)return fail(400,'Тапсырысқа келісімді растаңыз');
  const id=clean(b.invitationId,100),note=clean(b.note,500);if(!ID.test(id))return fail(400,'Шақырту ID жарамсыз');
  const inv=await db.prepare('SELECT data FROM invitations WHERE owner_id=? AND id=?').bind(u.id,id).first();if(!inv)return fail(404,'Шақырту табылмады');
  const exists=await db.prepare("SELECT id FROM orders WHERE owner_id=? AND invitation_id=? AND status NOT IN ('cancelled','complete')").bind(u.id,id).first();if(exists)return fail(409,'Бұл шақыртуға белсенді тапсырыс бар');
  const count=await db.prepare('SELECT COUNT(*) AS count FROM orders WHERE owner_id=?').bind(u.id).first();if(Number(count?.count)>=100)return fail(409,'Тапсырыс санының шегі толды');
  const d=JSON.parse(inv.data),oid=crypto.randomUUID(),ts=now();
  await db.prepare('INSERT INTO orders(id,owner_id,invitation_id,event_name,type,customer_email,note,created_at,updated_at) VALUES(?,?,?,?,?,?,?,?,?)').bind(oid,u.id,id,d.name,d.type,clean(u.email,320),note,ts,ts).run();
  return reply({orderId:oid},201)
 }
 if(path.startsWith('/api/admin/')){
  if(!u.admin)return fail(403,'Әкімші рұқсаты қажет');
  if(path==='/api/admin/credits'&&method==='GET'){
   const r=await db.prepare("SELECT id,owner_id,quantity,status,created_at,updated_at FROM credit_requests ORDER BY (status='pending') DESC, created_at DESC LIMIT 500").all();
   return reply({requests:r.results});
  }
  m=path.match(/^\/api\/admin\/credits\/([a-zA-Z0-9-]{10,100})$/);
  if(m&&method==='POST'){
   const b=await body(req,4096);
   if(!['granted','rejected'].includes(b.status)||b.status==='granted'&&b.verified!==true)return fail(400,'Төлем расталуы қажет немесе сұраныстан бас тартыңыз');
   const r=await db.prepare("UPDATE credit_requests SET status=?,updated_at=? WHERE id=? AND status='pending'").bind(b.status,now(),m[1]).run();
   if(!r.meta?.changes)return fail(409,'Сұраныс табылмады немесе қаралған');
   return reply({ok:true});
  }
  if(path==='/api/admin/orders'&&method==='GET'){
   const res=await db.prepare('SELECT '+PUBLIC_ORDER+',customer_email FROM orders ORDER BY created_at DESC LIMIT 500').all();
   return reply({orders:res.results.map(r=>order(r,true))})
  }
  m=path.match(/^\/api\/admin\/orders\/([a-zA-Z0-9-]{10,100})$/);
  if(m&&method==='POST'){
   const b=await body(req,8192),status=b.status,amount=b.amount===null?null:Number(b.amount),note=clean(b.adminNote,500);
   if(!STATUSES.includes(status)||(amount!==null&&(!Number.isInteger(amount)||amount<0||amount>10000000)))return fail(400,'Тапсырыс деректерін тексеріңіз');
   if(status==='quoted'&&amount===null)return fail(400,'Бағаны енгізіңіз');
   const res=await db.prepare('UPDATE orders SET status=?,amount=?,admin_note=?,updated_at=? WHERE id=?').bind(status,amount,note,now(),m[1]).run();
   if(!res.meta?.changes)return fail(404,'Тапсырыс табылмады');
   return reply({ok:true})
  }
  return fail(404,'Әдіс табылмады');
 }
 return fail(404,'Әдіс табылмады')
}
function asset(path,guest=false,request=null){
 const a=ASSETS[path];if(!a)return new Response('Not found',{status:404,headers});
 const bytes=Uint8Array.from(atob(a.base64),c=>c.charCodeAt(0));
 const h={...headers,'Content-Type':a.type,...(guest?{'X-Robots-Tag':'noindex, nofollow'}:{}),...(['webp','mp3','woff','png','ico'].some(ext=>path.endsWith('.'+ext))?{'Cache-Control':'public, max-age=86400'}:{'Cache-Control':'no-cache, must-revalidate'})};
 if(path.endsWith('.mp3')){
  h['Accept-Ranges']='bytes';const range=request?.headers.get('Range');
  if(range){
   const m=range.match(/^bytes=(\d*)-(\d*)$/);if(!m||(!m[1]&&!m[2]))return new Response(null,{status:416,headers:{...h,'Content-Range':'bytes */'+bytes.length}});
   let start=m[1]?Number(m[1]):Math.max(0,bytes.length-Number(m[2])),end=m[1]&&m[2]?Math.min(bytes.length-1,Number(m[2])):bytes.length-1;
   if(!Number.isSafeInteger(start)||start<0||start>=bytes.length||end<start)return new Response(null,{status:416,headers:{...h,'Content-Range':'bytes */'+bytes.length}});
   return new Response(request.method==='HEAD'?null:bytes.slice(start,end+1),{status:206,headers:{...h,'Content-Range':'bytes '+start+'-'+end+'/'+bytes.length,'Content-Length':String(end-start+1)}})
  }
 }
 return new Response(request?.method==='HEAD'?null:bytes,{headers:{...h,'Content-Length':String(bytes.length)}})
}
export default {async fetch(req,env){
 try{
  const url=new URL(req.url),p=url.pathname;
  if(p.startsWith('/api/'))return await api(req,env,p);
  if(!['GET','HEAD'].includes(req.method))return fail(405,'Әдіс қолдау таппайды');
  if(p==='/')return asset('/index.html');
  if(/^\/i\/[a-f0-9]{32}$/.test(p))return asset('/index.html',true);
  return asset(p,false,req)
 }catch(e){if(e?.status&&Number.isInteger(e.status))return fail(e.status,String(e.message).slice(0,200));return fail(500,'Серверде қате орын алды. Кейін қайталаңыз.')}
}};
