'use strict';
// Private, device-local audio library. Nothing uploaded to GitHub or sent to guests.
const LOCAL_AUDIO_DB='toi-studio.audit.audio.v1', LOCAL_AUDIO_STORE='tracks';
const AUDIO_MAX_BYTES=30*1024*1024, AUDIO_TOTAL_BYTES=512*1024*1024, AUDIO_MAX_TRACKS=300;
const AUDIO_ACCEPT='.mp3,.wav,.m4a,.aac,.ogg,.opus,.webm,audio/mpeg,audio/wav,audio/mp4,audio/aac,audio/ogg,audio/webm';
let audioRecords=[],audioDbPromise=null,audioReady=false,audioFailed=false,audioBusy=false;
const audioObjectUrls=new Map();
function localAudioId(id){return typeof id==='string'&&/^local-[a-f0-9]{64}$/.test(id)}
function libraryMusicRecord(id){return audioRecords.find(t=>t.id===id)}
function libraryMusicSource(id){
 const track=libraryMusicRecord(id);if(!track)return '';
 if(!audioObjectUrls.has(id))audioObjectUrls.set(id,URL.createObjectURL(track.blob));
 return audioObjectUrls.get(id);
}
function openAudioDb(){
 if(!audioDbPromise)audioDbPromise=new Promise((resolve,reject)=>{
  if(!window.indexedDB){reject(Error('storage'));return}
  const r=indexedDB.open(LOCAL_AUDIO_DB,1);
  r.onupgradeneeded=()=>{if(!r.result.objectStoreNames.contains(LOCAL_AUDIO_STORE))r.result.createObjectStore(LOCAL_AUDIO_STORE,{keyPath:'id'})};
  r.onsuccess=()=>{r.result.onversionchange=()=>{r.result.close();audioDbPromise=null};resolve(r.result)};
  r.onerror=()=>reject(r.error);r.onblocked=()=>reject(Error('blocked'));
 });
 return audioDbPromise;
}
async function loadAudioLibrary(){
 const db=await openAudioDb();
 const all=await new Promise((resolve,reject)=>{const tx=db.transaction(LOCAL_AUDIO_STORE,'readonly'),r=tx.objectStore(LOCAL_AUDIO_STORE).getAll();r.onsuccess=()=>resolve(r.result);r.onerror=()=>reject(r.error)});
 audioRecords=all.filter(t=>localAudioId(t.id)&&typeof t.name==='string'&&t.blob instanceof Blob&&t.blob.size>0&&t.blob.size<=AUDIO_MAX_BYTES).sort((a,b)=>a.name.localeCompare(b.name,'kk'));
 audioReady=true;audioFailed=false;
 return audioRecords;
}
function audioName(name){return String(name||'Әуен').replace(/\.[^.]+$/,'').replace(/[\u0000-\u001f\u007f]/g,'').trim().slice(0,140)||'Әуен'}
function audioFormat(bytes){
 const str=(start,end)=>String.fromCharCode(...bytes.slice(start,end));
 if(str(0,3)==='ID3'||(bytes[0]===255&&(bytes[1]&224)===224&&(bytes[1]&6)!==0))return 'audio/mpeg';
 if(str(0,4)==='RIFF'&&str(8,12)==='WAVE')return 'audio/wav';
 if(str(0,4)==='OggS')return 'audio/ogg';
 if(bytes[0]===0x1a&&bytes[1]===0x45&&bytes[2]===0xdf&&bytes[3]===0xa3)return 'audio/webm';
 if(str(4,8)==='ftyp')return 'audio/mp4';
 if(bytes[0]===255&&(bytes[1]&246)===240)return 'audio/aac';
 return '';
}
async function validateAudioFile(file){
 if(!file||file.size<=0||file.size>AUDIO_MAX_BYTES)throw Error('size');
 const mime=audioFormat(new Uint8Array(await file.slice(0,32).arrayBuffer()));if(!mime)throw Error('format');
 const blob=new Blob([file],{type:mime});
 const url=URL.createObjectURL(blob),player=new Audio();player.preload='metadata';
 try{
  const duration=await new Promise((resolve,reject)=>{
   const timer=setTimeout(()=>reject(Error('decode')),6000);
   player.onloadedmetadata=()=>{clearTimeout(timer);resolve(player.duration)};
   player.onerror=()=>{clearTimeout(timer);reject(Error('decode'))};player.src=url;
  });
  if(!Number.isFinite(duration)||duration<=0)throw Error('decode');
  const hash=await crypto.subtle.digest('SHA-256',await blob.arrayBuffer());
  const id='local-'+Array.from(new Uint8Array(hash),b=>b.toString(16).padStart(2,'0')).join('');
  return {id,name:audioName(file.name),blob,duration,added:Date.now()};
 }finally{player.removeAttribute('src');player.load();URL.revokeObjectURL(url)}
}
async function storeAudioRecord(track){
 const db=await openAudioDb();
 return new Promise((resolve,reject)=>{
  const tx=db.transaction(LOCAL_AUDIO_STORE,'readwrite'),store=tx.objectStore(LOCAL_AUDIO_STORE),r=store.getAll();
  let outcome='error';
  r.onsuccess=()=>{
   const records=r.result;
   if(records.some(x=>x.id===track.id)){outcome='duplicate';return}
   if(records.length>=AUDIO_MAX_TRACKS||records.reduce((n,x)=>n+(x.blob?.size||0),0)+track.blob.size>AUDIO_TOTAL_BYTES){outcome='limit';return}
   store.add(track);outcome='added';
  };
  tx.oncomplete=()=>resolve(outcome);tx.onerror=()=>reject(tx.error);tx.onabort=()=>reject(tx.error||Error('storage'));
 });
}
async function removeAudioRecord(id){
 const db=await openAudioDb();await new Promise((resolve,reject)=>{const tx=db.transaction(LOCAL_AUDIO_STORE,'readwrite');tx.objectStore(LOCAL_AUDIO_STORE).delete(id);tx.oncomplete=resolve;tx.onerror=()=>reject(tx.error);tx.onabort=()=>reject(tx.error)});
 if(audioObjectUrls.has(id)){URL.revokeObjectURL(audioObjectUrls.get(id));audioObjectUrls.delete(id)}
 await loadAudioLibrary();
}
function audioMinutes(n){const sec=Math.floor(n||0);return Math.floor(sec/60)+':'+String(sec%60).padStart(2,'0')}
function audioMb(n){return (n/1048576).toFixed(1)+' МБ'}
function localLibraryRows(query=''){
 const rows=audioRecords.filter(t=>t.name.toLocaleLowerCase('kk').includes(query.trim().toLocaleLowerCase('kk')));
 const inEditor=state.page==='editor'&&state.draft.format!=='image';
 const el=$('#local-music-results');if(!el)return;
 el.innerHTML=rows.length?rows.map(t=>'<article class="local-track"><div><strong>'+esc(t.name)+'</strong><small>'+audioMinutes(t.duration)+' · '+audioMb(t.blob.size)+'</small></div><div class="local-track-actions"><button class="secondary" data-local-listen="'+t.id+'">Тыңдау</button>'+(inEditor?'<button class="primary" data-local-select="'+t.id+'">Таңдау</button>':'')+'<button class="danger" data-local-delete="'+t.id+'">Өшіру</button></div></article>').join(''):'<p class="local-empty">'+(audioRecords.length?'Әуен табылмады.':'Әзірге өз әуеніңіз қосылмаған.')+'</p>';
 const count=$('#local-music-count');if(count)count.textContent=audioRecords.length+' әуен · '+audioMb(audioRecords.reduce((n,x)=>n+x.blob.size,0))+' / 512 МБ';
}
function renderLocalLibrary(){
 dialog('Менің әуендерім','<div class="library-note"><strong>Тек осы құрылғыда</strong><p>Қолдануға рұқсатыңыз бар әуендерді сақтаңыз. Олар сайт шақыртуының алдын ала көрінісінде және дайын видеода қолданылады. Қонақтарға жіберілетін сайт сілтемесіне өз әуеніңіз кірмейді.</p></div><div class="field local-upload"><label for="local-music-file">Әуен файлдарын қосу</label><input id="local-music-file" type="file" accept="'+AUDIO_ACCEPT+'" multiple><small>MP3, WAV, M4A, AAC, OGG, WebM · әр файл 30 МБ дейін. Бір ретте 50 файлға дейін.</small><label class="check"><input type="checkbox" id="local-music-rights"><span>Бұл файлдарды шақыртуларда пайдалануға құқығым бар.</span></label><button class="primary" id="local-music-add" disabled>Кітапханаға сақтау</button><small id="local-music-status" role="status"></small></div><div class="local-library-heading"><strong id="local-music-count"></strong><label class="field"><span class="sr-only">Әуен іздеу</span><input id="local-music-search" type="search" placeholder="Әуен іздеу"></label></div><div id="local-music-player" hidden><strong id="local-music-playing"></strong><audio id="local-music-audio" controls preload="none"></audio></div><div id="local-music-results" class="local-music-results"></div>');
 localLibraryRows();
}
async function showLocalLibrary(){
 if(!demoUser){register();return}
 dialog('Менің әуендерім','<p>Кітапхана жүктелуде…</p>');
 try{await loadAudioLibrary();if($('#biz-dialog').open&&$('#biz-dialog-title').textContent==='Менің әуендерім')renderLocalLibrary();refreshLocalMusicPanel()}
 catch{audioFailed=true;dialog('Менің әуендерім','<p>Бұл браузерде жергілікті сақтау қолжетімсіз. Браузердің сайт деректерін сақтауға рұқсат беріңіз.</p>')}
}
function refreshLocalMusicPanel(){
 const d=state.draft,box=$('#local-music-panel');if(!box||!d)return;
 const track=libraryMusicRecord(d.localMusicId);
 $('#local-music-choice').textContent=track?track.name:(d.localMusicId?(audioReady?'Файл осы құрылғыда табылмады':'Әуен жүктелуде…'):'Дайын әуен таңдалған');
 $('#local-music-clear').hidden=!d.localMusicId;
 const caption=$('#local-music-caption');caption.textContent=d.format==='video'?'Өз әуеніңіз дайын видеоға қосылады.':'Өз әуеніңіз тек осы құрылғыдағы алдын ала көріністе ойнайды; ортақ сілтемеде дайын әуен қолданылады.';
 if(audioFailed)caption.textContent='Бұл браузерде жергілікті әуендерді сақтау қолжетімсіз.';
 syncMusicPreview();
}
const renderEditorBeforeLocal=renderEditor;
renderEditor=function(){
 renderEditorBeforeLocal();if(state.page!=='editor'||state.draft.format==='image')return;
 const section=$('.music-option');if(!section)return;
 const box=document.createElement('div');box.id='local-music-panel';box.className='local-music-panel';
 box.innerHTML='<div><strong>Өз әуеніңіз</strong><small id="local-music-choice"></small></div><div class="local-track-actions"><button class="secondary" data-open-local-library>Менің әуендерім</button><button class="ghost" id="local-music-clear" hidden>Дайын әуенге оралу</button></div><small id="local-music-caption"></small>';
 section.after(box);refreshLocalMusicPanel();
};
const originalMusicLibrary=showMusicLibrary;
showMusicLibrary=function(){originalMusicLibrary();const button=document.createElement('button');button.className='secondary';button.dataset.openLocalLibrary='';button.textContent='Менің әуендерім · файл қосу';$('#biz-dialog-content').append(button)};
document.addEventListener('input',e=>{if(e.target.id==='local-music-search')localLibraryRows(e.target.value);if(e.target.id==='music-track'&&state.page==='editor'&&state.draft.localMusicId){state.draft.localMusicId='';refreshLocalMusicPanel();updatePreview()}},true);
document.addEventListener('change',e=>{
 if(['local-music-file','local-music-rights'].includes(e.target.id)){const b=$('#local-music-add');if(b)b.disabled=audioBusy||!$('#local-music-rights')?.checked||!$('#local-music-file')?.files.length}
});
async function addLocalSongs(){
 if(audioBusy||!demoUser||!$('#local-music-rights')?.checked)return;
 const field=$('#local-music-file'),files=Array.from(field?.files||[]),status=$('#local-music-status'),btn=$('#local-music-add');
 if(!files.length)return;if(files.length>50){status.textContent='Бір ретте ең көбі 50 файл таңдаңыз.';return}
 audioBusy=true;btn.disabled=true;field.disabled=true;$('#local-music-rights').disabled=true;
 let added=0,duplicate=0,invalid=0,limit=0;
 try{
  for(let i=0;i<files.length;i++){
   if(status.isConnected)status.textContent='Сақталуда · '+(i+1)+' / '+files.length;
   try{const track=await validateAudioFile(files[i]),result=await storeAudioRecord(track);if(result==='added')added++;else if(result==='duplicate')duplicate++;else limit++}catch{invalid++}
  }
  await loadAudioLibrary();
  if(status.isConnected){status.textContent='Қосылды: '+added+' · Қайталанды: '+duplicate+' · Жарамсыз/сақталмады: '+invalid+' · Лимит: '+limit;localLibraryRows($('#local-music-search').value)}
  refreshLocalMusicPanel();
 }finally{audioBusy=false;if(field.isConnected){field.disabled=false;field.value='';$('#local-music-rights').checked=false;$('#local-music-rights').disabled=false;btn.disabled=true}}
}
document.addEventListener('click',async e=>{
 const b=e.target.closest('button');if(!b)return;
 if(b.hasAttribute('data-open-local-library')){showLocalLibrary();return}
 if(b.id==='local-music-add'){addLocalSongs().catch(()=>toast('Сақтау мүмкін болмады. Браузер жадысын тексеріңіз.'));return}
 if(b.id==='local-music-clear'){state.draft.localMusicId='';refreshLocalMusicPanel();updatePreview();return}
 if(b.dataset.localListen){const track=libraryMusicRecord(b.dataset.localListen);if(!track)return;const a=$('#local-music-audio');$('#local-music-player').hidden=false;$('#local-music-playing').textContent=track.name;a.src=libraryMusicSource(track.id);a.play().catch(()=>toast('Әуен ойнатылмады'));return}
 if(b.dataset.localSelect&&state.page==='editor'&&demoUser&&libraryMusicRecord(b.dataset.localSelect)){
  state.draft.localMusicId=b.dataset.localSelect;state.draft.music=true;const check=$('[data-field="music"]');if(check)check.checked=true;$('#biz-dialog').close();refreshLocalMusicPanel();updatePreview();return
 }
 if(b.dataset.localDelete&&demoUser&&!audioBusy&&libraryMusicRecord(b.dataset.localDelete)){
  if(!confirm('Әуен осы құрылғыдан өшіріледі. Оны пайдаланған шақыртуларда дайын әуен қолданылады. Өшіру керек пе?'))return;
  try{const a=$('#local-music-audio');a?.pause();if(a)a.removeAttribute('src');$('#local-music-player').hidden=true;await removeAudioRecord(b.dataset.localDelete);localLibraryRows($('#local-music-search')?.value||'');refreshLocalMusicPanel();toast('Әуен өшірілді')}catch{toast('Әуенді өшіру мүмкін болмады')}
 }
},true);
// Refresh persisted tracks after reload; a missing custom recording never leaks into an invite link.
loadAudioLibrary().then(refreshLocalMusicPanel).catch(()=>{audioFailed=true;refreshLocalMusicPanel()});
window.addEventListener('pagehide',e=>{if(!e.persisted){for(const url of audioObjectUrls.values())URL.revokeObjectURL(url);audioObjectUrls.clear()}});

