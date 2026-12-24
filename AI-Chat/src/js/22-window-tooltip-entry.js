/* ---------- simulated VSP 360 dashboard around the chat (sample data) ---------- */
/* the simulated VSP 360 dashboard was removed: the product area always shows grey placeholders */
renderPools=function(){};
const _renderAllSim=renderAll;
renderAll=function(){const open=S.layout!=='launcher',fb=$('#aiFab');fb.setAttribute('aria-pressed',open);fb.title=fb.ariaLabel=open?'Close AI Chat':'Open AI Chat';$('#stage').classList.toggle('showl',(S.mode==='comp'&&S.cur==='B1.5')||(S.mode==='uc'&&S.ucCur==='1'));$('#simAv').textContent=S.mode==='uc'?UCP.ini:'DB';$('#simAv').title=S.mode==='uc'?UCP.n:'Daniel Brooks';return _renderAllSim()};
Object.assign(ACT,{
 acToggle:()=>{if(S.layout==='launcher'){S.layout=S.prevLayout&&S.prevLayout!=='launcher'?S.prevLayout:'float';if(S.layout!=='full')S.histOpen=false;renderAll();$('#ta').focus()}else ACT.closeChat()},
 acMenu:b=>pop(b,`<div class="mh">Open AI Chat as</div>${[['side','sidebar-simple','Side panel'],['float','chat-circle','Floating window'],['full','arrows-out','Full page']].map(([v,i,l])=>`<button class="mi" data-a="acOpen" data-v="${v}">${ic(i)}${l}${S.layout===v?`<span class="chk">${ic('check')}</span>`:''}</button>`).join('')}`),
 acOpen:b=>{closePop();ACT.layout(b)},
 hdrChat:()=>{if(S.layout==='launcher')ACT.acToggle();else ACT.closeChat()},
 simNav:b=>toast(`${b.dataset.v} is part of the simulated VSP 360 page`,'info'),
 hdrAsk:()=>ACT.acToggle()
});

const _scrollBottom=scrollBottom;scrollBottom=function(){_scrollBottom();const th=$('#thread');$('.conv').style.setProperty('--sbw',(th.offsetWidth-th.clientWidth)+'px')};
/* ---------- floating window: drag by the header, resize from any edge; side panel: resize width ---------- */
S.fw=null;S.sideW=lsGet('iqchat-sideW')||440;S.floatReturn=false;
/* chat history outside the full page: docks beside the chat by widening the container when there is room, otherwise covers the chat with a back button */
const HISTW=280;
function histMode(){const st=$('#stage');if(S.layout==='full'||S.layout==='launcher'||!(S.histOpen&&F().hist))return '';if(S.layout==='mobile')return 'over';
 const s=st.getBoundingClientRect();
 if(S.layout==='side'){if(innerWidth<=900)return 'over';return Math.min((S.sideW||440)+HISTW,s.width*.4)-HISTW>=360?'dock':'over'}
 if(S.layout==='float'){if(S.big)return s.width-48>=760+HISTW?'dock':'over';const x=S.fw?S.fw.x:s.width-24-400;return x-HISTW>=8?'dock':'over'}
 return 'over'}
function histDock(){const st=$('#stage'),m=histMode();st.classList.toggle('hdock',m==='dock');st.classList.toggle('hover',m==='over');
 const t=$('#hist .ph h3');if(t)t.textContent='Chat History';const b=$('#hist [data-a=histToggle]');if(!b)return;b.style.display=m==='dock'?'none':'';const ph=b.parentElement;if(ph.firstElementChild!==b)ph.insertBefore(b,ph.firstElementChild);
 const lbl=m==='over'?'Back to chat':'Collapse history';b.innerHTML=ic(m==='over'?'arrow-left':'arrow-right');b.setAttribute('aria-label',lbl);b.dataset.tip=lbl;b.classList.add('hback')}
