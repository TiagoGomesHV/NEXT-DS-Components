/* ---------- scenarios ---------- */
const go=fn=>async()=>{await fn()};
const ensureLayout=l=>{if(S.layout!==l){S.layout=l;if(l!=='full')S.histOpen=false;else S.histOpen=true}};
const lnkUrl=v=>{v=v.trim();if(!v||/\s/.test(v))return null;if(!/^https?:\/\//i.test(v)){if(/^[a-z][a-z0-9+.-]*:/i.test(v)&&!/^[^:\/]+:\d/.test(v))return null;v='https://'+v}try{const u=new URL(v);const h=u.hostname;if(!/^https?:$/.test(u.protocol))return null;if(h!=='localhost'&&!/^([a-z0-9]([a-z0-9-]*[a-z0-9])?\.)+[a-z]{2,}$/i.test(h)&&!/^\d{1,3}(\.\d{1,3}){3}$/.test(h))return null;return u.href}catch(e){return null}};
const lnkCheck=show=>{const i=$('#lnk');if(!i)return;const v=i.value.trim(),ok=!!lnkUrl(v);$('#lnkBtn').disabled=!ok;$('#lnkOk').classList.toggle('hidden',!ok);const bad=show&&v&&!ok;$('#lnkF').style.borderColor=bad?'var(--semantic-negative)':'';i.setAttribute('aria-invalid',bad?'true':'false');if(ok||!v)$('#lnkErr').innerHTML='';else if(show)$('#lnkErr').innerHTML=`<div class="ferr">${ic('warning-circle')} That doesn't look like a web address. Try something like docs.example.com/page</div>`};
const midT=(n,max=24)=>{if(n.length<=max)return n;const d=n.lastIndexOf('.'),ext=d>0&&n.length-d<=6?n.slice(d):'';const tail=Math.min(6,n.length-ext.length);return n.slice(0,max-ext.length-tail-1)+'…'+n.slice(n.length-ext.length-tail)};
const MV=["M-7.00 8.00 C-7.00 6.00 -7.00 4.00 -7.00 2.00;M-7.00 8.00 C-7.00 6.00 -7.00 4.00 -7.00 2.00;M-8.66 5.00 C-5.77 0.00 -2.89 -5.00 0.00 -10.00;M-8.66 5.00 C-5.77 0.00 -2.89 -5.00 0.00 -10.00;M-7.79 4.50 C-11.26 -1.50 -6.93 -9.00 0.00 -9.00;M-7.79 4.50 C-11.26 -1.50 -6.93 -9.00 0.00 -9.00;M-7.79 -4.50 C-7.79 -4.50 -7.79 -4.50 -7.79 -4.50;M-7.79 -4.50 C-7.79 -4.50 -7.79 -4.50 -7.79 -4.50;M-3.54 -6.80 C-3.54 -6.80 -3.54 -6.80 -3.54 -6.80;M1.74 -5.91 C1.74 -5.91 1.74 -5.91 1.74 -5.91;M6.25 -3.29 C6.25 -3.29 6.25 -3.29 6.25 -3.29;M8.84 -0.44 C8.84 -0.44 8.84 -0.44 8.84 -0.44;M8.26 1.98 C8.26 1.98 8.26 1.98 8.26 1.98;M4.04 3.84 C4.04 3.84 4.04 3.84 4.04 3.84;M-2.05 4.81 C-2.05 4.81 -2.05 4.81 -2.05 4.81;M-7.00 4.04 C-7.00 4.04 -7.00 4.04 -7.00 4.04;M-8.99 0.78 C-8.99 0.78 -8.99 0.78 -8.99 0.78;M-7.79 -4.50 C-7.79 -4.50 -7.79 -4.50 -7.79 -4.50;M-8.12 -4.15 C-8.12 -4.15 -8.12 -4.15 -8.12 -4.15;M-8.31 -3.11 C-8.31 -3.11 -8.31 -3.11 -8.31 -3.11;M-8.28 -1.38 C-8.28 -1.38 -8.28 -1.38 -8.28 -1.38;M-8.02 1.06 C-8.02 1.06 -8.02 1.06 -8.02 1.06;M-7.56 4.18 C-7.56 4.18 -7.56 4.18 -7.56 4.18;M-7.00 8.00 C-7.00 8.00 -7.00 8.00 -7.00 8.00;M-7.00 8.00 C-7.00 3.33 -7.00 -1.33 -7.00 -6.00;M-7.00 8.00 C-7.00 6.00 -7.00 4.00 -7.00 2.00;M-7.00 8.00 C-7.00 6.00 -7.00 4.00 -7.00 2.00", "M0.00 8.00 C0.00 4.67 0.00 1.33 0.00 -2.00;M0.00 8.00 C0.00 4.67 0.00 1.33 0.00 -2.00;M-8.66 5.00 C-2.89 5.00 2.89 5.00 8.66 5.00;M-8.66 5.00 C-2.89 5.00 2.89 5.00 8.66 5.00;M-7.79 4.50 C-4.33 10.50 4.33 10.50 7.79 4.50;M-7.79 4.50 C-4.33 10.50 4.33 10.50 7.79 4.50;M0.00 9.00 C0.00 9.00 0.00 9.00 0.00 9.00;M0.00 9.00 C0.00 9.00 0.00 9.00 0.00 9.00;M-5.45 6.02 C-5.45 6.02 -5.45 6.02 -5.45 6.02;M-8.75 1.87 C-8.75 1.87 -8.75 1.87 -8.75 1.87;M-8.30 -1.52 C-8.30 -1.52 -8.30 -1.52 -8.30 -1.52;M-4.80 -3.40 C-4.80 -3.40 -4.80 -3.40 -4.80 -3.40;M-0.00 -3.96 C-0.00 -3.96 -0.00 -3.96 -0.00 -3.96;M4.80 -3.40 C4.80 -3.40 4.80 -3.40 4.80 -3.40;M8.30 -1.52 C8.30 -1.52 8.30 -1.52 8.30 -1.52;M8.75 1.87 C8.75 1.87 8.75 1.87 8.75 1.87;M5.45 6.02 C5.45 6.02 5.45 6.02 5.45 6.02;M0.00 9.00 C0.00 9.00 0.00 9.00 0.00 9.00;M0.00 8.97 C0.00 8.97 0.00 8.97 0.00 8.97;M0.00 8.89 C0.00 8.89 0.00 8.89 0.00 8.89;M0.00 8.75 C0.00 8.75 0.00 8.75 0.00 8.75;M0.00 8.56 C0.00 8.56 0.00 8.56 0.00 8.56;M0.00 8.31 C0.00 8.31 0.00 8.31 0.00 8.31;M0.00 8.00 C0.00 8.00 0.00 8.00 0.00 8.00;M0.00 8.00 C0.00 5.00 0.00 2.00 0.00 -1.00;M0.00 8.00 C0.00 4.67 0.00 1.33 0.00 -2.00;M0.00 8.00 C0.00 4.67 0.00 1.33 0.00 -2.00", "M7.00 8.00 C7.00 3.33 7.00 -1.33 7.00 -6.00;M7.00 8.00 C7.00 3.33 7.00 -1.33 7.00 -6.00;M8.66 5.00 C5.77 0.00 2.89 -5.00 0.00 -10.00;M8.66 5.00 C5.77 0.00 2.89 -5.00 0.00 -10.00;M7.79 4.50 C11.26 -1.50 6.93 -9.00 0.00 -9.00;M7.79 4.50 C11.26 -1.50 6.93 -9.00 0.00 -9.00;M7.79 -4.50 C7.79 -4.50 7.79 -4.50 7.79 -4.50;M7.79 -4.50 C7.79 -4.50 7.79 -4.50 7.79 -4.50;M8.99 0.78 C8.99 0.78 8.99 0.78 8.99 0.78;M7.00 4.04 C7.00 4.04 7.00 4.04 7.00 4.04;M2.05 4.81 C2.05 4.81 2.05 4.81 2.05 4.81;M-4.04 3.84 C-4.04 3.84 -4.04 3.84 -4.04 3.84;M-8.26 1.98 C-8.26 1.98 -8.26 1.98 -8.26 1.98;M-8.84 -0.44 C-8.84 -0.44 -8.84 -0.44 -8.84 -0.44;M-6.25 -3.29 C-6.25 -3.29 -6.25 -3.29 -6.25 -3.29;M-1.74 -5.91 C-1.74 -5.91 -1.74 -5.91 -1.74 -5.91;M3.54 -6.80 C3.54 -6.80 3.54 -6.80 3.54 -6.80;M7.79 -4.50 C7.79 -4.50 7.79 -4.50 7.79 -4.50;M7.78 -4.15 C7.78 -4.15 7.78 -4.15 7.78 -4.15;M7.73 -3.11 C7.73 -3.11 7.73 -3.11 7.73 -3.11;M7.62 -1.38 C7.62 -1.38 7.62 -1.38 7.62 -1.38;M7.45 1.06 C7.45 1.06 7.45 1.06 7.45 1.06;M7.24 4.18 C7.24 4.18 7.24 4.18 7.24 4.18;M7.00 8.00 C7.00 8.00 7.00 8.00 7.00 8.00;M7.00 8.00 C7.00 6.67 7.00 5.33 7.00 4.00;M7.00 8.00 C7.00 3.33 7.00 -1.33 7.00 -6.00;M7.00 8.00 C7.00 3.33 7.00 -1.33 7.00 -6.00"],MW=["3.40;3.40;3.40;3.40;3.40;3.40;3.40;3.40;2.98;2.54;2.59;3.25;4.15;4.70;4.58;3.99;3.45;3.40;4.01;4.46;4.62;4.46;4.01;3.40;3.40;3.40;3.40", "3.40;3.40;3.40;3.40;3.40;3.40;3.40;3.40;3.77;3.67;3.03;2.25;1.90;2.25;3.03;3.67;3.77;3.40;2.84;2.43;2.28;2.43;2.84;3.40;3.40;3.40;3.40", "3.40;3.40;3.40;3.40;3.40;3.40;3.40;3.40;3.45;3.99;4.58;4.70;4.15;3.25;2.59;2.54;2.98;3.40;3.55;3.67;3.71;3.67;3.55;3.40;3.40;3.40;3.40"],MKT="0.0000;0.0556;0.1667;0.2222;0.3704;0.4352;0.5278;0.5648;0.5778;0.5907;0.6037;0.6167;0.6296;0.6426;0.6556;0.6685;0.6815;0.6944;0.7068;0.7191;0.7315;0.7438;0.7562;0.7685;0.8519;0.9444;1.0000",MKS=".6 0 .4 1;.6 0 .4 1;.6 0 .4 1;.6 0 .4 1;.6 0 .4 1;.6 0 .4 1;.6 0 .4 1;.4 0 1 1;0 0 1 1;0 0 1 1;0 0 1 1;0 0 1 1;0 0 1 1;0 0 1 1;0 0 1 1;0 0 1 1;0 0 1 1;0 0 1 1;0 0 1 1;0 0 1 1;0 0 1 1;0 0 1 1;0 0 1 1;.3 0 .7 .7;.3 .35 .4 1;.6 0 .4 1";
const MORPH_DUR=5.4,RM=matchMedia('(prefers-reduced-motion: reduce)');
const MORPH=(c='')=>{const off=(performance.now()/1000)%MORPH_DUR,a=(n,v)=>RM.matches?'':`<animate attributeName="${n}" dur="${MORPH_DUR}s" repeatCount="indefinite" calcMode="spline" keyTimes="${MKT}" keySplines="${MKS}" values="${v}"/>`;return `<span class="morph ${c}" aria-hidden="true"><svg viewBox="-12 -12 24 24" style="animation-delay:-${off.toFixed(2)}s">${[0,1,2].map(i=>`<path d="${MV[i].split(';')[0]}" stroke-width="3.4">${a('d',MV[i])}${a('stroke-width',MW[i])}</path>`).join('')}</svg></span>`};
/* keep every morph on one shared clock, so re-rendering a message doesn't restart it */
new MutationObserver(()=>{document.querySelectorAll('.morph svg:not([data-sync])').forEach(sv=>{sv.dataset.sync=1;try{sv.setCurrentTime((performance.now()/1000)%MORPH_DUR)}catch(e){}})}).observe(document.body,{childList:true,subtree:true});
/* single loader: every loading state uses the Morph loader; LDR is kept only as an alias */
const LDR=(c='')=>MORPH(c);
const fresh=()=>{stopRun();S.ghost=null;S.msgs=[];S.banner=null;S.dis=null;S.welcome='default';S.cErr=null;S.att=[];S.offline=false;S.presence=false;S.listening=false;S.objs=[];$('#ta').value='';S.title='New conversation'};
const SC=[
 {n:1,t:'Entry point and container',items:[
  ['1.1','Full page',"Chat fills the product area. History is docked on the left.",()=>{ensureLayout('full');renderAll()}],
  ['1.2','Side panel',"Chat docked on the right of a product page. History opens as an overlay.",()=>{ensureLayout('side');renderAll()}],
  ['1.3','Floating window',"Floating chat over the page. Use the expand icon to make it bigger, and the close icon to collapse it.",()=>{ensureLayout('float');renderAll()}],
  ['1.4','Mobile',"375 px phone frame. Everything stacks into one column.",()=>{ensureLayout('mobile');renderAll()}],
  ['1.5','Opened from the floating button',"Chat closed. The floating AI button in the corner opens it again.",()=>{S.entry='fab';S.prevLayout='float';S.layout='launcher';renderAll()}],
  ['1.8','Opened from the header',"Chat closed. The AI Chat button in the header opens it again.",()=>{S.entry='header';S.prevLayout='side';S.layout='launcher';renderAll()}],
  ['1.6','Contextual entry',"Opened from Ask AI on the Pool 03 card. Pool 03 appears as a removable chip in the Context bar under the prompt box, and the suggestions are about it.",()=>{fresh();S.ctx='Pool 03';S.layout='side';renderAll()},'★'],
  ['1.7','Background task in history',"A chat keeps running while you're in another chat. Its history item shimmers until it's done.",async()=>{S.histOpen=true;S.bg=true;renderAll();await sleep(6000);S.bg=false;renderHist();toast('“Pool 03 capacity forecast” finished','check-circle')},'★']]},
 {n:2,t:'Header',items:[
  ['2.1','Model and reasoning in the prompt area',"The agent is picked in the header. The model, the reasoning level (Fast, Balanced, Deep) and Show reasoning live in one chip in the prompt area, so they're set in one place.",()=>{renderAll();setTimeout(()=>ACT.mMenu($('#mchip')),50)}],
  ['2.2','Overflow menu',"Rename, pin, share, export, permissions, flag issue, reset, delete.",()=>{renderAll();setTimeout(()=>ACT.overflow($('[data-a=overflow]')),50)}],
  ['2.3','Flag issue',"Sends the conversation ID and agent version to the agent's owners.",()=>{if(!S.msgs.length)seed(2);renderAll();ACT.flag()}],
  ['2.4','Reset conversation',"Clears the test conversation but keeps the agent, model and context.",()=>{if(!S.msgs.length)seed(2);renderAll();setTimeout(()=>ACT.resetConv(),600)}],
  ['2.5','Long title',"A long title truncates with an ellipsis. Hover to see it in full.",()=>{S.title='Quarterly capacity forecast for all pools in the Lisbon data centre including replication targets';renderAll()}]]},
 {n:3,t:'Empty and welcome state',items:[
  ['3.1','Welcome with capabilities',"First screen of a new chat: what the agent can and can't do, plus prompts to start.",()=>{fresh();S.ctx=null;S.agent=0;renderAll()}],
  ['3.2','Contextual pre-prompts',"Suggestions change depending on what the user is viewing.",()=>{fresh();S.ctx='Pool 07';renderAll()},'★'],
  ['3.3','Capabilities change per agent',"Switch to Incident Analyst. The capabilities and prompts change with it.",()=>{fresh();S.ctx=null;S.agent=1;S.model=1;renderAll()}],
  ['3.4','Agent not deployed',"A draft agent can't receive messages. The composer is disabled.",()=>{fresh();S.welcome='notDeployed';renderAll()}]]},
 {n:4,t:'Conversation thread',items:[
  ['4.1','System message',"A neutral line for events like a context change.",()=>{if(!S.msgs.length)seed(1);S.msgs.push(SYS('Context changed to Pool 03','hard-drives'));S.ctx='Pool 03';renderAll();scrollBottom()}],
  ['4.2','Long thread and jump to latest',"Long thread scrolled to the top. A round jump-to-latest arrow appears above the composer. While the agent is working it shows the loader, and turns back into the arrow on hover.",()=>{fresh();seed(8);renderAll();const t=$('#thread');t.style.scrollBehavior='auto';t.scrollTop=0;t.style.scrollBehavior='';$('#jump').classList.remove('hidden')}],
  ['4.3','Multiplayer',"Priya joins, types and posts. The agent replies to her.",async()=>{if(!S.msgs.length)seed(1);S.presence=true;S.msgs.push(SYS('Priya Nair joined the conversation','users'));renderAll();scrollBottom();const ty={id:++MID,role:'typing',author:'Priya Nair',ini:'PN'};await sleep(700);S.msgs.push(ty);renderThread();scrollBottom();await sleep(2000);S.msgs=S.msgs.filter(x=>x!==ty);S.msgs.push(U('Can we also check Pool 07 before Friday?',{role:'other',author:'Priya Nair',ini:'PN',ctx:[]}));renderThread();scrollBottom();const m=A([{t:'p',text:"Sure, Priya. **Pool 07** is at 84% and growing about 0.6% a week, so it won't need action before Friday."}]);S.msgs.push(m);renderThread();await stream(m)},'★'],
  ['4.4','Date separators',"Earlier messages are grouped under a date line.",()=>{fresh();S.msgs.push(SYS('Yesterday','clock'));seed(1);S.msgs.push(SYS('Today','clock'));S.msgs.push(U('Is Pool 03 still growing?'),A(C.follow()));S.title='Pool 03 capacity forecast';renderAll()}]]},
 {n:5,t:'Response content types',items:[
  ['5.1','Rich text and option chips',"Formatted text, a list and option chips (base design).",()=>exchange('Summarise incidents resolved in February',C.rich())],
  ['5.2','File from AI to user',"The AI returns a file card with Download (base design).",()=>exchange('Turn this into a Word file',C.fileOut()),'★'],
  ['5.3','File from user to AI',"Upload progress in the composer, then the message is sent with the file.",async()=>{await fakeUpload('capacity-nov.csv','214 KB');$('#ta').value='What stands out in this file?';renderComposer();send()},'★'],
  ['5.4','Chart and table toggle',"Switch the same data between Chart and Table.",()=>exchange('Show capacity trend for the last 6 months',C.viz()),'★'],
  ['5.5','Copyable code block',"Commands in a block with Copy. Long blocks collapse after 6 lines.",()=>exchange('How do I expand Pool 03 from the CLI?',C.code()),'★'],
  ['5.6','Copyable technical values',"IDs, filenames and commands in grey copy in one click. Object chips have Copy ID.",()=>exchange('How do I fix the suspended pairs?',C.tech())],
  ['5.7','Step-by-step response',"Steps move from pending to running to done.",()=>exchange('Plan capacity for next quarter',C.steps()),'★'],
  ['5.8','Citations open in one click',"Numbers highlight their source. Clicking a source opens it in a new tab (↗).",async()=>{const m=await exchange('Why is Pool 03 flagged?',C.cites());if(m&&m.state==='done'){m.cite=1;updMsg(m);$$(`#m-${m.id} .cite`).forEach(c=>c.classList.toggle('on',c.dataset.n==='1'))}},'★'],
  ['5.9','Object chips',"Inline objects such as pools, volumes and incidents. Click one for a preview, Open In VSP 360 or Copy ID.",()=>exchange('What is driving Pool 03 growth?',C.ents())],
  ['5.10','Proposed change with impact',"The AI shows what will change and its impact before you confirm.",()=>exchange('Expand Pool 03',C.action())],
  ['5.11','Clarify before a sensitive change',"The AI asks which pool before changing production.",()=>exchange('Expand the pool that is almost full',C.clarify())],
  ['5.12','Clarify before a large output',"The AI asks for the format before it builds a report.",()=>exchange('Create a capacity report for finance',C.clarifyReport())],
  ['5.13','Follow-up suggestions',"Suggested next questions after an answer.",()=>exchange('How is Pool 03 doing?',C.follow())]]},
 {n:6,t:'Response states',items:[
  ['6.1','Processing (base)',"The base design's indicator before the first token. Stays until you press Stop.",async()=>{stopRun();S.msgs.push(U('Analyse all replication pairs'));const m=A(C.long(),{proc:true});S.msgs.push(m);renderAll();await stream(m,{think:Infinity})}],
  ['6.2','Thinking with live reasoning',"A shimmering border, and the reasoning appears line by line while the agent works. Stays until you press Stop.",async()=>{stopRun();S.msgs.push(U('Should I expand or migrate?'));const m=A(C.reason(),{reasoning:REASON});S.msgs.push(m);renderAll();await stream(m,{think:Infinity})},'★'],
  ['6.3','Streaming with Stop',"Text streams in. Send turns into Stop. Set Stream to Slow to see it clearly.",()=>exchange('Give me a replication health overview',C.long())],
  ['6.4','Reasoning, linked from the answer',"Reasoning is collapsed above the answer. The “see reasoning” link opens and highlights it.",()=>exchange('Should I expand or migrate?',C.reason(),{think:2400},{a:{reasoning:REASON}}),'★'],
  ['6.6','Stopped, then resume',"The partial answer stays with its actions. Below them, “You stopped the response.” and Resume, which continues from where it stopped. Edit on your message still lets you fix it and send again.",()=>exchange('Give me a replication health overview',C.long(),{stopAtWord:40,stopPart:0})],
  ['6.7','Failed mid-stream',"The connection drops during streaming. The partial text stays, with Retry.",()=>exchange('Give me a replication health overview',[...C.long(),{t:'p',text:'Recommended next steps are below.'}],{stopAtWord:30,stopPart:0,stopState:'error'})],
  ['6.8','Partially completed',"3 of 4 steps succeed and one fails. The response says what's missing and offers Retry Failed Step.",()=>exchange('Plan capacity for next quarter',C.steps(true))],
  ['6.9','Truncated by length',"Hits the length limit. Continue Generating picks up where it stopped.",()=>exchange('Give me a replication health overview',C.long(),{end:'truncated'})],
  ['6.10','Regenerate with versions',"Regenerated 3 times. Move between versions with ‹ 3/3 ›.",()=>{stopRun();S.msgs.push(U('Which pools are close to full?'));const v=C.generic('Which pools are close to full?');const m=A(null,{versions:[v,JSON.parse(JSON.stringify(v)),JSON.parse(JSON.stringify(v))]});m.versions[1][0].text='Short version: '+m.versions[1][0].text;m.versions[2][0].text='Rephrased: '+m.versions[2][0].text;S.msgs.push(m);renderAll();scrollBottom()}]]},
 {n:7,t:'Message actions',items:[
  ['7.1','Action row',"Copy, thumbs up and down, regenerate, share, Sources and steps, and the time.",()=>{if(!S.msgs.some(m=>m.role==='ai'))return exchange('Summarise incidents resolved in February',C.rich());renderAll()}],
  ['7.2','Thumbs down with structured reasons',"The rating counts on its own. Reasons and a comment are optional, and are saved with the conversation ID and agent version.",async()=>{let m=[...S.msgs].reverse().find(x=>x.role==='ai'&&x.state==='done');if(!m)m=await exchange('Which pools are close to full?',C.generic('Which pools are close to full?'));if(!m)return;m.fb='down';m.fbOpen=true;m.fbR=[];updMsg(m);$('#m-'+m.id+' .fb').scrollIntoView({block:'center'})}],
  ['7.3','Sources and steps behind a response',"Opens the trace at that response: objects, scope, data sources, cited sources, steps and tools.",async()=>{let m=[...S.msgs].reverse().find(x=>x.role==='ai'&&x.state==='done');if(!m)m=await exchange('Forecast Pool 03',C.tools());if(m)ACT.steps($(`#m-${m.id} [data-a=steps]`))}],
  ['7.4','Prompt from selected text',"Select any text in an AI response. Ask About This puts it in the composer as if the user had typed it.",()=>{if(!S.msgs.some(m=>m.role==='ai'))return exchange('Why is Pool 03 flagged?',C.cites());toast('Select text in a response','note-pencil')},'★'],
  ['7.5','Share and export with metadata',"Export the conversation as PDF, Markdown or Word, with agent version, feedback, and sources and steps.",()=>{if(!S.msgs.length)seed(2);renderAll();ACT.exportChat()}],
  ['7.6','Edit and resend',"Edit a sent message. Saving creates a new branch from that point.",()=>{if(!S.msgs.some(m=>m.role==='user'))seed(1);renderAll();const u=[...S.msgs].reverse().find(m=>m.role==='user');ACT.editMsg($('#m-'+u.id))}]]},
 {n:8,t:'Composer',items:[
  ['8.1','Plus menu: files, links, data, connectors',"Upload files, add a web link, and turn data sources and connectors on or off.",()=>{renderComposer();setTimeout(()=>ACT.plus($('#plusBtn')),50)},'★'],
  ['8.2','Attachment uploading',"Upload progress, then ready to send.",()=>fakeUpload('pool-report-nov.pdf','2.4 MB')],
  ['8.3','Web link as a resource',"Add a web link. Add Link stays disabled until the text looks like a web address, checked as you type. It then shows as a chip and the agent reads the page.",()=>ACT.addLink()],
  ['8.4','Objects and scope as context',"Page context and @mentions show as removable chips in the Context bar under the prompt box, so you control what the AI uses.",()=>{S.ctx='Pool 03';S.objs=['VOL-2291'];renderAll();$('#ta').value='Why is this volume growing?';renderComposer();$('#ta').focus()}],
  ['8.5','@ mentions add objects',"Type @ and pick an object. It becomes a chip, not text.",()=>{const t=$('#ta');t.value='Compare @';t.focus();renderComposer();showSlash('@','')}],
  ['8.6','Slash commands',"Typing / opens commands. Use the arrow keys and Enter.",()=>{const t=$('#ta');t.value='/';t.focus();renderComposer();showSlash('/','')}],
  ['8.7','Unsupported file',"Error state from the base design, with a red border and a message.",()=>{S.cErr='Unsupported file format. Please upload a .pdf, .docx, or .txt file.';$('#ta').value='Which services had the most incidents last month?';renderComposer()}],
  ['8.8','Upload failed',"An upload fails partway through.",()=>fakeUpload('array-logs.txt','18.2 MB',true)],
  ['8.9','Character limit',"The counter appears at 1,600 characters, warns at 1,800 and blocks over 2,000.",()=>{$('#ta').value=('Please analyse the attached replication logs and list every pair that was suspended in the last 30 days, with the reason. ').repeat(18);renderComposer();$('#ta').focus()}],
  ['8.11','Default with animated border',"The border fades between three gradients: 200 ms hold, then a 600 ms linear change, as in the HMAX source. While empty, Send shows on the right, greyed out. Mic and voice are out of scope, so they only show in the out-of-scope states.",()=>{S.cErr=null;S.att=[];$('#ta').value='';$('#ta').blur();renderComposer()}],
  ['8.12','Focus',"Typing focus: solid dark border, and the animation stops.",()=>{S.cErr=null;$('#ta').value='';renderComposer();$('#ta').focus()}],
  ['8.13','Filled',"Text entered and not focused: the gradient returns and Send becomes active.",()=>{S.cErr=null;$('#ta').value='Which services had the most incidents last month?';renderComposer();$('#ta').blur()}],
  ['8.14','Expanded for long text',"Long text gets its own scrolling area, and the actions move to a row below a divider.",()=>{S.cErr=null;$('#ta').value='Compare the replication health of all six arrays over the last 30 days. For each array, list the pairs that went into PSUS status, the time they were suspended, how long they stayed suspended and the root cause if known. Then highlight any consistency groups where the journal size is smaller than the peak write rate requires, and recommend a new journal size for each. Finally, tell me which of these issues could affect the recovery point objective for the finance workloads.';renderComposer();$('#ta').focus();$('#ta').scrollTop=9999}],
  ['8.15','Suggested reply in the composer',"When a response ends with options, the most likely reply shows as grey text in the empty composer. Tab or the Tab key hint accepts it, and typing replaces it.",async()=>{await exchange('Summarise incidents resolved in February',C.rich());$('#ta').focus()}],
  ['8.16','Suggested reply after a question',"After a clarifying question, the first option is suggested in the composer, so the user can answer by typing too.",async()=>{await exchange('Expand the pool that is almost full',C.clarify());$('#ta').focus()}],
  ['8.10','Send and stop',"While a response streams, Send becomes Stop.",()=>exchange('Give me a replication health overview',C.long())]]},
 {n:9,t:'History and sessions',items:[
  ['9.1','All agents in one place',"Chats with every agent, grouped by date, each labelled with its agent. Hover an item to pin, rename or delete it.",()=>{S.histOpen=true;S.hist='normal';S.hq='';S.hAgent=null;renderAll()}],
  ['9.2','Filter by agent',"Show only chats with one agent.",()=>{S.histOpen=true;S.hist='normal';S.hq='';S.hAgent=1;renderAll()}],
  ['9.3','Search with no results',"Search chats. Here the search has no results.",()=>{S.histOpen=true;S.hist='normal';S.hAgent=null;S.hq='firmware rollback';renderAll()}],
  ['9.4','Rename inline',"Edit the name in place. Enter saves, Escape cancels.",()=>{S.histOpen=true;S.hist='normal';S.hq='';S.hAgent=null;renaming=HIST[2]?.id||null;renderAll()}],
  ['9.5','Delete with confirmation',"A destructive action asks for confirmation first.",()=>{S.histOpen=true;S.hist='normal';renderAll();ACT.hDel({dataset:{id:String(HIST[0]?.id||1)}})}],
  ['9.6','Loading skeleton',"History is loading.",async()=>{S.histOpen=true;S.hist='loading';renderAll();await sleep(3000);S.hist='normal';renderHist()}],
  ['9.7','No conversations yet',"Empty history for a new user.",()=>{S.histOpen=true;S.hist='empty';renderAll()}]]},
 {n:10,t:'Transparency, permissions and errors',items:[
  ['10.1','Tool calls',"Each tool call shows running, done or failed. Click a row to see its input and output.",()=>exchange('Forecast Pool 03',C.tools())],
  ['10.2','Tool call failed',"One tool fails and the answer works around it, with Retry Failed Step.",()=>exchange('Forecast Pool 03',C.tools(true))],
  ['10.3','Approve with expected impact',"Human in the loop: what changes, the expected impact and rollback, before you approve.",()=>exchange('Change the replication schedule for FIN_CG01',C.approval())],
  ['10.4','Automatic permissions',"Choose which actions the agent can do without asking.",()=>ACT.perms(),'★'],
  ['10.5','Escalate to a person',"Request a specialist, wait in the queue, then the specialist joins the chat.",()=>exchange('Roll back the firmware on VSP E1090',C.human()),'★'],
  ['10.6','Agent handoff',"Storage Assistant passes the conversation to Incident Analyst.",async()=>{const m=await exchange('Find the root cause of the Pool 03 latency',[{t:'handoff',text:'This needs incident correlation, so I’m handing you over to Incident Analyst.'}]);if(!m)return;S.agent=1;S.model=1;S.msgs.push(SYS('Incident Analyst joined the conversation','flow-arrow'));const r=A([{t:'p',text:"I correlated 2 alerts with {{INC-004835}}. The latency came from a rebalance on {{Pool 03}} that started when it crossed 90%."}],{handoff:'Storage Assistant'});S.msgs.push(r);renderAll();await stream(r)}],
  ['10.7','Trace panel',"One trace per turn: agent, model, scope, sources, steps, tools, latency and tokens.",async()=>{if(!S.msgs.some(m=>m.role==='ai'))seed(3);S.traceOpen=true;S.traceFocus=null;if(S.layout!=='full')S.histOpen=false;renderAll()}],
  ['10.8','Guardrail: input blocked',"The message contains PII, so the guardrail stops it before it reaches the agent.",()=>{guardBlock('Email the report to daniel.brooks@hitachi.com and use ID 123-45-6789')}],
  ['10.9','Guardrail: output redacted',"Personal data in the answer is hidden.",()=>exchange('Who owns VOL-2291?',C.redacted())],
  ['10.10','Low confidence',"The agent says when it isn't sure.",()=>exchange('What firmware is VSP E1090 on?',C.lowconf())],
  ['10.11','Offline, then reconnected',"Offline banner. Messages fail with Retry. Reconnect brings you back.",()=>{S.offline=true;S.banner={k:'negative',i:'wifi-slash',title:"You're offline.",text:'Messages will fail until you reconnect.',btn:'Reconnect',a:'reconnect'};renderAll()}],
  ['10.12','Credits used up',"Rate limit or credit quota reached. The composer is disabled until the reset.",()=>{S.dis='rate';S.banner={k:'warning',i:'coins',title:"You've used all your credits for this period.",text:'They reset in 2h 14m.',btn:'Dismiss',a:'bannerClose'};renderAll()}],
  ['10.13','Timeout',"The agent took too long to answer.",async()=>{stopRun();S.msgs.push(U('Run a full audit of all 6 arrays'));const m=A(C.long(),{errT:'The agent took too long to respond',errD:'No response after 60 seconds. Try again, or ask a narrower question.'});S.msgs.push(m);renderAll();await stream(m,{think:2500,failAt:0})}],
  ['10.14','Session expired',"The session expired and the user has to sign in again.",()=>{S.dis='expired';renderAll();modal(`<h3>Your session expired</h3><p>For security, you were signed out after 30 minutes of inactivity. Your conversation is saved.</p><div class="acts"><button class="btn pri" data-a="signIn">Sign In Again</button></div>`)}],
  ['10.15','Context window full',"The conversation is too long to continue. Start a new chat.",()=>{if(!S.msgs.length)seed(6);S.dis='context';S.banner={k:'info',i:'stack',title:'This conversation is too long to continue.',text:'Start a new chat. The agent will get a summary of this one.',btn:'Start New Chat',a:'newChatCtx'};renderAll()}]]},
 {n:11,t:'Out of scope (DRD)',items:[
  ['11.1','Agent, version and model on each response',"Out of scope for 1.2. Toggles the agent, version and model label on every response. The trace keeps this information either way.",()=>{S.oos.meta=!S.oos.meta;if(!S.msgs.some(m=>m.role==='ai'))seed(2);renderAll();toast(S.oos.meta?'Shown on each response':'Hidden on each response','cpu')},'oos'],
  ['11.2','Credits on each response',"Out of scope for 1.2. Toggles the credits used next to each response's time.",()=>{S.oos.credits=!S.oos.credits;if(!S.msgs.some(m=>m.role==='ai'))seed(2);renderAll();toast(S.oos.credits?'Credits shown':'Credits hidden','coins')},'oos'],
  ['11.3','Read aloud',"Out of scope for 1.2. Adds the speaker to the action row and starts reading the last response.",async()=>{S.oos.voice=true;let m=[...S.msgs].reverse().find(x=>x.role==='ai'&&x.state==='done');if(!m)m=await exchange('How is Pool 03 doing?',C.follow());renderThread();if(m)ACT.speak($(`#m-${m.id} [data-a=speak]`))},'oos'],
  ['11.4','Dictate a message',"Out of scope for 1.2. The mic is in the base design. This turns on the mic and voice buttons, which are hidden everywhere else, then shows dictation listening and filling the composer.",()=>{S.oos.mic=true;$('#ta').value='';renderComposer();ACT.mic()},'oos'],
  ['11.5','Voice commands',"Out of scope for 1.2. The user says “approve” to accept a proposed action.",async()=>{S.oos.dictate=true;S.oos.mic=true;const m=await exchange('Change the replication schedule for FIN_CG01',C.approval());if(!m)return;S.listening=true;renderComposer();await sleep(2600);S.listening=false;renderComposer();toast('Heard “approve”','microphone');const b=$(`#m-${m.id} [data-a=apApprove]`);if(b)ACT.apApprove(b)},'oos']]}
];
const OLD=Object.fromEntries(SC.flatMap(s=>s.items).map(i=>[i[0],i]));
const GROUPS={drd:'DRD',comp:'Competitor',hmax:'HMAX',board:'Board',ctx:'Context',bp:'Best practice'};
const GOF=k=>['must','nice','exist','flow','oos'].includes(k)?'drd':k;
const TAGS={must:['DRD · Must have','cat1'],nice:['DRD · Nice to have','cat5'],exist:['DRD · Existing','cat7'],flow:['DRD · User flow','cat12'],oos:['DRD · Out of scope','cat2'],comp:['Competitor','cat10'],hmax:['HMAX base','cat11'],board:['Component board','cat3'],ctx:['Product context','cat9'],bp:['Best practice','cat6']};
const FJ='FigJam competitor analysis: ',DC='DRD competitive analysis: ',BD='Component board: ',HM='HMAX base design: ';
const SRC={
'1.1':[['board',BD+'Container modes, full page.'],['hmax',HM+'desktop full-page frame.']],
'1.2':[['board',BD+'Container modes, side panel docked next to the product.'],['hmax',HM+'side panel frame.']],
'1.3':[['board',BD+'Container modes, floating overlay.']],
'1.4':[['hmax',HM+'mobile frame.'],['bp','Responsive: the same states have to work on a narrow screen.']],
'1.5':[['board',BD+'Entry point, collapsed launcher.']],
'1.8':[['ctx','VSP 360 header: AI Chat button.']],
'1.6':[['board',BD+'Entry point, contextual trigger from an object in the product.'],['nice','Objects or scope added to a message are visible in the input and can be removed.'],['comp',FJ+'pre-prompt proposals based on what the user is doing.']],
'1.7':[['comp',FJ+'the history item shimmers while a task is thinking or running.']],
'2.1':[['nice','Select the available model, agent or reasoning approach when appropriate.']],
'2.2':[['board',BD+'Header, overflow menu.'],['must','Create, rename and delete chat threads.']],
'2.3':[['comp',DC+'Microsoft Copilot Studio, Flag Issue sends the conversation ID.']],
'2.4':[['comp',DC+'Microsoft Copilot Studio, Reset clears the test conversation.']],
'2.5':[['bp','Edge case: long user-generated titles must truncate without breaking the header.']],
'3.1':[['must','Understand an agent\'s capabilities at the start of a conversation.'],['flow','Step 1, start a conversation: the user sees what the agent can help with.'],['hmax',HM+'greeting and suggested prompts.']],
'3.2':[['comp',FJ+'pre-prompt proposals that serve the same function as suggested prompts.']],
'3.3':[['must','Capabilities at the start, and chats with different agents in one place.']],
'3.4':[['ctx','iQ Studio agents can be drafts. Developers test them in this chat, so a non-deployed agent needs its own state.']],
'4.1':[['board',BD+'Conversation thread, system and status messages.']],
'4.2':[['board',BD+'Conversation thread, auto-scroll with a Jump To Latest button.']],
'4.3':[['comp',FJ+'other users interacting in the same chat flow (multiplayer).'],['nice','Collaborate with others in the same chat flow.']],
'4.4':[['board',BD+'Conversation thread, timestamps and grouping.']],
'5.1':[['hmax',HM+'response with a list and option chips.'],['board',BD+'Response content types, formatted text.']],
'5.2':[['hmax',HM+'file card with Download.'],['comp',FJ+'attachments go both ways, user to AI and AI to user.']],
'5.3':[['must','Add resources (files, web links) to a query.'],['comp',FJ+'attachments go both ways.']],
'5.4':[['must','Present information visually when relevant (tables, graphs).'],['comp',FJ+'visualisation with a Chart / Table toggle.']],
'5.5':[['nice','Commands and code shown in copyable blocks.'],['comp',FJ+'Gemini allows code blocks to collapse.']],
'5.6':[['must','Technical values such as IDs, filenames and commands are easy to identify and copy.']],
'5.7':[['comp',FJ+'step-by-step responses.'],['must','Explore the steps the agent took.']],
'5.8':[['must','Access sources cited in an AI output in one click.'],['comp',FJ+'the citation is highlighted when navigating between them. '+DC+'Perplexity inline citations.']],
'5.9':[['board',BD+'Response content types, object references.'],['flow','Step 2, review the response: open product references.']],
'5.10':[['must','Understand what an agent proposes to change and its expected impact before approving.'],['board',BD+'action card with confirmation.']],
'5.11':[['must','Ask for clarification before making sensitive changes.']],
'5.12':[['must','Ask for clarification before generating substantial outputs.']],
'5.13':[['board',BD+'Response content types, follow-up suggestions.'],['comp',DC+'Gemini, Copilot and ChatGPT baseline patterns users already know.']],
'6.1':[['hmax',HM+'Processing indicator.'],['must','See when the agent is processing the request.']],
'6.2':[['exist','View basic reasoning while a response is running.'],['comp',FJ+'a blue shimmer around the container while thinking.']],
'6.3':[['exist','Stop a running response.'],['must','Stop the AI when it takes too long or makes a mistake.']],
'6.4':[['comp',FJ+'the response points to the chain of thought, and not every response shows reasoning.']],

'6.6':[['must','Stop, then edit and re-prompt a sent message.'],['exist','Stop a running response and edit the prompt.']],
'6.7':[['must','See when the request has failed, and what to do next.'],['flow','Step 3, understand the outcome: a relevant next step.']],
'6.8':[['must','See when the request has partially failed.'],['flow','Step 3, partial success with a relevant next step.']],
'6.9':[['bp','Responses can hit length limits. Continue Generating is a known pattern (ChatGPT).']],
'6.10':[['board',BD+'Message actions, regenerate.'],['comp',DC+'baseline patterns users know from ChatGPT and Gemini.']],
'7.1':[['hmax',HM+'action row under each response.'],['exist','Copy an AI output, and like or dislike it.']],
'7.2':[['exist','Like or dislike an AI output, feedback optional.'],['comp',DC+'Datadog LLM Observability stores feedback as data: a thumbs category plus a comment, tied to a trace or session.'],['ctx','DRD assumption: developers give a structured reason more often than free text, and feedback is stored with the conversation ID and agent version.']],
'7.3':[['must','Explore the information a response relied on: objects, scope, data sources, steps and tools.'],['comp',DC+'Microsoft Copilot Studio, clicking a response jumps to the step that produced it.']],
'7.4':[['comp',FJ+'generate a prompt from selected text, as if the user had typed it.']],
'7.5':[['nice','Export or share a conversation, including metadata such as agent version and feedback.']],
'7.6':[['must','Edit and re-prompt a sent message.'],['hmax',HM+'edit icon in the action row.']],
'8.1':[['must','Add resources (files, web links) to a query.'],['comp',FJ+'file attachment next to other actions, like turning on a data source or connector.']],
'8.2':[['must','Add resources to a query.'],['bp','Show upload progress so users know when they can send.']],
'8.3':[['must','Add web links as resources.']],
'8.4':[['nice','See added objects and scope in the input, and remove them.']],
'8.5':[['nice','Objects added to a message show in the input.'],['board',BD+'Composer, context chips.']],
'8.6':[['board',BD+'Composer, slash commands.']],
'8.7':[['hmax',HM+'Chat Prompt Area, error state with message.']],
'8.8':[['bp','Error handling: uploads can fail partway.']],
'8.9':[['board',BD+'Composer, character limit.']],
'8.10':[['exist','Stop a running response.'],['hmax',HM+'send button.']],
'8.11':[['hmax',HM+'Animated Prompt Area: three gradients, 200 ms delay, 600 ms linear.']],
'8.12':[['hmax',HM+'Chat Prompt Area, focus state.']],
'8.13':[['hmax',HM+'Chat Prompt Area, filled state.']],
'8.15':[['comp','Claude app: the composer shows a predicted reply as grey text, based on the options in the last response (for example “C, start with the cleanup”).'],['board',BD+'Response content types, follow-up suggestions.']],
'8.16':[['comp','Claude app: the predicted reply in the composer also answers questions with options.'],['must','Ask for clarification before making sensitive changes, and make answering quick.']],
'8.14':[['hmax',HM+'Chat Prompt Area, expanded state for long text.']],
'9.1':[['must','Access chats with different AI agents in one place.'],['board',BD+'History and sessions.']],
'9.2':[['must','Chats with different agents in one place.'],['bp','A filter keeps the list usable once there are many agents.']],
'9.3':[['board',BD+'History and sessions, search.']],
'9.4':[['must','Rename chat threads.']],
'9.5':[['must','Delete chat threads.'],['bp','Destructive actions ask for confirmation.']],
'9.6':[['bp','Loading state for content that comes from the server.']],
'9.7':[['bp','First-use empty state.']],
'10.1':[['must','See the steps the agent took, such as tools used.'],['comp',DC+'OpenAI Agent Builder, one trace per run with model calls, tool calls and handoffs.']],
'10.2':[['must','See when a request partially failed, and what to do next.']],
'10.3':[['must','Understand a proposed change and its expected impact before approving.'],['flow','Step 4, decide what happens next: approve or cancel a consequential action.']],
'10.4':[['comp',FJ+'the user can set automatic permissions for certain actions the AI wants to perform.']],
'10.5':[['comp',FJ+'connecting to a person for additional support.']],
'10.6':[['comp',DC+'OpenAI Agent Builder traces show handoffs between agents.']],
'10.7':[['must','Explore the information and steps behind responses.'],['comp',DC+'OpenAI Agent Builder, one trace per run.'],['ctx','DRD assumption: the backend can expose agent name, version, model and the steps behind each response.']],
'10.8':[['ctx','iQ Studio has guardrails, such as a PII filter. The chat has to show when one blocks a message.']],
'10.9':[['ctx','iQ Studio guardrails can also act on the output. The chat shows what was hidden, and why.']],
'10.10':[['ctx','iQ Studio guardrails use a confidence threshold. The DRD problem statement asks that users can assess responses.']],
'10.11':[['bp','Resilience: show connection loss, and let failed messages be retried.']],
'10.12':[['comp',FJ+'credits usage.'],['bp','Quotas: explain why the input is disabled and when it resets.']],
'10.13':[['bp','Resilience: long-running agents can time out.'],['must','See when the request has failed.']],
'10.14':[['bp','Enterprise sessions expire. The user must not lose the conversation.']],
'10.15':[['bp','LLM context windows are finite, so long chats need a way forward.']],
'11.1':[['oos','Display the agent, version and model behind each response.'],['comp',FJ+'model and credits usage on a response.']],
'11.2':[['oos','Per-response metadata.'],['comp',FJ+'credits usage on a response.']],
'11.3':[['oos','Voice: read answers or conversations aloud.'],['hmax',HM+'speaker icon in the action row.']],
'11.4':[['oos','Voice: dictate messages.'],['hmax',HM+'mic in the composer.']],
'11.5':[['oos','Voice: send commands such as Accept or Reject.']]};

const PARTS=[
 {n:1,k:'B',t:'Core',s:'Core',d:'How every kind of item looks: containers, content types, response states, composer and system errors.',secs:[
  ['Containers',['1.1','1.2','1.8','1.3','1.5','1.4','1.6']],
  ['Welcome',['3.1','3.2','3.4']],
  ['Thread',['4.1','4.2','4.4']],
  ['Content types',['5.1','5.13','5.2','5.3','5.4','5.5','5.6','5.9']],
  ['Response states',['6.1','6.3','6.6','6.7','6.9','6.10']],
  ['Message actions',['7.1','7.6','7.4']],
  ['Composer',['8.11','8.12','8.13','8.7','8.14','8.15','8.1','8.2','8.3','8.4','8.5','8.6','8.8','8.9','8.10']],
  ['System errors',['10.11','10.12','10.13','10.14','10.15']],
  ['Out of scope',['11.3','11.4']]]},
 {n:2,k:'R',t:'Reasoning',s:'Reasoning',d:'Chain of thought: how the agent thinks, which tools and sources it used, what it asks and proposes, and how it shows confidence.',secs:[
  ['Thinking and reasoning',['6.2','6.4','5.7']],
  ['Tools and outcome',['10.1','10.2','6.8']],
  ['Sources and trace',['5.8','7.3','10.7']],
  ['Asks and proposals',['5.11','8.16','5.12','5.10','10.3']],
  ['Handoffs',['10.6','10.5']],
  ['Confidence and safety',['10.10','10.8','10.9']],
  ['Feedback',['7.2']],
  ['Out of scope',['11.5']]]},
 {n:3,k:'H',t:'History and options',s:'History',d:'Managing conversations across agents, and the options around them: agent, model, permissions, data, sharing.',secs:[
  ['History',['9.1','9.2','9.3','9.4','9.5','9.6','9.7','1.7']],
  ['Agent and model',['2.1','3.3']],
  ['Conversation options',['2.2','2.3','2.4','2.5','7.5','4.3']],
  ['Permissions and data',['10.4','8.1']],
  ['Out of scope',['11.1','11.2']]]}];
const OVR={'B:7.1':['Action row','Copy, thumbs up and down, regenerate, and the time.'],'B:8.1':['Plus menu: files and links','Upload files or add a web link.'],'H:8.1':['Data sources and connectors','Turn data sources and connectors on or off from the + menu. Active ones show as chips in the composer.']};
/* panel descriptions: what each forced state shows in the chat */
const DESC={
'1.1':"The chat takes the whole product area, with history docked on the left.",
'1.2':"The chat sits in a panel on the right of the page. History opens over it.",
'1.3':"The chat floats over the page in a window that opens from the floating AI button. It can be moved, resized or closed, and closing it brings the floating button back.",
'1.4':"The chat on a phone. Everything stacks in one column.",
'1.5':"The chat opens from the floating AI button in the corner, and the AI Chat button leaves the header. Closing the chat brings the floating button back.",
'1.8':"The chat opens from the AI Chat button in the header, with no floating button. Closing the chat leaves only the header button.",
'1.6':"The chat opens from an object on the page. That object shows as a removable context chip, and the suggestions are about it.",
'1.7':"A chat keeps working in the background. Its history item shimmers until it finishes.",
'2.1':"The agent is picked in the header. The model, reasoning level and Show reasoning are set together in one chip in the prompt area.",
'2.2':"The conversation menu: rename, pin, share, export, permissions, flag an issue, reset and delete.",
'2.3':"Sends the conversation to the agent's owners to report a problem.",
'2.4':"Clears the conversation but keeps the agent, model and context.",
'2.5':"A long title is cut with an ellipsis and shows in full on hover.",
'3.1':"The first screen of a new chat: what the agent can and can't do, and prompts to start.",
'3.2':"The suggested prompts adapt to what the user is looking at.",
'3.3':"Changing the agent changes its capabilities and suggested prompts.",
'3.4':"The agent can't receive messages yet, so the prompt box is disabled.",
'4.1':"A neutral line in the thread for events, like a change of context.",
'4.2':"A long thread scrolled up. A jump-to-latest button appears above the prompt box.",
'4.3':"Another person joins the conversation, types and posts, and the agent answers them.",
'4.4':"Older messages are grouped under date lines.",
'5.1':"An answer with formatted text, a list and option chips.",
'5.2':"The agent returns a file the user can download.",
'5.3':"The user attaches a file and sends it with the message.",
'5.4':"The same data shown as a chart or a table.",
'5.5':"Commands in a code block with Copy. Long blocks collapse.",
'5.6':"IDs, file names and commands that copy in one click.",
'5.7':"Steps that move from pending to running to done.",
'5.8':"Numbered citations linked to their sources. A source opens in a new tab.",
'5.9':"Objects like pools, volumes or incidents shown as chips, with a preview, Open and Copy ID.",
'5.10':"The agent shows what will change, and its impact, before the user confirms.",
'5.11':"The agent asks a question before making a sensitive change.",
'5.12':"The agent asks for the format before creating a large output.",
'5.13':"Suggested next questions after an answer.",
'6.1':"The indicator shown before the first words of the answer arrive.",
'6.2':"The agent's reasoning appears line by line while it works.",
'6.3':"The answer appears as it is written. Send turns into Stop.",
'6.4':"The reasoning is collapsed above the answer, and a link in the answer opens it.",
'6.6':"The user stopped the answer. The partial answer stays, with Resume to continue it.",
'6.7':"The answer fails partway through. The partial text stays, with Retry.",
'6.8':"Some steps succeed and one fails. The answer says what's missing and offers a retry.",
'6.9':"The answer reaches its length limit and can be continued.",
'6.10':"An answer regenerated several times, with arrows to move between versions.",
'7.1':"The actions under an answer: copy, rate, regenerate, and the time.",
'7.2':"A thumbs down with optional reasons and a comment.",
'7.3':"Opens the sources and steps behind one answer.",
'7.4':"Selecting text in an answer offers to ask about it.",
'7.5':"Export the conversation as a file, with its details.",
'7.6':"Edit a sent message and send it again.",
'8.1':"The + menu for adding files and web links.",
'8.2':"A file uploads, then is ready to send.",
'8.3':"Add a web link as a resource. It shows as a chip once the address is valid.",
'8.4':"The page context and mentioned objects show as removable chips, so the user controls what the agent uses.",
'8.5':"Typing @ opens a list of objects to add as chips.",
'8.6':"Typing / opens a list of commands.",
'8.7':"The prompt box shows an error for a file it can't accept.",
'8.8':"A file upload fails partway through.",
'8.9':"A character counter appears near the limit and blocks sending over it.",
'8.10':"While an answer is written, Send turns into Stop.",
'8.11':"The prompt box at rest, with its animated border and Send disabled.",
'8.12':"The prompt box while typing.",
'8.13':"The prompt box with text in it, ready to send.",
'8.14':"Long text gets its own scrolling area in the prompt box.",
'8.15':"After an answer with options, the likely reply is suggested in the prompt box. Tab accepts it.",
'8.16':"After a question from the agent, the first option is suggested in the prompt box.",
'9.1':"Chats with every agent in one list, grouped by date. Hover an item to pin, rename or delete it.",
'9.2':"History filtered to one agent.",
'9.3':"A history search with no results.",
'9.4':"Rename a chat in place.",
'9.5':"Deleting a chat asks for confirmation.",
'9.6':"History while it loads.",
'9.7':"History with no chats yet.",
'10.1':"Each tool the agent uses shows as running, done or failed, with its input and output.",
'10.2':"A tool fails and the answer works around it, with a retry.",
'10.3':"The agent asks for approval before a change, with its impact and how to undo it.",
'10.4':"Choose which actions the agent can do without asking.",
'10.5':"The user asks for a person, waits, and a specialist joins the chat.",
'10.6':"The agent hands the conversation over to another agent.",
'10.7':"The trace of each turn: agent, model, sources, steps, tools and time.",
'10.8':"A message with personal data is blocked before it is sent.",
'10.9':"Personal data in an answer is hidden.",
'10.10':"The agent says when it isn't sure.",
'10.11':"The chat is offline. Messages fail until it reconnects.",
'10.12':"The usage limit is reached, so the prompt box is disabled until it resets.",
'10.13':"The agent takes too long to answer.",
'10.14':"The session expired and the user signs in again.",
'10.15':"The conversation is too long to continue, so the user starts a new chat.",
'11.1':"Shows the agent, version and model on each answer.",
'11.2':"Shows the credits used on each answer.",
'11.3':"The agent reads an answer aloud.",
'11.4':"The user dictates a message with the microphone.",
'11.5':"The user approves an action by voice.",
'B:7.1':"The actions under an answer: copy, rate, regenerate, and the time.",
'B:8.1':"The + menu for adding files and web links.",
'H:8.1':"Turn data sources and connectors on or off from the + menu. Active ones show as chips in the prompt box."};
const ALL=PARTS.flatMap(p=>p.secs.flatMap(([t,ids],si)=>ids.map((o,ii)=>{const x=OLD[o],ov=OVR[p.k+':'+o]||[];return {part:p.n,sec:si,o,id:`${p.k}${si+1}.${ii+1}`,l:ov[0]||x[1],h:DESC[p.k+':'+o]||DESC[o]||ov[1]||x[2],run:x[3],src:SRC[o]||[]}})));
S.seen=new Set(lsGet('iqchat-seen2')||[]);
function renderBoard(){
 const P=PARTS[S.part-1],q=(S.bq||'').toLowerCase().trim(),closed=lsGet('iqchat-closed2')||[];
 $('#parts').innerHTML=PARTS.map(p=>`<button role="tab" aria-selected="${p.n===S.part}" data-part="${p.n}">${p.s}</button>`).join('');
 const mine=ALL.filter(i=>i.part===S.part&&(!S.ucOnly||i.uc));
 const has=(i,g)=>i.src.some(x=>GOF(x[0])===g);
 const kinds=Object.keys(GROUPS).filter(g=>mine.some(i=>has(i,g)));if(S.srcF&&!kinds.includes(S.srcF))S.srcF=null;
 $('#legTog').innerHTML=`${S.srcF&&!S.legOpen?`Source<span class="tg g-${S.srcF}">${GROUPS[S.srcF]}</span>`:'Filter By Source'}${ic(S.legOpen?'caret-down':'caret-right')}`;$('#legTog').setAttribute('aria-expanded',!!S.legOpen);
 $('#legend').classList.toggle('hidden',!S.legOpen);$('#legend').classList.toggle('sel',!!S.srcF);
 $('#legend').innerHTML=kinds.map(g=>`<button class="tg g-${g}" data-src="${g}" aria-pressed="${S.srcF===g}" title="Show only states from ${GROUPS[g]}">${GROUPS[g]} <span class="cnt">${mine.filter(i=>has(i,g)).length}</span></button>`).join('')+(S.srcF?`<button class="lk lshow" data-src="${S.srcF}">Show All</button>`:'');
 $('#board').innerHTML=P.secs.map(([t],si)=>{const its=mine.filter(i=>i.sec===si&&(!S.srcF||has(i,S.srcF))&&(!q||(i.id+' '+i.l+' '+t+' '+i.src.map(x=>GROUPS[GOF(x[0])]).join(' ')).toLowerCase().includes(q)));if(!its.length)return'';const key=S.part+'-'+si,cl=!q&&closed.includes(key);return `<div class="sec ${cl?'closed':''}"><button class="sec-h" data-sec="${key}" aria-expanded="${!cl}"><span class="n">${si+1}</span>${esc(t)}${ic('caret-down')}<span class="c">${its.length}</span></button><div class="items">${its.map(i=>`<button class="it ${S.seen.has(i.id)?'seen':''} ${S.cur===i.id?'cur':''}" data-sc="${i.id}"><span class="id">${i.id}</span><span class="il"><span>${esc(i.l)}</span>${tagsHTML(i.src)}</span></button>`).join('')}</div></div>`}).join('');
 
}
const TYPE_HINT=['','Type to chat. Words like chart, code, file, incidents or pairs trigger matching responses.','Type to chat. Every answer shows its reasoning. Words like steps, forecast, sources, expand, snapshot, report or specialist trigger matching responses.','Type to chat, then manage it: history, agent and model, sharing, permissions.'];
function tagsHTML(src,uc){return '';const gs=[...new Set(src.map(x=>GOF(x[0])))];return gs.length||uc?`<span class="tgs">${uc?`<span class="tg g-uc" title="Used in a use case">Use case</span>`:''}${gs.map(g=>`<span class="tg g-${g}">${GROUPS[g]}</span>`).join('')}</span>`:''}
function setHint(i){const P=PARTS[S.part-1];$('#hint').innerHTML=i?`<b>${i.id} · ${esc(i.l)}</b><p>${esc(i.h)}</p>`:`<b>${esc(P.s)}</b><p>${esc(P.d)} ${TYPE_HINT[P.n]}</p>`}
function setPart(n){S.part=n;S.srcF=null;lsSet('iqchat-part',n);S.cur=null;fresh();S.ctx=null;S.agent=0;S.model=0;S.reason=1;S.hAgent=null;S.hq='';S.oos={meta:false,credits:false,voice:false,dictate:false,mic:false};S.traceOpen=false;S.histOpen=n===3&&S.layout==='full'&&innerWidth>=900;S.banner=null;renderBoard();setHint(null);renderAll()}
$('#parts').addEventListener('click',e=>{const b=e.target.closest('[data-part]');if(b&&+b.dataset.part!==S.part)setPart(+b.dataset.part)});
$('#board').addEventListener('click',e=>{
 const h=e.target.closest('.sec-h');if(h){let c=lsGet('iqchat-closed2')||[];const k=h.dataset.sec;c=c.includes(k)?c.filter(x=>x!==k):[...c,k];lsSet('iqchat-closed2',c);renderBoard();return}
 const b=e.target.closest('[data-sc]');if(!b)return;const i=ALL.find(x=>x.id===b.dataset.sc);
 if(S.layout!=='full'){S.histOpen=false;S.traceOpen=false}closePop();modal('');S.msgs.forEach(m=>{m.editing=false});
 S.cur=i.id;S.seen.add(i.id);lsSet('iqchat-seen2',[...S.seen]);renderBoard();setHint(i);document.body.classList.remove('boardOpen');
 try{const r=i.run();if(r&&r.catch)r.catch(err=>console.error(err))}catch(err){console.error(err)}
});
$('#legTog').addEventListener('click',()=>{S.legOpen=!S.legOpen;renderBoard()});
$('#legend').addEventListener('click',e=>{const b=e.target.closest('[data-src]');if(!b)return;S.srcF=S.srcF===b.dataset.src?null:b.dataset.src;renderBoard()});


/* ================= Use cases =================
   Replays a scripted use case step by step. Every message is built from the same
   part types and renderers as the Chat components tab (partHTML, msgHTML, composer,
   tools, follow-ups, clarify, banners), plus a few new part types registered below.
   Changing a shared component changes it in both tabs. */

AGENTS.push({n:'VSP360 AI Copilot',m:'iQ LLM 2.1',v:'v1',mi:0});
CAPS.push({can:['Investigate latency and performance','Find capacity across systems','Check connectivity and topology','Propose and run configuration changes after you approve'],cant:['Change anything without your approval','See systems you have no VSP 360 permission for','Guarantee results. Always verify.']});
const UCA=AGENTS.length-1;
S.mode='comp';/* the Controls panel only has Chat components now; use cases stay dormant */
S.seenUC=new Set(lsGet('iqchat-seen-uc')||[]);
S.showR=false;S.ucTools=true;S.panel=null;S.ucCur=null;
let UCFF=false,UCTOK=0;

