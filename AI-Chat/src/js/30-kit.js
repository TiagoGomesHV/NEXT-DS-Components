/* ---------- AI chat kit: pick the features a project needs ----------
   ?features=agent,model,history,...   or   ?features=all (default)   or   ?features=none (core only)
   Features left out are hidden, and prompts that would trigger them get a plain answer instead.
   The list and what each feature does live in share/ai-chat-kit/features.json. */
(()=>{
 const ALLF=['agent','model','history','menu','attachments','connectors','mentions','context','reasoning','steps','citations','trace','approvals','rich','handoff','feedback','suggestions','expand'];
 const q=new URLSearchParams(location.search);const raw=(q.get('features')||'all').toLowerCase().trim();
 const pick=raw==='all'?ALLF:raw==='none'||raw===''?[]:raw.split(',').map(x=>x.trim()).filter(x=>ALLF.includes(x));
 const DEPS={connectors:['attachments']};
 const on=new Set(pick);const has=k=>on.has(k);
 const withDeps=()=>[...on].forEach(k=>(DEPS[k]||[]).forEach(d=>on.add(d)));withDeps();
 window.IQ_FEATURES=[...on];
 const apply=()=>{
  S.feat={hist:has('history'),newChat:has('history'),agentMenu:has('agent'),overflow:has('menu'),share:has('menu'),srcs:has('connectors'),trace:has('trace'),steps:has('trace'),fbForm:has('feedback')};
  S.ctlForce=has('model');
  if(!has('context'))S.ctx=null;else if(q.get('context')&&!S.ctxSet){S.ctx=q.get('context');S.ctxSet=true}
  if(!has('history'))S.histOpen=false;if(!has('trace'))S.traceOpen=false;
  ALLF.forEach(k=>document.body.classList.toggle('no-'+k,!has(k)));
  renderAll()};
 /* prompt routing: each rule belongs to a feature; a rule whose feature is off is skipped */
 const RULES=[
  [/chart|graph|trend|visual/,'rich',v=>exchange(v,C.viz())],
  [/\bcode\b|\bcli\b|command|raidcom/,'rich',v=>exchange(v,C.code())],
  [/report|word|\bdoc|export/,'approvals',v=>exchange(v,C.clarifyReport())],
  [/report|file|word|\bdoc|export/,'rich',v=>exchange(v,C.fileOut())],
  [/step|plan/,'steps',v=>exchange(v,C.steps())],
  [/forecast|tool/,'steps',v=>exchange(v,C.tools())],
  [/source|cite|why|flag/,'citations',v=>exchange(v,C.cites())],
  [/migrat|should i|better option|or expand/,'reasoning',v=>exchange(v,C.reason(),{think:2000},{a:{reasoning:REASON}})],
  [/almost full|which pool/,'approvals',v=>exchange(v,C.clarify())],
  [/expand/,'approvals',v=>exchange(v,C.action())],
  [/snapshot|approv|schedule/,'approvals',v=>exchange(v,C.approval())],
  [/human|specialist|person|support|roll ?back/,'handoff',v=>exchange(v,C.human())],
  [/pair|consistency|resync/,'rich',v=>exchange(v,C.tech())],
  [/what is driving|growing|growth/,'rich',v=>exchange(v,C.ents())],
  [/incident|februar|resolved/,null,v=>exchange(v,C.rich())],
  [/owner|who owns/,null,v=>exchange(v,C.redacted())],
  [/not sure|confiden|firmware/,null,v=>exchange(v,C.lowconf())],
  [/long|overview|health/,null,v=>exchange(v,C.long())]];
 route=function(v){const l=v.toLowerCase();
  if(/@[\w.-]+\.\w+|\b\d{3}-\d{2}-\d{4}\b/.test(v))return guardBlock(v);
  for(const [re,f,run] of RULES)if((!f||has(f))&&re.test(l))return run(v);
  return has('reasoning')?exchange(v,C.generic(v),{think:1600},{a:{reasoning:'The user is asking: '+v+'\nCheck pool metrics first, then the volumes driving growth.\nAnswer with the pool to watch and what to do next.'}}):exchange(v,C.generic(v))};
 /* suggestions off: no follow-up questions and no suggested reply */
 const _ex=exchange;exchange=function(u,parts,o,ex){if(!has('suggestions')&&Array.isArray(parts))parts=parts.filter(p=>p.t!=='follow');return _ex.call(this,u,parts,o,ex)};
 const _gh=ghostFrom;ghostFrom=function(m){return has('suggestions')?_gh(m):null};
 /* mentions off: typing @ or / opens nothing */
 const _ss=showSlash;showSlash=function(){if(!has('mentions'))return closeSlash();return _ss.apply(this,arguments)};
 /* expand off: no Expand to full screen button */
 const _rh=renderHeader;renderHeader=function(){_rh.apply(this,arguments);if(!has('expand'))$$('#chead .pxbtn').forEach(b=>{b.hidden=true})};
 /* the host page can change the features at runtime: postMessage({type:'iq-chat:features', features:['agent','trace']}) */
 /* the host page sets what the chat is about: postMessage({type:'iq-chat:context', name:'Pool 03'}), name:null clears it */
 addEventListener('message',e=>{const d=e.data||{};if(d.type!=='iq-chat:context'||!has('context'))return;const n=d.name?String(d.name).slice(0,60):null;if(n===S.ctx)return;S.ctx=n;if(n&&S.msgs.length)S.msgs.push(SYS(`Context changed to ${n}`,'hard-drives'));renderAll()});
 addEventListener('message',e=>{const d=e.data||{};if(d.type!=='iq-chat:features'||!Array.isArray(d.features))return;on.clear();d.features.map(String).filter(x=>ALLF.includes(x)).forEach(x=>on.add(x));withDeps();window.IQ_FEATURES=[...on];apply()});
 /* the explorer's Component tab (src/component.js) sets the features directly */
 window.iqKit={ALLF,DEPS,has,set:list=>{on.clear();list.map(String).filter(x=>ALLF.includes(x)).forEach(x=>on.add(x));withDeps();window.IQ_FEATURES=[...on];apply();return [...on]}};
 apply();
})();