/* history header: title bar, then New Chat, "Recent chats", search with a filter button; the chosen agent shows as an active tag */
function histHead(){const h=$('#hist');if(!h||h.classList.contains('hidden')||h.querySelector('.htop'))return;const ph=h.querySelector('.ph');if(!ph)return;
 ph.querySelector('[data-a=newChat]')?.remove();
 const field=h.querySelector('label.field'),wrap=field&&field.parentElement,hf=h.querySelector('.hfilt');
 const top=document.createElement('div');top.className='htop';
 const canF=S.hist==='normal'&&HIST.length,on=S.hAgent!==null;
 top.innerHTML=`<button class="btn sec hnew" data-a="newChat">${ic('plus')}New Chat</button><div class="hlbl">Recent chats</div><div class="hsrch"></div>${on?`<div class="htags"><span class="htag">${agav(S.hAgent,16)}${esc(AGENTS[S.hAgent].n)}<button class="ib sm" data-a="hAgent" data-v="" aria-label="Remove filter ${esc(AGENTS[S.hAgent].n)}" title="Remove filter">${ic('x')}</button></span></div>`:''}`;
 if(field){const sr=top.querySelector('.hsrch');field.querySelector('input').placeholder='Search…';sr.appendChild(field);if(canF)sr.insertAdjacentHTML('beforeend',`<button class="ib hfbtn ${on?'on':''}" data-a="hFiltMenu" aria-haspopup="menu" aria-pressed="${on}" aria-label="Filter by agent" title="Filter by agent">${ic('funnel')}</button>`)}
 wrap&&wrap.remove();hf&&hf.remove();ph.after(top)}
ACT.hFiltMenu=b=>pop(b,`<div class="mh">Filter by agent</div><button class="mi" data-a="hAgent" data-v="">${ic('users')}<span style="flex:1">All agents</span>${S.hAgent===null?`<span class="chk">${ic('check')}</span>`:''}</button>${AGENTS.slice(0,3).map((a,k)=>`<button class="mi" data-a="hAgent" data-v="${k}">${agav(k,24)}<span style="flex:1">${a.n}</span>${S.hAgent===k?`<span class="chk">${ic('check')}</span>`:''}</button>`).join('')}`);
{const _hA=ACT.hAgent;ACT.hAgent=b=>{closePop();_hA(b)}}
const _renderHistD=renderHist;renderHist=function(){const r=_renderHistD.apply(this,arguments);histHead();histDock();return r};
function applyWin(){const w=$('#chatwrap'),st=$('#stage');st.style.setProperty('--sideW',S.sideW+'px');
 if(S.layout==='float'&&S.fw&&!S.big){Object.assign(w.style,{left:S.fw.x+'px',top:S.fw.y+'px',width:S.fw.w+'px',height:S.fw.h+'px',right:'auto',bottom:'auto'})}
 else['left','top','width','height','right','bottom'].forEach(k=>w.style[k]='')
 histDock();if(st.classList.contains('hdock')&&S.layout==='float'&&S.fw&&!S.big){w.style.left=(S.fw.x-HISTW)+'px';w.style.width=(S.fw.w+HISTW)+'px'}}
