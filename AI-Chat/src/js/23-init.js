/* ---------- init ---------- */
if(matchMedia('(prefers-color-scheme: dark)').matches||document.documentElement.dataset.theme==='dark'){document.body.dataset.theme='wicked';$$('#segTheme button').forEach(x=>x.setAttribute('aria-pressed',x.dataset.v==='wicked'))}
S.part=[1,2,3].includes(lsGet('iqchat-part'))?lsGet('iqchat-part'):1;S.histOpen=S.part===3&&S.layout==='full'&&innerWidth>=900;
renderPools();renderBoard();setHint(null);renderAll();
new ResizeObserver(()=>$('#stage').style.setProperty('--compH',$('#cwrap').offsetHeight+'px')).observe($('#cwrap'));

