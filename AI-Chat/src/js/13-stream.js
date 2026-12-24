/* ---------- streaming engine ---------- */
let RUN=0;
const SPD={slow:[1,90],normal:[2,40],instant:[9999,0]};
function stopRun(state='stopped'){if(!S.run)return;const m=S.run.m;RUN++;S.run=null;if(m.state==='thinking'||m.state==='streaming'){m.state=state;m.time=now()}updMsg(m);renderComposer()}
async function stream(m,o={}){
 const my=++RUN;S.run={id:my,m};const alive=()=>RUN===my;
 m.state='thinking';m.rShown=0;m.parts.forEach(p=>{p.vis=false;if(p.t==='p')p.shown=0});updMsg(m);renderComposer();scrollBottom();say_sr('Assistant is thinking');
 const tk=S.speed==='instant'?120:(o.think??900);
 if(m.reasoning){const L=m.reasoning.split('\n');for(let k=0;k<L.length;k++){m.rShown=k+1;updMsg(m);scrollBottom();await sleep(o.think===Infinity?900:Math.max(60,tk/L.length));if(!alive())return}}
 if(o.think===Infinity)return;
 if(!m.reasoning){await sleep(tk);if(!alive())return}
 m.state='streaming';updMsg(m);
 const [step,d]=SPD[S.speed];
 for(let i=0;i<m.parts.length;i++){
  const p=m.parts[i];
  if(o.failAt===i){m.state=o.failState||'error';break}
  if(o.stopAt===i){m.state='stopped';break}
  p.vis=true;
  if(p.t==='p'){const n=p.text.split(' ').length;while(p.shown<n){p.shown=Math.min(n,p.shown+step);updMsg(m);scrollBottom();if(o.stopAtWord&&p.shown>=o.stopAtWord&&i===o.stopPart){m.state=o.stopState||'stopped';break}await sleep(d);if(!alive())return}if(m.state!=='streaming')break;delete p.shown}
  else if(p.t==='steps'||p.t==='tools'){updMsg(m);for(const s of p.items){s.s='running';updMsg(m);scrollBottom();await sleep(S.speed==='instant'?60:(s.ms?Math.min(s.ms,1600):900));if(!alive())return;s.s=s.f||'done';updMsg(m)}}
  else{updMsg(m);scrollBottom();await sleep(d*3);if(!alive())return}
 }
 if(!alive())return;
 if(m.state==='streaming')m.state=o.end||'done';
 m.time=now();S.run=null;S.ghost=m.state==='done'?ghostFrom(m):null;updMsg(m);renderComposer();renderTrace();scrollBottom();say_sr('Response complete');
 if(o.after)o.after(m);
}
function scrollBottom(){const t=$('#thread');if(t.scrollHeight-t.scrollTop-t.clientHeight<200||S.run)t.scrollTop=t.scrollHeight}
function ghostFrom(m){for(let i=m.parts.length-1;i>=0;i--){const p=m.parts[i];if((p.t==='chips'||p.t==='follow')&&p.items.length)return p.items[0];if(p.t==='clarify'&&!p.done)return p.opts[0].l}return null}
async function exchange(u,parts,o={},ex={}){stopRun();S.ghost=null;if(u){S.msgs.push(U(u,ex.u||{}));S.objs=[];renderComposer()}if(S.title==='New conversation'&&u)S.title=u.length>40?u.slice(0,40)+'…':u;const m=A(parts,ex.a||{});S.msgs.push(m);renderAll();await stream(m,o);return m}