(()=>{const w=$('#chatwrap');
 ['n','s','e','w','ne','nw','se','sw'].forEach(d=>{const h=document.createElement('div');h.className='rz rz-'+d;h.dataset.rz=d;h.setAttribute('aria-hidden','true');w.appendChild(h)});
 const side=document.createElement('div');side.className='rzside';side.setAttribute('role','separator');side.setAttribute('aria-orientation','vertical');side.setAttribute('aria-label','Resize the side panel');side.tabIndex=0;side.title='Drag to resize';w.appendChild(side);
 const stageR=()=>$('#stage').getBoundingClientRect();
 const cur=()=>{const s=stageR(),r=w.getBoundingClientRect();return {x:r.left-s.left,y:r.top-s.top,w:r.width,h:r.height}};
 const clamp=(f)=>{const s=stageR();f.w=Math.max(320,Math.min(f.w,s.width-16));f.h=Math.max(360,Math.min(f.h,s.height-16));f.x=Math.max(8,Math.min(f.x,s.width-f.w-8));f.y=Math.max(8,Math.min(f.y,s.height-f.h-8));return f};
 const track=(e,move)=>{e.preventDefault();const t=e.currentTarget||e.target;t.setPointerCapture&&t.setPointerCapture(e.pointerId);document.body.classList.add('dragging');const mv=ev=>move(ev.clientX-e.clientX,ev.clientY-e.clientY);const up=()=>{document.body.classList.remove('dragging');removeEventListener('pointermove',mv);removeEventListener('pointerup',up)};addEventListener('pointermove',mv);addEventListener('pointerup',up)};
 w.addEventListener('pointerdown',e=>{
  if(S.layout==='float'&&!S.big){
   const h=e.target.closest('[data-rz]');
   if(h){const d=h.dataset.rz,f0=cur();return track(e,(dx,dy)=>{const f={...f0};if(d.includes('e'))f.w=f0.w+dx;if(d.includes('s'))f.h=f0.h+dy;if(d.includes('w')){f.w=f0.w-dx;f.x=f0.x+dx}if(d.includes('n')){f.h=f0.h-dy;f.y=f0.y+dy}S.fw=clamp(f);applyWin()})}
   if(e.target.closest('.chead')&&!e.target.closest('button,a,input,select')){const f0=cur();return track(e,(dx,dy)=>{S.fw=clamp({...f0,x:f0.x+dx,y:f0.y+dy});applyWin()})}}
  if(S.layout==='side'&&e.target.closest('.rzside')){const w0=w.getBoundingClientRect().width;return track(e,dx=>{const s=stageR();S.sideW=Math.round(Math.max(360,Math.min(w0-dx,s.width*.4)));lsSet('iqchat-sideW',S.sideW);applyWin()})}});
 side.addEventListener('keydown',e=>{if(e.key==='ArrowLeft'||e.key==='ArrowRight'){e.preventDefault();const s=stageR();S.sideW=Math.max(360,Math.min(S.sideW+(e.key==='ArrowLeft'?24:-24),s.width*.4));lsSet('iqchat-sideW',S.sideW);applyWin()}});
})();
const _renderAllWin=renderAll;
renderAll=function(){{const hb=$('#hdrChat');if(hb){const on=S.layout!=='launcher';hb.setAttribute('aria-pressed',on);hb.setAttribute('aria-label',on?'Close AI Chat':'Open AI Chat')}}if(S.layout!=='full')S.floatReturn=S.layout==='float'?false:S.floatReturn;const r=_renderAllWin();applyWin();
 if(S.layout==='full'&&S.floatReturn){const b=$('#chead [data-a=toSide]');if(b){b.dataset.a='toFloat';b.title=b.ariaLabel='Back to floating window'}}return r};
const _closePop=closePop;closePop=function(){_closePop();$$('.cswitch[aria-expanded=true]').forEach(b=>b.setAttribute('aria-expanded','false'))};
Object.assign(ACT,{
 cMenu:b=>{pop(b,`<div class="mh">Switch to</div>${['float','side','full'].map(v=>`<button class="mi ${S.layout===v?'cur':''}" role="menuitemradio" aria-checked="${S.layout===v}" data-a="cSet" data-v="${v}">${ic(CONT[v][0],'ci-'+v)}${CONT[v][1]}${S.layout===v?`<span class="chk">${ic('check')}</span>`:''}</button>`).join('')}`);const r=b.getBoundingClientRect(),pp=$('#pop .pop');if(pp)pp.style.left=Math.max(8,r.right-pp.offsetWidth)+'px';b.setAttribute('aria-expanded','true')},
 cSet:b=>{closePop();S.floatReturn=false;if(b.dataset.v!==S.layout)ACT.layout(b)},
 bigToggle:()=>{S.floatReturn=true;S.big=false;S.layout='full';renderAll()},
 toFloat:()=>{S.floatReturn=false;S.layout='float';renderAll()}
});

const _renderThreadW=renderThread;renderThread=function(){_renderThreadW();const c=$('.conv');c.classList.toggle('welc',!S.msgs.length);c.style.setProperty('--cheadH',$('#chead').offsetHeight+'px')};
/* settings controls behave as radio groups for assistive tech */
$$('#settings .seg').forEach(g=>{g.setAttribute('role','radiogroup');g.querySelectorAll('button').forEach(b=>b.setAttribute('role','radio'))});
const syncRadios=()=>$$('#settings .seg button').forEach(b=>b.setAttribute('aria-checked',b.getAttribute('aria-pressed')==='true'));
new MutationObserver(syncRadios).observe($('#settings'),{subtree:true,attributes:true,attributeFilter:['aria-pressed']});syncRadios();
/* chips stay on one line; a truncated chip shows its full text as a tooltip */
const markML=()=>$$('#col .chip').forEach(c=>{c.removeAttribute('title');if(c.scrollWidth>c.clientWidth+1)c.dataset.tip=c.textContent.trim();else delete c.dataset.tip});
new ResizeObserver(markML).observe($('#thread'));new MutationObserver(markML).observe($('#col'),{childList:true,subtree:true});
/* ---------- NEXT DS tooltip: replaces every native title tooltip and the chart labels ----------
   Text tooltip: white container, 1px border-default, 8px radius, container-shadow, 14/24 text.
   Data tooltip (charts): title and unit/date, divider, then label + value rows with colour dots. */
