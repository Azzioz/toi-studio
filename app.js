'use strict';
const APP_KEY='toi.audit.demo.projects.v1';
const MUSIC_AVAILABLE=true;
const MUSIC_TRACKS=Object.freeze([{"id":"original","label":"Қазақы әуен","description":"Домбыра мен қобыз","file":"toi-melody.mp3"},{"id":"wedding","label":"Ақ неке","description":"Үйлену тойына арналған нәзік әуен","file":"music-wedding.mp3"},{"id":"bride","label":"Ақ босаға","description":"Қыз ұзатуға арналған лирикалық әуен","file":"music-bride.mp3"},{"id":"cradle","label":"Бесік әлдиі","description":"Бесік тойға арналған жұмсақ әуен","file":"music-cradle.mp3"},{"id":"kuy","label":"Шаттық күйі","description":"Мерекелік ұлттық әуен","file":"music-kuy.mp3"},{"id":"anniversary","label":"Алтын мерейтой","description":"Салтанатты әуен","file":"music-anniversary.mp3"},{"id":"ethno","label":"Заманауи этно","description":"Ұлттық және заманауи үн","file":"music-ethno.mp3"},{"id":"family","label":"Ақ дастарқан","description":"Құдалық пен отбасы тойына","file":"music-family.mp3"},{"id":"firststeps","label":"Алғашқы қадам","description":"Тұсаукесерге арналған көңілді әуен","file":"music-firststeps.mp3"},{"id":"steppe","label":"Дала тынысы","description":"Баяу, кең тынысты әуен","file":"music-steppe.mp3"}]);
const musicTrackOf=id=>MUSIC_TRACKS.find(t=>t.id===id)||MUSIC_TRACKS[0];
const musicSource=d=>musicTrackOf(d.musicTrack).file;
const effects=[{id:'none',label:'Анимациясыз'},{id:'envelope',label:'3D хатқалта'},{id:'curtain',label:'Салтанатты перде'},{id:'bloom',label:'Гүлдің ашылуы'},{id:'starlight',label:'Жұлдызды аспан'}];
const effectOf=id=>effects.find(e=>e.id===id)||effects[0];
const categories=['Барлығы','Үйлену тойы','Қыз ұзату','Сүндет той','Бесік той','Тұсаукесер','Мерейтой','Туған күн','Құдалық','Шілдехана','Неке қию','Беташар','Үй той','Бітіру кеші','Басқа той'];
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
 {id:'p-sultan',title:'Хан сарайы',type:'Үйлену тойы',theme:'sultan',effect:'curtain',premium:true,name:'Алихан & Айым',desc:'Салтанатты алтын өрнек'},
 {id:'p-satin',title:'Ақ жібек',type:'Неке қию',theme:'satin',effect:'envelope',premium:true,name:'Данияр & Айша',desc:'3D хатқалта'},
 {id:'p-silk',title:'Аққу арманы',type:'Қыз ұзату',theme:'silk',effect:'bloom',premium:true,name:'Аружан',desc:'Нәзік гүл анимациясы'},
 {id:'p-moon',title:'Жұлдызды түн',type:'Мерейтой',theme:'moon',effect:'starlight',premium:true,name:'Ерлан · 50 жас',desc:'Жұлдызды салтанат'},
 {id:'p-jade',title:'Ұлы дала',type:'Құдалық',theme:'jade',effect:'envelope',premium:true,name:'Екі әулеттің қуанышы',desc:'Қазақы зерлі өрнек'},
 {id:'p-orchid',title:'Асқақ арман',type:'Туған күн',theme:'orchid',effect:'starlight',premium:true,name:'Аяла · 18 жас',desc:'Кристалл мен жұлдыз'},
 {id:'p-oasis',title:'Күн нұры',type:'Тұсаукесер',theme:'oasis',effect:'bloom',premium:true,name:'Әмір',desc:'Жылы шуақ'},
 {id:'p-pearl',title:'Інжу бесік',type:'Бесік той',theme:'pearl',effect:'envelope',premium:true,name:'Айлин',desc:'Күміс пен жібек'},

 {id:'altyn',title:'Алтын дәстүр',type:'Үйлену тойы',theme:'ivory',name:'Алихан & Айым',desc:'Ұлттық • Классикалық'},
 {id:'rose',title:'Нәзік махаббат',type:'Қыз ұзату',theme:'rose',name:'Аружан',desc:'Гүлді • Романтикалық'},
 {id:'emerald',title:'Асыл мұра',type:'Үйлену тойы',theme:'forest',name:'Данияр & Айша',desc:'Ұлттық • Салтанатты'},
 {id:'sky',title:'Кішкентай батыр',type:'Сүндет той',theme:'sky',name:'Әли',desc:'Балаларға • Жарқын'},
 {id:'cradle',title:'Бесік жыры',type:'Бесік той',theme:'peach',name:'Айлин',desc:'Жылы • Нәзік'},
 {id:'step',title:'Алғашқы қадам',type:'Тұсаукесер',theme:'teal',name:'Әмір',desc:'Табиғи • Жайдары'},
 {id:'golden',title:'Алтын мерейтой',type:'Мерейтой',theme:'noir',name:'Ерлан · 50 жас',desc:'Элегантты • Салтанатты'},
 {id:'lavender',title:'Менің күнім',type:'Туған күн',theme:'lilac',name:'Аяла · 18 жас',desc:'Заманауи • Жеңіл'},
 {id:'garden',title:'Көктемгі бақ',type:'Басқа той',theme:'teal',name:'Отбасылық қуаныш',desc:'Әмбебап • Минимализм'},
 {id:'ivory-2',title:'Ақ тілек',type:'Қыз ұзату',theme:'ivory',name:'Назерке',desc:'Қазақы • Мінсіз'},
 {id:'night',title:'Салтанатты кеш',type:'Басқа той',theme:'noir',name:'Қуанышты кеш',desc:'Заманауи • Премиум'},
 {id:'birthday',title:'Шуақты мереке',type:'Туған күн',theme:'peach',name:'Әмина · 1 жас',desc:'Жылы • Ойнақы'},
 {id:'qudalyk',title:'Құдаларға ақ тілек',type:'Құдалық',theme:'forest',name:'Екі әулеттің қуанышы',desc:'Ұлттық • Салтанатты'},
 {id:'shilde',title:'Шаттық сәбиі',type:'Шілдехана',theme:'sky',name:'Нұрәли',desc:'Балаларға • Нәзік'},
 {id:'neke',title:'Мәңгілік серт',type:'Неке қию',theme:'ivory',name:'Жас жұбайлар',desc:'Классикалық • Нәзік'},
 {id:'betashar',title:'Ақ келін',type:'Беташар',theme:'rose',name:'Айнұр',desc:'Қазақы • Романтикалық'},
 {id:'ui',title:'Жаңа шаңырақ',type:'Үй той',theme:'teal',name:'Қоныс той',desc:'Табиғи • Жылы'},
 {id:'grad',title:'Жаңа белес',type:'Бітіру кеші',theme:'noir',name:'2027 түлектері',desc:'Заманауи • Салтанатты'}
];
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
 const out={id:typeof x.id==='string'?x.id.slice(0,100):uid(),type:categories.slice(1).includes(x.type)?x.type:'Басқа той',theme:themeOf(x.theme).id};
 for(const [key,limit] of Object.entries({name:100,title:90,hosts:150,venue:150,address:250,message:1200,phone:22,date:10,time:5,updated:30}))out[key]=String(x[key]??'').slice(0,limit);
 out.date=/^\d{4}-\d\d-\d\d$/.test(out.date)?out.date:'';
 out.time=/^\d\d:\d\d$/.test(out.time)?out.time:'';
 out.countdown=x.countdown!==false;out.rsvp=x.rsvp!==false;out.calendar=x.calendar!==false;out.map=x.map!==false;
 out.photo=validPhoto(x.photo);out.effect=effectOf(x.effect).id;out.music=MUSIC_AVAILABLE&&x.music===true;out.musicTrack=musicTrackOf(x.musicTrack).id;return out;
}
function getProjects(){try{const x=JSON.parse(localStorage.getItem(APP_KEY)||'[]');return Array.isArray(x)?x.map(normalize):[]}catch{return []}}
let projects=getProjects(),state={page:'home',filter:'Барлығы',search:'',draft:null,dirty:false};
const app=$('#app');let toastTimer;
function toast(s){$('#toast').textContent=s;$('#toast').classList.add('show');clearTimeout(toastTimer);toastTimer=setTimeout(()=>$('#toast').classList.remove('show'),3000)}
function nav(){ $$('[data-page].navlink').forEach(e=>e.classList.toggle('active',e.dataset.page===state.page));$('#project-count').textContent=projects.length?'· '+projects.length:''}
function confirmDiscard(){return !state.dirty||confirm('Сақталмаған өзгерістер бар. Шығасыз ба?')}
function go(page){if(state.page==='editor' && !confirmDiscard())return;state.page=page;state.dirty=false;render();window.scrollTo({top:0,behavior:'instant'})}
function render(){nav();$('#footer').hidden=state.page==='guest';if(state.page==='home')renderHome();else if(state.page==='projects')renderProjects();else if(state.page==='editor')renderEditor()}
function art(d,mini=false){
 const t=themeOf(d.theme);
 return '<div class="template-art theme-'+t.id+(t.premium?' premium-art':'')+'"><div class="template-card"><span class="sample-type">'+esc(d.type)+'</span><span class="sample-name">'+esc(d.name||'Қуанышты күн')+'</span><span class="sample-date">'+esc(d.date?dateLabel(d.date,true):'12 · 06 · 2027')+'</span></div></div>';
}
function catalogItems(){
 const q=String(state.search||'').trim().toLocaleLowerCase('kk');
 return templates.filter(t=>(state.filter==='Барлығы'||(state.filter==='Премиум'?t.premium:t.type===state.filter))&&(!q||[t.title,t.type,t.desc,themeOf(t.theme).label].join(' ').toLocaleLowerCase('kk').includes(q)));
}
function catalogCards(items){
 return items.length?items.map(t=>'<article class="template '+(t.premium?'premium-template':'')+'">'+(t.premium?'<span class="premium-tag">Премиум</span>':'')+'<button class="card-preview" data-demo="'+t.id+'" aria-label="'+esc(t.title)+' үлгісін көру">'+art(t)+'<span class="preview-pill">Көру</span></button><div class="template-meta"><div><small class="template-kind">'+esc(t.type)+'</small><h3>'+esc(t.title)+'</h3><small class="template-desc">'+esc(t.desc)+'</small></div><button data-template="'+t.id+'">Таңдау</button></div></article>').join(''):'<div class="catalog-empty"><h3>Үлгі табылмады</h3><p>Басқа сөзді немесе той түрін таңдап көріңіз.</p><button class="secondary" data-action="reset-catalog">Барлық үлгілерді көру</button></div>';
}
function updateCatalog(){
 const items=catalogItems(),grid=$('#template-grid'),count=$('#catalog-count');
 if(grid)grid.innerHTML=catalogCards(items);if(count)count.textContent=items.length+' үлгі';
 $$('.filter[data-filter]').forEach(b=>{const active=b.dataset.filter===state.filter;b.classList.toggle('active',active);b.setAttribute('aria-pressed',String(active))});
 const category=$('#catalog-category');if(category)category.value=state.filter;
}
function renderHome(){
 const items=catalogItems();
 app.innerHTML=`<div class="wrap studio-home">
 <section class="studio-hero pro-hero">
  <img class="pro-hero-image" src="wedding-editorial.webp" alt="Қазақы киім киген жас жұбайлардың той көрінісі" fetchpriority="high" width="1440" height="960">
  <div class="hero-copy"><h1>Тойыңызға лайық<br><i>ерекше шақырту</i></h1><p>Қазақы дәстүрмен безендірілген онлайн шақырту жасаңыз. Бір сілтеме арқылы қуанышыңызды жақындарыңызбен бөлісіңіз.</p><div class="hero-actions"><button class="primary studio-cta" data-action="browse">Шақырту жасау</button><button class="hero-demo" data-demo="p-jade">Дайын үлгіні көру</button></div><div class="hero-note">Ұлттық әуен · Қонақтардың жауабы · 2GIS</div></div>
 </section>
 <section id="catalog" class="studio-catalog"><div class="catalog-heading"><div><h2>Тойыңызға сай дизайн таңдаңыз</h2><p>Қазақы өрнек пен заманауи талғам үйлескен топтама.</p></div><span id="catalog-count" aria-live="polite">${items.length} үлгі</span></div>
 <div class="catalog-controls"><div class="filters" role="group" aria-label="Дизайндарды сүзу">${['Барлығы','Үйлену тойы','Қыз ұзату','Бесік той','Мерейтой','Премиум'].map(c=>'<button class="filter '+(c===state.filter?'active':'')+'" data-filter="'+esc(c)+'" aria-pressed="'+(c===state.filter)+'">'+esc(c)+'</button>').join('')}</div><div class="catalog-inputs"><label class="catalog-search"><span aria-hidden="true">⌕</span><span class="sr-only">Үлгі іздеу</span><input id="catalog-search" type="search" value="${esc(state.search||'')}" placeholder="Іздеу"></label><label class="catalog-choice"><span class="sr-only">Той түрі</span><select id="catalog-category">${['Барлығы','Премиум',...categories.slice(1)].map(c=>'<option '+(c===state.filter?'selected':'')+'>'+esc(c)+'</option>').join('')}</select></label></div></div>
 <div id="template-grid" class="template-grid">${catalogCards(items)}</div></section>
 <section class="studio-how pro-how"><div class="how-visual"><img src="hero.webp" alt="Шақыртуға арналған сәнді қағаз және конверттер" loading="lazy"></div><div class="how-copy"><h2>Шақырту жасау оңай</h2><div class="studio-steps"><div><h3>Дизайнды таңдаңыз</h3><p>Дайын үлгілерді қарап, көңіліңізден шыққанын ашыңыз.</p></div><div><h3>Той туралы мәлімет жазыңыз</h3><p>Есімдерді, күнін, мекенжайды, фотосуретті және мәтінді өзгертіңіз.</p></div><div><h3>Қонақтарыңызға жіберіңіз</h3><p>Шақыртуды жариялап, WhatsApp арқылы сілтемесін жіберіңіз. Қонақтардың жауаптары жеке кабинетте көрінеді.</p></div></div><button class="primary" data-action="browse">Үлгілерді қарау</button></div></section>
 <section class="studio-faq"><h2>Жиі қойылатын сұрақтар</h2><div><details><summary>Телефоннан шақырту жасай аламын ба?</summary><p>Иә. Үлгіні ашып, мәліметтеріңізді телефоннан өзгертіңіз. Қалай көрінетінін бірден тексеруге болады.</p></details><details><summary>Қонақтар шақыртуды қалай алады?</summary><p>Шақыртуды жариялап, дайын сілтемені WhatsApp арқылы жібересіз. Қонақтарға тіркелу қажет емес.</p></details><details><summary>Кім келетінін қалай білемін?</summary><p>Келетінін растау мүмкіндігін қоссаңыз, жарияланған шақыртудағы жауаптар жеке кабинетіңізде жиналады.</p></details><details><summary>Үлгіні алдын ала тексеруге бола ма?</summary><p>Иә. Әр үлгінің «Көру» батырмасы арқылы анимациясын және шақырту құрылымын сынай аласыз.</p></details></div></section>
 </div>`;
}
let demoDraft=null;
function showTemplateDemo(t){
 if(!t)return;
 demoDraft=normalize({...t,title:'',id:'demo-'+t.id,date:'2027-06-12',time:'18:00',venue:'Салтанат залы',address:'Ақтау, Қазақстан',message:messages[t.type],hosts:'',phone:'',countdown:true,rsvp:true,calendar:true,map:true,effect:t.effect||'none',music:true});
 const dialog=$('#preview-dialog');$('#preview-title').textContent=t.title;$('#preview-caption').textContent='Сынақ үлгісі · нақты жауаптар сақталмайды';
 $('#dialog-content').innerHTML=experienceMarkup(demoDraft)+'<div class="demo-footer"><button class="primary" data-use-template="'+t.id+'">Осы дизайнды таңдау</button></div>';
 dialog.showModal();dialog.scrollTop=0;tick();
}
function newDraft(t=templates[0]){
 const d=normalize({id:uid(),type:t.type,theme:t.theme,name:t.name,date:'2027-06-12',time:'18:00',venue:'',address:'',message:messages[t.type],hosts:'',phone:'',countdown:true,rsvp:true,calendar:true,map:true,effect:t.effect||'none',music:true});
 state.draft=d;state.page='editor';state.dirty=true;render();window.scrollTo(0,0);
}
function fmtDate(date){const d=new Date(date+'T12:00:00+05:00');return isNaN(d)?null:d}
function dateLabel(date,short=false){const d=fmtDate(date);if(!d)return 'Күні анықталуда';if(short)return date.split('-').reverse().join(' · ');const months=['қаңтар','ақпан','наурыз','сәуір','мамыр','маусым','шілде','тамыз','қыркүйек','қазан','қараша','желтоқсан'];const [y,m,day]=date.split('-');return Number(day)+' '+months[Number(m)-1]+', '+y}
function targetDate(d){return d.date&&d.time?new Date(d.date+'T'+d.time+':00+05:00').getTime():NaN}
function phoneNum(p){let n=p.replace(/\D/g,'');if(n.length===11&&n[0]==='8')n='7'+n.slice(1);return /^[1-9]\d{9,14}$/.test(n)?n:''}
function rsvpMarkup(d,mode='preview',slug=''){
 if(!d.rsvp)return '';
 const p=phoneNum(d.phone||''),isPublic=mode==='public'&&/^[a-f0-9]{32}$/.test(slug);
 const hasLink=/^[a-f0-9]{32}$/.test(slug);
 if(mode==='preview'||isPublic){
  const attr=isPublic?'data-cloud-rsvp="'+slug+'"':'data-preview-rsvp';
  return '<form class="invite-rsvp" '+attr+'><h3>Келесіз бе?</h3><label><span class="sr-only">Есіміңіз</span><input name="guest" required maxlength="80" placeholder="Есіміңіз"></label><label><span class="sr-only">Қатысу жауабы</span><select name="answer"><option value="yes">Келемін</option><option value="no">Келе алмаймын</option><option value="maybe">Әлі белгісіз</option></select></label><label><span class="sr-only">Қонақ саны</span><select name="guests">'+Array.from({length:10},(_,i)=>'<option value="'+(i+1)+'">'+(i+1)+' адам</option>').join('')+'</select></label>'+(isPublic?'<div class="sr-only" aria-hidden="true"><label>Бос қалдырыңыз<input name="trap" tabindex="-1" autocomplete="off"></label></div>':'')+'<button class="invite-button" type="submit">Жауап жіберу</button><small>'+(isPublic?'Жауабыңыз (есім, қатысу және адам саны) тек шақырту иесіне көрінеді.':'Сынақ көрінісі. Нақты жауаптар жарияланған сілтеме арқылы жеке кабинетке түседі.')+'</small><small class="rsvp-error" role="status"></small></form>'+(isPublic&&p?'<a class="invite-button outline" target="_blank" rel="noopener noreferrer" href="https://wa.me/'+p+'">Той иесіне WhatsApp жазу</a>':'')
 }
 if(mode==='export'&&hasLink){
  return '<section class="invite-rsvp"><h3>Келесіз бе?</h3><a class="invite-button" href="'+esc(location.origin+'/i/'+slug)+'" target="_blank" rel="noopener noreferrer">Қатысуымды растау</a><small>Жауап онлайн шақырту арқылы той иесінің кабинетіне түседі.</small></section>'
 }
 if(p)return '<form class="invite-rsvp" data-rsvp><h3>Келесіз бе?</h3><label><span class="sr-only">Есіміңіз</span><input name="guest" required maxlength="80" placeholder="Есіміңіз"></label><label><span class="sr-only">Қатысу жауабы</span><select name="answer"><option>Келемін</option><option>Келе алмаймын</option><option>Әлі белгісіз</option></select></label><label><span class="sr-only">Қонақ саны</span><select name="count">'+Array.from({length:10},(_,i)=>'<option value="'+(i+1)+'">'+(i+1)+' адам</option>').join('')+'</select></label><button class="invite-button" type="submit">WhatsApp арқылы жауап беру</button><small>Жауап той иесіне WhatsApp арқылы жіберіледі.</small></form>';
 return mode==='export'?'<section class="invite-rsvp"><h3>Келесіз бе?</h3><small>Жауап беру үшін той иесінен онлайн шақырту сілтемесін сұраңыз.</small></section>':'';
}
function inviteMarkup(d,mode='preview',slug=''){
 const t=themeOf(d.theme),p=phoneNum(d.phone),when=targetDate(d),location=[d.venue,d.address].filter(Boolean).join(', ');
 return '<article class="invitation theme-'+t.id+(t.premium?' premium-invitation':'')+'"><header class="invite-cover"><span class="ornament national-crest" aria-hidden="true"><i></i><i></i><b></b></span><div class="invite-type">'+esc(d.title||d.type)+'</div><h1>'+esc(d.name||'Той иелері')+'</h1><div class="cover-date">'+esc(dateLabel(d.date))+'</div></header><div class="invite-main">'+(d.photo?'<img class="invite-photo" src="'+d.photo+'" alt="Той иелерінің фотосуреті">':'')+'<div class="invite-divider"></div><p class="invite-message">'+esc(d.message||'Сізді қуанышымыздың қадірлі қонағы болуға шақырамыз!')+'</p><div class="invite-date">'+esc(dateLabel(d.date))+'</div><div class="invite-time">'+esc(d.time||'')+'</div>'+(d.countdown&&Number.isFinite(when)?'<div class="countdown" data-target="'+when+'"><div><b data-count="d">00</b><small>күн</small></div><div><b data-count="h">00</b><small>сағат</small></div><div><b data-count="m">00</b><small>минут</small></div><div><b data-count="s">00</b><small>секунд</small></div></div>':'')+(location?'<div class="invite-divider"></div><p class="invite-venue">'+esc(d.venue)+'</p><p class="invite-address">'+esc(d.address)+'</p>':'')+'<div class="invite-buttons">'+(d.map&&location?'<a class="invite-button outline" target="_blank" rel="noopener noreferrer" href="https://2gis.kz/search/'+encodeURIComponent(location)+'">2GIS арқылы мекенжайды ашу</a>':'')+(d.calendar&&Number.isFinite(when)?'<button class="invite-button outline" data-invite-action="calendar">Күнтізбеге қосу</button>':'')+'</div>'+(d.hosts?'<p class="invite-host"><b>Той иелері</b><br>'+esc(d.hosts)+'</p>':'')+rsvpMarkup(d,mode,slug)+'<div class="invite-credit">TOI.STUDIO · АҚ ТІЛЕКПЕН</div></div></article>'
}
function experienceMarkup(d,audioSource=musicSource(d),mode='preview',slug=''){
 const t=themeOf(d.theme),effect=effectOf(d.effect).id,music=MUSIC_AVAILABLE&&d.music===true&&audioSource;
 if(effect==='none'&&!music)return inviteMarkup(d,mode,slug);
 const opening=effect==='none'?'':'<section class="experience-opening" aria-label="Шақырту конверті"><div class="opening-decor" aria-hidden="true"><span>✧</span><span>✦</span><span>✧</span><span>✦</span><span>✧</span></div><div class="opening-copy"><span class="opening-mark national-crest" aria-hidden="true"><i></i><i></i><b></b></span><p>'+esc(d.title||d.type)+'</p><h2>'+esc(d.name||'Қуанышты күн')+'</h2></div><div class="envelope-stage" aria-hidden="true"><div class="envelope3d"><div class="envelope-back"></div><div class="envelope-letter"><div class="letter-line"></div><b>'+t.mark+'</b><span>Шақырту</span><div class="letter-line"></div></div><div class="envelope-fold"></div><div class="envelope-flap"></div><div class="wax-seal">'+t.mark+'</div></div></div><div class="curtain-panel curtain-left"></div><div class="curtain-panel curtain-right"></div><button class="experience-open" type="button" data-experience-open>Шақыртуды ашу</button><div class="opening-foot">Ақ тілекпен</div></section>';
 const player=music?'<div class="music-control"><audio preload="none" loop src="'+esc(audioSource)+'"></audio><button type="button" data-music-toggle aria-pressed="false" title="'+esc(musicTrackOf(d.musicTrack).label)+'">♪ Қазақы әуенді қосу</button><span role="status" class="music-status"></span></div>':'';
 return '<div class="experience theme-'+t.id+' effect-'+effect+(effect!=='none'?' is-closed':'')+'">'+opening+'<div class="experience-content" '+(effect!=='none'?'hidden':'')+'>'+player+inviteMarkup(d,mode,slug)+'</div></div>'
}
function experienceHandler(e){
 const open=e.target.closest('[data-experience-open]');
 if(open){
  const experience=open.closest('.experience');if(!experience||experience.classList.contains('is-opening'))return;
  open.disabled=true;experience.classList.add('is-opening');
  const reduce=window.matchMedia&&window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  setTimeout(()=>{if(!experience.isConnected)return;experience.querySelector('.experience-opening').hidden=true;experience.querySelector('.experience-content').hidden=false;experience.classList.remove('is-closed','is-opening');experience.classList.add('revealed');const heading=experience.querySelector('.invitation h1');if(heading){heading.setAttribute('tabindex','-1');heading.focus({preventScroll:true})}},reduce?0:780);
 }
 const toggle=e.target.closest('[data-music-toggle]');
 if(toggle){
  const box=toggle.closest('.music-control'),audio=box?.querySelector('audio'),status=box?.querySelector('.music-status');if(!audio)return;
  if(audio.paused){audio.play().then(()=>{toggle.textContent='♪ Әуенді тоқтату';toggle.setAttribute('aria-pressed','true');if(status)status.textContent=''}).catch(()=>{if(status)status.textContent='Әуенді қосу мүмкін болмады.'})}
  else{audio.pause();toggle.textContent='♪ Қазақы әуенді қосу';toggle.setAttribute('aria-pressed','false')}
 }
}
document.addEventListener('click',experienceHandler);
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
 const d=state.draft,track=musicTrackOf(d.musicTrack),panel=$('#music-track-panel'),player=$('#music-preview');
 if(!panel||!player)return;
 panel.hidden=!d.music;
 if(!d.music)player.pause();
 if(player.getAttribute('src')!==track.file){player.pause();player.setAttribute('src',track.file);player.load()}
 $('#music-description').textContent=track.description;
}
function pauseMusicPreview(){$('#music-preview')?.pause()}
document.addEventListener('play',e=>{if(e.target instanceof HTMLMediaElement){document.querySelectorAll('audio').forEach(a=>{if(a!==e.target)a.pause()})}},true);
function renderEditor(){
 const d=state.draft;
 app.innerHTML='<div class="wrap"><div class="editor-top"><div class="editor-title"><button class="back" data-page="home">‹ Дизайндар топтамасы</button><h1 class="page-title">Шақырту редакторы</h1><span class="subtle">Мәліметтерді өзгерткенде шақырту бірден жаңарады.</span></div><div class="editor-actions"><button class="secondary" data-action="preview">Алдын ала көру</button><button class="primary" data-action="save">Сақтау</button></div></div><div class="editor-grid"><section class="form-panel"><div class="panel-header"><h3>Той мәліметтері</h3><span id="save-status" class="status">'+(state.dirty?'Өзгерістер сақталмаған':'Сақталған')+'</span></div><div class="field-body"><div class="fields"><div class="field"><label for="field-type">Той түрі</label><select id="field-type" data-field="type">'+categories.slice(1).map(c=>'<option '+(d.type===c?'selected':'')+'>'+esc(c)+'</option>').join('')+'</select></div>'+field('Шақырту тақырыбы (қосымша)','title',d.type)+field('Есімі / есімдері','name','Мысалы: Алихан & Айым','text',true)+field('Той күні','date','','date')+field('Басталу уақыты','time','','time')+field('Мейрамхана / орын','venue','Мысалы: Ақтау, мейрамхана','text',true)+field('Мекенжай','address','Қала, көше, ғимарат','text',true)+field('Той иелері','hosts','Мысалы: Ата-аналарыңыз','text',true)+'<div class="field full"><label for="field-message">Шақырту мәтіні</label><textarea id="field-message" data-field="message" maxlength="1200">'+esc(d.message)+'</textarea></div><div class="field full"><label for="field-phone">WhatsApp нөмірі</label><input id="field-phone" data-field="phone" type="tel" placeholder="+7 700 000 00 00" maxlength="22" value="'+esc(d.phone)+'"><small id="phone-hint">WhatsApp нөмірі міндетті емес. Жарияланған шақыртудағы жауаптар жеке кабинетке түседі.</small></div></div><h3 class="fieldset-title">Дизайн стилі</h3><div class="swatches" aria-label="Дизайн түстері">'+themes.map(t=>'<button class="swatch theme-'+t.id+' '+(t.id===d.theme?'selected':'')+'" data-theme="'+t.id+'" title="'+t.label+'" aria-label="'+t.label+'" aria-pressed="'+(t.id===d.theme)+'">'+t.mark+'</button>').join('')+'</div><h3 class="fieldset-title">Шақыртудың ашылуы</h3><div class="field"><label for="field-effect">Анимация</label><select id="field-effect" data-field="effect">'+effects.map(x=>'<option value="'+x.id+'" '+(d.effect===x.id?'selected':'')+'>'+x.label+'</option>').join('')+'</select><small>Толық анимацияны «Алдын ала көру» батырмасынан байқаңыз.</small></div>'+(MUSIC_AVAILABLE?renderMusicOptions(d):'')+'<h3 class="fieldset-title">Фотосурет</h3><div class="field"><label for="photo-upload">Өз суретіңізді қосыңыз (міндетті емес)</label><div class="upload-row photo-upload-row"><input id="photo-upload" class="sr-only" type="file" accept="image/png,image/jpeg,image/webp,image/gif"><label class="file-picker" for="photo-upload">Фотосурет таңдау</label><button class="ghost" data-action="remove-photo">Өшіру</button></div><small>PNG, JPEG, WebP, GIF · 30 МБ дейін. Сурет 2400 пиксельге дейін экранға лайықталады.</small><small id="photo-status" role="status">'+(d.photo?'Фотосурет қосылды':'Файл таңдалмады')+'</small></div><h3 class="fieldset-title">Қонақтарға арналған мүмкіндіктер</h3><div class="options">'+check('countdown','Кері санау')+check('map','2GIS мекенжайы')+check('calendar','Күнтізбеге қосу')+check('rsvp','Келетінін растау')+'</div><h3 class="fieldset-title">Шақыртуды жіберу</h3><div class="editor-actions" style="width:100%"><button class="primary whatsapp-share" data-biz="share-whatsapp">WhatsApp арқылы бөлісу</button><button class="secondary" data-action="copy">Сынақ сілтемесі</button></div><div class="notice">Бұл — жеке тест нұсқасы. Шақыртулар осы браузерде сақталады. Шақырту жобасы жарияланғанға дейін тек сізге қолжетімді.</div></div></section><aside class="preview-panel"><div class="preview-label"><strong>Тікелей көрініс</strong><button class="preview-jump" data-action="rsvp-preview" '+(d.rsvp?'':'hidden')+'>Растау формасын көру</button></div><div class="phone-frame"><div class="phone-top"></div><div class="phone-scroll" id="live-preview">'+inviteMarkup(d)+'</div></div></aside></div></div>';
 tick();phoneHint();
}
function phoneHint(){const e=$('#phone-hint');if(e){const p=state.draft.phone;e.textContent=p&&!phoneNum(p)?'Нөмірді халықаралық форматта енгізіңіз: +7 700 000 00 00.':'WhatsApp нөмірі міндетті емес. Жарияланған шақыртудағы жауаптар жеке кабинетке түседі.';e.style.color=p&&!phoneNum(p)?'#9e3b36':''}}
function updatePreview(){state.dirty=true;const jump=$('[data-action="rsvp-preview"]');if(jump)jump.hidden=!state.draft.rsvp;const s=$('#save-status');if(s){s.textContent='Өзгерістер сақталмаған';s.classList.remove('saved')}const live=$('#live-preview');if(live){const top=live.scrollTop;live.innerHTML=inviteMarkup(state.draft);live.scrollTop=top;tick()}phoneHint()}
function saveDraft(){
 if(!photoReady())return false;
 let d=normalize(state.draft);if(!d.name.trim()){toast('Той иесінің есімін енгізіңіз.');$('#field-name')?.focus();return false}if(d.phone&&!phoneNum(d.phone)){toast('WhatsApp нөмірінің форматын тексеріңіз.');$('#field-phone')?.focus();return false}
 d.updated=new Date().toISOString();const next=projects.filter(p=>p.id!==d.id);next.unshift(d);
 try{localStorage.setItem(APP_KEY,JSON.stringify(next))}catch{toast('Сақтау мүмкін болмады. Үлкен фотосуретті өшіріп көріңіз.');return false}
 projects=next;state.draft=d;state.dirty=false;const status=$('#save-status');if(status){status.textContent='Сақталды';status.classList.add('saved')}nav();toast('Шақырту сақталды');return true;
}
function renderProjects(){
 app.innerHTML='<div class="wrap"><div class="section-head" style="margin-top:10px"><div><h1 class="page-title">Шақыртуларым</h1><p>Осы құрылғыда сақталған шақыртулар</p></div><button class="primary" data-page="home">＋ Жаңа</button></div>'+(projects.length?'<div class="projects-grid">'+projects.map(d=>'<article class="project-card">'+art(d,true)+'<div class="project-details"><h3>'+esc(d.name)+'</h3><p>'+esc(d.type)+' · '+esc(dateLabel(d.date))+'</p><div class="project-actions"><button class="primary" data-edit="'+esc(d.id)+'">Өзгерту</button><button class="secondary" data-duplicate="'+esc(d.id)+'">Көшіру</button><button class="danger" data-delete="'+esc(d.id)+'">Өшіру</button></div></div></article>').join('')+'</div>':'<section class="empty"><span>❦</span><h2>Алғашқы шақыртуыңызды жасаңыз</h2><p>Сақтаған шақыртуларыңыз осы жерде болады.</p><button class="primary" data-page="home">Дизайн таңдау</button></section>')+'</div>'
}
function downloadFile(filename,content,mime){const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([content],{type:mime}));a.download=filename;document.body.appendChild(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(a.href),5000)}
function ics(d){
 const stamp=ms=>new Date(ms).toISOString().replace(/[-:]/g,'').replace(/\.\d{3}/,'');
 const safe=s=>String(s).replace(/\\/g,'\\\\').replace(/\n/g,'\\n').replace(/;/g,'\\;').replace(/,/g,'\\,').replace(/\r/g,'');
 const start=targetDate(d);return ['BEGIN:VCALENDAR','VERSION:2.0','PRODID:-//Toi Studio//KK','BEGIN:VEVENT','UID:'+safe(d.id)+'@toi-studio','DTSTAMP:'+stamp(Date.now()),'DTSTART:'+stamp(start),'DTEND:'+stamp(start+3*3600000),'SUMMARY:'+safe(d.type+' - '+d.name),'LOCATION:'+safe([d.venue,d.address].filter(Boolean).join(', ')),'DESCRIPTION:'+safe(d.message),'END:VEVENT','END:VCALENDAR',''].join('\r\n')
}
function makeText(d){return [d.title||d.type,d.name,d.message,dateLabel(d.date)+' · '+d.time,d.venue,d.address,d.hosts?'Той иелері: '+d.hosts:'',phoneNum(d.phone)?'Байланыс: +'+phoneNum(d.phone):''].filter(Boolean).join('\n\n')}
function filename(d){return (d.name.trim().replace(/[<>:"/\\|?*\x00-\x1f]/g,'-').slice(0,60)||'toi')+'-shaqyrtu.html'}
const guestJS=String.raw`
const data = JSON.parse(document.getElementById('invite-data').textContent);
function tick(){document.querySelectorAll('.countdown').forEach(el=>{const s=Math.max(0,Math.floor((+el.dataset.target-Date.now())/1000));const v={d:Math.floor(s/86400),h:Math.floor(s/3600)%24,m:Math.floor(s/60)%60,s:s%60};Object.entries(v).forEach(([k,n])=>el.querySelector('[data-count="'+k+'"]').textContent=String(n).padStart(2,'0'))})}tick();setInterval(tick,1000);
document.addEventListener('click',e=>{if(e.target.closest('[data-invite-action="calendar"]')&&data.ics){const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([data.ics],{type:'text/calendar;charset=utf-8'}));a.download='toi.ics';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),5000)}});
document.addEventListener('submit',e=>{if(!e.target.matches('[data-rsvp]'))return;e.preventDefault();const f=new FormData(e.target);const text='Сәлеметсіз бе! '+data.title+' шақыртуына жауап:\nЕсімім: '+f.get('guest')+'\nЖауабым: '+f.get('answer')+'\nАдам саны: '+(f.get('answer')==='Келе алмаймын'?'0':f.get('count'));window.open('https://wa.me/'+data.phone+'?text='+encodeURIComponent(text),'_blank','noopener')});
`;
async function exportHtml(d){
 try{
 const css=await fetch('style.css').then(r=>{if(!r.ok)throw Error('CSS');return r.text()});
 let audioSource='';if(MUSIC_AVAILABLE&&d.music){const response=await fetch(musicSource(d));if(!response.ok)throw Error('Audio');const blob=await response.blob();audioSource=await new Promise((resolve,reject)=>{const f=new FileReader();f.onload=()=>resolve(f.result);f.onerror=reject;f.readAsDataURL(blob)})}
 const json=JSON.stringify({title:d.title||d.type,phone:phoneNum(d.phone),ics:Number.isFinite(targetDate(d))?ics(d):''}).replace(/</g,'\\u003c');
 const published=typeof cloudMeta==='function'?cloudMeta(d.id):null;const publishedSlug=published?.published?published.slug:'';
 const html='<!doctype html><html lang="kk"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>'+esc(d.name+' — '+d.type)+'</title><style>'+css+'\nbody{background:var(--paper)}.sr-only{position:absolute;width:1px;height:1px;overflow:hidden;clip:rect(0,0,0,0)}</style></head><body><main class="guest-page">'+experienceMarkup(d,audioSource,'export',publishedSlug)+'</main><script type="application/json" id="invite-data">'+json+'</script><script>'+guestJS+'\n'+experienceHandler.toString()+'\ndocument.addEventListener("click",experienceHandler);<\/script></body></html>';
 downloadFile(filename(d),html,'text/html;charset=utf-8');toast('Дайын HTML шақырту жүктелді');
 }catch{toast('Жүктеу мүмкін болмады. Қайта көріңіз.')}
}
function shareUrl(d){const clean={...d,photo:''};return location.origin+location.pathname+'#invite='+encodeURIComponent(JSON.stringify(clean))}
async function copyText(value){try{await navigator.clipboard.writeText(value);return true}catch{const t=document.createElement('textarea');t.value=value;document.body.appendChild(t);t.select();let ok=false;try{ok=document.execCommand('copy')}catch{}t.remove();return ok}}
function showGuest(d,mode='legacy',slug=''){state.page='guest';state.draft=d;state.dirty=false;$('.topbar').hidden=true;$('#footer').hidden=true;app.innerHTML='<main class="guest-page">'+experienceMarkup(d,musicSource(d),mode,slug)+'</main>';document.title=d.name+' — '+d.type;tick()}
function syncHash(){if(location.hash.startsWith('#invite=')){try{const d=normalize(JSON.parse(decodeURIComponent(location.hash.slice(8))));showGuest(d);return}catch{toast('Шақырту сілтемесі жарамсыз')}}if(state.page==='guest'){state.page='home';$('.topbar').hidden=false;document.title='Toi Studio — Қуанышты бөліс';render()}}
window.addEventListener('hashchange',syncHash);
document.addEventListener('click',async e=>{
 const el=e.target.closest('button');if(!el)return;
 if(el.id==='close-preview'){$('#preview-dialog').close();return}
 if(el.id==='new-project'){if(state.page==='editor'&&!confirmDiscard())return;newDraft();return}
 if(el.dataset.page){go(el.dataset.page);return}
 if(el.dataset.filter){state.filter=el.dataset.filter;updateCatalog();return}
 if(el.dataset.demo){showTemplateDemo(templates.find(x=>x.id===el.dataset.demo));return}
 if(el.dataset.useTemplate){const t=templates.find(x=>x.id===el.dataset.useTemplate);$('#preview-dialog').close();if(t)newDraft(t);return}
 if(el.dataset.template){const t=templates.find(x=>x.id===el.dataset.template);if(t)newDraft(t);return}
 if(el.dataset.theme){state.draft.theme=el.dataset.theme;$$('.swatch').forEach(x=>{const selected=x.dataset.theme===el.dataset.theme;x.classList.toggle('selected',selected);x.setAttribute('aria-pressed',String(selected))});updatePreview();return}
 if(el.dataset.edit){const d=projects.find(x=>x.id===el.dataset.edit);if(d){state.draft={...d};state.page='editor';state.dirty=false;render();window.scrollTo(0,0)}return}
 if(el.dataset.duplicate){const d=projects.find(x=>x.id===el.dataset.duplicate);if(d){state.draft={...d,id:uid(),name:d.name};state.page='editor';state.dirty=true;render();window.scrollTo(0,0)}return}
 if(el.dataset.delete){if(confirm('Шақыртуды өшіресіз бе?')){let next=projects.filter(x=>x.id!==el.dataset.delete);try{localStorage.setItem(APP_KEY,JSON.stringify(next));projects=next;render();toast('Шақырту өшірілді')}catch{toast('Өшіру мүмкін болмады')}}return}
 if(el.dataset.inviteAction==='calendar'){const d=(el.closest('#preview-dialog')&&demoDraft)||state.draft;if(d&&Number.isFinite(targetDate(d)))downloadFile('toi.ics',ics(d),'text/calendar;charset=utf-8');return}
 const a=el.dataset.action;
 if(a==='browse'){$('#catalog').scrollIntoView({behavior:'smooth'});return}
 if(a==='reset-catalog'){state.filter='Барлығы';state.search='';$('#catalog-search').value='';updateCatalog();return}
 if(a==='rsvp-preview'){const scroll=$('#live-preview'),form=$('.invite-rsvp',scroll);if(form){scroll.scrollTo({top:scroll.scrollTop+form.getBoundingClientRect().top-scroll.getBoundingClientRect().top-12,behavior:'smooth'})}else toast('Келетінін растау өшірілген');return}
 if(a==='preview'){pauseMusicPreview();demoDraft=null;$('#preview-title').textContent='Қонақтың көрінісі';$('#preview-caption').textContent='Шақырту телефонда осылай ашылады';$('#dialog-content').innerHTML=experienceMarkup(state.draft);$('#preview-dialog').showModal();$('#preview-dialog').scrollTop=0;tick()}
 if(a==='save')saveDraft();
 if(a==='remove-photo'){photoTask++;photoPendingId=null;state.draft.photo='';$('#photo-upload').value='';$('#photo-status').textContent='Файл таңдалмады';updatePreview()}
 if(a==='download')await exportHtml(normalize(state.draft));
 if(a==='whatsapp'){window.open('https://wa.me/?text='+encodeURIComponent(makeText(state.draft)),'_blank','noopener')}
 if(a==='copy'){
  // The URL contains event details, so obtain confirmation before creating it.
  if(!confirm('Сынақ сілтемесінде той мәліметтері (соның ішінде енгізілген телефон нөмірі) болады. Фотосурет сілтемеге қосылмайды. Көшіру керек пе?'))return;
  const link=shareUrl(normalize(state.draft));if(await copyText(link))toast('Сынақ сілтемесі көшірілді');else prompt('Сілтемені көшіріңіз:',link)
 }
});
document.addEventListener('input',e=>{
 if(e.target.id==='catalog-search'){state.search=e.target.value;updateCatalog();return}
 const k=e.target.dataset.field;if(!k||!state.draft)return;
 if(e.target.type==='checkbox')state.draft[k]=e.target.checked;else state.draft[k]=e.target.value;
 if(k==='music'||k==='musicTrack')syncMusicPreview();
 if(k==='type'){state.draft.message=messages[state.draft.type];$('#field-message').value=state.draft.message;$('#field-title').placeholder=state.draft.type}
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
 if(!e.target.matches('[data-rsvp]'))return;e.preventDefault();const d=state.draft,p=phoneNum(d.phone);if(!p)return;const f=new FormData(e.target);const text='Сәлеметсіз бе! '+(d.title||d.type)+' шақыртуына жауап:\nЕсімім: '+f.get('guest')+'\nЖауабым: '+f.get('answer')+'\nАдам саны: '+(f.get('answer')==='Келе алмаймын'?'0':f.get('count'));window.open('https://wa.me/'+p+'?text='+encodeURIComponent(text),'_blank','noopener')
});
window.addEventListener('beforeunload',e=>{if(state.dirty){e.preventDefault();e.returnValue=''}});
if(location.pathname.startsWith('/i/')){document.querySelector('.topbar').hidden=true;document.querySelector('#footer').hidden=true;app.innerHTML='<div class="empty">Шақырту жүктелуде…</div>'}else{syncHash();if(state.page!=='guest')render();}
