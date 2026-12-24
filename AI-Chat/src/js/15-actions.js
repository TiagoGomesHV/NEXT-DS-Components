/* ---------- popovers ---------- */
let popClose=null;
function pop(anchor,html,opts={}){
 closePop();const p=document.createElement('div');p.className='pop'+(opts.cls?' '+opts.cls:'');p.innerHTML=html;p.setAttribute('role','menu');$('#pop').append(p);
 const r=opts.rect||anchor.getBoundingClientRect(),W=p.offsetWidth,H=p.offsetHeight;
 let x=opts.center?r.left+r.width/2-W/2:r.left,y=opts.above?r.top-H-8:r.bottom+4;
 if(x+W>innerWidth-8)x=innerWidth-W-8;if(x<8)x=8;if(y+H>innerHeight-8)y=r.top-H-4;if(y<8)y=8;
 p.style.left=x+'px';p.style.top=y+'px';
 const f=p.querySelector('button');f&&!opts.noFocus&&f.focus();
}
function closePop(){$('#pop').innerHTML=''}

/* ---------- actions ---------- */
const mOf=el=>{const d=el.closest('[data-id]')||el.closest('[data-m]');const id=+(el.dataset.m||d?.dataset.id||d?.dataset.m);return S.msgs.find(m=>m.id===id)};
function pOf(el){const m=S.msgs.find(x=>x.id===+el.dataset.m);return [m,m&&m.parts[+el.dataset.p]]}
function route(v){
 const l=v.toLowerCase();
 if(/@[\w.-]+\.\w+|\b\d{3}-\d{2}-\d{4}\b/.test(v))return guardBlock(v);
 if(S.part===1){const B=[[/chart|graph|trend|visual/,()=>exchange(v,C.viz())],[/\bcode\b|cli|command|raidcom/,()=>exchange(v,C.code())],[/report|file|word|doc|export/,()=>exchange(v,C.fileOut())],[/pair|consistency|resync|copy/,()=>exchange(v,C.tech())],[/incident|februar|resolved/,()=>exchange(v,C.rich())],[/long|overview|health/,()=>exchange(v,C.long())]];for(const [re,f] of B)if(re.test(l))return f();return exchange(v,C.generic(v))}
 if(S.part===2){const B=[[/step|plan/,()=>exchange(v,C.steps())],[/source|cite|why|flag/,()=>exchange(v,C.cites())],[/expand|migrat/,()=>exchange(v,C.reason(),{think:2000},{a:{reasoning:REASON}})],[/snapshot|approv|schedule/,()=>exchange(v,C.approval())],[/report|file|export/,()=>exchange(v,C.clarifyReport())],[/forecast|tool/,()=>exchange(v,C.tools())],[/human|specialist|person|support|firmware/,()=>exchange(v,C.human())],[/owner|who/,()=>exchange(v,C.redacted())]];for(const [re,f] of B)if(re.test(l))return f();return exchange(v,[...C.tools(),...C.generic(v).slice(1)],{think:1800},{a:{reasoning:"The user is asking: "+v+"\nCheck pool metrics first, then volumes driving growth.\nForecast days to full before answering."}})}
 const R=[[/chart|graph|trend|visual/,()=>exchange(v,C.viz())],[/\bcode\b|cli|command|raidcom/,()=>exchange(v,C.code())],[/step|plan/,()=>exchange(v,C.steps())],[/source|cite|why/,()=>exchange(v,C.cites())],[/expand/,()=>exchange(v,C.action())],[/snapshot|approv/,()=>exchange(v,C.approval())],[/report|file|word|doc|export/,()=>exchange(v,C.clarifyReport())],[/pair|consistency|resync|copy/,()=>exchange(v,C.tech())],[/incident|februar|resolved/,()=>exchange(v,C.rich())],[/forecast|tool/,()=>exchange(v,C.tools())],[/human|specialist|person|support/,()=>exchange(v,C.human())]];
 for(const [re,f] of R)if(re.test(l))return f();
 return exchange(v,C.generic(v));
}
function guardBlock(v){stopRun();S.msgs.push(U(v,{state:'blocked'}));renderAll();scrollBottom()}
function send(){
 const ta=$('#ta'),v=ta.value.trim();
 if(S.run||ta.disabled)return;
 const files=S.att.filter(a=>a.st==='done');
 if(!v&&!files.length)return;if(v.length>2000)return;
 ta.value='';S.att=[];S.cErr=null;closeSlash();setTimeout(()=>{S.objs=[];renderComposer()},0);
 if(S.offline){S.msgs.push(U(v||'(attachment)',{state:'failed',att:files.length?files:null}));renderAll();scrollBottom();return}
 if(files.length){const lk=files[0].i==='link';exchange(v||(lk?'Summarise this page':'Summarise this file'),[{t:'p',text:lk?`I read the page at \`${files[0].n}\`. It recommends keeping thin-provisioned pools below 80% and rebalancing after each expansion. Pool 03 is at 91%, so it's outside that guidance.`:`I read \`${files[0].n}\`. It lists 14 pools and 212 volumes. 3 volumes have no owner assigned, and Pool 03 is the only pool above 90%.`},{t:'follow',items:['List the volumes without an owner','Compare with last month']}],{},{u:{att:files}});return}
 route(v);
}
function addFiles(list){
 for(const f of list){
  const ok=/\.(pdf|docx|txt|csv|xlsx|png|jpg)$/i.test(f.name),big=f.size>25*1024*1024;
  if(!ok){S.cErr=`Unsupported file format: ${f.name}. Upload a .pdf, .docx, .txt, .csv or .xlsx file.`;renderComposer();continue}
  if(big){S.cErr=`${f.name} is larger than 25 MB. Upload a smaller file.`;renderComposer();continue}
  fakeUpload(f.name,(f.size/1024>1024?(f.size/1048576).toFixed(1)+' MB':Math.max(1,Math.round(f.size/1024))+' KB'));
 }
}
async function fakeUpload(n,sz,fail){
 S.cErr=null;const a={n,sz,st:'uploading',p:0,i:/\.(png|jpg)$/i.test(n)?'file-text':/\.docx$/i.test(n)?'file-doc':'file-text'};S.att.push(a);renderComposer();
 for(let p=0;p<=100;p+=20){a.p=p;renderComposer();await sleep(S.speed==='instant'?30:260);if(fail&&p>=60){a.st='error';S.cErr=`${n} couldn't be uploaded. Check your connection and try again.`;renderComposer();return}}
 a.st='done';renderComposer();
}
function closeSlash(){$('#slash').classList.add('hidden')}
function showSlash(kind,q=''){
 const L=kind==='/'?[['/summarize','Summarise this conversation'],['/report','Create a report from the results'],['/explain','Explain a term or alert'],['/compare','Compare two pools or arrays']]:[['@Pool 03','Pool · 91% used','hard-drives'],['@Pool 07','Pool · 84% used','hard-drives'],['@VOL-2291','Volume · Pool 03','cube'],['@Incident Analyst','Agent','robot']];
 const F=L.filter(x=>x[0].toLowerCase().includes((kind+q).toLowerCase()));
 const s=$('#slash');s.classList.remove('hidden');
 s.innerHTML=`<div class="h">${kind==='/'?'Commands':'Mention a resource or agent'}</div>`+(F.length?F.map((x,k)=>`<button class="mi ${k===0?'act':''}" data-a="slashPick" data-v="${esc(x[0])}">${ic(x[2]||'terminal-window')}<span>${esc(x[0])}</span><span class="d">${esc(x[1])}</span></button>`).join(''):`<div class="cap" style="padding:4px 8px">No matches</div>`);
}
function newChat(keepCtx){stopRun();S.ghost=null;S.msgs=[];S.title='New conversation';S.banner=null;S.dis=null;S.welcome='default';S.att=[];S.cErr=null;S.presence=false;curHist=null;if(!keepCtx)S.ctx=null;renderAll()}
function modal(html){$('#modal').innerHTML=html?`<div class="modal" data-a="modalBg"><div class="dlg" role="dialog" aria-modal="true">${html}</div></div>`:'';const f=$('#modal .dlg button, #modal .dlg select');f&&f.focus()}
function seed(n=8){const Q=[['Which pools are close to full?',C.generic('Which pools are close to full?')],['Summarise incidents resolved in February',C.rich()],['Show capacity trend',C.viz()],['How do I expand Pool 03 from the CLI?',C.code()],['Why is Pool 03 growing?',C.ents()],['Any alerts on Pool 03?',C.follow()],['Give me the sources',C.cites()],['Plan the expansion',C.steps()]];for(const [u,p] of Q.slice(0,n)){S.msgs.push(U(u));const m=A(p);m.parts.forEach(x=>{if(x.t!=='sources'&&x.items&&x.items[0]&&x.items[0].s)x.items.forEach(s=>s.s=s.f||'done')});S.msgs.push(m)}S.title='Pool 03 capacity forecast'}

