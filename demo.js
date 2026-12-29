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
newDraft=function(t=templates[0]){if(!demoUser)return register(t);if(!remaining())return credits();baseCreate(t)};
nav=function(){baseNav();const a=$('#auth-link');a.textContent=demoUser?'Шығу':'Тіркелу';a.setAttribute('aria-label',demoUser?'Сынақ аккаунтынан шығу':'Тіркелу');$('#project-count').textContent=demoUser?'· '+remaining()+' тегін':'';$('#orders-nav').hidden=true;$('#admin-nav').hidden=true};
renderEditor=function(){if(!demoUser){state.page='home';state.dirty=false;baseRender();return register()}if(!projects.some(p=>p.id===state.draft.id)&&remaining()===0){state.page='projects';state.dirty=false;baseRender();return credits()}baseEditor();const n=$('.field-body .notice');if(n)n.textContent='Сынақ режимі. Жоба тек осы браузерде қалады; нақты жариялау мен WhatsApp жіберу өшірулі.';const c=$('[data-action="copy"]');if(c)c.remove()};
saveDraft=function(){if(!demoUser){register();return false}const ids=spent(),exists=projects.some(p=>p.id===state.draft.id);if(!exists&&(!remaining()||ids.includes(state.draft.id))){credits();return false}if(!baseSave())return false;if(!exists){localStorage.setItem('toi.audit.demo.usage',JSON.stringify([...ids,state.draft.id]));nav()}return true};
renderProjects=function(){if(!demoUser){app.innerHTML='<div class="wrap"><section class="empty"><h1>Жеке кабинет</h1><p>5 тегін шақырту алу үшін сынақ аккаунтын ашыңыз.</p><button class="primary" data-demo-auth>Тіркелу</button></section></div>';return}baseProjects();const h=$('.section-head');if(h){const x=document.createElement('div');x.className='account-banner';x.innerHTML='<div><strong>'+remaining()+' / 5 тегін шақырту қалды</strong><p>Өңдеу тегін. Өшіру лимитті қайтармайды.</p></div><button class="secondary" data-demo-credits>Қосымша шақырту</button>';h.after(x)}};
document.addEventListener('click',e=>{const el=e.target.closest('button,a');if(!el)return;
 if(el.id==='auth-link'){e.preventDefault();if(demoUser){if(state.dirty&&!confirmDiscard())return;demoUser=false;localStorage.removeItem('toi.audit.demo.user');state.page='home';state.dirty=false;render();resetPageScroll()}else register();return}
 if(el.id==='biz-close'){$('#biz-dialog').close();return}
 if(el.hasAttribute('data-demo-auth')){demoUser=true;localStorage.setItem('toi.audit.demo.user','1');if($('#biz-dialog').open)$('#biz-dialog').close();nav();if(chosen){const t=chosen;chosen=null;newDraft(t)}else{state.page='projects';render();resetPageScroll()}return}
 if(el.hasAttribute('data-demo-credits')){credits();return}
 if(el.hasAttribute('data-demo-credit')){dialog('Сынақ сұранысы','<p>Сатып алу сұранысының интерфейсі тексерілді. Ақша алынбады, шақырту қосылған жоқ.</p>');return}
 if(el.dataset.biz==='share-whatsapp'){dialog('WhatsApp арқылы бөлісу','<p>Жарияланған шақыртуға сілтеме қалыпты режимде беріледі. Бұл статикалық сынақ нұсқасы дерек жібермейді.</p><textarea rows="5" class="link-output" readonly>'+esc(makeText({...state.draft,phone:''}))+'\n\n[шақырту сілтемесі]</textarea>');return}
},true);
document.addEventListener('click',e=>{const a=e.target.closest('a');if(a&&a.href.startsWith('https://2gis.kz/')){e.preventDefault();toast('Сынақ режимі: сыртқы мекенжай ашылмайды')}} ,true);
document.addEventListener('submit',e=>{if(e.target.matches('[data-rsvp],[data-cloud-rsvp]')){e.preventDefault();e.stopImmediatePropagation();toast('Сынақ жауабы: ешқайда жіберілмеді')}},true);
nav();if(state.page==='projects')renderProjects();
