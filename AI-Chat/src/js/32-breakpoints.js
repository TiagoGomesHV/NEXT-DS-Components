/* ---------- Layout widths in the top bar: 1440+, 1024 and 810 ----------
   1440+: the product frame takes the space, navigation open with labels, chat as the user left it.
   1024:  the frame is 1024 px wide, navigation collapsed to icons.
   810:   the frame is 810 px wide, navigation collapsed, and the chat is full page only. */
(()=>{
 const BP=['1440','1024','810'];
 const nav=$('.vnav');
 nav.querySelectorAll('.nvi').forEach(b=>{const t=document.createElement('span');t.className='nl';t.textContent=b.dataset.v;b.append(t)});
 const navBtn=nav.querySelector('[data-v="Expand navigation"]');
 const setNav=open=>{S.navOpen=open;document.body.classList.toggle('navOpen',open);const l=open?'Collapse navigation':'Expand navigation';navBtn.setAttribute('aria-label',l);navBtn.title=l;navBtn.querySelector('.nl').textContent=l;navBtn.setAttribute('aria-expanded',open)};
 const setBp=v=>{
  if(!BP.includes(v))v='1440';const was=S.bp;S.bp=v;lsSet('iqchat-bp',v);document.body.dataset.bp=v;
  $$('#bpSeg button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.v===v));
  setNav(v==='1440');
  if(v==='810'){if(was!=='810')S.bpPrev=S.layout==='launcher'?(S.prevLayout||'side'):S.layout;if(S.layout!=='launcher')S.layout='full';S.prevLayout='full';S.big=false}
  else if(was==='810'){const L=S.bpPrev&&S.bpPrev!=='full'?S.bpPrev:'side';if(S.layout==='full')S.layout=L;S.prevLayout=L;if(L!=='full')S.histOpen=false}
  renderAll()};
 const _sn=ACT.simNav;
 Object.assign(ACT,{
  bp:b=>setBp(b.dataset.v),
  simNav:b=>{if(b.dataset.v==='Expand navigation'){setNav(!S.navOpen);return}_sn(b)}});
 /* at 810 the chat can only be full page: any other container switches back */
 const _ra=renderAll;renderAll=function(){if(S.bp==='810'&&['side','float','mobile'].includes(S.layout)){S.layout='full';S.big=false}return _ra.apply(this,arguments)};
 setBp(lsGet('iqchat-bp')||'1440');
})();

}
