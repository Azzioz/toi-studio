'use strict';
const APP_KEY='toi.audit.demo.projects.v1';
const MUSIC_AVAILABLE=true;
const MUSIC_TRACKS=Object.freeze([{"id":"original","label":"Қазақы әуен","description":"Қоңыр домбыраның шертпе сазы","file":"toi-melody.mp3?v=20261229-6"},{"id":"wedding","label":"Ақ неке","description":"Неке тойына нәзік домбыра сазы","file":"music-wedding.mp3?v=20261229-6"},{"id":"bride","label":"Ақ босаға","description":"Қыз ұзатуға арналған шертпе әуен","file":"music-bride.mp3?v=20261229-6"},{"id":"cradle","label":"Бесік әлдиі","description":"Домбырамен баяу бесік сазы","file":"music-cradle.mp3?v=20261229-6"},{"id":"kuy","label":"Шаттық күйі","description":"Мерекелік ұлттық әуен","file":"music-kuy.mp3"},{"id":"anniversary","label":"Алтын мерейтой","description":"Төкпе күйдің салтанатты ырғағы","file":"music-anniversary.mp3?v=20261229-6"},{"id":"ethno","label":"Заманауи этно","description":"Ұлттық және заманауи үн","file":"music-ethno.mp3"},{"id":"family","label":"Ақ дастарқан","description":"Домбыраның жайдары дастарқан сазы","file":"music-family.mp3?v=20261229-6"},{"id":"firststeps","label":"Алғашқы қадам","description":"Тұсаукесерге арналған ширақ домбыра","file":"music-firststeps.mp3?v=20261229-6"},{"id":"steppe","label":"Дала тынысы","description":"Қоңыр домбыра, кең тынысты саз","file":"music-steppe.mp3?v=20261229-6"}]);
const musicTrackOf=id=>MUSIC_TRACKS.find(t=>t.id===id)||MUSIC_TRACKS[0];
const musicForType=type=>type.includes('Қыз ұзату')?'bride':type.includes('Бесік той')||type.includes('Шілдехана')?'cradle':type.includes('Тұсаукесер')||type.includes('Сүндет той')||type==='1 жас той'?'firststeps':type.includes('Мерейтой')?'anniversary':type.includes('Үйлену тойы')||type==='Неке қию'?'wedding':type==='Құдалық'?'family':'original';
const musicSource=d=>(typeof libraryMusicSource==='function'&&d.localMusicId?libraryMusicSource(d.localMusicId):'')||musicTrackOf(d.musicTrack).file;
const effects=[{id:'none',label:'Анимациясыз'},{id:'envelope',label:'3D хатқалта'},{id:'cinema',label:'Кинематографиялық 3D'},{id:'curtain',label:'Салтанатты перде'},{id:'bloom',label:'Гүлдің ашылуы'},{id:'starlight',label:'Жұлдызды аспан'}];
const effectOf=id=>effects.find(e=>e.id===id)||effects[0];
const categories=['Барлығы','Үйлену тойы','Қыз ұзату','Сүндет той','Бесік той','Тұсаукесер','Мерейтой','Туған күн','Құдалық','Шілдехана','Неке қию','Беташар','Үй той','Бітіру кеші','1 жас той','Ас беру','Үйлену тойы + Бесік той','Сүндет той + Тұсаукесер','Мерейтой + Сүндет той','Мерейтой + Бесік той','Басқа той'];
const FORMATS=Object.freeze([{id:'site',label:'Сайт шақырту',desc:'Бір сілтеме · интерактивті шақырту'},{id:'image',label:'Сурет шақырту',desc:'PNG · 1080 × 1920'},{id:'video',label:'Видео шақырту',desc:'15 секунд · әуен және анимация'}]);
const formatOf=id=>FORMATS.find(x=>x.id===id)||FORMATS[0];
const motionOf=id=>['fade','slide','zoom'].includes(id)?id:'fade';
const LAYOUTS=["classic","woven","arch","frame","medallion","ribbon","minimal"];
const layoutOf=id=>LAYOUTS.includes(id)?id:"classic";
const themes=[
 {id:'ivory',label:'Ақ алтын',mark:'❦'},
 {id:'rose',label:'Раушан',mark:'❀'},
 {id:'forest',label:'Изумруд',mark:'✦'},
 {id:'sky',label:'Аспан',mark:'✧'},
 {id:'noir',label:'Классика',mark:'❖'},
 {id:'peach',label:'Шабдалы',mark:'☼'},
 {id:'lilac',label:'Лаванда',mark:'✿'},
 {id:'teal',label:'Жасыл жаз',mark:'❋'},
 {id:'sultan',label:'Хан сарайы',mark:'❖',premium:true},
 {id:'satin',label:'Ақ жібек',mark:'❦',premium:true},
 {id:'moon',label:'Түнгі көк',mark:'✦',premium:true},
 {id:'silk',label:'Алқызыл жібек',mark:'❀',premium:true},
 {id:'jade',label:'Көк зер',mark:'✥',premium:true},
 {id:'orchid',label:'Күлгін асыл тас',mark:'✿',premium:true},
 {id:'oasis',label:'Күн сәулесі',mark:'☼',premium:true},
 {id:'pearl',label:'Күміс інжу',mark:'✧',premium:true}
];
const templates=[
{id:'p-sultan',title:'Хан сарайы',type:'Үйлену тойы',theme:'sultan',effect:'cinema',premium:true,layout:'woven',date:'2027-06-12',name:'Алихан & Айым',desc:'Барқыт пен алтын зер'},
{id:'p-satin',title:'Ақ жібек',type:'Неке қию',theme:'satin',effect:'envelope',premium:true,layout:'arch',date:'2027-05-22',name:'Данияр & Айша',desc:'Ақ жібек пен арка'},
{id:'p-silk',title:'Аққу арманы',type:'Қыз ұзату',theme:'silk',effect:'bloom',premium:true,layout:'woven',date:'2027-07-03',name:'Аружан',desc:'Алқызыл жібек пен гүл'},
{id:'p-moon',title:'Жұлдызды түн',type:'Мерейтой',theme:'moon',effect:'starlight',premium:true,layout:'woven',date:'2027-09-18',name:'Ерлан · 50 жас',desc:'Түнгі барқыт пен алтын'},
{id:'p-jade',title:'Ұлы дала',type:'Құдалық',theme:'jade',effect:'envelope',premium:true,layout:'woven',date:'2027-04-24',name:'Мұрат пен Серік әулеті',desc:'Қазақы зерлі өрнек'},
{id:'p-orchid',title:'Асқақ арман',type:'Туған күн',theme:'orchid',effect:'starlight',premium:true,layout:'frame',date:'2027-10-16',name:'Аяла · 18 жас',desc:'Күлгін асыл тас реңкі'},
{id:'p-oasis',title:'Күн нұры',type:'Тұсаукесер',theme:'oasis',effect:'bloom',premium:true,layout:'medallion',date:'2027-08-07',name:'Әмір',desc:'Күн тәрізді дөңгелек өрнек'},
{id:'p-pearl',title:'Інжу бесік',type:'Бесік той',theme:'pearl',effect:'envelope',premium:true,layout:'arch',date:'2027-03-20',name:'Айлин',desc:'Інжу реңкті нәзік жиек'},

{id:'altyn',title:'Алтын дәстүр',type:'Үйлену тойы',theme:'ivory',layout:'frame',date:'2027-07-17',name:'Арман & Әсел',desc:'Алтын жиекті ақ қағаз'},
{id:'rose',title:'Нәзік махаббат',type:'Қыз ұзату',theme:'rose',layout:'ribbon',date:'2027-06-26',name:'Жанерке',desc:'Раушан реңкті жиек'},
{id:'emerald',title:'Асыл мұра',type:'Үйлену тойы',theme:'forest',layout:'woven',date:'2027-08-21',name:'Нұрсұлтан & Томирис',desc:'Изумруд түсті зер'},
{id:'sky',title:'Кішкентай батыр',type:'Сүндет той',theme:'sky',layout:'medallion',date:'2027-05-15',name:'Әли',desc:'Ашық аспан мен дөңгелек өрнек'},
{id:'cradle',title:'Бесік жыры',type:'Бесік той',theme:'peach',layout:'arch',date:'2027-04-10',name:'Аяла',desc:'Жұмсақ реңк пен арка'},
{id:'step',title:'Алғашқы қадам',type:'Тұсаукесер',theme:'teal',layout:'medallion',date:'2027-09-04',name:'Мирас',desc:'Жасыл реңкті дөңгелек өрнек'},
{id:'golden',title:'Алтын мерейтой',type:'Мерейтой',theme:'noir',layout:'frame',date:'2027-11-13',name:'Марат · 60 жас',desc:'Қара қағаз бен алтын жиек'},
{id:'lavender',title:'Менің күнім',type:'Туған күн',theme:'lilac',layout:'minimal',date:'2027-10-02',name:'Мөлдір · 25 жас',desc:'Күлгін минимализм'},
{id:'garden',title:'Көктемгі бақ',type:'Басқа той',theme:'teal',layout:'ribbon',date:'2027-04-17',name:'Көктемгі жүздесу',desc:'Жасыл жолақты композиция'},
{id:'ivory-2',title:'Ақ тілек',type:'Қыз ұзату',theme:'ivory',layout:'arch',date:'2027-08-14',name:'Назерке',desc:'Ақ қағаз бен алтын арка'},
{id:'night',title:'Салтанатты кеш',type:'Басқа той',theme:'noir',layout:'minimal',date:'2027-12-11',name:'Достар кеші',desc:'Қою түсті ұстамды дизайн'},
{id:'birthday',title:'Шуақты мереке',type:'Туған күн',theme:'peach',layout:'medallion',date:'2027-03-06',name:'Әмина · 1 жас',desc:'Шуақты дөңгелек өрнек'},
{id:'qudalyk',title:'Құдаларға ақ тілек',type:'Құдалық',theme:'forest',layout:'frame',date:'2027-05-29',name:'Ораз бен Қанат әулеті',desc:'Қою жасыл, алтын жиек'},
{id:'shilde',title:'Шаттық сәбиі',type:'Шілдехана',theme:'sky',layout:'arch',date:'2027-02-27',name:'Нұрәли',desc:'Аспан реңкті арка'},
{id:'neke',title:'Мәңгілік серт',type:'Неке қию',theme:'ivory',layout:'minimal',date:'2027-09-25',name:'Ерасыл & Арайлым',desc:'Ақ қағаз, нәзік жазу'},
{id:'betashar',title:'Ақ келін',type:'Беташар',theme:'rose',layout:'medallion',date:'2027-07-31',name:'Айнұр',desc:'Раушан реңкті өрнек'},
{id:'ui',title:'Жаңа шаңырақ',type:'Үй той',theme:'teal',layout:'frame',date:'2027-10-23',name:'Берік & Дина',desc:'Жасыл геометриялық жиек'},
{id:'grad',title:'Жаңа белес',type:'Бітіру кеші',theme:'noir',layout:'ribbon',date:'2027-06-05',name:'2027 түлектері',desc:'Қою реңк, салтанатты жолақ'},
{id:'one-year',title:'Бір жас',type:'1 жас той',theme:'peach',layout:'medallion',date:'2027-07-10',name:'Айсұлтан · 1 жас',desc:'Шаңырақтың шаттығы'},
{id:'memorial',title:'Тағзым',type:'Ас беру',theme:'ivory',layout:'minimal',date:'2027-03-14',name:'Ардақты ата',desc:'Ұстамды ақ реңк'},
{id:'wedding-cradle',title:'Қос қуаныш',type:'Үйлену тойы + Бесік той',theme:'satin',layout:'arch',date:'2027-08-21',name:'Асқар & Дана · Аяла',desc:'Ақ жібек пен мереке'},
{id:'circumcision-step',title:'Ақ жол',type:'Сүндет той + Тұсаукесер',theme:'teal',layout:'medallion',date:'2027-06-19',name:'Әділ & Әмір',desc:'Қазақы жасыл зер'},
{id:'anniversary-sundet',title:'Әулет қуанышы',type:'Мерейтой + Сүндет той',theme:'jade',layout:'woven',date:'2027-09-11',name:'Серік · Санжар',desc:'Алтын өрнек'},
{id:'anniversary-cradle',title:'Бақытты шаңырақ',type:'Мерейтой + Бесік той',theme:'rose',layout:'frame',date:'2027-10-30',name:'Гүлжан · Айша',desc:'Нәзік гүлді жиек'}
];
const mediaTemplates=FORMATS.slice(1).flatMap(f=>templates.map((t,i)=>({...t,id:f.id+'-'+t.id,format:f.id,title:t.title+(f.id==='image'?' · Сурет':' · Видео'),desc:f.id==='image'?'Тік сурет · '+t.desc:(['Баяу ашылу','Сырғу','Жұмсақ жақындау'][i%3])+' · '+t.desc,videoMotion:['fade','slide','zoom'][i%3]})));
const allTemplates=()=>[...templates,...mediaTemplates];
const activeTemplates=()=>formatOf(state.format).id==='site'?templates:mediaTemplates.filter(t=>t.format===state.format);
const messages={
 'Үйлену тойы':'Құрметті ағайын-туыс, дос-жаран!\nСіздерді өміріміздегі ерекше күн — үйлену тойымыздың қадірлі қонағы болуға шақырамыз!',
 'Қыз ұзату':'Құрметті ағайын-туыс, достар!\nСіздерді аяулы қызымыздың ұзату тойына шақырамыз. Ақ тілектеріңізбен қуанышымызды бөлісіңіздер!',
 'Сүндет той':'Құрметті ағайын-туыс, дос-жаран!\nҰлымыздың сүндет тойына шақырамыз. Қуанышымыздың қадірлі қонағы болыңыздар!',
 'Бесік той':'Құрметті жақындарымыз!\nСіздерді сәбиіміздің бесік тойына шақырамыз. Нәрестемізге ақ бата беріп, қуанышымызды бөлісіңіздер!',
 'Тұсаукесер':'Құрметті жақындарымыз!\nБалапанымыздың алғашқы қадамына куә болып, тұсаукесер тойымыздың қадірлі қонағы болуға шақырамыз!',
 'Мерейтой':'Құрметті ағайын-туыс, дос-жаран!\nСіздерді мерейтойымызға арналған салтанатты кештің қадірлі қонағы болуға шақырамыз!',
 'Туған күн':'Құрметті достар мен жақындар!\nСіздерді туған күн мерекесіне шақырамыз. Бірге керемет естеліктер жасайық!',
 'Құдалық':'Құрметті ағайын-туыс, дос-жаран!\nҚұдалық дастарханымыздың қадірлі қонағы болып, екі әулеттің қуанышына ортақ болуға шақырамыз!',
 'Шілдехана':'Құрметті жақындарымыз!\nӨмірге келген сәбиіміздің шілдеханасына шақырамыз. Қуанышымызға ортақ болыңыздар!',
 'Неке қию':'Қадірлі жақындарымыз!\nСіздерді неке қию рәсіміміздің куәгері болуға, ақ тілектеріңізді арнауға шақырамыз!',
 'Беташар':'Құрметті ағайын-туыс!\nЖаңа түскен келініміздің беташар тойының қадірлі қонағы болуға шақырамыз!',
 'Үй той':'Құрметті достар, жақындар!\nЖаңа шаңырағымыздың қоныс тойына шақырамыз. Қуанышымызды бірге бөлісейік!',
 'Бітіру кеші':'Құрметті ұстаздар, ата-аналар және достар!\nБітіру кешімізге шақырамыз. Жаңа белесті бірге атап өтейік!',
 'Басқа той':'Құрметті жақындарымыз!\nСіздерді ерекше қуанышымызды бірге атап өтуге шақырамыз!'
};
const $=(s,root=document)=>root.querySelector(s), $$=(s,root=document)=>Array.from(root.querySelectorAll(s));
const esc=v=>String(v??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const themeOf=id=>themes.find(x=>x.id===id)||themes[0];
const uid=()=>crypto.randomUUID?.()||Date.now().toString(36)+Math.random().toString(36).slice(2,9);
function validPhoto(v){return typeof v==='string' && /^data:image\/(png|jpeg|webp|gif);base64,[A-Za-z0-9+/=]+$/.test(v)&&v.length<3000000?v:''}
function normalize(x={}){
 const out={id:typeof x.id==='string'?x.id.slice(0,100):uid(),type:categories.slice(1).includes(x.type)?x.type:'Басқа той',theme:themeOf(x.theme).id,layout:layoutOf(x.layout),format:formatOf(x.format).id,videoMotion:motionOf(x.videoMotion)};
 for(const [key,limit] of Object.entries({name:100,title:90,hosts:150,venue:150,address:250,message:1200,phone:22,date:10,time:5,updated:30}))out[key]=String(x[key]??'').slice(0,limit);
 out.date=/^\d{4}-\d\d-\d\d$/.test(out.date)?out.date:'';
 out.time=/^\d\d:\d\d$/.test(out.time)?out.time:'';
 out.countdown=x.countdown!==false;out.rsvp=x.rsvp!==false;out.calendar=x.calendar!==false;out.map=x.map!==false;
 out.photo=validPhoto(x.photo);out.effect=effectOf(x.effect).id;out.music=MUSIC_AVAILABLE&&x.music===true;out.musicTrack=musicTrackOf(x.musicTrack).id;out.localMusicId=typeof x.localMusicId==='string'&&/^local-[a-f0-9]{64}$/.test(x.localMusicId)?x.localMusicId:'';return out;
}
function getProjects(){try{const x=JSON.parse(localStorage.getItem(APP_KEY)||'[]');return Array.isArray(x)?x.map(normalize):[]}catch{return []}}
let projects=getProjects(),state={page:'home',format:'site',filter:'Барлығы',search:'',draft:null,dirty:false};
const app=$('#app');let toastTimer;
function toast(s){$('#toast').textContent=s;$('#toast').classList.add('show');clearTimeout(toastTimer);toastTimer=setTimeout(()=>$('#toast').classList.remove('show'),3000)}
function nav(){ $$('.navlink').forEach(e=>e.classList.toggle('active',e.dataset.page===state.page));$('#project-count').textContent=projects.length?'· '+projects.length:''}
function confirmDiscard(){return !state.dirty||confirm('Сақталмаған өзгерістер бар. Шығасыз ба?')}
function resetPageScroll(){const page=state.page;window.scrollTo({top:0,left:0,behavior:'instant'});requestAnimationFrame(()=>{if(state.page===page)window.scrollTo({top:0,left:0,behavior:'instant'})})}
function go(page){if(state.page==='editor' && !confirmDiscard())return;state.page=page;state.dirty=false;render();resetPageScroll()}
function openHomeSection(id){
 if(!['catalog','how'].includes(id))return;
 if(state.page!=='home'){go('home');if(state.page!=='home')return}
 $$('.navlink').forEach(el=>el.classList.toggle('active',el.dataset.section===id));
 requestAnimationFrame(()=>requestAnimationFrame(()=>$('#'+id)?.scrollIntoView({behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth'})));
}
function showMusicLibrary(){
 const d=$('#biz-dialog'),first=MUSIC_TRACKS[0];
 $('#biz-dialog-title').textContent='Қазақы әуендер';
 $('#biz-dialog-content').innerHTML='<div class="field"><label for="home-music-select">10 әуеннің бірін таңдаңыз</label><select id="home-music-select">'+MUSIC_TRACKS.map(t=>'<option value="'+t.id+'">'+esc(t.label)+'</option>').join('')+'</select><small id="home-music-description">'+esc(first.description)+'</small><audio controls preload="none" id="home-music-audio" src="'+esc(first.file)+'" aria-label="Әуенді тыңдау"></audio></div>';
 if(!d.open)d.showModal();
}
$('#biz-dialog')?.addEventListener('close',()=>$$('#biz-dialog audio').forEach(a=>a.pause()));
document.addEventListener('change',e=>{if(e.target.id==='home-music-select'){const t=musicTrackOf(e.target.value);const a=$('#home-music-audio');a.pause();a.src=t.file;$('#home-music-description').textContent=t.description}});
let renderedPage=null;
function render(){nav();$('#footer').hidden=state.page==='guest';if(state.page==='home')renderHome();else if(state.page==='projects')renderProjects();else if(state.page==='editor')renderEditor();if(renderedPage!==state.page){renderedPage=state.page;resetPageScroll()}}
function art(d,mini=false){
 const t=themeOf(d.theme);
 return '<div class="template-art theme-'+t.id+' layout-'+layoutOf(d.layout)+(t.premium?' premium-art':'')+'"><div class="template-card"><span class="ornament national-crest" aria-hidden="true"><i></i><i></i><b></b></span><span class="sample-type">'+esc(d.type)+'</span><span class="sample-name">'+esc(d.name||'Қуанышты күн')+'</span><span class="sample-date">'+esc(d.date?dateLabel(d.date,true):'Күні анықталуда')+'</span></div></div>';
}
function catalogItems(){
 const q=String(state.search||'').trim().toLocaleLowerCase('kk');
 return activeTemplates().filter(t=>(state.filter==='Барлығы'||(state.filter==='Премиум'?t.premium:t.type===state.filter))&&(!q||[t.title,t.type,t.desc,themeOf(t.theme).label].join(' ').toLocaleLowerCase('kk').includes(q)));
}
function catalogCards(items){
 return items.length?items.map(t=>'<article class="template format-'+formatOf(t.format).id+' '+(t.premium?'premium-template':'')+'">'+(t.premium?'<span class="premium-tag">Премиум</span>':'')+'<button class="card-preview" data-demo="'+t.id+'" aria-label="'+esc(t.title)+' үлгісін көру">'+art(t)+'<span class="preview-pill">'+(t.format==='video'?'▶ Көру':'Көру')+'</span></button><div class="template-meta"><div><small class="template-kind">'+esc(t.type)+'</small><h3>'+esc(t.title)+'</h3><small class="template-desc">'+esc(t.desc)+'</small></div><button data-template="'+t.id+'">Таңдау</button></div></article>').join(''):'<div class="catalog-empty"><h3>Үлгі табылмады</h3><p>Басқа сөзді немесе той түрін таңдап көріңіз.</p><button class="secondary" data-action="reset-catalog">Барлық үлгілерді көру</button></div>';
}
function updateCatalog(){
 const items=catalogItems(),grid=$('#template-grid'),count=$('#catalog-count');
 if(grid)grid.innerHTML=catalogCards(items);if(count)count.textContent=items.length+' үлгі';const heading=$('#format-heading');if(heading)heading.textContent=formatOf(state.format).label+' үлгілері';
 $$('.filter[data-filter]').forEach(b=>{const active=b.dataset.filter===state.filter;b.classList.toggle('active',active);b.setAttribute('aria-pressed',String(active))});
 const category=$('#catalog-category');if(category)category.value=state.filter;
}
function renderHome(){
 const items=catalogItems();
 app.innerHTML=`<div class="wrap studio-home">
 <section class="studio-hero pro-hero">
  <img class="pro-hero-image" src="wedding-editorial.webp" alt="Қазақы киім киген жас жұбайлардың той көрінісі" fetchpriority="high" width="1440" height="960">
  <div class="hero-copy"><h1>Тойыңызға лайық<br><i>ерекше шақырту</i></h1><p>Тойдың күні мен орнын, сурет пен әуенді бір шақыртуға жинаңыз. Қазақы үлгіні таңдап, жақындарыңызға арнаңыз.</p><div class="hero-actions"><button class="primary studio-cta" data-action="browse">Шақырту жасау</button><button class="hero-demo" data-demo="p-jade">Дайын үлгіні көру</button></div></div>
 </section>
 <div class="studio-quicklinks" aria-label="Шақырту мүмкіндіктері">
  <button data-section="catalog"><span class="quick-icon" aria-hidden="true">▤</span><span><strong>Шақырту үлгілері</strong><small>Тойыңызға сай дизайн</small></span><span class="quick-arrow" aria-hidden="true">›</span></button>
  <button data-action="music-library"><span class="quick-icon" aria-hidden="true">♪</span><span><strong>10 қазақы әуен</strong><small>Таңдап, тыңдап көріңіз</small></span><span class="quick-arrow" aria-hidden="true">›</span></button>
  <button data-action="start-invitation"><span class="quick-icon" aria-hidden="true">✉</span><span><strong>5 тегін шақырту</strong><small>Шақырту жасауды бастау</small></span><span class="quick-arrow" aria-hidden="true">›</span></button>
 </div>
 <section id="catalog" class="studio-catalog"><div class="format-heading"><h2>Шақырту түрін таңдаңыз</h2></div><div class="format-picker" role="group" aria-label="Шақырту түрлері">${FORMATS.map(f=>'<button class="format-option '+(state.format===f.id?'active':'')+'" data-format="'+f.id+'" aria-pressed="'+(state.format===f.id)+'"><span class="format-visual format-visual-'+f.id+'" aria-hidden="true"><span>'+({site:'↗',image:'▤',video:'▶'}[f.id])+'</span></span><span class="format-text"><strong>'+f.label+'</strong><small>'+f.desc+'</small></span><span class="format-chevron" aria-hidden="true">›</span></button>').join('')}</div><div class="catalog-heading"><div><h2 id="format-heading">${formatOf(state.format).label} үлгілері</h2><p>Үйлену тойынан тұсаукесерге дейін — әр қуаныштың өз үлгісі.</p></div><span id="catalog-count" aria-live="polite">${items.length} үлгі</span></div>
 <div class="catalog-controls"><div class="filters" role="group" aria-label="Дизайндарды сүзу">${['Барлығы','Үйлену тойы','Қыз ұзату','Бесік той','Мерейтой','Премиум'].map(c=>'<button class="filter '+(c===state.filter?'active':'')+'" data-filter="'+esc(c)+'" aria-pressed="'+(c===state.filter)+'">'+esc(c)+'</button>').join('')}</div><div class="catalog-inputs"><label class="catalog-search"><span aria-hidden="true">⌕</span><span class="sr-only">Үлгі іздеу</span><input id="catalog-search" type="search" value="${esc(state.search||'')}" placeholder="Іздеу"></label><label class="catalog-choice"><span class="sr-only">Той түрі</span><select id="catalog-category">${['Барлығы','Премиум',...categories.slice(1)].map(c=>'<option '+(c===state.filter?'selected':'')+'>'+esc(c)+'</option>').join('')}</select></label></div></div>
 <div id="template-grid" class="template-grid">${catalogCards(items)}</div></section>
 <section id="how" class="studio-how pro-how"><div class="how-visual"><img src="hero.webp" alt="Шақыртуға арналған сәнді қағаз және конверттер" width="1500" height="1000" decoding="async"></div><div class="how-copy"><h2>Шақырту жасау оңай</h2><div class="studio-steps"><div><h3>Дизайнды таңдаңыз</h3><p>Дайын үлгілерді қарап, көңіліңізден шыққанын ашыңыз.</p></div><div><h3>Той туралы мәлімет жазыңыз</h3><p>Есімдерді, күнін, мекенжайды, фотосуретті және мәтінді өзгертіңіз.</p></div><div><h3>Қонақтарыңызға жіберіңіз</h3><p>Сайт сілтемесін, суретті немесе дайын видеоны WhatsApp арқылы жіберіңіз. Қонақтарға тіркелу қажет емес.</p></div></div><button class="primary" data-action="browse">Үлгілерді қарау</button></div></section>
 <section class="studio-faq"><h2>Жиі қойылатын сұрақтар</h2><div><details><summary>Телефоннан шақырту жасай аламын ба?</summary><p>Иә. Үлгіні ашып, мәліметтеріңізді телефоннан өзгертіңіз. Қалай көрінетінін бірден тексеруге болады.</p></details><details><summary>Қонақтар шақыртуды қалай алады?</summary><p>Сайт шақыртуы сілтемемен жіберіледі; сурет пен видео файл болып жүктеледі. Сынақ сайт сілтемесіне фотосурет қосылмайды.</p></details><details><summary>Кім келетінін қалай білемін?</summary><p>Сынақ сілтемесіне WhatsApp нөмірін өз келісіміңізбен қоссаңыз, жауап тікелей WhatsApp арқылы келеді. Жауаптар кабинетте жиналмайды.</p></details><details><summary>Үлгіні алдын ала тексеруге бола ма?</summary><p>Иә. Әр үлгінің «Көру» батырмасы арқылы анимациясын және шақырту құрылымын сынай аласыз.</p></details></div></section>
 </div>`;
}
let demoDraft=null;
function showTemplateDemo(t){
 if(!t)return;
 demoDraft=normalize({...t,title:'',id:'demo-'+t.id,date:t.date,time:'18:00',venue:'Салтанат залы',address:'Ақтау, Қазақстан',message:messages[t.type],hosts:'',phone:'',countdown:true,rsvp:true,calendar:true,map:true,effect:t.effect||'none',music:true});
 const dialog=$('#preview-dialog');$('#preview-title').textContent=t.title;$('#preview-caption').textContent='Сынақ үлгісі · нақты жауаптар сақталмайды';
 $('#dialog-content').innerHTML=experienceMarkup(demoDraft)+'<div class="demo-footer"><button class="primary" data-use-template="'+t.id+'">Осы дизайнды таңдау</button></div>';
 dialog.showModal();dialog.scrollTop=0;tick();
}
function newDraft(t=activeTemplates()[0]){
 const d=normalize({id:uid(),format:formatOf(t.format).id,videoMotion:t.videoMotion,type:t.type,theme:t.theme,layout:t.layout,name:t.name,date:t.date,time:'18:00',venue:'',address:'',message:messages[t.type],hosts:'',phone:'',countdown:true,rsvp:true,calendar:true,map:true,effect:t.effect||'none',music:t.type!=='Ас беру',musicTrack:musicForType(t.type)});
 state.draft=d;state.page='editor';state.dirty=true;render();resetPageScroll();
}
function fmtDate(date){const d=new Date(date+'T12:00:00+05:00');return isNaN(d)?null:d}
function dateLabel(date,short=false){const d=fmtDate(date);if(!d)return 'Күні анықталуда';if(short)return date.split('-').reverse().join(' · ');const months=['қаңтар','ақпан','наурыз','сәуір','мамыр','маусым','шілде','тамыз','қыркүйек','қазан','қараша','желтоқсан'];const [y,m,day]=date.split('-');return Number(day)+' '+months[Number(m)-1]+', '+y}
function targetDate(d){
 if(!/^\d{4}-\d{2}-\d{2}$/.test(d.date)||!/^([01]\d|2[0-3]):[0-5]\d$/.test(d.time))return NaN;
 const parsed=new Date(d.date+'T00:00:00Z');if(!Number.isFinite(parsed.getTime())||parsed.toISOString().slice(0,10)!==d.date)return NaN;
 return new Date(d.date+'T'+d.time+':00+05:00').getTime();
}
function phoneNum(p){let n=p.replace(/\D/g,'');if(n.length===11&&n[0]==='8')n='7'+n.slice(1);return /^[1-9]\d{9,14}$/.test(n)?n:''}
function rsvpMarkup(d,mode='preview',slug=''){
 if(!d.rsvp)return '';
 const p=phoneNum(d.phone||''),isPublic=mode==='public'&&/^[a-f0-9]{32}$/.test(slug);
 if(mode==='preview'||isPublic){
  const attr=isPublic?'data-cloud-rsvp="'+slug+'"':'data-preview-rsvp';
  return '<form class="invite-rsvp" '+attr+'><h3>Келесіз бе?</h3><label><span class="sr-only">Есіміңіз</span><input name="guest" required maxlength="80" placeholder="Есіміңіз"></label><label><span class="sr-only">Қатысу жауабы</span><select name="answer"><option value="yes">Келемін</option><option value="no">Келе алмаймын</option><option value="maybe">Әлі белгісіз</option></select></label><label><span class="sr-only">Қонақ саны</span><select name="guests">'+Array.from({length:10},(_,i)=>'<option value="'+(i+1)+'">'+(i+1)+' адам</option>').join('')+'</select></label>'+(isPublic?'<div class="sr-only" aria-hidden="true"><label>Бос қалдырыңыз<input name="trap" tabindex="-1" autocomplete="off"></label></div>':'')+'<button class="invite-button" type="submit">Жауап жіберу</button><small>'+(isPublic?'Жауабыңыз (есім, қатысу және адам саны) тек шақырту иесіне көрінеді.':'Сынақ көрінісі. Сілтемеде нөмір болса, қонақ WhatsApp арқылы жауап бере алады.')+'</small><small class="rsvp-error" role="status"></small></form>'+(isPublic&&p?'<a class="invite-button outline" target="_blank" rel="noopener noreferrer" href="https://wa.me/'+p+'">Той иесіне WhatsApp жазу</a>':'')
 }
 if(p)return '<form class="invite-rsvp" data-rsvp><h3>Келесіз бе?</h3><label><span class="sr-only">Есіміңіз</span><input name="guest" required maxlength="80" placeholder="Есіміңіз"></label><label><span class="sr-only">Қатысу жауабы</span><select name="answer"><option>Келемін</option><option>Келе алмаймын</option><option>Әлі белгісіз</option></select></label><label><span class="sr-only">Қонақ саны</span><select name="count">'+Array.from({length:10},(_,i)=>'<option value="'+(i+1)+'">'+(i+1)+' адам</option>').join('')+'</select></label><button class="invite-button" type="submit">WhatsApp арқылы жауап беру</button><small>Жауап той иесіне WhatsApp арқылы жіберіледі.</small></form>';
 return mode==='shared'?'<section class="invite-rsvp"><h3>Келесіз бе?</h3><small>Бұл шақыртуда жауап алатын WhatsApp нөмірі көрсетілмеген. Той иесімен тікелей байланысыңыз.</small></section>':'';
}
// Accept a copied 2GIS link or a written address; never navigate to arbitrary user URLs.
function safe2gisLink(value){
 const raw=String(value||'').trim();
 if(!raw||raw.length>2048)return '';
 try{
  const u=new URL(raw);
  const hosts=new Set(['2gis.kz','www.2gis.kz','2gis.ru','www.2gis.ru','2gis.com','www.2gis.com','go.2gis.com']);
  if(u.protocol!=='https:'||u.username||u.password||u.port||!hosts.has(u.hostname))return '';
  if(u.hostname==='go.2gis.com'&&!/^\/[A-Za-z0-9_-]+\/?$/.test(u.pathname))return '';
  return u.href;
 }catch{return ''}
}
function mapDetails(d){
 const direct=safe2gisLink(d.address)||safe2gisLink(d.venue);
 const venue=safe2gisLink(d.venue)?'':String(d.venue||'').trim();
 const address=safe2gisLink(d.address)?'':String(d.address||'').trim();
 const location=[venue,address].filter(Boolean).join(', ');
 return {venue,address,location,href:direct||(location?'https://2gis.kz/search/'+encodeURIComponent(location):'')};
}
function inviteMarkup(d,mode='preview',slug=''){
 const t=themeOf(d.theme),p=phoneNum(d.phone),when=targetDate(d),mapInfo=mapDetails(d),location=mapInfo.location;
 return '<article class="invitation theme-'+t.id+' layout-'+layoutOf(d.layout)+(t.premium?' premium-invitation':'')+'"><header class="invite-cover"><span class="ornament national-crest" aria-hidden="true"><i></i><i></i><b></b></span><div class="invite-type">'+esc(d.title||d.type)+'</div><h1>'+esc(d.name||'Той иелері')+'</h1><div class="cover-date">'+esc(dateLabel(d.date))+'</div></header><div class="invite-main">'+(d.photo?'<img class="invite-photo" src="'+d.photo+'" alt="Той иелерінің фотосуреті">':'')+'<div class="invite-divider"></div><p class="invite-message">'+esc(d.message||'Сізді қуанышымыздың қадірлі қонағы болуға шақырамыз!')+'</p><div class="invite-date">'+esc(dateLabel(d.date))+'</div><div class="invite-time">'+esc(d.time||'')+'</div>'+(d.countdown&&Number.isFinite(when)?'<div class="countdown" data-target="'+when+'"><div><b data-count="d">00</b><small>күн</small></div><div><b data-count="h">00</b><small>сағат</small></div><div><b data-count="m">00</b><small>минут</small></div><div><b data-count="s">00</b><small>секунд</small></div></div>':'')+(location?'<div class="invite-divider"></div><p class="invite-venue">'+esc(mapInfo.venue)+'</p><p class="invite-address">'+esc(mapInfo.address)+'</p>':'')+'<div class="invite-buttons">'+(d.map&&mapInfo.href?'<a class="invite-button outline" target="_blank" rel="noopener noreferrer" href="'+esc(mapInfo.href)+'">2GIS арқылы мекенжайды ашу</a>':'')+(d.calendar&&Number.isFinite(when)?'<button class="invite-button outline" data-invite-action="calendar">Күнтізбеге қосу</button>':'')+'</div>'+(d.hosts?'<p class="invite-host"><b>Той иелері</b><br>'+esc(d.hosts)+'</p>':'')+rsvpMarkup(d,mode,slug)+'<div class="invite-credit">TOI.STUDIO · АҚ ТІЛЕКПЕН</div></div></article>'
}
function cinemaEnvelopeMarkup(t){
 return '<div class="cinema-stage" aria-hidden="true"><div class="cinema-shadow"></div><div class="cinema-object"><div class="cinema-back"></div><div class="cinema-lining"></div><div class="cinema-letter"><span class="cinema-letter-mark">'+esc(t.mark)+'</span><span class="cinema-letter-title">Шақырту</span><i></i></div><div class="cinema-fold-left"></div><div class="cinema-fold-right"></div><div class="cinema-fold-bottom"></div><div class="cinema-edge"></div><div class="cinema-flap"><div class="cinema-flap-front"></div><div class="cinema-flap-back"></div></div><div class="cinema-seal"><span>'+esc(t.mark)+'</span></div></div></div>';
}
function cinemaMotionControl(){return '<button type="button" class="cinema-motion-toggle" data-cinema-motion aria-pressed="false">Қозғалысты тоқтату</button>'}
function experienceMarkup(d,audioSource=musicSource(d),mode='preview',slug=''){
 const t=themeOf(d.theme),effect=effectOf(d.effect).id,music=MUSIC_AVAILABLE&&d.music===true&&audioSource;
 if(effect==='none'&&!music)return inviteMarkup(d,mode,slug);
 const opening=effect==='none'?'':'<section class="experience-opening" aria-label="Шақырту конверті"><div class="opening-decor" aria-hidden="true"><span>✧</span><span>✦</span><span>✧</span><span>✦</span><span>✧</span></div><div class="opening-copy"><span class="opening-mark national-crest" aria-hidden="true"><i></i><i></i><b></b></span><p>'+esc(d.title||d.type)+'</p><h2>'+esc(d.name||'Қуанышты күн')+'</h2></div>'+(effect==='cinema'?cinemaEnvelopeMarkup(t):'<div class="envelope-stage" aria-hidden="true"><div class="envelope3d"><div class="envelope-back"></div><div class="envelope-letter"><div class="letter-line"></div><b>'+t.mark+'</b><span>Шақырту</span><div class="letter-line"></div></div><div class="envelope-fold"></div><div class="envelope-flap"></div><div class="wax-seal">'+t.mark+'</div></div></div>')+'<div class="curtain-panel curtain-left"></div><div class="curtain-panel curtain-right"></div><button class="experience-open" type="button" data-experience-open>Шақыртуды ашу</button><div class="opening-foot">Ақ тілекпен</div>'+(effect==='cinema'?cinemaMotionControl():'')+'</section>';
 const player=music?'<div class="music-control"><audio preload="none" loop src="'+esc(audioSource)+'"></audio><button type="button" data-music-toggle aria-pressed="false" title="'+esc(musicTrackOf(d.musicTrack).label)+'">♪ Әуенді қосу</button><span role="status" class="music-status"></span></div>':'';
 return '<div class="experience theme-'+t.id+' effect-'+effect+(effect!=='none'?' is-closed':'')+'">'+opening+'<div class="experience-content" '+(effect!=='none'?'hidden':'')+'>'+player+(effect==='cinema'?'<div class="cinema-guest-controls">'+cinemaMotionControl()+'</div>':'')+inviteMarkup(d,mode,slug)+'</div></div>'
}
function experienceHandler(e){
 const motion=e.target.closest('[data-cinema-motion]');
 if(motion){
  const exp=motion.closest('.effect-cinema');if(!exp)return;
  const paused=exp.classList.toggle('motion-paused');
  exp.querySelectorAll('[data-cinema-motion]').forEach(b=>{b.setAttribute('aria-pressed',String(paused));b.textContent=paused?'Қозғалысты қосу':'Қозғалысты тоқтату'});
  return;
 }
 const open=e.target.closest('[data-experience-open]');
 if(open){
  const experience=open.closest('.experience');if(!experience||experience.classList.contains('is-opening'))return;
  open.disabled=true;experience.classList.add('is-opening');
  const reduce=experience.classList.contains('motion-paused')||(window.matchMedia&&window.matchMedia('(prefers-reduced-motion: reduce)').matches);
  setTimeout(()=>{if(!experience.isConnected)return;experience.querySelector('.experience-opening').hidden=true;experience.querySelector('.experience-content').hidden=false;experience.classList.remove('is-closed','is-opening');experience.classList.add('revealed');const heading=experience.querySelector('.invitation h1');if(heading){heading.setAttribute('tabindex','-1');heading.focus({preventScroll:true})}},reduce?0:780);
 }
 const toggle=e.target.closest('[data-music-toggle]');
 if(toggle){
  const box=toggle.closest('.music-control'),audio=box?.querySelector('audio'),status=box?.querySelector('.music-status');if(!audio)return;
  if(audio.paused){audio.play().then(()=>{toggle.textContent='♪ Әуенді тоқтату';toggle.setAttribute('aria-pressed','true');if(status)status.textContent=''}).catch(()=>{if(status)status.textContent='Әуенді қосу мүмкін болмады.'})}
  else{audio.pause();toggle.textContent='♪ Әуенді қосу';toggle.setAttribute('aria-pressed','false')}
 }
}
document.addEventListener('click',experienceHandler);
// Discrete perspective changes, no device permissions, layout writes or animation loop.
const tiltClasses=['cinema-tilt-left','cinema-tilt-right','cinema-tilt-up','cinema-tilt-down'];
let lastTilt=null;
const clearCinemaTilt=stage=>{if(stage)stage.classList.remove(...tiltClasses);if(lastTilt?.stage===stage)lastTilt=null};
document.addEventListener('pointermove',e=>{
 const stage=e.target.closest('.cinema-stage');if(!stage||e.pointerType!=='mouse'||stage.closest('.motion-paused,.is-opening')||window.matchMedia('(prefers-reduced-motion: reduce)').matches)return;
 const r=stage.getBoundingClientRect();if(r.width<1||r.height<1)return;
 const x=(e.clientX-r.left)/r.width,y=(e.clientY-r.top)/r.height;
 const horizontal=x<.34?'cinema-tilt-left':x>.66?'cinema-tilt-right':'';
 const vertical=y<.34?'cinema-tilt-up':y>.66?'cinema-tilt-down':'';
 const key=horizontal+' '+vertical;
 if(lastTilt?.stage===stage&&lastTilt.key===key)return;
 if(lastTilt?.stage!==stage)clearCinemaTilt(lastTilt?.stage);
 stage.classList.remove(...tiltClasses);if(horizontal)stage.classList.add(horizontal);if(vertical)stage.classList.add(vertical);lastTilt={stage,key};
},{passive:true});
document.addEventListener('pointerout',e=>{const stage=e.target.closest('.cinema-stage');if(stage&&(!e.relatedTarget||!stage.contains(e.relatedTarget)))clearCinemaTilt(stage)},{passive:true});

document.getElementById('preview-dialog')?.addEventListener('close',()=>{document.querySelectorAll('#preview-dialog audio').forEach(audio=>audio.pause());demoDraft=null});
function tick(){document.querySelectorAll('.countdown[data-target]').forEach(el=>{const s=Math.max(0,Math.floor((Number(el.dataset.target)-Date.now())/1000));const parts={d:Math.floor(s/86400),h:Math.floor(s/3600)%24,m:Math.floor(s/60)%60,s:s%60};Object.entries(parts).forEach(([k,v])=>{const e=el.querySelector('[data-count="'+k+'"]');if(e)e.textContent=String(v).padStart(2,'0')})})}
setInterval(tick,1000);
function field(label,key,placeholder='',type='text',full=false){const d=state.draft;return '<div class="field '+(full?'full':'')+'"><label for="field-'+key+'">'+label+'</label><input id="field-'+key+'" data-field="'+key+'" type="'+type+'" value="'+esc(d[key])+'" placeholder="'+esc(placeholder)+'" maxlength="'+({name:100,title:90,hosts:150,venue:150,address:250,phone:22}[key]||150)+'"></div>'}
function check(key,label){return '<label class="check"><input data-field="'+key+'" type="checkbox" '+(state.draft[key]?'checked':'')+'>'+label+'</label>'}
function renderMusicOptions(d){
 const track=musicTrackOf(d.musicTrack);
 return '<div class="music-option">'+check('music','Қазақы фондық әуен')+'<div id="music-track-panel" class="music-track-panel field" '+(d.music?'':'hidden')+'><label for="music-track">Әуенді таңдау</label><select id="music-track" data-field="musicTrack" aria-describedby="music-description">'+MUSIC_TRACKS.map(t=>'<option value="'+t.id+'" '+(t.id===track.id?'selected':'')+'>'+esc(t.label)+'</option>').join('')+'</select><small id="music-description" aria-live="polite">'+esc(track.description)+'</small><audio id="music-preview" controls preload="none" src="'+esc(track.file)+'" aria-label="Таңдалған әуенді тыңдау"></audio></div><small>10 қазақы әуен. Қонақ әуенді өзі қосады, дыбыс автоматты басталмайды.</small></div>';
}
function syncMusicPreview(){
 const d=state.draft,track=musicTrackOf(d.musicTrack),panel=$('#music-track-panel'),player=$('#music-preview'),custom=typeof libraryMusicRecord==='function'&&libraryMusicRecord(d.localMusicId),source=musicSource(d);
 if(!panel||!player)return;
 panel.hidden=!d.music;
 if(!d.music)player.pause();
 if(player.getAttribute('src')!==source){player.pause();player.setAttribute('src',source);player.load()}
 $('#music-description').textContent=custom?'Менің әуенім: '+custom.name:track.description;
}
function pauseMusicPreview(){$('#music-preview')?.pause()}
document.addEventListener('play',e=>{if(e.target instanceof HTMLMediaElement){document.querySelectorAll('audio').forEach(a=>{if(a!==e.target)a.pause()})}},true);
function renderEditor(){
 const d=state.draft;
 app.innerHTML='<div class="wrap"><div class="editor-top"><div class="editor-title"><button class="back" data-page="home">‹ Дизайндар топтамасы</button><h1 class="page-title">Шақырту редакторы</h1><span class="subtle">Мәліметтерді өзгерткенде шақырту бірден жаңарады.</span></div><div class="editor-actions"><button class="secondary" data-action="preview">Алдын ала көру</button><button class="primary" data-action="save">Сақтау</button></div></div><div class="editor-grid"><section class="form-panel"><div class="panel-header"><h3>Той мәліметтері</h3><span id="save-status" class="status">'+(state.dirty?'Өзгерістер сақталмаған':'Сақталған')+'</span></div><div class="field-body"><div class="fields"><div class="field"><label for="field-type">Той түрі</label><select id="field-type" data-field="type">'+categories.slice(1).map(c=>'<option '+(d.type===c?'selected':'')+'>'+esc(c)+'</option>').join('')+'</select></div>'+field('Шақырту тақырыбы (қосымша)','title',d.type)+field('Есімі / есімдері','name','Мысалы: Алихан & Айым','text',true)+field('Той күні','date','','date')+field('Басталу уақыты','time','','time')+field('Мейрамхана / орын','venue','Мысалы: Ақтау, мейрамхана','text',true)+field('Мекенжай немесе 2GIS сілтемесі','address','Қала, көше немесе https://go.2gis.com/…','text',true)+field('Той иелері','hosts','Мысалы: Ата-аналарыңыз','text',true)+'<div class="field full"><label for="field-message">Шақырту мәтіні</label><textarea id="field-message" data-field="message" maxlength="1200">'+esc(d.message)+'</textarea></div><div class="field full"><label for="field-phone">WhatsApp нөмірі</label><input id="field-phone" data-field="phone" type="tel" placeholder="+7 700 000 00 00" maxlength="22" value="'+esc(d.phone)+'"><small id="phone-hint">WhatsApp нөмірі міндетті емес. Бөліскенде нөмірді қосуға бөлек келісім беріледі.</small></div></div><h3 class="fieldset-title">Дизайн стилі</h3><div class="swatches" aria-label="Дизайн түстері">'+themes.map(t=>'<button class="swatch theme-'+t.id+' '+(t.id===d.theme?'selected':'')+'" data-theme="'+t.id+'" title="'+t.label+'" aria-label="'+t.label+'" aria-pressed="'+(t.id===d.theme)+'">'+t.mark+'</button>').join('')+'</div><h3 class="fieldset-title">Шақыртудың ашылуы</h3><div class="field"><label for="field-effect">Анимация</label><select id="field-effect" data-field="effect">'+effects.map(x=>'<option value="'+x.id+'" '+(d.effect===x.id?'selected':'')+'>'+x.label+'</option>').join('')+'</select><small>Толық анимацияны «Алдын ала көру» батырмасынан байқаңыз.</small></div>'+(MUSIC_AVAILABLE?renderMusicOptions(d):'')+'<h3 class="fieldset-title">Фотосурет</h3><div class="field"><label for="photo-upload">Өз суретіңізді қосыңыз (міндетті емес)</label><div class="upload-row photo-upload-row"><input id="photo-upload" class="sr-only" type="file" accept="image/png,image/jpeg,image/webp,image/gif"><label class="file-picker" for="photo-upload">Фотосурет таңдау</label><button class="ghost" data-action="remove-photo">Өшіру</button></div><small>PNG, JPEG, WebP, GIF · 30 МБ дейін. Сурет 2400 пиксельге дейін экранға лайықталады.</small><small id="photo-status" role="status">'+(d.photo?'Фотосурет қосылды':'Файл таңдалмады')+'</small></div><h3 class="fieldset-title">Қонақтарға арналған мүмкіндіктер</h3><div class="options">'+check('countdown','Кері санау')+check('map','2GIS мекенжайы')+check('calendar','Күнтізбеге қосу')+check('rsvp','Келетінін растау')+'</div><h3 class="fieldset-title">Шақыртуды жіберу</h3><div class="editor-actions full-width"><button class="primary whatsapp-share" data-biz="share-whatsapp">WhatsApp арқылы бөлісу</button><button class="secondary" data-action="copy">Сынақ сілтемесі</button></div><div class="notice">Бұл — жеке тест нұсқасы. Шақыртулар осы браузерде сақталады. Шақырту жобасы жарияланғанға дейін тек сізге қолжетімді.</div></div></section><aside class="preview-panel"><div class="preview-label"><strong>Тікелей көрініс</strong><button class="preview-jump" data-action="rsvp-preview" '+(d.rsvp?'':'hidden')+'>Растау формасын көру</button></div><div class="phone-frame"><div class="phone-top"></div><div class="phone-scroll" id="live-preview">'+inviteMarkup(d)+'</div></div></aside></div></div>';
 tick();phoneHint();
}
function phoneHint(){const e=$('#phone-hint');if(e){const p=state.draft.phone;e.textContent=p&&!phoneNum(p)?'Нөмірді халықаралық форматта енгізіңіз: +7 700 000 00 00.':'WhatsApp нөмірі міндетті емес. Бөліскенде нөмірді қосуға бөлек келісім беріледі.';e.classList.toggle('field-error',Boolean(p&&!phoneNum(p)))}}
function updatePreview(){state.dirty=true;const jump=$('[data-action="rsvp-preview"]');if(jump)jump.hidden=!state.draft.rsvp;const s=$('#save-status');if(s){s.textContent='Өзгерістер сақталмаған';s.classList.remove('saved')}const live=$('#live-preview');if(live){const top=live.scrollTop;live.innerHTML=inviteMarkup(state.draft);live.scrollTop=top;tick()}phoneHint()}
function saveDraft(){
 if(!photoReady())return false;
 let d=normalize(state.draft);if(!d.name.trim()){toast('Той иесінің есімін енгізіңіз.');$('#field-name')?.focus();return false}if(d.phone&&!phoneNum(d.phone)){toast('WhatsApp нөмірінің форматын тексеріңіз.');$('#field-phone')?.focus();return false}
 d.updated=new Date().toISOString();const next=projects.filter(p=>p.id!==d.id);next.unshift(d);
 try{localStorage.setItem(APP_KEY,JSON.stringify(next))}catch{toast('Сақтау мүмкін болмады. Үлкен фотосуретті өшіріп көріңіз.');return false}
 projects=next;state.draft=d;state.dirty=false;const status=$('#save-status');if(status){status.textContent='Сақталды';status.classList.add('saved')}nav();toast('Шақырту сақталды');return true;
}
function renderProjects(){
 app.innerHTML='<div class="wrap"><div class="section-head section-head-compact"><div><h1 class="page-title">Шақыртуларым</h1><p>Осы құрылғыда сақталған шақыртулар</p></div><button class="primary" data-page="home">＋ Жаңа</button></div>'+(projects.length?'<div class="projects-grid">'+projects.map(d=>'<article class="project-card">'+art(d,true)+'<div class="project-details"><h3>'+esc(d.name)+'</h3><p>'+esc(formatOf(d.format).label)+' · '+esc(d.type)+' · '+esc(dateLabel(d.date))+'</p><div class="project-actions"><button class="primary" data-edit="'+esc(d.id)+'">Өзгерту</button><button class="secondary" data-duplicate="'+esc(d.id)+'">Көшіру</button><button class="danger" data-delete="'+esc(d.id)+'">Өшіру</button></div></div></article>').join('')+'</div>':'<section class="empty"><span>❦</span><h2>Алғашқы шақыртуыңызды жасаңыз</h2><p>Сақтаған шақыртуларыңыз осы жерде болады.</p><button class="primary" data-page="home">Дизайн таңдау</button></section>')+'</div>'
}
function downloadFile(filename,content,mime){const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([content],{type:mime}));a.download=filename;document.body.appendChild(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(a.href),5000)}
function ics(d){
 const stamp=ms=>new Date(ms).toISOString().replace(/[-:]/g,'').replace(/\.\d{3}/,'');
 const safe=s=>String(s).replace(/\\/g,'\\\\').replace(/\n/g,'\\n').replace(/;/g,'\\;').replace(/,/g,'\\,').replace(/\r/g,'');
 const start=targetDate(d);return ['BEGIN:VCALENDAR','VERSION:2.0','PRODID:-//Toi Studio//KK','BEGIN:VEVENT','UID:'+safe(d.id)+'@toi-studio','DTSTAMP:'+stamp(Date.now()),'DTSTART:'+stamp(start),'DTEND:'+stamp(start+3*3600000),'SUMMARY:'+safe(d.type+' - '+d.name),'LOCATION:'+safe([d.venue,d.address].filter(Boolean).join(', ')),'DESCRIPTION:'+safe(d.message),'END:VEVENT','END:VCALENDAR',''].join('\r\n')
}
function makeText(d){return [d.title||d.type,d.name,d.message,dateLabel(d.date)+' · '+d.time,d.venue,d.address,d.hosts?'Той иелері: '+d.hosts:'',phoneNum(d.phone)?'Байланыс: +'+phoneNum(d.phone):''].filter(Boolean).join('\n\n')}
// The static invitation is a snapshot, not a database record. Its fragment is readable by recipients.
const SHARE_KEYS=['type','theme','layout','name','title','hosts','venue','address','message','phone','date','time','countdown','rsvp','calendar','map','effect','music','musicTrack'];
function sharedFields(d,includePhone=false){
 const n=normalize(d),out={};
 for(const key of SHARE_KEYS)out[key]=n[key];
 out.phone=includePhone?phoneNum(n.phone):'';
 // Device-local audio is never included in a link; the selected built-in track is the fallback.
 return out;
}
function shareUrl(d,includePhone=false){
 const bytes=new TextEncoder().encode(JSON.stringify(sharedFields(d,includePhone)));
 const hash=btoa(Array.from(bytes,b=>String.fromCharCode(b)).join('')).replace(/\+/g,'-').replace(/\//g,'_').replace(/=+$/,'');
 if(hash.length>16000)throw Error('too large');
 return location.origin+location.pathname+'#invite=v1.'+hash;
}
function readSharedInvite(raw){
 if(typeof raw!=='string'||raw.length>16000)throw Error('length');
 let obj;
 if(raw.startsWith('v1.')){
  const code=raw.slice(3);if(!/^[A-Za-z0-9_-]+$/.test(code))throw Error('encoding');
  const bytes=Uint8Array.from(atob(code.replace(/-/g,'+').replace(/_/g,'/')),c=>c.charCodeAt(0));
  obj=JSON.parse(new TextDecoder('utf-8',{fatal:true}).decode(bytes));
 }else obj=JSON.parse(decodeURIComponent(raw));
 if(!obj||typeof obj!=='object'||Array.isArray(obj))throw Error('invalid');
 const allowed={};
 for(const key of SHARE_KEYS)if(Object.hasOwn(obj,key)&&['string','boolean'].includes(typeof obj[key]))allowed[key]=obj[key];
 if(typeof allowed.name!=='string'||!allowed.name.trim())throw Error('name');
 return normalize(allowed);
}
async function copyText(value){try{await navigator.clipboard.writeText(value);return true}catch{const t=document.createElement('textarea');t.value=value;($('dialog[open]')||document.body).appendChild(t);t.select();let ok=false;try{ok=document.execCommand('copy')}catch{}t.remove();return ok}}
function showGuest(d,mode='shared',slug=''){state.page='guest';state.draft=d;state.dirty=false;$('.topbar').hidden=true;$('#footer').hidden=true;$('.audit-banner').textContent='Сынақ шақыртуы · жауаптар серверде жиналмайды.';app.innerHTML='<div class="guest-page">'+experienceMarkup(d,musicSource(d),mode,slug)+'</div>';document.title=d.name+' — '+d.type;tick();resetPageScroll()}
function syncHash(){if(location.hash.startsWith('#invite=')){try{showGuest(readSharedInvite(location.hash.slice(8)));return}catch{toast('Шақырту сілтемесі жарамсыз')}}if(state.page==='guest'){state.page='home';$('.topbar').hidden=false;$('.audit-banner').textContent='Сынақ нұсқасы. Нақты тіркелу мен төлем жоқ. Жеке дерек енгізбеңіз.';document.title='Toi Studio — Қуанышты бөліс';render()}}
window.addEventListener('hashchange',syncHash);
document.addEventListener('click',async e=>{
 const el=e.target.closest('button');if(!el)return;
 if(el.id==='close-preview'){$('#preview-dialog').close();return}
 if(el.id==='new-project'){if(state.page==='editor'&&!confirmDiscard())return;newDraft();return}
 if(el.dataset.page){go(el.dataset.page);return}
 if(el.dataset.section){openHomeSection(el.dataset.section);return}
 if(el.dataset.filter){state.filter=el.dataset.filter;updateCatalog();return}
 if(el.dataset.format){state.format=formatOf(el.dataset.format).id;state.filter='Барлығы';state.search='';$('#catalog-search').value='';$$('[data-format]').forEach(b=>{const enabled=b.dataset.format===state.format;b.classList.toggle('active',enabled);b.setAttribute('aria-pressed',String(enabled))});updateCatalog();return}
 if(el.dataset.demo){showTemplateDemo(allTemplates().find(x=>x.id===el.dataset.demo));return}
 if(el.dataset.useTemplate){const t=allTemplates().find(x=>x.id===el.dataset.useTemplate);$('#preview-dialog').close();if(t)newDraft(t);return}
 if(el.dataset.template){const t=allTemplates().find(x=>x.id===el.dataset.template);if(t)newDraft(t);return}
 if(el.dataset.theme){state.draft.theme=el.dataset.theme;$$('.swatch').forEach(x=>{const selected=x.dataset.theme===el.dataset.theme;x.classList.toggle('selected',selected);x.setAttribute('aria-pressed',String(selected))});updatePreview();return}
 if(el.dataset.edit){const d=projects.find(x=>x.id===el.dataset.edit);if(d){state.draft={...d};state.page='editor';state.dirty=false;render();resetPageScroll()}return}
 if(el.dataset.duplicate){const d=projects.find(x=>x.id===el.dataset.duplicate);if(d){state.draft={...d,id:uid(),name:d.name};state.page='editor';state.dirty=true;render();resetPageScroll()}return}
 if(el.dataset.delete){if(confirm('Шақыртуды өшіресіз бе?')){let next=projects.filter(x=>x.id!==el.dataset.delete);try{localStorage.setItem(APP_KEY,JSON.stringify(next));projects=next;render();toast('Шақырту өшірілді')}catch{toast('Өшіру мүмкін болмады')}}return}
 if(el.dataset.inviteAction==='calendar'){const d=(el.closest('#preview-dialog')&&demoDraft)||state.draft;if(d&&Number.isFinite(targetDate(d)))downloadFile('toi.ics',ics(d),'text/calendar;charset=utf-8');return}
 const a=el.dataset.action;
 if(a==='browse'){openHomeSection('catalog');return}
 if(a==='music-library'){showMusicLibrary();return}
 if(a==='start-invitation'){newDraft();return}
 if(a==='reset-catalog'){state.filter='Барлығы';state.search='';$('#catalog-search').value='';updateCatalog();return}
 if(a==='rsvp-preview'){const scroll=$('#live-preview'),form=$('.invite-rsvp',scroll);if(form){scroll.scrollTo({top:scroll.scrollTop+form.getBoundingClientRect().top-scroll.getBoundingClientRect().top-12,behavior:'smooth'})}else toast('Келетінін растау өшірілген');return}
 if(a==='preview'){pauseMusicPreview();demoDraft=null;$('#preview-title').textContent='Қонақтың көрінісі';$('#preview-caption').textContent='Шақырту телефонда осылай ашылады';$('#dialog-content').innerHTML=experienceMarkup(state.draft);$('#preview-dialog').showModal();$('#preview-dialog').scrollTop=0;tick()}
 if(a==='save')saveDraft();
 if(a==='remove-photo'){photoTask++;photoPendingId=null;state.draft.photo='';$('#photo-upload').value='';$('#photo-status').textContent='Файл таңдалмады';updatePreview()}
 if(a==='whatsapp'){window.open('https://wa.me/?text='+encodeURIComponent(makeText(state.draft)),'_blank','noopener,noreferrer')}
 if(a==='copy'){
  // The URL contains event details, so obtain confirmation before creating it.
  if(!confirm('Сынақ сілтемесінде той мәліметтері (соның ішінде енгізілген телефон нөмірі) болады. Фотосурет сілтемеге қосылмайды. Көшіру керек пе?'))return;
  const link=shareUrl(normalize(state.draft));if(await copyText(link))toast('Сынақ сілтемесі көшірілді');else prompt('Сілтемені көшіріңіз:',link)
 }
});
document.addEventListener('input',e=>{
 if(e.target.id==='catalog-search'){state.search=e.target.value;updateCatalog();return}
 const k=e.target.dataset.field;if(!k||!state.draft)return;
 const previousType=state.draft.type;
 if(e.target.type==='checkbox')state.draft[k]=e.target.checked;else state.draft[k]=e.target.value;
 if(k==='music'||k==='musicTrack')syncMusicPreview();
 if(k==='type'){if(!state.draft.message.trim()||state.draft.message===messages[previousType]){state.draft.message=messages[state.draft.type];$('#field-message').value=state.draft.message}$('#field-title').placeholder=state.draft.type}
 updatePreview()
});
const PHOTO_MAX_BYTES=30*1024*1024, PHOTO_DATA_LIMIT=880000, PHOTO_EDGE=2400;
let photoTask=0,photoPendingId=null;
function photoReady(){if(photoPendingId&&photoPendingId===state.draft?.id){toast("Фотосурет өңделуде, сәл күтіңіз.");return false}return true}
async function optimizePhoto(file){
 const isGif=file.type==='image/gif'||/\.gif$/i.test(file.name);
 if(isGif&&file.size<630000){
  return await new Promise((resolve,reject)=>{const reader=new FileReader();reader.onload=()=>resolve(validPhoto(reader.result));reader.onerror=reject;reader.readAsDataURL(file)});
 }
 const url=URL.createObjectURL(file);
 try{
  const img=new Image();img.src=url;await img.decode();
  if(!img.naturalWidth||!img.naturalHeight||img.naturalWidth*img.naturalHeight>100000000)throw Error('resolution');
  const initial=Math.min(1,PHOTO_EDGE/Math.max(img.naturalWidth,img.naturalHeight));
  const canvas=document.createElement('canvas'),ctx=canvas.getContext('2d',{alpha:false});
  if(!ctx)throw Error('canvas');
  for(const factor of [1,.85,.7,.55]){
   canvas.width=Math.max(1,Math.round(img.naturalWidth*initial*factor));canvas.height=Math.max(1,Math.round(img.naturalHeight*initial*factor));
   ctx.fillStyle='#ffffff';ctx.fillRect(0,0,canvas.width,canvas.height);ctx.imageSmoothingQuality='high';ctx.drawImage(img,0,0,canvas.width,canvas.height);
   for(const q of [.92,.86,.8,.74,.68,.6]){
    let encoded=canvas.toDataURL('image/webp',q);
    if(!encoded.startsWith('data:image/webp;'))encoded=canvas.toDataURL('image/jpeg',q);
    if(encoded.length<=PHOTO_DATA_LIMIT&&validPhoto(encoded))return encoded;
   }
  }
  throw Error('size');
 }finally{URL.revokeObjectURL(url)}
}
document.addEventListener('change',async e=>{
 if(e.target.id==='catalog-category'){state.filter=e.target.value;updateCatalog();return}
 if(e.target.id!=='photo-upload')return;
 const f=e.target.files?.[0];if(!f)return;
 const status=$('#photo-status'),id=state.draft?.id,job=++photoTask;
 if(f.size>PHOTO_MAX_BYTES||!(/^image\/(png|jpeg|webp|gif)$/.test(f.type)||(!f.type&&/\.(png|jpe?g|webp|gif)$/i.test(f.name)))){photoPendingId=null;status.textContent='PNG, JPEG, WebP немесе GIF форматында, 30 МБ-қа дейінгі файл таңдаңыз.';e.target.value='';return}
 photoPendingId=id;status.textContent='Фотосурет өңделуде…';
 try{
  const photo=await optimizePhoto(f);
  if(job!==photoTask||state.page!=='editor'||id!==state.draft?.id)return;
  if(!photo||photo.length>PHOTO_DATA_LIMIT)throw Error('size');
  state.draft.photo=photo;
  status.textContent='Фотосурет қосылды · '+(f.size/1048576).toFixed(1)+' МБ түпнұсқа'+((f.type==='image/gif'||/\.gif$/i.test(f.name))&&!photo.startsWith('data:image/gif;')?' (статикалық суретке айналды)':'');
  updatePreview();
 }catch(err){if(job===photoTask&&state.page==='editor'&&id===state.draft?.id){status.textContent='Фотосуретті өңдеу мүмкін болмады. Басқа суретті байқап көріңіз.';e.target.value=''}}finally{if(job===photoTask)photoPendingId=null}
});
document.addEventListener('submit',e=>{
 if(e.target.matches('[data-preview-rsvp]')){e.preventDefault();const result=e.target.querySelector('.rsvp-error');if(result)result.textContent='Сынақ сәтті! Нақты жауап жарияланған шақырту арқылы ғана тіркеледі.';return}
 if(!e.target.matches('[data-rsvp]'))return;e.preventDefault();const d=state.draft,p=phoneNum(d.phone);if(!p)return;const f=new FormData(e.target);const text='Сәлеметсіз бе! '+(d.title||d.type)+' шақыртуына жауап:\nЕсімім: '+f.get('guest')+'\nЖауабым: '+f.get('answer')+'\nАдам саны: '+(f.get('answer')==='Келе алмаймын'?'0':f.get('count'));window.open('https://wa.me/'+p+'?text='+encodeURIComponent(text),'_blank','noopener,noreferrer')
});
window.addEventListener('beforeunload',e=>{if(state.dirty){e.preventDefault();e.returnValue=''}});
if(location.pathname.startsWith('/i/')){document.querySelector('.topbar').hidden=true;document.querySelector('#footer').hidden=true;app.innerHTML='<div class="empty">Шақырту жүктелуде…</div>'}else{syncHash();if(state.page!=='guest')render();}
