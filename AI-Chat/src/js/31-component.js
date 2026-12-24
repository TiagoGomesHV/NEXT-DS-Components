/* ---------- AI Chat Component: the Controls panel has two tabs ----------
   Component: what changes from one chat to another, as checkboxes grouped by area (GROUPS below).
              Everything else is always on. A change shows in the chat at once.
   Examples:  answers a user gets by typing something, and error states, forced in one click, each in a fresh chat. */
(()=>{
 const LS='iqchat-feat3',TAB='iqchat-tab2';
 /* what changes from one chat to another, as checkboxes [id, label, description, on by default, note shown while off].
    Ids from src/kit.js go through iqKit; caps, prompts and disclaimer are body classes (src/component.css).
    Everything else is part of every chat */
 const GROUPS=[
  ['Agent and model',[
   ['agent','Agent switch','Pick which agent to talk to from the chat header.',0],
   ['model','Model selector','A chip in the prompt box for the model, the reasoning level and Show reasoning.',0]]],
  ['Welcome screen',[
   ['caps','AI capabilities','What the agent can and can\u2019t do, under the greeting.',0],
   ['prompts','Suggested prompts','Prompts to start with, about what the user is viewing.',1]]],
  ['Prompt box',[
   ['connectors','Data sources','Pick which data sources the AI may use, from the + menu.',0],
   ['context','Context bar','The object the chat is about, as a chip under the prompt box.',0],
   ['disclaimer','Disclaimer','\u201cAI may be inaccurate\u201d under the prompt box.',1,'This disclaimer can be added in the user preferences panel as a generic disclaimer.']]],
  ['Transparency',[
   ['trace','Trace panel','For each answer: agent, model, sources, steps, tools, time and tokens.',0]]]];
 const FLIST=GROUPS.flatMap(g=>g[1]);
 const TOG=FLIST.map(f=>f[0]),DEF=FLIST.filter(f=>f[3]).map(f=>f[0]);
 const KITT=TOG.filter(k=>iqKit.ALLF.includes(k)),BODY=TOG.filter(k=>!iqKit.ALLF.includes(k));
 const ALWAYS=iqKit.ALLF.filter(k=>!KITT.includes(k));

 /* examples: [state id, label, what to type (~ how it happens), its own run if it has one] */
 const EX=[
  ['Answers',[
   ['5.1','Formatted answer with options','Summarise incidents resolved in February'],
   ['5.4','Chart or table','Show capacity trend for the last 6 months'],
   ['5.5','Code block','How do I expand Pool 03 from the CLI?'],
   ['5.9','Object chips','What is driving Pool 03 growth?'],
   ['5.2','File to download','~Ask for a report, then pick a format'],
   ['6.4','Answer with reasoning','Should I expand or migrate?',()=>{S.showR=true;return OLD['6.4'][3]()}],
   [null,'Answer without reasoning','Should I expand or migrate?',()=>{S.noR=true;S.showR=false;return exchange('Should I expand or migrate?',C.reason(),{think:1600})}],
   ['5.7','Steps','Plan capacity for next quarter'],
   ['10.1','Tool calls','Forecast Pool 03 for the next 90 days'],
   ['5.8','Cited sources','Why is Pool 03 flagged?'],
   ['10.10','Not sure','Is the firmware on G370 up to date?'],
   ['10.9','Personal data hidden','Who owns Pool 03?']]],
  ['Questions and approvals',[
   ['5.11','Asks which one','Which pool is almost full?'],
   ['5.12','Asks for the format','Create a capacity report for finance'],
   ['5.10','Shows the change first','Expand Pool 03'],
   ['10.3','Approval before running','Schedule a snapshot of Pool 03']]],
  ['Handoffs',[
   ['10.5','Talk to a person','I need a specialist'],
   ['10.6','Another agent takes over','~Ask for something another agent handles']]],
  ['When an answer goes wrong',[
   ['6.6','Stopped by the user','~Press Stop while the answer is written'],
   ['6.7','Fails partway','~The connection drops mid-answer'],
   ['6.8','Partly done','~One step fails, the rest succeed'],
   ['10.2','A tool fails','~A tool returns an error'],
   ['6.9','Reaches the length limit','~Ask for a very long answer']]],
  ['Prompt box errors',[
   ['10.8','Personal data blocked','~Type an email address or ID number'],
   ['8.9','Too long to send','~Paste more than 2,000 characters'],
   ['8.7','File not accepted','~Attach an unsupported file'],
   ['8.8','Upload fails','~The connection drops during an upload']]],
  ['System errors',[
   ['10.11','Offline','~The connection is lost'],
   ['10.12','Usage limit reached','~Credits run out'],
   ['10.13','Takes too long','~The agent doesn\u2019t answer in time'],
   ['10.14','Session expired','~The sign-in times out'],
   ['10.15','Conversation too long','~The context is full'],
   ['3.4','Agent not available','~The agent isn\u2019t deployed yet']]]];

 const COMP_SECS=GROUPS.map(g=>[g[0]]);
 PARTS.length=0;
 PARTS.push({n:1,k:'C',t:'Component',s:'Component',d:'Turn on only what this chat needs.',secs:COMP_SECS.map(x=>[x[0],[]])},
            {n:2,k:'E',t:'Examples',s:'Examples',d:'Replies a user gets by typing something, and error states. Pick one to see it in the chat. You can also type in the prompt box.',secs:EX.map(x=>[x[0],[]])});
 ALL.length=0;
 const NOR="The agent answers without showing how it thinks: Processing… while it works, then the answer, with no reasoning above it. It is what people see when Show reasoning is off in the model chip.";
 EX.forEach(([t,its],si)=>its.forEach(([o,l,type,run],ii)=>{const x=o?OLD[o]:null;ALL.push({part:2,sec:si,o,id:`E${si+1}.${ii+1}`,l,type,h:o?DESC[o]||x[2]:NOR,run:run||x[3],src:[]})}));

 /* features */
 let feats=Array.isArray(lsGet(LS))?lsGet(LS).filter(x=>TOG.includes(x)):DEF.slice();
 const kit=()=>{iqKit.set([...ALWAYS,...feats.filter(k=>KITT.includes(k))]);BODY.forEach(k=>document.body.classList.toggle('no-'+k,!feats.includes(k)))};
 const ctxSync=()=>{if(!iqKit.has('context'))S.ctx=null;else if(!S.ctx&&!S.msgs.length)S.ctx='Pool 03'};
 const applyF=()=>{kit();lsSet(LS,feats);ctxSync();renderAll()};
 const setF=(k,v)=>{feats=v?[...new Set([...feats,k])]:feats.filter(x=>x!==k);applyF()};
 /* reasoning shows unless Show reasoning is off in the model chip, or an example asks for an answer without it */
 S.showR=true;
 window.iqShowsR=()=>!S.noR&&(!iqKit.has('model')||S.showR);
 const _A=A;A=function(parts,extra={}){if(!iqShowsR()){extra=Object.assign({},extra);delete extra.reasoning;parts=(parts||[]).map(p=>p&&p.t==='p'&&p.text?Object.assign({},p,{text:p.text.replace(/\s*\(\[\[see-reasoning\]\]\)/g,'').replace(/\[\[see-reasoning\]\]/g,'')}):p)}return _A(parts,extra)};
 const sw=(on,name,desc,attrs,locked)=>`<button class="pswitch ${locked?'locked':''}" role="switch" aria-checked="${on}" ${locked?'aria-disabled="true"':''} ${attrs}><span><b>${esc(name)}</b><span class="cap">${esc(desc)}</span></span><span class="sw"></span></button>`;
 const secHTML=(key,si,title,count,body)=>{const cl=(lsGet('iqchat-closed2')||[]).includes(key);return `<div class="sec ${cl?'closed':''}"><button class="sec-h" data-sec="${key}" aria-expanded="${!cl}"><span class="n">${si+1}</span>${esc(title)}${ic('caret-down')}<span class="c">${count}</span></button><div class="items">${body}</div></div>`};
 const tx=t=>t[0]==='~'?esc(t.slice(1)):`\u201c${esc(t)}\u201d`;

 function compBoard(){
  return GROUPS.map(([t,fs])=>`<section class="cgrp"><h3>${esc(t)}</h3>${fs.map(([k,nm,d,,off])=>{const on=feats.includes(k);return `<label class="cbox"><input type="checkbox" data-a="featTgl" data-v="${k}" ${on?'checked':''}><span><span class="l">${esc(nm)}</span><span class="cap">${esc(d)}</span>${off&&!on?`<span class="cap cnote">${ic('info')}${esc(off)}</span>`:''}</span></label>`}).join('')}</section>`).join('');
 }
 function exBoard(){
  return PARTS[1].secs.map(([t],si)=>{const its=ALL.filter(i=>i.sec===si);return secHTML('2-'+si,si,t,its.length,its.map(i=>{return `<button class="it ex ${S.seen.has(i.id)?'seen':''} ${S.cur===i.id?'cur':''}" data-sc="${i.id}"><span class="id">${i.id}</span><span class="il"><span>${esc(i.l)}</span><span class="cap extype">${tx(i.type)}</span></span></button>`}).join(''))}).join('');
 }
 renderBoard=function(){
  $('#parts').innerHTML=PARTS.map(p=>`<button role="tab" aria-selected="${p.n===S.part}" data-part="${p.n}">${p.s}</button>`).join('');
  $('#board').innerHTML=S.part===1?compBoard():exBoard();
 };
 setHint=function(i){
  const P=PARTS[S.part-1];
  if(i&&i.feat){$('#hint').innerHTML=`<b>${esc(i.l)} ${i.on?'on':'off'}</b><p>${esc(i.h)}</p>`;return}
  $('#hint').innerHTML=i?`<b>${i.id} \u00b7 ${esc(i.l)}</b><p>${esc(i.h)}</p><p class="cap">${i.type[0]==='~'?'How it happens: '+esc(i.type.slice(1)):'Type: '+tx(i.type)}</p>`:`<b>${esc(P.s)}</b><p>${esc(P.d)}</p>`};
 const _setPart=setPart;
 setPart=function(n){lsSet(TAB,n);lsSet('iqchat-closed2',(lsGet('iqchat-closed2')||[]).filter(k=>!k.startsWith(n+'-')));S.noR=false;S.showR=true;_setPart(n);kit();ctxSync();renderAll()};

 /* each example starts in a fresh chat */
 $('#board').addEventListener('click',e=>{const b=e.target.closest('[data-sc]');if(!b)return;const i=ALL.find(x=>x.id===b.dataset.sc);if(!i)return;
  stopRun();ACT.reset()},true);
 $('#board').addEventListener('click',()=>{if(S.part===2)S.ctlForce=iqKit.has('model')});

 Object.assign(ACT,{
  featTgl:b=>{const k=b.dataset.v;setF(k,b.checked);renderBoard();const nb=$(`#board [data-v="${k}"]`);nb&&nb.focus()}
 });

 S.part=[1,2].includes(lsGet(TAB))?lsGet(TAB):1;
 kit();ctxSync();renderBoard();setHint(null);renderAll();
})();

