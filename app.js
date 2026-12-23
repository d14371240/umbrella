const pages=['home','about','concept','storyboard','team'];
const nav=document.querySelector('#nav');
const toggle=document.querySelector('#menuToggle');
function route(){
  const hash=location.hash.slice(1); const id=pages.includes(hash)?hash:'home';
  for(const p of pages) document.getElementById(p).hidden=p!==id;
  for(const a of nav.querySelectorAll('a')) {if(a.hash==='#'+id)a.setAttribute('aria-current','page');else a.removeAttribute('aria-current')}
  nav.classList.remove('open');toggle.setAttribute('aria-expanded','false');
  document.title=(id==='home'?'雨傘 Umbrella':document.querySelector('#'+id+' h1').textContent+'｜雨傘 Umbrella');
  window.scrollTo(0,0);
}
window.addEventListener('hashchange',route);route();
toggle.addEventListener('click',()=>{let open=nav.classList.toggle('open');toggle.setAttribute('aria-expanded',String(open))});
const vd=document.querySelector('#videoDialog'),film=document.querySelector('#film'),im=document.querySelector('#imageDialog');
const films={
 full:{src:'assets/umbrella-120s.mp4',poster:'assets/still-63.jpg',title:'雨傘｜完整動畫・02:00'},
 trailer:{src:'assets/trailer-30s-v2.mp4',poster:'assets/trailer-cover-v2.jpg',title:'雨傘｜行銷宣傳影片・00:30'}
};
let filmType='full',requestId=0;
function watch(type='full',start=0){
  const key=type==='trailer'?'trailer':'full', asset=films[key], req=++requestId;
  document.querySelector('#videoTitle').textContent=asset.title;
  vd.setAttribute('aria-label',asset.title);
  if(filmType!==key){film.pause();film.src=asset.src;film.poster=asset.poster;filmType=key;film.load()}
  if(!vd.open)vd.showModal();
  if(film.readyState>=1)film.currentTime=start;
  else film.addEventListener('loadedmetadata',()=>{if(req===requestId&&vd.open)film.currentTime=start},{once:true});
  film.play().catch(()=>{});
}
for(const dialog of [vd,im]){
 dialog.querySelector('[data-close]').addEventListener('click',()=>dialog.close());
 dialog.addEventListener('click',e=>{if(e.target===dialog)dialog.close()})
}
vd.addEventListener('close',()=>{++requestId;film.pause()});
const fmt=t=>String(Math.floor(t/60)).padStart(2,'0')+':'+String(t%60).padStart(2,'0');
const span=(a,b)=>fmt(a)+'–'+fmt(b);
const scenes=[
 {title:'雨中的相遇',from:0,to:6,frame:4,desc:'雨中的街道上，年幼的女孩與前來接她的父親相遇。父親撐起淡綠色雨傘，女孩靠近傘下，揭開一段關於親情的回憶。'},
 {title:'童年的回家路',from:6,to:39,frame:23,desc:'父女在濕潤的街道並肩前行。腳步與水面倒影穿插其中，父親低頭照顧女孩，兩人自然的互動呈現平凡卻溫暖的陪伴。'},
 {title:'雨傘下的時間轉換',from:39,to:45,frame:40,desc:'傘面與雨滴的特寫作為轉場。畫面轉向年邁父親獨自站在街道上，白髮與柺杖象徵歲月的流逝。'},
 {title:'換我來守護你',from:45,to:75,frame:70,desc:'長大的女兒撐著熟悉的雨傘走到父親身旁，與他並肩，扶住他並關心他的狀況。照顧的角色逐漸轉換。'},
 {title:'不曾改變的愛',from:75,to:120,frame:114,desc:'父女一同走過雨中的街道。雨滴與父親的表情特寫，以及童年與成年畫面的對照，讓故事回到最初的守護；最後兩人的背影走向雨後暖光，畫面淡出。'}
];
document.querySelector('#scenes').innerHTML=scenes.map((s,i)=>`<article class="scene paper-card"><button class="scene-photo frame-button" data-frame="${s.frame}" data-caption="${s.title}・${fmt(s.frame)}"><img src="assets/still-${s.frame}.jpg" alt="${s.title}"><span>放大畫面</span></button><div class="scene-copy"><span class="kicker">場景 ${i+1}</span><span class="scene-time">${span(s.from,s.to)}</span><h3>${s.title}</h3><p>${s.desc}</p><button data-watch="full" data-start="${s.from}" class="text-link">從此段播放</button></div></article>`).join('');
// Representative shot passages from the finished film. Boundaries are rounded to seconds.
const shots=[
 [0,3,'遠景','濕濘街道上女孩與父親相遇，交代雨天環境。','建立場景'],
 [3,6,'中近景','父親在女孩身旁撐起淡綠色雨傘。','親情開場'],
 [6,12,'中遠景','父女並肩走在有圍牆的街道。','日常陪伴'],
 [12,18,'特寫','父女腳步、水窪與倒影。','細節與節奏'],
 [18,31,'中景','父親撐傘陪著女孩向前走，女孩與父親互動。','親子關係'],
 [31,39,'中近景','女孩靠近父親、父親低頭回應。','情感交流'],
 [39,42,'特寫','淡綠色雨傘的傘面和雨滴。','時間轉場'],
 [42,45,'全景','白髮父親手持柺杖，獨自站在雨中。','成年時期'],
 [45,54,'中景','成年女兒撐傘來到父親身旁。','角色轉換'],
 [54,61,'特寫','兩人的腳步、鞋子與水面倒影。','對照童年'],
 [61,68,'中景','父女在傘下相互照應。','延續陪伴'],
 [68,75,'中近景','女兒伸手關心父親、扶住他的身體。','守護的回應'],
 [75,81,'全景','女兒扶著父親一起走過街道。','並肩前行'],
 [81,85,'遠景','父女背影走向遠處，畫面逐漸轉換。','留白與轉場'],
 [85,89,'全景','側面構圖呈現父女共撐一把傘。','回應童年'],
 [89,94,'中景','女兒陪父親步行，雨傘覆蓋兩人。','延續守護'],
 [94,96,'特寫','女兒肩膀上的雨滴及傘下細節。','無聲的關愛'],
 [96,100,'近景','父親的表情特寫。','情緒聚焦'],
 [100,109,'中近景','交替呈現年輕父親、年幼女兒和成年後的父女。','時光對照'],
 [109,120,'遠景','父女背影走向暖金色的街道、文字浮現，畫面淡出。','溫暖收束']
];
document.querySelector('#shotRows').innerHTML=shots.map((s,i)=>`<tr><th scope="row">${String(i+1).padStart(2,'0')}</th><td><button class="time-link" data-watch="full" data-start="${s[0]}">${span(s[0],s[1])}</button></td><td>${s[2]}</td><td>${s[3]}</td><td>${s[4]}</td></tr>`).join('');
const frames=[[2,'雨中的相遇'],[8,'童年的回家路'],[14,'水面倒影與腳步'],[34,'傘下的關心'],[40,'傘面與雨滴'],[43,'年邁的父親'],[48,'成年女兒前來撐傘'],[56,'成年後的腳步'],[70,'換我照顧你'],[77,'雨中並肩前行'],[95,'雨滴與肩膀'],[98,'父親的表情'],[102,'童年的回憶'],[106,'成年後的陪伴'],[114,'雨後的暖光']];
document.querySelector('#frames').innerHTML=frames.map(([t,c])=>`<button class="frame-button gallery-item" data-frame="${t}" data-caption="${c}・${fmt(t)}"><img src="assets/still-${t}.jpg" alt="${c}" loading="lazy"><span>${c} · ${fmt(t)}</span></button>`).join('');
function showImage(src,caption){
 document.querySelector('#largeImage').src=src;
 document.querySelector('#largeImage').alt=caption;
 document.querySelector('#imageCaption').textContent=caption;im.showModal();
}
document.querySelectorAll('[data-frame]').forEach(b=>b.addEventListener('click',()=>showImage('assets/still-'+b.dataset.frame+'.jpg',b.dataset.caption)));
document.querySelectorAll('[data-poster]').forEach(b=>b.addEventListener('click',()=>showImage('assets/poster-color.webp','雨傘｜電影宣傳海報')));
document.querySelectorAll('[data-watch]').forEach(b=>b.addEventListener('click',()=>watch(b.dataset.watch,Number(b.dataset.start||0))));
const tabs=[document.querySelector('#script-tab'),document.querySelector('#shots-tab')];function selectTab(tab){tabs.forEach(t=>{const on=t===tab;t.setAttribute('aria-selected',String(on));document.querySelector('#'+t.getAttribute('aria-controls')).hidden=!on})}
tabs.forEach(t=>{t.addEventListener('click',()=>selectTab(t));t.addEventListener('keydown',e=>{if(['ArrowLeft','ArrowRight'].includes(e.key)){e.preventDefault();const next=tabs[1-tabs.indexOf(t)];selectTab(next);next.focus()}})});
