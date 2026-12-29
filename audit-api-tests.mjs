import { DatabaseSync } from 'node:sqlite';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import worker from '../dist/server/index.js';
const sql=new DatabaseSync(':memory:');
sql.exec(fs.readFileSync(new URL('../drizzle/0000_toistudio.sql',import.meta.url),'utf8'));
sql.exec(fs.readFileSync(new URL('../drizzle/0001_quota.sql',import.meta.url),'utf8'));
const make=(query,params=[])=>({bind:(...args)=>make(query,args),first:async()=>sql.prepare(query).get(...params)||null,all:async()=>({results:sql.prepare(query).all(...params)}),run:async()=>({meta:{changes:Number(sql.prepare(query).run(...params).changes)}})});
const DB={prepare:make,batch:async statements=>{sql.exec('BEGIN');try{let out=[];for(const st of statements)out.push(await st.run());sql.exec('COMMIT');return out}catch(e){sql.exec('ROLLBACK');throw e}}};
const origin='https://toi.example.test',env={DB,AUTH_TRUSTED_DISPATCH:'1',ADMIN_EMAIL:'admin@example.test'};
async function req(path,method='GET',data,id=null,email=null,customOrigin=origin){
 const h={'origin':customOrigin};if(data!==undefined)h['content-type']='application/json';if(id)h['oai-authenticated-user-id']=id;if(email)h['oai-authenticated-user-email']=email;
 const r=await worker.fetch(new Request(origin+path,{method,headers:h,...(data!==undefined?{body:JSON.stringify(data)}:{})}),env);return {status:r.status,headers:r.headers,data:r.headers.get('content-type')?.includes('json')?await r.json():await r.text()}
}
const a=['client-a','a@example.test'],b=['client-b','b@example.test'],admin=['admin','admin@example.test'];
let r=await req('/api/me');assert.equal(r.status,200);assert.equal(r.data.user,null);
r=await req('/api/invitations');assert.equal(r.status,401);
r=await req('/api/me','GET',undefined,...admin);assert.equal(r.data.user.admin,true);
r=await req('/api/me','GET',undefined,...a);assert.equal(r.data.user.admin,false);
const draft={id:'invitation-test-001',name:'Тест <script> мәтін',type:'Құдалық',theme:'jade',layout:'frame',effect:'envelope',music:true,musicTrack:'wedding',date:'2027-06-30',time:'18:00',phone:'+77000000000',message:'Test only',rsvp:true};
r=await req('/api/invitations','POST',draft,...a,'https://other.example.test');assert.equal(r.status,403);
r=await req('/api/invitations','POST',draft,...a);assert.equal(r.status,200);assert.equal(r.data.project.published,false);assert.equal(r.data.project.draft.musicTrack,'wedding');assert.equal(r.data.project.draft.layout,'frame');
r=await req('/api/invitations','POST',{...draft,layout:'<script>',musicTrack:'https://external.example.test/audio.mp3'},...a);assert.equal(r.data.project.draft.musicTrack,'original');assert.equal(r.data.project.draft.layout,'classic');
const largePhoto='data:image/jpeg;base64,'+'A'.repeat(850000);
r=await req('/api/invitations','POST',{...draft,photo:largePhoto},...a);assert.equal(r.status,200);assert.equal(r.data.project.draft.photo,largePhoto);
r=await req('/api/invitations','POST',{...draft,photo:'data:image/jpeg;base64,'+'A'.repeat(900000)},...a);assert.equal(r.status,413);
r=await req('/api/invitations','POST',draft,...a);assert.equal(r.status,200);
r=await req('/api/invitations','GET',undefined,...b);assert.equal(r.data.projects.length,0);
r=await req('/api/invitations/'+draft.id,'GET',undefined,...b);assert.equal(r.status,404);
r=await req('/api/invitations/'+draft.id+'/publish','POST',{consent:false},...a);assert.equal(r.status,400);
r=await req('/api/invitations/'+draft.id+'/publish','POST',{consent:true},...b);assert.equal(r.status,404);
r=await req('/api/invitations/'+draft.id+'/publish','POST',{consent:true},...a);assert.equal(r.status,200);const slug=r.data.slug;
r=await req('/i/'+slug);assert.equal(r.status,200);assert.equal(r.headers.get('x-robots-tag'),'noindex, nofollow');
r=await req('/api/public/'+slug);assert.equal(r.status,200);assert.equal(r.data.draft.name,draft.name);assert.equal(r.data.draft.id,undefined);assert.equal(r.data.draft.theme,'jade');assert.equal(r.data.draft.effect,'envelope');assert.equal(r.data.draft.music,true);assert.equal(r.data.draft.musicTrack,'wedding');assert.equal(r.data.draft.layout,'frame');assert.equal(r.data.owner_id,undefined);
r=await req('/api/public/'+slug+'/rsvp','POST',{guest:'Сынақ қонақ',answer:'yes',guests:2});assert.equal(r.status,201);
r=await req('/api/invitations/'+draft.id+'/rsvps','GET',undefined,...a);assert.equal(r.data.responses[0].guests,2);
r=await req('/api/invitations/'+draft.id+'/rsvps','GET',undefined,...b);assert.equal(r.status,404);
r=await req('/api/orders','POST',{invitationId:draft.id,note:'Жеке дизайн',consent:true},...a);assert.equal(r.status,201);const oid=r.data.orderId;
r=await req('/api/orders','POST',{invitationId:draft.id,consent:true},...a);assert.equal(r.status,409);
r=await req('/api/admin/orders','GET',undefined,...a);assert.equal(r.status,403);
r=await req('/api/admin/orders','GET',undefined,...admin);assert.equal(r.status,200);assert.equal(r.data.orders[0].customer_email,a[1]);
r=await req('/api/admin/orders/'+oid,'POST',{status:'quoted',amount:4500,adminNote:'Сынақ баға'},...admin);assert.equal(r.status,200);
r=await req('/api/orders','GET',undefined,...a);assert.equal(r.data.orders[0].amount,4500);assert.equal(r.data.orders[0].customer_email,undefined);
r=await req('/api/orders','GET',undefined,...b);assert.equal(r.data.orders.length,0);
r=await req('/api/invitations','POST',{...draft,name:'Жаңартылған'},...a);assert.equal(r.status,200);
r=await req('/api/public/'+slug);assert.equal(r.data.draft.name,draft.name); // explicit republish only
r=await req('/api/invitations/'+draft.id+'/unpublish','POST',{},...a);assert.equal(r.status,200);
r=await req('/api/public/'+slug);assert.equal(r.status,404);
r=await req('/api/public/'+slug+'/rsvp','POST',{guest:'A',answer:'yes',guests:1});assert.equal(r.status,404);
r=await req('/api/invitations/'+draft.id,'DELETE',undefined,...b);assert.equal(r.status,404);
r=await req('/api/invitations/'+draft.id,'DELETE',undefined,...a);assert.equal(r.status,200);
assert.equal(sql.prepare('SELECT count(*) AS n FROM rsvps').get().n,0);
console.log('PASS: Sign-in, client isolation, administrator authorization, cross-origin rejection, publish consent, public link, guest RSVP, order creation and quote, unpublish, deletion.');