// Cabinet improvements: locate a saved design, then use its existing export flow without spending another credit.
let cabinetFormat='all',cabinetSearch='';
const renderCabinetBefore=renderProjects;
function filterCabinet(){
 const list=$('.projects-grid');if(!list)return;
 let found=0;
 for(const card of $$('.project-card',list)){
  const project=projects.find(p=>p.id===$('[data-edit]',card)?.dataset.edit);
  const match=project&&(cabinetFormat==='all'||project.format===cabinetFormat)&&(!cabinetSearch.trim()||[project.name,project.type,project.title,project.venue].join(' ').toLocaleLowerCase('kk').includes(cabinetSearch.trim().toLocaleLowerCase('kk')));
  card.hidden=!match;if(match)found++;
 }
 const result=$('#cabinet-result');if(result)result.textContent=found+' / '+projects.length+' шақырту';
 const empty=$('#cabinet-no-match');if(empty)empty.hidden=found>0;
}
renderProjects=function(){
 renderCabinetBefore();if(!demoUser)return;
 const banner=$('.account-banner');if(!banner)return;
 const lib=document.createElement('button');lib.className='secondary';lib.dataset.openLocalLibrary='';lib.textContent='Менің әуендерім';banner.append(lib);
 const grid=$('.projects-grid');if(!grid)return;
 const controls=document.createElement('section');controls.className='cabinet-controls';controls.innerHTML='<div class="cabinet-filter"><label class="field"><span>Шақырту түрі</span><select id="cabinet-format"><option value="all">Барлығы</option>'+FORMATS.map(f=>'<option value="'+f.id+'">'+esc(f.label)+'</option>').join('')+'</select></label><label class="field"><span>Іздеу</span><input type="search" id="cabinet-search" placeholder="Есім, той түрі, орын" value="'+esc(cabinetSearch)+'"></label></div><small id="cabinet-result" aria-live="polite"></small>';
 grid.before(controls);$('#cabinet-format').value=cabinetFormat;
 const empty=document.createElement('div');empty.id='cabinet-no-match';empty.className='empty';empty.hidden=true;empty.innerHTML='<h3>Шақырту табылмады</h3><p>Басқа іздеу сөзін немесе форматты таңдаңыз.</p>';grid.after(empty);
 for(const card of $$('.project-card',grid)){
  const p=projects.find(x=>x.id===$('[data-edit]',card)?.dataset.edit);if(!p)continue;
  const actions=$('.project-actions',card);const b=document.createElement('button');b.className='secondary project-direct';b.dataset.projectOutput=p.id;b.textContent=p.format==='site'?'Сілтемемен бөлісу':'Файлды дайындау';actions.prepend(b);
 }
 filterCabinet();
};
document.addEventListener('input',e=>{if(e.target.id==='cabinet-search'){cabinetSearch=e.target.value;filterCabinet()}});
document.addEventListener('change',e=>{if(e.target.id==='cabinet-format'){cabinetFormat=e.target.value;filterCabinet()}});
document.addEventListener('click',e=>{
 const b=e.target.closest('[data-project-output]');if(!b||!demoUser||state.page!=='projects')return;
 const d=projects.find(p=>p.id===b.dataset.projectOutput);if(!d)return;
 state.draft={...d};state.page='editor';state.dirty=false;render();resetPageScroll();
 if(d.format==='site')showShareDialog();else prepareMedia();
},true);
if(state.page==='projects')renderProjects();