const TIP=document.createElement('div');TIP.className='dstip';TIP.id='dstip';TIP.setAttribute('role','tooltip');TIP.hidden=true;document.body.appendChild(TIP);
let tipEl=null,tipT=0;
const tipSrc=t=>t&&t.closest&&t.closest('[title],[data-tip],[data-tiprows]');
function tipText(el){if(el.hasAttribute('title')){const t=el.getAttribute('title');el.removeAttribute('title');if(t){el.dataset.tip=t;if(!el.getAttribute('aria-label')&&!el.textContent.trim())el.setAttribute('aria-label',t)}}return el.dataset.tip||''}
function tipShow(el){const rows=el.dataset.tiprows;let html='';
 if(rows){let r=[];try{r=JSON.parse(rows)}catch(e){}html=`<div class="th"><b>${esc(el.dataset.tiptitle||'')}</b><span>${esc(el.dataset.tipunit||'')}</span></div><div class="tr">${r.map(([l,v,c])=>`<div><span><i style="background:${c}"></i>${esc(l)}</span><span>${esc(v)}</span></div>`).join('')}</div>`;TIP.className='dstip data'}
 else{const t=tipText(el);if(!t)return;html=esc(t);TIP.className='dstip'}
 tipEl=el;TIP.innerHTML=html;TIP.hidden=false;el.setAttribute('aria-describedby','dstip');tipPlace();tipWatch()}
function tipPlace(){if(!tipEl)return;const r=tipEl.getBoundingClientRect(),w=TIP.offsetWidth,h=TIP.offsetHeight;let x=r.left+r.width/2-w/2,y=r.top-h-8;if(y<8)y=r.bottom+8;x=Math.max(8,Math.min(x,innerWidth-w-8));TIP.style.left=x+'px';TIP.style.top=y+'px'}
function tipHide(){clearTimeout(tipT);if(tipEl)tipEl.removeAttribute('aria-describedby');tipEl=null;TIP.hidden=true}
function tipWatch(){if(!tipEl)return;if(!document.contains(tipEl)||!tipEl.offsetParent)return tipHide();requestAnimationFrame(tipWatch)}
document.addEventListener('pointerover',e=>{if(e.pointerType==='touch')return;const el=tipSrc(e.target);if(el===tipEl)return;tipHide();if(!el)return;if(el.hasAttribute('title'))tipText(el);tipT=setTimeout(()=>tipShow(el),350)});
document.addEventListener('pointerout',e=>{const el=tipSrc(e.target);if(el&&el.contains(e.relatedTarget))return;if(el&&(el===tipEl||!tipEl))tipHide()});
document.addEventListener('focusin',e=>{const el=tipSrc(e.target);tipHide();if(el&&e.target.matches(':focus-visible'))tipShow(el)});
document.addEventListener('focusout',tipHide);
document.addEventListener('pointerdown',tipHide,true);
document.addEventListener('keydown',e=>{if(e.key==='Escape')tipHide()});
addEventListener('scroll',tipHide,true);addEventListener('resize',tipHide);
/* convert title attributes as soon as they appear, so the browser's own tooltip never shows */
const tipSweep=root=>{(root.querySelectorAll?root:document).querySelectorAll('[title]').forEach(tipText);if(root.hasAttribute&&root.hasAttribute('title'))tipText(root)};
tipSweep(document.body);new MutationObserver(ms=>ms.forEach(m=>{if(m.type==='attributes'){if(m.target.hasAttribute('title'))tipText(m.target)}else m.addedNodes.forEach(n=>n.nodeType===1&&tipSweep(n))})).observe(document.body,{subtree:true,childList:true,attributes:true,attributeFilter:['title']});
/* prompt chips and the agent chip: when the text is truncated, hovering or focusing it shows the full name as a tooltip */
/* truncated? compares the full text width with the box, so sub-pixel overflow that still shows "…" counts */
const isTrunc=el=>{if(el.scrollWidth>el.clientWidth+1)return true;const r=document.createRange();r.selectNodeContents(el);const cs=getComputedStyle(el);const box=el.clientWidth-parseFloat(cs.paddingLeft)-parseFloat(cs.paddingRight);return r.getBoundingClientRect().width>box+0.25};
const truncTip=e=>{const ch=e.target&&e.target.closest&&e.target.closest('.chip');if(ch){ch.removeAttribute('title');if(isTrunc(ch))ch.dataset.tip=ch.textContent.trim();else delete ch.dataset.tip;return}const b=e.target&&e.target.closest&&e.target.closest('.agentbtn');if(!b)return;const n=b.querySelector('.an');if(n&&isTrunc(n))b.dataset.tip=n.textContent.trim();else delete b.dataset.tip};
document.addEventListener('pointerover',truncTip,true);document.addEventListener('focusin',truncTip,true);
/* search the component list: matches ID, name, description and source tags across the current part */
S.bq='';$('#bsearch').addEventListener('input',e=>{S.bq=e.target.value;renderBoard()});
$('#bsearch').addEventListener('keydown',e=>{if(e.key==='Escape'&&S.bq){e.stopPropagation();ACT.bsClear()}});
ACT.bsClear=()=>{S.bq='';$('#bsearch').value='';renderBoard();$('#bsearch').focus()};
if(S.mode==='uc')ucReset();

