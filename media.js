'use strict';
// Browser-only media export. All graphics and audio remain in this browser.
const MEDIA_PALETTES={
 ivory:['stationery-ivory.webp','#fcf5e5','#59442d','#b39361'],satin:['stationery-ivory.webp','#fff8ee','#57482f','#bb9b5c'],
 lilac:['stationery-lilac.webp','#f7ebf8','#604579','#b797c6'],rose:['stationery-lilac.webp','#f7e6e4','#743c49','#b98794'],silk:['stationery-lilac.webp','#f9e8e4','#653442','#b5777f'],
 teal:['stationery-sage.webp','#eff5ed','#23594b','#84a58e'],sky:['stationery-sage.webp','#eef5f7','#354f72','#86a4c4'],pearl:['stationery-sage.webp','#edf4f8','#324c63','#7c9eb5'],
 peach:['stationery-sun.webp','#f9eddd','#80513b','#d7a477'],oasis:['stationery-sun.webp','#f9e5cb','#784625','#b87d41'],
 forest:['textile-heritage.webp','#203f36','#f5ead1','#d0b977'],jade:['textile-heritage.webp','#0f473f','#f6e8be','#d2b368'],noir:['textile-night.webp','#242321','#f6e8cd','#c5a05b'],moon:['textile-night.webp','#16253f','#f4ebd3','#d1b66f'],orchid:['textile-night.webp','#392844','#f7e8fa','#dab4de'],sultan:['textile-rose.webp','#351b25','#f9e7bd','#d4ac65']
};
const MEDIA_DURATION=15, MEDIA_FPS=24;
const mediaCache=new Map();
let previewAnimation=0,mediaExport=null,preparedExport=null,outputUrl='',outputBlob=null,outputName='',localAudio=null,localAudioProject='';
const mediaIs=d=>formatOf(d?.format).id!=='site';
function mediaPalette(d){return MEDIA_PALETTES[themeOf(d.theme).id]||MEDIA_PALETTES.ivory}
function loadMediaImage(url){
 if(!url)return Promise.resolve(null);
 if(mediaCache.has(url))return mediaCache.get(url);
 const promise=new Promise((resolve,reject)=>{const im=new Image();im.onload=()=>resolve(im);im.onerror=()=>reject(Error('image'));im.src=url});
 if(!url.startsWith('data:'))mediaCache.set(url,promise);
 return promise;
}
async function mediaAssets(d){
 const [background,photo]=await Promise.all([loadMediaImage(mediaPalette(d)[0]),loadMediaImage(validPhoto(d.photo)),document.fonts.load('500 48px CormorantToi'),document.fonts.load('400 22px InterToi')]);
 return {background,photo};
}
function drawCover(ctx,img,x,y,w,h){
 if(!img)return;const iw=img.naturalWidth,ih=img.naturalHeight,ratio=Math.max(w/iw,h/ih),sw=w/ratio,sh=h/ratio;
 ctx.drawImage(img,(iw-sw)/2,(ih-sh)/2,sw,sh,x,y,w,h);
}
function mediaLines(ctx,text,maxWidth){
 const lines=[];for(const para of String(text||'').replace(/\r/g,'').split('\n')){
  let current='';
  for(const word of para.trim().split(/\s+/).filter(Boolean)){
   const joined=current?current+' '+word:word;
   if(ctx.measureText(joined).width<=maxWidth){current=joined;continue}
   if(current){lines.push(current);current=''}
   if(ctx.measureText(word).width<=maxWidth){current=word;continue}
   for(const ch of Array.from(word)){if(current&&ctx.measureText(current+ch).width>maxWidth){lines.push(current);current=ch}else current+=ch}
  }
  if(current)lines.push(current);else if(!para.trim())lines.push('');
 }
 return lines.length?lines:[''];
}
function mediaText(ctx,text,x,y,width,height,opts={}){
 const family=opts.family||'CormorantToi',max=opts.size||46,min=opts.min||12,weight=opts.weight||500;let size=max,lines,lineHeight;
 do{ctx.font=weight+' '+size+'px '+family;lines=mediaLines(ctx,text,width);lineHeight=size*(opts.leading||1.15);if(lines.length*lineHeight<=height)break;size-=1}while(size>=min);
 if(lines.length*lineHeight>height)throw Error('text-too-long');
 ctx.textAlign='center';ctx.textBaseline='middle';
 let top=y+(height-lines.length*lineHeight)/2+lineHeight/2;
 lines.forEach((line,i)=>ctx.fillText(line,x,top+i*lineHeight));
}
function mediaRule(ctx,y,color){
 ctx.strokeStyle=color;ctx.lineWidth=1.4;ctx.beginPath();ctx.moveTo(228,y);ctx.lineTo(337,y);ctx.moveTo(383,y);ctx.lineTo(492,y);ctx.stroke();
 ctx.save();ctx.translate(360,y);ctx.rotate(Math.PI/4);ctx.strokeRect(-7,-7,14,14);ctx.restore();
}
function mediaPanel(ctx,d,a){
 const [file,paper,ink,accent]=mediaPalette(d);
 ctx.fillStyle=paper;ctx.fillRect(0,0,720,1280);
 // Full surface preserves the ornamental edges; translucent central stock keeps text legible.
 ctx.drawImage(a.background,0,0,720,1280);
 ctx.fillStyle=paper+'e9';ctx.fillRect(72,74,576,1132);
 ctx.strokeStyle=accent;ctx.lineWidth=2;ctx.strokeRect(80,82,560,1116);
 ctx.strokeStyle=accent+'88';ctx.lineWidth=1;ctx.strokeRect(89,91,542,1098);
 ctx.fillStyle=ink;return {paper,ink,accent};
}
function drawMediaPhoto(ctx,a,y,height,accent){
 if(!a.photo)return;
 ctx.save();ctx.beginPath();ctx.roundRect(166,y,388,height,10);ctx.clip();drawCover(ctx,a.photo,166,y,388,height);ctx.restore();
 ctx.strokeStyle=accent;ctx.lineWidth=2;ctx.strokeRect(166,y,388,height);
}
function mediaFrame(canvas,d,a,elapsed=null){
 const c=canvas.getContext('2d',{alpha:false});if(!c)throw Error('canvas');
 c.setTransform(canvas.width/720,0,0,canvas.height/1280,0,0);
 const {ink,accent}=mediaPanel(c,d,a),title=d.title||d.type,date=dateLabel(d.date)+' · '+(d.time||''),place=[d.venue,d.address].filter(Boolean).join('\n'),host=d.hosts?'Той иелері: '+d.hosts:'';
 const font={family:'InterToi',size:21,min:12,weight:700,leading:1.24};
 c.fillStyle=ink;
 if(elapsed===null){
  mediaText(c,title.toLocaleUpperCase('kk'),360,123,480,90,{...font,size:25});
  mediaText(c,d.name||'Той иелері',360,220,492,a.photo?135:200,{size:70,min:29,leading:1.02});
  if(a.photo)drawMediaPhoto(c,a,373,220,accent);else mediaRule(c,445,accent);
  let y=a.photo?614:470;
  mediaText(c,d.message,360,y,470,a.photo?244:340,{size:33,min:16,leading:1.18});
  mediaRule(c,866,accent);
  mediaText(c,date,360,891,480,72,{size:39,min:18});
  mediaText(c,place,360,971,470,111,{...font,size:23,weight:400});
  mediaText(c,host,360,1087,480,66,{...font,size:22,weight:400});
 }else{
  const slide=Math.min(2,Math.floor(elapsed/5)),part=Math.min(1,(elapsed%5)/5);
  const amount=Math.min(1,part*7,(1-part)*7);c.save();c.globalAlpha=Math.max(.02,amount);
  if(d.videoMotion==='slide')c.translate(0,(1-Math.min(1,part*5))*34);
  if(d.videoMotion==='zoom'){const scale=1+(1-Math.min(1,part*4))*.04;c.translate(360,640);c.scale(scale,scale);c.translate(-360,-640)}
  mediaText(c,title.toLocaleUpperCase('kk'),360,151,480,90,{...font,size:23});
  mediaRule(c,258,accent);
  if(slide===0){
   mediaText(c,d.name,360,295,488,a.photo?240:570,{size:84,min:28,leading:1.06});
   if(a.photo)drawMediaPhoto(c,a,560,400,accent);
   mediaText(c,'Қуанышымызға ортақ болыңыз!',360,1014,470,100,{size:37,min:24});
  }else if(slide===1){
   mediaText(c,d.message,360,310,475,650,{size:48,min:22,leading:1.26});
  }else{
   mediaText(c,date,360,320,475,180,{size:55,min:24});
   mediaRule(c,530,accent);mediaText(c,place,360,555,475,260,{size:36,min:16,leading:1.22});
   mediaText(c,host,360,860,475,165,{size:32,min:15,leading:1.2});
  }
  c.restore();
 }
 c.fillStyle=accent;mediaText(c,'TOI.STUDIO',360,1159,450,25,{...font,size:15,weight:400});
}
function makeMediaCanvas(width=720,height=1280){const canvas=document.createElement('canvas');canvas.width=width;canvas.height=height;canvas.className='media-preview-canvas';canvas.setAttribute('aria-label','Шақыртудың көрінісі');return canvas}
function stopMediaPreview(){cancelAnimationFrame(previewAnimation);previewAnimation=0}
function playMediaPreview(canvas,d,a){
 stopMediaPreview();const start=performance.now();
 const frame=now=>{if(!canvas.isConnected)return;const t=Math.min(MEDIA_DURATION-.01,(now-start)/1000);try{mediaFrame(canvas,d,a,t)}catch{toast('Мәтінді қысқартыңыз.');return}if(t<MEDIA_DURATION-.02)previewAnimation=requestAnimationFrame(frame)};
 previewAnimation=requestAnimationFrame(frame);
}
let liveMediaToken=0;
async function showLiveMedia(){
 const d=normalize(state.draft);const live=$('#live-preview');if(!live||!mediaIs(d))return;
 const token=++liveMediaToken,canvas=makeMediaCanvas(540,960);live.replaceChildren(canvas);
 try{const a=await mediaAssets(d);if(token!==liveMediaToken||!canvas.isConnected)return;mediaFrame(canvas,d,a,d.format==='video'?2:null)}
 catch{if(canvas.isConnected){const p=document.createElement('p');p.className='media-error';p.textContent='Алдын ала көру мүмкін болмады. Мәтінді қысқартыңыз немесе басқа фотосурет таңдаңыз.';live.replaceChildren(p)}}
}
function mediaDemo(d,t=null){
 stopMediaPreview();pauseMusicPreview();
 const dialogEl=$('#preview-dialog');$('#preview-title').textContent=t?t.title:formatOf(d.format).label;
 $('#preview-caption').textContent=d.format==='video'?'15 секундтық дыбыссыз анимация көрінісі':'1080 × 1920 PNG көрінісі';
 const box=$('#dialog-content');box.innerHTML='<div class="media-preview-wrap"></div><div class="demo-footer">'+(d.format==='video'?'<button class="secondary" data-media-play>Видеоны қайта ойнату</button>':'')+(t?'<button class="primary" data-use-template="'+esc(t.id)+'">Осы дизайнды таңдау</button>':'<button class="primary" id="media-preview-done">Жабу</button>')+'</div>';
 const canvas=makeMediaCanvas();$('.media-preview-wrap',box).append(canvas);if(!dialogEl.open)dialogEl.showModal();
 mediaAssets(d).then(a=>{if(!canvas.isConnected||!dialogEl.open)return;mediaFrame(canvas,d,a,d.format==='video'?2:null);const btn=$('[data-media-play]',box);if(btn)btn.addEventListener('click',()=>playMediaPreview(canvas,d,a));if(d.format==='video')playMediaPreview(canvas,d,a)}).catch(()=>{if(canvas.isConnected)toast('Алдын ала көру мүмкін болмады. Мәтінді қысқартыңыз.')});
}
const oldTemplateDemo=showTemplateDemo;showTemplateDemo=function(t){if(!t)return;if(!mediaIs(t))return oldTemplateDemo(t);const d=normalize({...t,id:'sample-'+t.id,title:'',message:messages[t.type],venue:'Салтанат залы',address:'Ақтау, Қазақстан',hosts:'Той иелері',time:'18:00',music:true,musicTrack:musicForType(t.type)});mediaDemo(d,t)};
const editorWithDemo=renderEditor;renderEditor=function(){
 editorWithDemo();if(state.page!=='editor'||!mediaIs(state.draft))return;
 const d=state.draft,isVideo=d.format==='video';
 $('.editor-title .page-title').textContent=formatOf(d.format).label+' редакторы';
 const phone=$('#field-phone')?.closest('.field');if(phone)phone.hidden=true;
 const effect=$('#field-effect')?.closest('.field'),effectHeading=effect?.previousElementSibling;
 if(effect)effect.hidden=true;if(effectHeading)effectHeading.hidden=true;
 if(!isVideo){const m=$('.music-option');if(m)m.hidden=true}
 else{
  const motion=document.createElement('div');motion.className='field media-motion';
  motion.innerHTML='<label for="media-motion">Видео ауысымы</label><select id="media-motion" data-field="videoMotion">'+[['fade','Баяу ашылу'],['slide','Сырғу'],['zoom','Жұмсақ жақындау']].map(([id,label])=>'<option value="'+id+'" '+(d.videoMotion===id?'selected':'')+'>'+label+'</option>').join('')+'</select>';
  effect?.after(motion);
  const fileBox=document.createElement('div');fileBox.className='field media-custom-audio';fileBox.innerHTML='<label for="media-audio-file">Өз әуеніңіз (міндетті емес)</label><input id="media-audio-file" type="file" accept="audio/mpeg,audio/wav,audio/mp4,audio/aac,audio/ogg,audio/webm"><small>MP3, WAV, M4A, OGG, WebM · 30 МБ дейін. Тек пайдалану құқығыңыз бар әуендерді таңдаңыз. Файл серверге жіберілмейді және сақталмайды.</small><label class="check"><input id="media-audio-rights" type="checkbox"><span>Бұл әуенді осы видеода пайдалануға құқығым бар</span></label><button class="secondary" data-remove-custom-audio type="button">Өз әуенімді алып тастау</button><small id="media-audio-status" role="status"></small>';
  $('.music-option')?.after(fileBox);
  if(localAudioProject!==d.id){localAudio=null;localAudioProject=d.id}
  if(localAudio)$('#media-audio-status').textContent=localAudio.name+' · қайта келісім беріңіз';
 }
 const options=$('.field-body .options');if(options){options.previousElementSibling.hidden=true;options.hidden=true}
 const share=$('[data-biz="share-whatsapp"]');if(share){const group=share.closest('.editor-actions');group.previousElementSibling.textContent='Дайын файл';group.innerHTML='<button class="primary" data-prepare-media>'+ (isVideo?'Видеоны дайындау':'PNG суретті дайындау')+'</button>'}
 const n=$('.field-body .notice');if(n)n.textContent=isVideo?'15 секундтық видео құрылғыңызда жасалады. MP4 қолдау болмаса, WebM ұсынылады. Жасау кезінде осы бетті ашық ұстаңыз.':'1080 × 1920 пиксельді PNG сурет құрылғыңызда жасалады. Оны WhatsApp арқылы файл ретінде жіберіңіз.';
 const jump=$('[data-action="rsvp-preview"]');if(jump)jump.hidden=true;
 const message=$('#field-message');if(message){message.maxLength=isVideo?350:600;const m=document.createElement('small');m.textContent=isVideo?'Видеоға қысқа мәтін (350 таңбаға дейін) ұсынылады.':'Сурет мәтіні 600 таңбаға дейін.';message.after(m)}
 showLiveMedia();
};
const oldUpdatePreview=updatePreview;updatePreview=function(){oldUpdatePreview();if(mediaIs(state.draft)){const jump=$('[data-action="rsvp-preview"]');if(jump)jump.hidden=true;showLiveMedia()}};
function fileExtension(mime){return mime.startsWith('video/mp4')?'mp4':'webm'}
function videoMime(){
 if(typeof MediaRecorder==='undefined'||!HTMLCanvasElement.prototype.captureStream)return '';
 return ['video/mp4;codecs=avc1.42001E,mp4a.40.2','video/mp4','video/webm;codecs=vp9,opus','video/webm;codecs=vp8,opus','video/webm'].find(x=>MediaRecorder.isTypeSupported(x))||'';
}
function validMediaDraft(d){
 if(!d.name.trim()||!Number.isFinite(targetDate(d))){toast('Есімдерді, той күнін және уақытын тексеріңіз.');return false}
 if(d.message.length>(d.format==='video'?350:600)){toast('Шақырту мәтінін қысқартыңыз.');return false}
 if(!photoReady())return false;
 if(d.format==='video'&&localAudio&&(!$('#media-audio-rights')?.checked||localAudioProject!==d.id)){toast('Өз әуеніңізді пайдалануға құқығыңызды растаңыз.');return false}
 return true;
}
function resetExportOutput(){
 if(outputUrl)URL.revokeObjectURL(outputUrl);outputUrl='';outputBlob=null;outputName='';
}
function createDownload(blob,name){
 resetExportOutput();outputBlob=blob;outputName=name;outputUrl=URL.createObjectURL(blob);
 const a=document.createElement('a');a.href=outputUrl;a.download=name;a.className='primary share-link';a.textContent=name.endsWith('.png')?'PNG жүктеу':name.split('.').pop().toUpperCase()+' жүктеу';
 const actions=document.createElement('div');actions.className='share-actions';actions.append(a);
 if(navigator.canShare&&navigator.canShare({files:[new File([blob],name,{type:blob.type})]})){const b=document.createElement('button');b.className='secondary';b.dataset.shareMedia='';b.textContent='Файлды бөлісу';actions.append(b)}
 $('#biz-dialog-title').textContent='Шақырту дайын';
 const content=$('#biz-dialog-content');content.replaceChildren();
 if(blob.type.startsWith('video/')){const v=document.createElement('video');v.src=outputUrl;v.controls=true;v.playsInline=true;v.className='media-output-preview';content.append(v)}
 else{const img=document.createElement('img');img.src=outputUrl;img.alt='Дайын сурет шақырту';img.className='media-output-preview';content.append(img)}
 content.append(actions);const p=document.createElement('p');p.textContent='Файлды жүктеп, WhatsApp-та тіркеме ретінде жіберіңіз.';content.append(p);
}
async function prepareMedia(){
 if(mediaExport||state.page!=='editor'||!mediaIs(state.draft))return;
 const d=normalize(state.draft);if(!validMediaDraft(d))return;
 if(d.format==='video'&&!videoMime()){dialog('Видео қолжетімсіз','<p>Бұл браузер видео жазуды қолдамайды. Chrome немесе Edge браузерінде қайта көріңіз. Сурет және сайт шақырту қолжетімді.</p>');return}
 pauseMusicPreview();resetExportOutput();preparedExport=null;
 dialog('Дайын файл','<p>Шақырту дайындалып жатыр…</p>');
 try{
  const a=await mediaAssets(d);if(!$('#biz-dialog').open)return;
  const canvas=makeMediaCanvas(d.format==='image'?1080:720,d.format==='image'?1920:1280);
  mediaFrame(canvas,d,a,d.format==='video'?2:null);
  if(d.format==='video'){mediaFrame(canvas,d,a,7);mediaFrame(canvas,d,a,12);mediaFrame(canvas,d,a,2)}
  preparedExport={d,a,canvas,audio:localAudioProject===d.id&&localAudio&&$('#media-audio-rights')?.checked?localAudio:null};
  const content=$('#biz-dialog-content');content.replaceChildren(canvas);
  const p=document.createElement('p');p.textContent=d.format==='video'?'15 секунд · 720 × 1280 · '+fileExtension(videoMime()).toUpperCase()+'. Осы бетті ашық ұстаңыз.':'1080 × 1920 · PNG. Құрылғыңызға сақтай аласыз.';content.append(p);
  const b=document.createElement('button');b.className='primary';b.dataset.renderMedia='';b.textContent=projects.some(x=>x.id===d.id)?'Файлды жасау':'Сақтау және файлды жасау · 1 шақырту';content.append(b);
 }catch{dialog('Дайындау мүмкін болмады','<p>Мәтінді қысқартыңыз немесе басқа фотосурет таңдаңыз.</p>')}
}
function cleanupMedia(job){
 if(!job)return;cancelAnimationFrame(job.raf);clearTimeout(job.timer);job.audio?.pause();
 try{job.stream?.getTracks().forEach(t=>t.stop())}catch{}
 if(job.context)job.context.close().catch(()=>{});if(job.audioUrl)URL.revokeObjectURL(job.audioUrl);
 if(mediaExport===job)mediaExport=null;
}
function cancelMedia(){const j=mediaExport;if(!j)return;j.cancelled=true;if(j.rec?.state==='recording')j.rec.stop();cleanupMedia(j)}
async function renderPreparedMedia(){
 const prep=preparedExport;if(!prep||mediaExport||state.page!=='editor'||prep.d.id!==state.draft.id)return;
 if(!saveDraft()){if($('#biz-dialog').open&&$('[data-render-media]'))$('#biz-dialog').close();return}
 const {d,a,canvas}=prep;preparedExport=null;const content=$('#biz-dialog-content');
 if(d.format==='image'){
  try{mediaFrame(canvas,d,a);canvas.toBlob(blob=>{if(blob&&$('#biz-dialog').open)createDownload(blob,'toi-studio-invitation.png');else if(!blob)toast('PNG жасау мүмкін болмады')},'image/png')}
  catch{dialog('Қате','<p>PNG жасау мүмкін болмады.</p>')}return;
 }
 const job={cancelled:false,chunks:[],raf:0,timer:0};mediaExport=job;
 content.replaceChildren(canvas);const status=document.createElement('p');status.setAttribute('role','status');status.textContent='Видео жасалуда · 0%';content.append(status);
 const cancel=document.createElement('button');cancel.className='secondary';cancel.dataset.cancelMedia='';cancel.textContent='Тоқтату';content.append(cancel);
 try{
  const mime=videoMime();if(!mime)throw Error('codec');
  // Start Web Audio in the user's click event, then add exactly one audio track.
  if(d.music||prep.audio){
   const AC=window.AudioContext||window.webkitAudioContext;if(!AC)throw Error('audio');
   job.context=new AC();await job.context.resume();
   if(job.cancelled)return;
   job.audio=new Audio();job.audio.preload='auto';job.audio.loop=true;
   if(prep.audio){job.audioUrl=URL.createObjectURL(prep.audio);job.audio.src=job.audioUrl}else job.audio.src=musicSource(d);
   const source=job.context.createMediaElementSource(job.audio),dest=job.context.createMediaStreamDestination(),gain=job.context.createGain();gain.gain.value=.85;source.connect(gain).connect(dest);
   job.audioTrack=dest.stream.getAudioTracks()[0];
   await job.audio.play();if(job.cancelled)return;job.audio.currentTime=0;
  }
  job.stream=canvas.captureStream(MEDIA_FPS);if(job.audioTrack)job.stream.addTrack(job.audioTrack);
  job.rec=new MediaRecorder(job.stream,{mimeType:mime,videoBitsPerSecond:2800000,audioBitsPerSecond:128000});
  job.rec.ondataavailable=e=>{if(e.data.size)job.chunks.push(e.data)};
  job.rec.onerror=()=>{job.cancelled=true;cleanupMedia(job);if($('#biz-dialog').open)dialog('Видео қатесі','<p>Видео жазу мүмкін болмады. Басқа браузерде қайталап көріңіз.</p>')};
  job.rec.onstop=()=>{const blob=new Blob(job.chunks,{type:job.rec.mimeType||mime});cleanupMedia(job);if(!job.cancelled&&$('#biz-dialog').open&&blob.size>0)createDownload(blob,'toi-studio-invitation.'+fileExtension(blob.type))};
  const start=performance.now();mediaFrame(canvas,d,a,.08);job.rec.start(500);
  const frame=now=>{if(job.cancelled)return;const t=Math.min(MEDIA_DURATION-.01,(now-start)/1000);try{mediaFrame(canvas,d,a,t);status.textContent='Видео жасалуда · '+Math.round(t/MEDIA_DURATION*100)+'%'}catch{cancelMedia();return}if(t<MEDIA_DURATION-.02)job.raf=requestAnimationFrame(frame);else if(job.rec.state==='recording')job.rec.stop()};
  job.raf=requestAnimationFrame(frame);
  job.timer=setTimeout(()=>{if(!job.cancelled&&job.rec.state==='recording')job.rec.stop()},(MEDIA_DURATION+.35)*1000);
 }catch{job.cancelled=true;cleanupMedia(job);if($('#biz-dialog').open)dialog('Видео жасау мүмкін болмады','<p>Бұл браузерде видео немесе әуен жазылмады. Басқа браузерде қайталап көріңіз немесе әуенді өшіріп көріңіз.</p>')}
}
document.addEventListener('change',e=>{
 if(e.target.id!=='media-audio-file')return;localAudio=null;
 const f=e.target.files?.[0],status=$('#media-audio-status');
 if(!f){status.textContent='';return}
 if(f.size>30*1024*1024||!['audio/mpeg','audio/wav','audio/x-wav','audio/mp4','audio/aac','audio/ogg','audio/webm','audio/x-m4a'].includes(f.type)){status.textContent='Файлдың түрі немесе көлемі жарамсыз.';e.target.value='';return}
 localAudio=f;localAudioProject=state.draft.id;$('#media-audio-rights').checked=false;status.textContent=f.name;
});
document.addEventListener('click',e=>{
 const b=e.target.closest('button');if(!b)return;
 if(b.id==='media-preview-done'){$('#preview-dialog').close();return}
 if(b.dataset.action==='preview'&&state.page==='editor'&&mediaIs(state.draft)){e.preventDefault();e.stopImmediatePropagation();mediaDemo(normalize(state.draft));return}
 if(b.hasAttribute('data-remove-custom-audio')){localAudio=null;$('#media-audio-file').value='';$('#media-audio-status').textContent='';$('#media-audio-rights').checked=false;return}
 if(b.hasAttribute('data-prepare-media')){prepareMedia();return}
 if(b.hasAttribute('data-render-media')){renderPreparedMedia();return}
 if(b.hasAttribute('data-cancel-media')){cancelMedia();$('#biz-dialog').close();return}
 if(b.hasAttribute('data-share-media')&&outputBlob&&navigator.share){navigator.share({files:[new File([outputBlob],outputName,{type:outputBlob.type})]}).catch(err=>{if(err.name!=='AbortError')toast('Файлды қолмен жүктеп жіберіңіз')});return}
},true);
$('#preview-dialog').addEventListener('close',stopMediaPreview);
$('#biz-dialog').addEventListener('close',()=>{cancelMedia();preparedExport=null;resetExportOutput()});
// Group the existing original library by event instead of importing external songs.
const SONG_GROUPS=[['all','Барлық әуендер',MUSIC_TRACKS.map(t=>t.id)],['romance','Үйлену тойы, неке қию, қыз ұзату',['wedding','bride','original','steppe']],['children','Бесік той, тұсаукесер, сүндет той',['cradle','firststeps','kuy']],['celebration','Мерейтой, туған күн, құдалық',['anniversary','family','kuy','ethno']],['instrumental','Домбыра және этно',['original','steppe','kuy','ethno']]];
showMusicLibrary=function(){
 const first=MUSIC_TRACKS[0];dialog('Қазақы әуендер','<p>10 төл аспаптық әуен. Той түрін таңдап, тыңдап көріңіз.</p><div class="field"><label for="music-group">Той түрі</label><select id="music-group">'+SONG_GROUPS.map(([id,label])=>'<option value="'+id+'">'+label+'</option>').join('')+'</select></div><div class="field"><label for="home-music-select">Әуенді таңдау</label><select id="home-music-select">'+MUSIC_TRACKS.map(t=>'<option value="'+t.id+'">'+esc(t.label)+'</option>').join('')+'</select><small id="home-music-description">'+esc(first.description)+'</small><audio controls preload="none" id="home-music-audio" src="'+esc(first.file)+'" aria-label="Әуенді тыңдау"></audio></div><small>Видео шақыртуға пайдалануға рұқсатыңыз бар өз әуеніңізді де қоса аласыз.</small>')
};
document.addEventListener('change',e=>{if(e.target.id==='music-group'){const ids=SONG_GROUPS.find(g=>g[0]===e.target.value)?.[2]||SONG_GROUPS[0][2],tracks=MUSIC_TRACKS.filter(t=>ids.includes(t.id)),s=$('#home-music-select');s.innerHTML=tracks.map(t=>'<option value="'+t.id+'">'+esc(t.label)+'</option>').join('');s.dispatchEvent(new Event('change',{bubbles:true}))}});
