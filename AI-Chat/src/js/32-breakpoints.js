/* ---------- Breakpoints in the top bar: 1440+, 1024 and 810 ----------
   The buttons set the width of the product frame. What the page does follows the frame's real width,
   so resizing the window gives the same result as picking a button:
   wide (1400 px and up): navigation open with labels, chat as the user left it.
   mid (960 to 1399 px):  navigation collapsed to icons.
   narrow (under 960 px): navigation collapsed and can't be expanded; the chat is full page only,
                          and history opens over the chat with a back button. */
(()=>{
 const BP=['1440','1024','810'];
 const nav=$('.vnav'),frame=$('.simframe');
 nav.querySelectorAll('.nvi').forEach(b=>{const t=document.createElement('span');t.className='nl';t.textContent=b.dataset.v;b.append(t)});
 const navBtn=nav.querySelector('[data-v="Expand navigation"]');
 const setNav=open=>{S.navOpen=open;document.body.classList.toggle('navOpen',open);const l=open?'Collapse navigation':'Expand navigation';navBtn.setAttribute('aria-label',l);navBtn.title=l;navBtn.querySelector('.nl').textContent=l;navBtn.setAttribute('aria-expanded',open)};
 const sizeOf=w=>w>=1400?'wide':w>=960?'mid':'narrow';
 /* apply what a frame width means; only acts when the size class changes */
 const setSize=v=>{
  const was=S.size;if(v===was)return;S.size=v;document.body.dataset.size=v;
  setNav(v==='wide');
  if(v==='narrow'){S.bpPrev=S.layout==='launcher'?(S.prevLayout||'side'):S.layout;if(S.layout!=='launcher'){if(S.layout!=='full')S.histOpen=false;S.layout='full'}S.prevLayout='full';S.big=false}
  else if(was==='narrow'){const L=S.bpPrev&&S.bpPrev!=='full'?S.bpPrev:'side';if(S.layout==='full')S.layout=L;S.prevLayout=L;if(L!=='full')S.histOpen=false}
  if(was)renderAll()};
 const measure=()=>setSize(sizeOf(frame.getBoundingClientRect().width));
 const setBp=v=>{
  if(!BP.includes(v))v='1440';S.bp=v;lsSet('iqchat-bp',v);document.body.dataset.bp=v;
  $$('#bpSeg button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.v===v));
  measure()};
 const _sn=ACT.simNav;
 Object.assign(ACT,{
  bp:b=>setBp(b.dataset.v),
  simNav:b=>{if(b.dataset.v==='Expand navigation'){if(S.size!=='narrow')setNav(!S.navOpen);return}_sn(b)}});
 /* narrow: the chat can only be full page; any other container switches back */
 const _ra=renderAll;renderAll=function(){if(S.size==='narrow'&&['side','float','mobile'].includes(S.layout)){S.layout='full';S.big=false}return _ra.apply(this,arguments)};
 /* narrow: history takes the chat's place instead of docking beside it */
 const _hm=histMode;histMode=function(){if(S.size==='narrow'&&S.layout==='full'&&S.histOpen&&F().hist)return 'over';return _hm.apply(this,arguments)};
 setBp(lsGet('iqchat-bp')||'1440');
 new ResizeObserver(measure).observe(frame);
})();

}