/* Controls panel: shown or hidden from the prototype bar; a drawer on small screens */
const ctlSet=on=>{document.body.classList.toggle('ctlOn',on);const b=$('#ctlTog');b.innerHTML=ic('sliders-horizontal')+`<span>${on?'Hide':'Show'} Component Controls</span>`;b.setAttribute('aria-expanded',on);if(innerWidth>900)lsSet('iqchat-ctl',on)};
ACT.ctlTog=()=>ctlSet(!document.body.classList.contains('ctlOn'));ACT.board=ACT.ctlTog;
ctlSet(innerWidth>900&&lsGet('iqchat-ctl')!==false);
$('#board').addEventListener('click',e=>{if(e.target.closest('[data-sc]')&&innerWidth<=900)ctlSet(false)});
new ResizeObserver(()=>document.body.style.setProperty('--pocH',$('.poc').offsetHeight+'px')).observe($('.poc'));

/* entry point: the AI Chat button in the header (default) or the floating AI button.
   The floating window belongs to the floating button; side panel, full page and mobile to the header. */
S.entry='header';
const _renderAllEntry=renderAll;
renderAll=function(){const L=S.layout;if(S.entryLock)S.entry=S.entryLock;else if(L==='float')S.entry='fab';else if(L!=='launcher')S.entry='header';
 document.body.classList.toggle('entryFab',S.entry==='fab');return _renderAllEntry.apply(this,arguments)};
ACT.hdrChat=()=>{if(S.layout!=='launcher')return ACT.closeChat();S.layout=S.prevLayout&&!['launcher','float'].includes(S.prevLayout)?S.prevLayout:'side';if(S.layout!=='full')S.histOpen=false;renderAll();$('#ta').focus()};
{const _t=ACT.acToggle;ACT.acToggle=()=>{if(S.layout==='launcher'&&S.entry==='fab'&&!S.entryLock)S.prevLayout='float';_t()}}

/* header entry: the header button opens and closes the chat, so the chat header has no X.
   The side panel slides in from the right when opened and slides back out when closed. */
{const _rh=renderHeader;renderHeader=function(){_rh.apply(this,arguments);if(S.entry==='header'&&!S.entryLock)$$('#chead [data-a=closeChat]').forEach(x=>{x.dataset.a='hdrChat'})}}
{const still=()=>matchMedia('(prefers-reduced-motion: reduce)').matches;
 const slide=(from,to,ease,ms)=>$('#chatwrap').animate([{transform:from},{transform:to}],{duration:ms,easing:ease});
 const _h=ACT.hdrChat;
 ACT.hdrChat=()=>{if(S.sliding)return;
  if(S.layout!=='launcher'){if(S.layout!=='side'||still())return _h();S.sliding=true;closePop();slide('translateX(0)','translateX(100%)','cubic-bezier(.4,0,1,1)',220).finished.then(()=>{S.sliding=false;_h()});return}
  _h();if(S.layout==='side'&&!still()){S.sliding=true;slide('translateX(100%)','translateX(0)','cubic-bezier(0,0,.2,1)',280).finished.then(()=>{S.sliding=false})}}}

/* prototype settings (gear in the prototype bar): VSP 360 content or grey placeholders, placeholders by default */