const spoof=new Request(origin+'/api/me',{headers:{'oai-authenticated-user-id':'forged','oai-authenticated-user-email':admin[1]}});
assert.equal((await (await worker.fetch(spoof,{DB,ADMIN_EMAIL:admin[1]})).json()).user,null);
assert.equal((await req('/api/quota','GET',undefined,...a)).data.quota.remaining,4);
for(let i=2;i<=5;i++)assert.equal((await req('/api/invitations','POST',{...draft,id:'quota-test-00'+i},...a)).status,200);
assert.equal((await req('/api/invitations','POST',{...draft,id:'quota-test-006'},...a)).status,402);
assert.equal((await req('/api/invitations','POST',{...draft,id:'quota-test-004'},...a)).status,200);
assert.equal((await req('/api/quota','GET',undefined,...b)).data.quota.remaining,5);
assert.equal((await req('/api/invitations/quota-test-002','DELETE',undefined,...a)).status,200);
assert.equal((await req('/api/quota','GET',undefined,...a)).data.quota.remaining,0);
r=await req('/api/credits/request','POST',{quantity:2},...a);assert.equal(r.status,201);const credit=r.data.id;
assert.equal((await req('/api/credits/request','POST',{quantity:2},...a)).status,409);
assert.equal((await req('/api/admin/credits/'+credit,'POST',{status:'granted',verified:true},...a)).status,403);
assert.equal((await req('/api/admin/credits/'+credit,'POST',{status:'granted'},...admin)).status,400);
assert.equal((await req('/api/admin/credits/'+credit,'POST',{status:'granted',verified:true},...admin)).status,200);
assert.equal((await req('/api/admin/credits/'+credit,'POST',{status:'granted',verified:true},...admin)).status,409);
assert.equal((await req('/api/invitations','POST',draft,...a)).status,409);
assert.equal((await req('/api/invitations','POST',{...draft,id:'quota-test-006'},...a)).status,200);
assert.equal((await req('/api/quota','GET',undefined,...a)).data.quota.remaining,1);
console.log('PASS: trusted gateway fail-closed, lifetime five invitations, edit/deletion behavior, ownership, credit request, administrator grant, duplicate grant rejection.');

for(const id of ["toi-melody.mp3", "music-wedding.mp3", "music-bride.mp3", "music-cradle.mp3", "music-kuy.mp3", "music-anniversary.mp3", "music-ethno.mp3", "music-family.mp3", "music-firststeps.mp3", "music-steppe.mp3"]){const media=await worker.fetch(new Request(origin+'/'+id,{headers:{Range:'bytes=0-31'}}),env);assert.equal(media.status,206);assert.equal(media.headers.get('content-type'),'audio/mpeg');assert.equal((await media.arrayBuffer()).byteLength,32)}
console.log('PASS: 10 music tracks, validated selected track, publication and byte-range playback.');

const start=await worker.fetch(new Request(origin+'/'),env);assert.equal(start.status,200);assert.match(start.headers.get('content-security-policy'),/style-src 'self';/);assert.doesNotMatch(start.headers.get('content-security-policy'),/unsafe-inline/);assert.equal(start.headers.get('referrer-policy'),'no-referrer');
for(const name of ['favicon.ico','favicon.png']){const icon=await worker.fetch(new Request(origin+'/'+name),env);assert.equal(icon.status,200);assert.match(icon.headers.get('content-type'),/^image\//);assert.ok((await icon.arrayBuffer()).byteLength>100)}
console.log('PASS: layout allowlist, CSP without inline styles, referrer protection and favicon assets.');
