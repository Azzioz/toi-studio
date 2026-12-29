'use strict';
// Static audit UI only. These local flags are NOT production authentication or quotas.
const baseCreate=newDraft,baseSave=saveDraft,baseNav=nav,baseEditor=renderEditor,baseProjects=renderProjects,baseRender=render;
let demoUser=localStorage.getItem('toi.audit.demo.user')==='1';
function spent(){try{return JSON.parse(localStorage.getItem('toi.audit.demo.usage')||'[]')}catch{return []}}
const remaining=()=>Math.max(0,5-spent().length);
let chosen=null;
function dialog(title,html ){ $('#biz-dialog-title').textContent=title;$('#biz-dialog-content').innerHTML=html;const d=$('#biz-dialog');if(!d.open)d.showModal() }
function register(t){chosen=t||null;dialog('Тіркелу · сынақ','<p>Әр пайдаланушыға 5 шақырту тегін. Бұл демода тек жалған аккаунт іске қосылады, email не құпиясөз қажет емес.</p><button class="primary" data-demo-auth>Сынақ аккаунтын ашу</button>')}
function credits(){dialog('Шақырту лимиті','<p>5 тегін шақырту пайдаланылды. Нақты төлем әлі қосылмаған. Төмендегі батырма тек сатып алу сұранысын сынайды.</p><button class="primary" data-demo-credit>Қосымша шақырту сұрау</button>')}
newDraft=function(t=activeTemplates()[0]){if(!demoUser)return register(t);if(!remaining())return credits();baseCreate(t)};
nav=function(){baseNav();const a=$('#auth-link');a.textContent=demoUser?'Шығу':'Тіркелу';a.setAttribute('aria-label',demoUser?'Сынақ аккаунтынан шығу':'Тіркелу');$('#project-count').textContent=demoUser?'· '+remaining()+' тегін':'';$('#orders-nav').hidden=true;$('#admin-nav').hidden=true};
renderEditor=function(){if(!demoUser){state.page='home';state.dirty=false;baseRender();return register()}if(!projects.some(p=>p.id===state.draft.id)&&remaining()===0){state.page='projects';state.dirty=false;baseRender();return credits()}baseEditor();const n=$('.field-body .notice');if(n)n.textContent='Сынақ режимі. WhatsApp арқылы сілтеме жіберуге болады. Фотосурет сілтемеге қосылмайды; жауаптар серверде жиналмайды.';const c=$('[data-action="copy"]');if(c)c.remove()};
saveDraft=function(){if(!demoUser){register();return false}const ids=spent(),exists=projects.some(p=>p.id===state.draft.id);if(!exists&&(!remaining()||ids.includes(state.draft.id))){credits();return false}if(!baseSave())return false;if(!exists){localStorage.setItem('toi.audit.demo.usage',JSON.stringify([...ids,state.draft.id]));nav()}return true};
renderProjects=function(){if(!demoUser){app.innerHTML='<div class="wrap"><section class="empty"><h1>Жеке кабинет</h1><p>5 тегін шақырту алу үшін сынақ аккаунтын ашыңыз.</p><button class="primary" data-demo-auth>Тіркелу</button></section></div>';return}baseProjects();const h=$('.section-head');if(h){const x=document.createElement('div');x.className='account-banner';x.innerHTML='<div><strong>'+remaining()+' / 5 тегін шақырту қалды</strong><p>Өңдеу тегін. Өшіру лимитті қайтармайды.</p></div><button class="secondary" data-demo-credits>Қосымша шақырту</button>';h.after(x)}};
document.addEventListener('click',e=>{const el=e.target.closest('button,a');if(!el)return;
 if(el.id==='auth-link'){e.preventDefault();if(demoUser){if(state.dirty&&!confirmDiscard())return;demoUser=false;localStorage.removeItem('toi.audit.demo.user');state.page='home';state.dirty=false;render();resetPageScroll()}else register();return}
 if(el.id==='biz-close'){$('#biz-dialog').close();return}
 if(el.hasAttribute('data-demo-auth')){demoUser=true;localStorage.setItem('toi.audit.demo.user','1');if($('#biz-dialog').open)$('#biz-dialog').close();nav();if(chosen){const t=chosen;chosen=null;newDraft(t)}else{state.page='projects';render();resetPageScroll()}return}
 if(el.hasAttribute('data-demo-credits')){credits();return}
 if(el.hasAttribute('data-demo-credit')){dialog('Сынақ сұранысы','<p>Сатып алу сұранысының интерфейсі тексерілді. Ақша алынбады, шақырту қосылған жоқ.</p>');return}
 if(el.dataset.biz==='share-whatsapp'){showShareDialog();return}
 if(el.hasAttribute('data-demo-make-link')){makeShareLink();return}
 if(el.hasAttribute('data-demo-copy-link')){copyShareValue('#shared-url');return}
 if(el.hasAttribute('data-demo-copy-message')){copyShareValue('#shared-message');return}
},true);
document.addEventListener('click',e=>{const a=e.target.closest('a');if(a&&a.href.startsWith('https://2gis.kz/')&&state.page!=='guest'){e.preventDefault();toast('Сынақ режимі: сыртқы мекенжай ашылмайды')}} ,true);
document.addEventListener('submit',e=>{if(e.target.matches('[data-rsvp],[data-cloud-rsvp]')&&state.page!=='guest'){e.preventDefault();e.stopImmediatePropagation();toast('Сынақ жауабы: ешқайда жіберілмеді')}},true);
function showShareDialog(){
 const d=state.draft;if(!d||state.page!=='editor')return;
 if(!d.name.trim()){toast('Той иесінің есімін енгізіңіз.');$('#field-name')?.focus();return}
 if(!Number.isFinite(targetDate(d))){toast('Тойдың күні мен уақытын тексеріңіз.');return}
 const phone=phoneNum(d.phone),saved=projects.some(p=>p.id===d.id);
 dialog('WhatsApp арқылы бөлісу','<p>Шақыртуыңыздың сілтемесін жасаңыз. Қонақтарға тіркелу қажет емес.</p><div class="share-notice"><strong>Сынақ сілтемесі туралы</strong><p>Сілтемені алған кез келген адам той мәліметтерін көре алады. Фотосурет қосылмайды, кейінгі өзгерістер үшін жаңа сілтеме қажет. Жеке дерек қоспаңыз.</p>'+ (d.music&&d.localMusicId?'<p><strong>Өз әуеніңіз қонақтарға жіберілмейді.</strong> Сілтемеде редактордағы дайын әуен қолданылады: '+esc(musicTrackOf(d.musicTrack).label)+'.</p>':'')+'</div>'+(phone?'<label class="check share-check"><input type="checkbox" id="share-phone"><span>Қонақтардың WhatsApp арқылы жауап беруі үшін нөмірді сілтемеге қосу</span></label>':'<p>Жауапты WhatsApp арқылы алу үшін редакторға нөмір қосуға болады.</p>')+'<label class="check share-check"><input type="checkbox" id="share-consent"><span>Осы мәліметтерді сілтеме арқылы бөлісуге келісемін</span></label><button class="primary" data-demo-make-link disabled>'+(saved?'Сілтеме жасау':'Сақтау және сілтеме жасау · 1 шақырту')+'</button>');
}
document.addEventListener('change',e=>{if(e.target.id==='share-consent'){const b=$('[data-demo-make-link]');if(b)b.disabled=!e.target.checked}});
function makeShareLink(){
 if(!$('#share-consent')?.checked||state.page!=='editor')return;
 const includePhone=Boolean($('#share-phone')?.checked);
 const link=shareUrl(state.draft,includePhone);
 if(!saveDraft()){if($('#biz-dialog').open&&$('[data-demo-make-link]'))$('#biz-dialog').close();return}
 const d=state.draft;
 const message=[d.title||d.type,d.name,dateLabel(d.date)+' · '+d.time,'Шақыртуды ашу:',link].join('\n\n');
 dialog('Шақырту дайын','<p>Сілтемені кез келген адам аша алады. WhatsApp арқылы жіберіңіз немесе көшіріңіз.</p><div class="field"><label for="shared-url">Шақырту сілтемесі</label><textarea class="link-output" id="shared-url" rows="2" readonly>'+esc(link)+'</textarea></div><div class="share-actions"><button class="secondary" data-demo-copy-link>Сілтемені көшіру</button><a class="secondary share-link" href="'+esc(link)+'" target="_blank" rel="noopener noreferrer">Шақыртуды ашу</a></div><div class="field"><label for="shared-message">WhatsApp мәтіні</label><textarea class="link-output" id="shared-message" rows="4" readonly>'+esc(message)+'</textarea></div><a class="primary share-link" href="https://wa.me/?text='+encodeURIComponent(message)+'" target="_blank" rel="noopener noreferrer">WhatsApp арқылы жіберу</a><button class="secondary" data-demo-copy-message>Мәтінді көшіру</button><small>Фотосурет жіберілмейді. '+(includePhone?'Қонақтар WhatsApp арқылы жауап бере алады.':'Қонақтардың жауаптары бұл сілтеме арқылы жиналмайды.')+'</small>');
}
async function copyShareValue(selector){
 const field=$(selector);if(!field)return;
 if(await copyText(field.value))toast('Көшірілді');else{field.focus();field.select();toast('Мәтінді қолмен көшіріңіз')}
}
nav();if(state.page==='projects')renderProjects();