const ACT={
 noop:()=>{},
 board:()=>document.body.classList.toggle('boardOpen'),
 layout:b=>{S.layout=b.dataset.v;S.big=false;if(S.layout!=='full'&&S.layout!=='launcher')S.histOpen=false;if(S.layout==='full')S.histOpen=F().hist;renderAll()},
 speed:b=>{S.speed=b.dataset.v;$$('#segSpeed button').forEach(x=>x.setAttribute('aria-pressed',x===b))},
 theme:b=>{document.body.dataset.theme=b.dataset.v;$$('#segTheme button').forEach(x=>x.setAttribute('aria-pressed',x===b))},
 reset:()=>{S.offline=false;S.bg=false;S.hist='normal';S.listening=false;S.srcs=['VSP 360 inventory'];$('#ta').value='';setPart(S.part)},
 send,
 stop:()=>stopRun(),
 chip:b=>{if(S.run)return;$('#ta').value=b.dataset.v;send()},
 histToggle:()=>{S.histOpen=!S.histOpen;if(S.histOpen&&S.layout!=='full')S.traceOpen=false;renderAll()},
 traceToggle:()=>{closePop();S.traceOpen=!S.traceOpen;if(S.traceOpen&&S.layout!=='full')S.histOpen=false;renderAll()},
 newChat:()=>{closePop();newChat()},
 closeChat:()=>{S.prevLayout=S.layout;S.layout='launcher';renderAll()},
 openLauncher:()=>{S.layout=S.prevLayout||'float';if(S.layout!=='full')S.histOpen=false;renderAll();$('#ta').focus()},
 toFull:()=>ACT.layout({dataset:{v:'full'}}),
 toSide:()=>ACT.layout({dataset:{v:'side'}}),
 bigToggle:()=>{S.big=!S.big;renderAll()},
 askAbout:b=>{S.ctx=b.dataset.v;if(S.layout==='launcher'||S.layout==='full'||S.layout==='mobile')S.layout='side';if(S.msgs.length)S.msgs.push(SYS(`Context changed to ${S.ctx}`,'hard-drives'));renderAll();$('#ta').focus();toast(`${S.ctx} added to the message`,'hard-drives')},
 ctxClear:()=>{const c=S.ctx;S.ctx=null;if(S.msgs.length)S.msgs.push(SYS(`${c} removed from context`,'hard-drives'));renderAll()},
 agentMenu:b=>pop(b,`<div class="mh">Agent</div>${AGENTS.slice(0,3).map((a,k)=>`<button class="mi" data-a="pickAgent" data-v="${k}">${agav(k,32)}<span>${a.n}<br><span class="agtype">${ic('wrench')}Deep Agent</span> <span class="cap">${a.v}</span></span>${k===S.agent?`<span class="chk">${ic('check')}</span>`:''}</button>`).join('')}<div class="mdiv"></div><button class="mi" data-a="perms">${ic('lock')}Action permissions…</button>`),
 pickModel:b=>{closePop();S.model=+b.dataset.v;if(S.msgs.length)S.msgs.push(SYS(`Model changed to ${MODELS[S.model]}`,'cpu'));renderAll()},
 pickMode:b=>{closePop();S.reason=+b.dataset.v;toast(`Reasoning approach: ${MODES[S.reason][0]}`,'brain')},
 pickAgent:b=>{const k=+b.dataset.v;closePop();if(k===S.agent)return;S.agent=k;S.model=AGENTS[k].mi;if(S.msgs.length)S.msgs.push(SYS(`Switched to ${AGENTS[k].n} (${AGENTS[k].m})`,'robot'));renderAll();toast(`Now chatting with ${AGENTS[k].n}`)},
 overflow:b=>pop(b,`<button class="mi" data-a="renameTitle">${ic('pencil-simple')}Rename</button><button class="mi" data-a="pinChat">${ic('push-pin')}Pin</button><button class="mi" data-a="shareChat">${ic('share-network')}Share</button><button class="mi" data-a="exportChat">${ic('export')}Export</button><button class="mi" data-a="perms">${ic('lock')}Action permissions</button><div class="mdiv"></div><button class="mi" data-a="flag">${ic('warning-circle')}Flag issue</button><button class="mi" data-a="resetConv">${ic('arrow-clockwise')}Reset conversation</button><div class="mdiv"></div><button class="mi danger" data-a="delChat">${ic('trash')}Delete conversation</button>`),
 renameTitle:()=>{closePop();modal(`<h3>Rename conversation</h3><label class="field" style="height:40px"><input id="rt" value="${esc(S.title)}" aria-label="Name"></label><div class="acts"><button class="btn sec" data-a="modalClose">Cancel</button><button class="btn pri" data-a="rtSave">Save Name</button></div>`);setTimeout(()=>$('#rt')?.select(),0)},
 rtSave:()=>{S.title=$('#rt').value.trim()||S.title;modal('');renderHeader();toast('Conversation renamed')},
 pinChat:()=>{closePop();toast('Pinned to the top of your chats','push-pin')},
 shareChat:()=>{closePop();modal(`<h3>Share conversation</h3><p>Anyone in your organisation with access to Storage Assistant can view a read-only copy.</p><label class="field" style="height:40px"><input value="https://iq.hitachi.example/chat/s/8f1b077c" readonly aria-label="Link"></label><div class="acts"><button class="btn sec" data-a="modalClose">Close</button><button class="btn pri" data-a="copyLink">Copy Link</button></div>`)},
 copyLink:()=>{modal('');toast('Link copied')},
 exportChat:()=>{closePop();modal(`<h3>Export conversation</h3><label class="chkrow">Format <select id="exf" aria-label="Format"><option>PDF</option><option>Markdown</option><option>Word</option></select></label><div class="mh" style="padding:0">Include</div><label class="chkrow"><input type="checkbox" checked>Agent name and version</label><label class="chkrow"><input type="checkbox" checked>Feedback on responses</label><label class="chkrow"><input type="checkbox">Sources and steps for each response</label><label class="chkrow"><input type="checkbox" checked>Timestamps</label><p class="cap">Conversation ID ${CONV_ID} is always included.</p><div class="acts"><button class="btn sec" data-a="modalClose">Cancel</button><button class="btn pri" data-a="exportGo">Export Conversation</button></div>`)},
 exportGo:()=>{const f=$('#exf').value;modal('');toast(`${f} export ready`,'download-simple')},
 flag:()=>{closePop();modal(`<h3>Flag an issue</h3><p class="cap">Sends this conversation to the agent's owners so they can reproduce it.</p><label class="chkrow">Issue <select aria-label="Issue type"><option>Wrong or misleading answer</option><option>Tool or step failed</option><option>Guardrail blocked a valid request</option><option>Other</option></select></label><textarea style="border:1px solid var(--border-default);border-radius:12px;padding:8px;min-height:72px;background:var(--page-background)" placeholder="What happened? (optional)" aria-label="Details"></textarea><div class="cap">Attached: conversation ID <button class="tok" data-a="copyTok" data-v="${CONV_ID}">${CONV_ID}${ic('copy')}</button> and ${AGENTS[S.agent].n} ${AGENTS[S.agent].v}</div><div class="acts"><button class="btn sec" data-a="modalClose">Cancel</button><button class="btn pri" data-a="flagGo">Flag Issue</button></div>`)},
 flagGo:()=>{modal('');toast('Issue flagged with the conversation ID','warning-circle')},
 resetConv:()=>{closePop();newChat(true);toast('Conversation reset. Agent settings kept','arrow-clockwise')},

 delChat:()=>{closePop();modal(`<h3>Delete conversation?</h3><p>“${esc(S.title)}” will be deleted for everyone it's shared with. You can't undo this.</p><div class="acts"><button class="btn sec" data-a="modalClose">Cancel</button><button class="btn danger" data-a="delYes">Delete Conversation</button></div>`)},
 delYes:()=>{modal('');newChat();toast('Conversation deleted','trash')},
 modalClose:()=>modal(''),
 modalBg:(b,e)=>{if(e.target===b)modal('')},
 perms:()=>{closePop();const o=(k,v)=>`<select data-k="${k}" aria-label="${k}">${[['always','Always allow'],['ask','Ask every time'],['never','Never allow']].map(x=>`<option value="${x[0]}" ${S.autoPerm[k]===x[0]?'selected':''}>${x[1]}</option>`).join('')}</select>`;modal(`<h3>Action permissions</h3><p class="cap">Choose what ${AGENTS[S.agent].n} can do without asking. Changes apply to this agent only.</p><div><div class="prow"><span>${ic('magnifying-glass')} Read inventory and metrics</span>${o('read')}</div><div class="prow"><span>${ic('stack')} Create snapshots</span>${o('snapshot')}</div><div class="prow"><span>${ic('lightning')} Expand pools</span>${o('expand')}</div><div class="prow"><span>${ic('trash')} Delete volumes or snapshots</span>${o('delete')}</div></div><div class="acts"><button class="btn sec" data-a="modalClose">Cancel</button><button class="btn pri" data-a="permSave">Save Changes</button></div>`)},
 permSave:()=>{$$('#modal select').forEach(s=>S.autoPerm[s.dataset.k]=s.value);modal('');toast('Permissions saved','lock')},
 // messages
 copyA:b=>{const m=mOf(b);const t=m.parts.map(p=>p.text||(p.items||[]).map(x=>x.l||x.t||x).join('\n')).join('\n');try{navigator.clipboard.writeText(t).catch(()=>{})}catch(e){}toast('Copied')},
 copyU:b=>{try{navigator.clipboard.writeText(mOf(b).text).catch(()=>{})}catch(e){}toast('Copied')},
 speak:b=>{const m=mOf(b);m.speaking=!m.speaking;updMsg(m);if(m.speaking)setTimeout(()=>{m.speaking=false;updMsg(m)},5000)},
 fbUp:b=>{const m=mOf(b);m.fb=m.fb==='up'?null:'up';m.fbOpen=false;updMsg(m);if(m.fb)toast('Thanks for the feedback','thumbs-up')},
 fbDown:b=>{const m=mOf(b);if(m.fb==='down'){m.fb=null;m.fbOpen=false}else{m.fb='down';m.fbOpen=F().fbForm;m.fbR=[];if(!F().fbForm)toast('Marked as not helpful','thumbs-down')}updMsg(m)},
 fbReason:b=>{const m=mOf(b),r=b.dataset.v;m.fbR=m.fbR.includes(r)?m.fbR.filter(x=>x!==r):[...m.fbR,r];const ta=$('#m-'+m.id+' .fb textarea').value;updMsg(m);$('#m-'+m.id+' .fb textarea').value=ta},
 fbCancel:b=>{const m=mOf(b);m.fbOpen=false;updMsg(m);toast('Marked as not helpful','thumbs-down')},
 fbSend:b=>{const m=mOf(b);m.fbOpen=false;updMsg(m);toast('Feedback sent. Thank you')},
 regen:b=>{if(S.run)return;const m=mOf(b);const base=JSON.parse(JSON.stringify(m.versions[0]));const p=base.find(x=>x.t==='p');if(p)p.text=['Another way to put it: ','Short version: ','Rephrased: '][m.versions.length%3]+p.text;m.versions.push(base);m.vi=m.versions.length-1;m.parts=base;m.meta.cr=+(0.4+Math.random()).toFixed(1);stream(m)},
 ver:b=>{const m=mOf(b);m.vi=Math.max(0,Math.min(m.versions.length-1,m.vi+ +b.dataset.d));m.parts=m.versions[m.vi];updMsg(m)},
 share:b=>pop(b,`<button class="mi" data-a="copyLinkMsg">${ic('link')}Copy link to response</button><button class="mi" data-a="shareChat">${ic('share-network')}Share conversation…</button><button class="mi" data-a="exportChat">${ic('export')}Export conversation…</button>`),
 copyLinkMsg:()=>{closePop();toast('Link copied')},
 exp:b=>{closePop();toast(`${b.dataset.v} export ready`,'download-simple')},
 retryAI:b=>{const m=mOf(b);m.parts.forEach(p=>{p.vis=false;if(p.items)p.items.forEach(s=>{if(s.s)s.s='pending'})});stream(m)},
 retryUser:b=>{const m=mOf(b);if(S.offline){toast('Still offline','wifi-slash');return}S.msgs=S.msgs.filter(x=>x!==m);$('#ta').value=m.text;send()},
 continue:b=>{const m=mOf(b);const add={t:'p',text:"Continuing from where I stopped: the journals on VSP 5600 should be resized to at least 2 TiB each, and the 3 suspended pairs can be resynchronised with `pairresync -g FIN_CG01`. After that, recovery points for the finance workloads are back within target."};m.parts.push(add);m.versions[m.vi]=m.parts;const my=++RUN;S.run={id:my,m};m.state='streaming';add.vis=true;add.shown=0;renderComposer();(async()=>{const n=add.text.split(' ').length,[st,d]=SPD[S.speed];while(add.shown<n){add.shown+=st;updMsg(m);scrollBottom();await sleep(d);if(RUN!==my)return}delete add.shown;m.state='done';S.run=null;updMsg(m);renderComposer()})()},
 editMsg:b=>{const m=mOf(b);m.editing=true;updMsg(m);const t=$('#edit-'+m.id);t.focus();t.setSelectionRange(t.value.length,t.value.length)},
 editCancel:b=>{const m=mOf(b);m.editing=false;updMsg(m)},
 editSave:b=>{const m=mOf(b);const v=$('#edit-'+m.id).value.trim();if(!v)return;const i=S.msgs.indexOf(m);S.msgs=S.msgs.slice(0,i);$('#ta').value=v;renderThread();send()},
 editPrompt:b=>{const m=mOf(b);const i=S.msgs.indexOf(m);const u=S.msgs.slice(0,i).reverse().find(x=>x.role==='user');if(u){u.editing=true;updMsg(u);const t=$('#edit-'+u.id);t.focus();t.setSelectionRange(t.value.length,t.value.length);$('#m-'+u.id).scrollIntoView({block:'center'})}},
 steps:b=>{const m=mOf(b);S.traceOpen=true;S.traceFocus=m.id;S.histOpen=false;renderAll();setTimeout(()=>{$('#tt-'+m.id)?.scrollIntoView({block:'start',behavior:'smooth'})},30)},
 retryStep:async b=>{const m=mOf(b);const its=m.parts.flatMap(p=>p.items&&p.items[0]&&p.items[0].s!==undefined?p.items:[]).filter(x=>x.s==='failed');its.forEach(x=>{x.s='running';x.f='done';x.o=x.okO||(x.o&&x.o.startsWith('Error')?'{"days_to_95":21}':x.o)});updMsg(m);await sleep(S.speed==='instant'?150:1400);its.forEach(x=>{x.s='done'});m.parts.forEach(p=>{if(p.ok)p.text=p.ok});updMsg(m);toast('Step completed','check-circle')},
 copyTok:b=>{closePop();try{navigator.clipboard.writeText(b.dataset.v).catch(()=>{})}catch(e){}toast(`Copied ${b.dataset.v}`)},
 srcOpen:(b,e)=>{e&&e.preventDefault();const m=S.msgs.find(x=>x.id===+(b.closest('[data-id]')?.dataset.id));if(m&&b.dataset.n){m.cite=+b.dataset.n;updMsg(m);$$(`#m-${m.id} .cite`).forEach(c=>c.classList.toggle('on',+c.dataset.n===m.cite))}toast(`Opens “${b.dataset.v}” in a new tab`,'arrow-up-right')},
 objRm:b=>{const v=b.dataset.v;if(v===S.ctx){ACT.ctxClear()}else{S.objs=S.objs.filter(x=>x!==v);renderComposer()}},
 hAgent:b=>{S.hAgent=b.dataset.v===''?null:+b.dataset.v;renderHist()},
 addLink:()=>{closePop();modal(`<h3>Add a web link</h3><p class="cap">The agent reads the page and uses it as context for this message.</p><label class="field" id="lnkF" style="height:40px">${ic('link')}<input id="lnk" placeholder="https://" aria-label="URL" aria-describedby="lnkErr" autocomplete="off" spellcheck="false"><span id="lnkOk" class="c-pos hidden">${ic('check-circle')}</span></label><div id="lnkErr" aria-live="polite"></div><div class="acts"><button class="btn sec" data-a="modalClose">Cancel</button><button class="btn pri" data-a="linkSave" id="lnkBtn" disabled>Add Link</button></div>`);setTimeout(()=>{const i=$('#lnk');if(!i)return;let t;i.addEventListener('input',()=>{clearTimeout(t);lnkCheck(false);t=setTimeout(()=>lnkCheck(true),600)});i.addEventListener('blur',()=>lnkCheck(true));i.addEventListener('keydown',e=>{if(e.key==='Enter'&&lnkUrl(i.value)){e.preventDefault();ACT.linkSave()}});i.focus()},0)},
 linkSave:()=>{const u=lnkUrl($('#lnk').value);if(!u){lnkCheck(true);return}const n=u.replace(/^https?:\/\//,'').replace(/\/$/,'');S.att.push({n,st:'done',i:'link',sz:'Web link'});modal('');renderComposer();$('#ta').focus()},
 rsnToggle:b=>{const m=mOf(b);m.rOpen=!m.rOpen;updMsg(m)},
 openReason:b=>{const m=mOf(b);m.rOpen=true;updMsg(m);const r=$('#rsn-'+m.id);r.classList.add('hl');r.scrollIntoView({block:'center'})},
 cite:(b,e)=>{e.preventDefault();const m=mOf(b);m.cite=+b.dataset.n;updMsg(m);$$(`#m-${m.id} .cite`).forEach(c=>c.classList.toggle('on',+c.dataset.n===m.cite));$(`#m-${m.id} .src.on`)?.scrollIntoView({block:'nearest'})},
 citeNav:b=>{const m=mOf(b);const n=m.parts.find(p=>p.t==='sources').items.length;m.cite=((m.cite||1)-1+ +b.dataset.d+n)%n+1;updMsg(m);$$(`#m-${m.id} .cite`).forEach(c=>c.classList.toggle('on',+c.dataset.n===m.cite))},
 ent:b=>{const v=b.dataset.v;const d=v.startsWith('INC')?['Incident','Resolved Feb 12 · P2']:v.startsWith('VOL')?['Volume','2.1 TiB · Pool 03 · +14% / month']:['Pool','91% used · 12.4 TiB · Critical'];pop(b,`<div style="padding:4px 8px;display:flex;flex-direction:column;gap:4px"><span class="cap">${d[0]}</span><b>${esc(v)}</b><span class="cap">${d[1]}</span><div class="acts" style="justify-content:flex-start"><button class="btn sec sm" data-a="openEnt" data-v="${esc(v)}">Open In VSP 360</button><button class="btn ghost sm" data-a="mention" data-v="${esc(v)}">Ask About This</button><button class="btn ghost sm" data-a="copyTok" data-v="${esc(v)}">${ic('copy')}Copy ID</button></div></div>`)},
 openEnt:b=>{closePop();toast(`Opens ${b.dataset.v} in VSP 360`,'arrow-up-right')},
 mention:b=>{closePop();const v=b.dataset.v;if(!S.objs.includes(v)&&v!==S.ctx)S.objs.push(v);$('#ta').focus();renderComposer()},
 download:()=>toast('Downloading incidents-resolved-feb2026.docx','download-simple'),
 viz:b=>{const [m,p]=pOf(b);p.mode=b.dataset.v;updMsg(m)},
 codeToggle:b=>{const [m,p]=pOf(b);p.open=!p.open;updMsg(m)},
 copyCode:b=>{const [m,p]=pOf(b);try{navigator.clipboard.writeText(p.code).catch(()=>{})}catch(e){}toast('Code copied')},
 toolsToggle:b=>{const [m,p]=pOf(b);p.open=!p.open;updMsg(m)},
 toolIO:b=>{const [m,p]=pOf(b);const s=p.items[+b.dataset.k];s.io=!s.io;updMsg(m)},
 actConfirm:async b=>{const [m,p]=pOf(b);p.s='running';updMsg(m);await sleep(S.speed==='instant'?200:1800);p.s='done';updMsg(m);toast('Pool 03 expanded')},
 actCancel:b=>{const [m,p]=pOf(b);p.s='cancelled';updMsg(m)},
 actEdit:b=>{$('#ta').value='Expand Pool 03 by 6 TiB instead';$('#ta').focus();renderComposer();toast('Edit the request in the composer','pencil-simple')},
 clarSel:b=>{const [m,p]=pOf(b);p.sel=b.dataset.v;updMsg(m)},
 clarSkip:b=>{const [m,p]=pOf(b);p.done=true;p.sel='Skip';updMsg(m)},
 clarGo:async b=>{const [m,p]=pOf(b);p.done=true;S.ghost=null;updMsg(m);const ext={'Word document':['DOCX','file-doc','docx'],'PDF':['PDF','file-text','pdf'],'Slide summary':['PPTX','file-text','pptx']}[p.sel];const r=p.next==='report'?A([{t:'p',text:`Here's the capacity report as a **${p.sel}**, covering all 14 pools for the last 30 days.`},{t:'file',name:'Capacity report Nov 2026',type:`Report | ${ext[0]}`,i:ext[1]},{t:'follow',items:['Add the 90-day forecast','Send a summary to finance']}]):A([{t:'p',text:`Got it, planning for **${p.sel}**.`},...C.action().slice(1)]);S.msgs.push(r);renderThread();await stream(r)},
 always:b=>{const [m,p]=pOf(b);p.always=b.checked},
 apApprove:async b=>{const [m,p]=pOf(b);p.s='approved';if(p.always)S.autoPerm.snapshot='always';updMsg(m);const r=A([{t:'tools',open:true,items:[{n:'create_snapshot',a:'{"volume":"VOL-2291"}',o:'{"id":"SNAP-VOL-2291-1123"}',s:'pending',f:'done',ms:1100},{n:'update_replication_schedule',a:'{"group":"FIN_CG01","interval":"15m"}',o:'{"ok":true}',s:'pending',f:'done',ms:700}]},{t:'p',text:"Snapshot created and the replication schedule now runs every 15 minutes."}]);S.msgs.push(r);renderThread();await stream(r,{think:300})},
 apReject:b=>{const [m,p]=pOf(b);p.s='rejected';updMsg(m);const r=A([{t:'p',text:"OK, I won't take the snapshot. I also paused the schedule change, because it isn't safe without a rollback point. Tell me if you want a different approach."}]);S.msgs.push(r);renderThread();stream(r,{think:300})},
 humanReq:async b=>{const [m,p]=pOf(b);p.s='waiting';updMsg(m);await sleep(S.speed==='instant'?300:3500);if(p.s!=='waiting')return;p.s='joined';updMsg(m);S.msgs.push(SYS('Ana Silva (Storage specialist) joined the conversation','headset'));renderThread();await sleep(800);S.msgs.push(U("Hi Daniel, I'm Ana from the storage team. I've read the thread. Let's look at the firmware rollback together, can you confirm the array serial?",{role:'human',author:'Ana Silva',ini:'AS'}));renderThread();scrollBottom()},
 humanCancel:b=>{const [m,p]=pOf(b);p.s='offer';updMsg(m);toast('Request cancelled','x')},
 // composer
 plus:b=>pop(b,`<button class="mi" data-a="attach">${ic('paperclip')}Upload files<span class="d">PDF, DOCX, CSV</span></button><button class="mi" data-a="addLink">${ic('link')}Add web link</button>${MCHIP()?`<div class="mdiv"></div><div class="mh">Tools</div><button class="mi" role="menuitemcheckbox" aria-checked="${S.ucTools}" data-a="toolsTog">${ic('wrench')}<span>VSP 360 tools<br><span class="cap">Inventory, performance, topology, changes</span></span>${S.ucTools?`<span class="chk">${ic('check')}</span>`:'<span class="d">Off</span>'}</button>`:''}${F().srcs?`<div class="mdiv"></div><div class="mh">Data sources</div>${['VSP 360 inventory','Incident DB'].map(s=>`<button class="mi" data-a="srcTog" data-v="${s}">${ic('database')}${s}${S.srcs.includes(s)?`<span class="chk">${ic('check')}</span>`:''}</button>`).join('')}<div class="mh">Connectors</div>${['ServiceNow','Jira'].map(s=>`<button class="mi" data-a="srcTog" data-v="${s}">${ic('plugs')}${s}${S.srcs.includes(s)?`<span class="chk">${ic('check')}</span>`:'<span class="d">Off</span>'}</button>`).join('')}`:''}`,{above:true}),
 attach:()=>{closePop();$('#file').click()},
 srcTog:b=>{const v=b.dataset.v;S.srcs=S.srcs.includes(v)?S.srcs.filter(x=>x!==v):[...S.srcs,v];closePop();renderComposer();toast(S.srcs.includes(v)?`${v} turned on`:`${v} turned off`,'plugs')},
 srcRm:b=>{S.srcs=S.srcs.filter(x=>x!==b.dataset.v);renderComposer()},
 attRm:b=>{S.att.splice(+b.dataset.k,1);S.cErr=null;renderComposer()},
 ghostAccept:()=>{if(!S.ghost)return;const t=$('#ta');t.value=S.ghost;S.ghost=null;t.focus();t.setSelectionRange(t.value.length,t.value.length);renderComposer()},
 voice:()=>{toast('Voice mode is out of scope for 1.2. Showing dictation instead','waveform');ACT.mic()},
 mic:async()=>{if(S.listening){S.listening=false;renderComposer();return}S.listening=true;renderComposer();await sleep(2600);if(!S.listening)return;S.listening=false;$('#ta').value='Which pools will be full before the end of the year?';renderComposer();$('#ta').focus()},
 slashPick:b=>{const t=$('#ta'),v=b.dataset.v;if(v.startsWith('@')){t.value=t.value.replace(/@[\w-]*$/,'');const o=v.slice(1);if(!S.objs.includes(o)&&o!==S.ctx)S.objs.push(o)}else t.value=v+' ';closeSlash();t.focus();renderComposer()},
 jump:()=>{const t=$('#thread');t.scrollTop=t.scrollHeight},
 // selection
 selAsk:()=>{const t=SELTXT;closePop();const ta=$('#ta');ta.value=`About “${t}”: `;ta.focus();renderComposer()},
 selExplain:()=>{const t=SELTXT;closePop();exchange(`Explain “${t}”`,C.explain(t))},
 selCopy:()=>{closePop();try{navigator.clipboard.writeText(SELTXT).catch(()=>{})}catch(e){}toast('Copied')},
 // history
 hOpen:b=>{curHist=+b.dataset.id;const h=HIST.find(x=>x.id===curHist);stopRun();S.agent=h.a;S.model=AGENTS[h.a].mi;S.msgs=[];seed(4);S.title=h.t;if(S.layout!=='full')S.histOpen=false;renderAll()},
 hPin:b=>{const h=HIST.find(x=>x.id===+b.dataset.id);h.pin=!h.pin;renderHist();toast(h.pin?'Pinned':'Unpinned','push-pin')},
 hRen:b=>{renaming=+b.dataset.id;renderHist()},
 renOk:()=>{const h=HIST.find(x=>x.id===renaming);h.t=$('#ren').value.trim()||h.t;renaming=null;renderHist()},
 hDel:b=>{const h=HIST.find(x=>x.id===+b.dataset.id);modal(`<h3>Delete conversation?</h3><p>“${esc(h.t)}” will be permanently deleted. You can't undo this.</p><div class="acts"><button class="btn sec" data-a="modalClose">Cancel</button><button class="btn danger" data-a="hDelYes" data-id="${h.id}">Delete Conversation</button></div>`)},
 hDelYes:b=>{HIST=HIST.filter(x=>x.id!==+b.dataset.id);modal('');renderHist();toast('Conversation deleted','trash')},
 hClear:()=>{S.hq='';renderHist()},
 // banners
 reconnect:()=>{S.offline=false;S.banner={k:'positive',i:'wifi-high',title:'Back online.',text:'Messages will send normally.'};renderAll();setTimeout(()=>{if(S.banner&&S.banner.k==='positive'){S.banner=null;renderBanner()}},3000)},
 newChatCtx:()=>newChat(),
 signIn:()=>{S.dis=null;S.banner=null;modal('');renderAll();toast('Signed in')},
 deploy:async()=>{S.welcome='default';renderAll();toast('Storage Assistant deployed','check-circle')},
 bannerClose:()=>{S.banner=null;S.dis=null;renderAll()}
};
document.addEventListener('click',e=>{
 const b=e.target.closest('[data-a]');
 if(!e.target.closest('.pop')&&!(b&&['agentMenu','overflow','plus','share','ent'].includes(b.dataset.a)))closePop();
 if(!e.target.closest('#slash')&&e.target!==$('#ta'))closeSlash();
 if(!b)return;
 if(b.tagName==='A')e.preventDefault();
 if(b.tagName==='INPUT'&&b.type==='checkbox'){ACT[b.dataset.a]&&ACT[b.dataset.a](b,e);return}
 const f=ACT[b.dataset.a];if(f)f(b,e);
});

/* ---------- composer events ---------- */
const ta=$('#ta');
ta.addEventListener('input',()=>{S.cErr=null;renderComposer();const v=ta.value;if(/^\/\S*$/.test(v))showSlash('/',v.slice(1));else{const mm=v.match(/@([\w-]*)$/);if(mm)showSlash('@',mm[1]);else closeSlash()}});
ta.addEventListener('keydown',e=>{
 const sl=$('#slash');
 if(!sl.classList.contains('hidden')){const items=$$('.mi',sl);let k=items.findIndex(x=>x.classList.contains('act'));if(e.key==='ArrowDown'||e.key==='ArrowUp'){e.preventDefault();if(items.length){items[k]?.classList.remove('act');k=(k+(e.key==='ArrowDown'?1:-1)+items.length)%items.length;items[k].classList.add('act')}return}if(e.key==='Enter'&&items[k]){e.preventDefault();ACT.slashPick(items[k]);return}if(e.key==='Escape'){closeSlash();return}}
 if(e.key==='Tab'&&!e.shiftKey&&!ta.value&&S.ghost&&!S.run){e.preventDefault();ACT.ghostAccept();return}
 if(e.key==='Enter'&&!e.shiftKey){e.preventDefault();send()}
 if(e.key==='ArrowUp'&&!ta.value){const last=[...S.msgs].reverse().find(m=>m.role==='user');if(last){e.preventDefault();ACT.editMsg($('#m-'+last.id+' .ubub')||$('#m-'+last.id))}}
});
ta.addEventListener('focus',()=>$('#comp').classList.add('focus'));
ta.addEventListener('blur',()=>$('#comp').classList.remove('focus'));
$('#file').addEventListener('change',e=>{addFiles(e.target.files);e.target.value=''});
$('.cin').addEventListener('dragover',e=>e.preventDefault());
$('.cin').addEventListener('drop',e=>{e.preventDefault();addFiles(e.dataTransfer.files)});
document.addEventListener('input',e=>{if(e.target.id==='hq'){S.hq=e.target.value;const pos=e.target.selectionStart;renderHist();const n=$('#hq');n.focus();n.setSelectionRange(pos,pos)}});
document.addEventListener('keydown',e=>{if(e.target.id==='ren'){if(e.key==='Enter')ACT.renOk();if(e.key==='Escape'){renaming=null;renderHist()}}if(e.target.classList?.contains('editbox')||e.target.closest?.('.editbox')){if(e.key==='Escape')ACT.editCancel(e.target)}if(e.key==='Escape'){closePop();if($('#modal').innerHTML)modal('')}});
$('#thread').addEventListener('scroll',()=>{const t=$('#thread');$('#jump').classList.toggle('hidden',t.scrollHeight-t.scrollTop-t.clientHeight<240)});

/* ---------- text selection popover ---------- */
let SELTXT='';
document.addEventListener('mouseup',e=>{if(e.target.closest('.pop'))return;setTimeout(()=>{const s=getSelection();const t=s.toString().trim();if(!t||s.rangeCount===0){return}const n=s.anchorNode&&(s.anchorNode.nodeType===1?s.anchorNode:s.anchorNode.parentElement);if(!n||!n.closest('.msg.ai .card'))return;SELTXT=t.length>160?t.slice(0,160)+'…':t;pop(null,`<div class="selpop"><button class="btn pri sm" data-a="selAsk">${ic('chat-centered-dots')}Ask About This</button><button class="btn ghost sm" data-a="selExplain">Explain</button><button class="ib sm" data-a="selCopy" aria-label="Copy">${ic('copy')}</button></div>`,{rect:s.getRangeAt(0).getBoundingClientRect(),above:true,center:true,noFocus:true,cls:'selwrap'})},10)});

