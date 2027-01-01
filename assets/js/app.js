/* preview20 progressive: placeholder first, full image decoded off-screen
   before swap (no flash), only when near viewport, repeats never re-blur. */
(function(){const desc=Object.getOwnPropertyDescriptor(HTMLImageElement.prototype,'src');if(!desc||!desc.set)return;
const done=new Set(),pending=new WeakMap();
const io=('IntersectionObserver' in window)?new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){io.unobserve(e.target);const f=pending.get(e.target);if(f){pending.delete(e.target);f()}}}),{rootMargin:'300px 300px'}):null;
Object.defineProperty(HTMLImageElement.prototype,'src',{configurable:true,enumerable:desc.enumerable,get:desc.get,set:function(v){
 this.decoding='async';
 if(typeof v==='string'&&v.startsWith('assets/')&&!v.includes('/thumbs/')&&!v.includes('/display/')&&this.id!=='lbImg'){
  if(done.has(v)){this.classList.remove('progressive');desc.set.call(this,v);return}
  const thumb=v.replace('assets/','assets/thumbs/').replace(/\.png$/,'.jpg');
  this.classList.add('progressive');this.classList.remove('loaded');
  if(desc.get.call(this)!==thumb)desc.set.call(this,thumb);
  const el=this,load=()=>{const full=new Image();full.decoding='async';
   full.onload=()=>{const swap=()=>{done.add(v);desc.set.call(el,v.replace('assets/','assets/display/'));el.classList.add('loaded')};
    let swapped=false;const go=()=>{if(!swapped){swapped=true;swap()}};if(full.decode)full.decode().then(go).catch(go);setTimeout(go,700)};
   full.onerror=()=>{done.add(v);desc.set.call(el,v);el.classList.add('loaded')};full.src=v.replace('assets/','assets/display/')};
  if(io&&el.loading!=='eager'){pending.set(el,load);io.observe(el)}else load();
 }else{desc.set.call(this,v)}
}})})();

/* ---- next module ---- */

const IMG={"salon5": "assets/img/salon5.jpg", "salon": "assets/img/salon.jpg", "room1": "assets/img/room1.jpg", "room2": "assets/img/room2.jpg", "salon3": "assets/img/salon3.jpg", "salon4": "assets/img/salon4.jpg", "tech0": "assets/img/tech0.jpg", "tech1": "assets/img/tech1.jpg", "tech2": "assets/img/tech2.jpg", "zoomsec": "assets/img/zoomsec.jpg", "p3c": "assets/img/p3c.jpg", "p4b": "assets/img/p4b.jpg", "p4c": "assets/img/p4c.jpg", "blf": "assets/img/blf.jpg", "bl1": "assets/img/bl1.jpg", "bl2": "assets/img/bl2.jpg", "bl3": "assets/img/bl3.jpg", "bl4": "assets/img/bl4.jpg", "coffee1": "assets/img/coffee1.jpg", "coffee4": "assets/img/coffee4.jpg", "int1": "assets/img/int1.jpg", "int2": "assets/img/int2.jpg", "int3": "assets/img/int3.jpg", "int4": "assets/img/int4.jpg", "sel1": "assets/img/sel1.jpg", "sel2": "assets/img/sel2.jpg", "sel3": "assets/img/sel3.jpg", "sel4": "assets/img/sel4.jpg", "sel5": "assets/img/sel5.jpg", "sel6": "assets/img/sel6.jpg", "sel7": "assets/img/sel7.jpg", "sel8": "assets/img/sel8.jpg", "sel9": "assets/img/sel9.jpg", "sel10": "assets/img/sel10.jpg", "sel11": "assets/img/sel11.jpg", "sel12": "assets/img/sel12.jpg", "sel13": "assets/img/sel13.jpg", "sel14": "assets/img/sel14.jpg"},MEMO=["assets/memo/p-01.jpg", "assets/memo/p-02.jpg", "assets/memo/p-03.jpg", "assets/memo/p-04.jpg", "assets/memo/p-05.jpg", "assets/memo/p-06.jpg", "assets/memo/p-07.jpg", "assets/memo/p-08.jpg", "assets/memo/p-09.jpg", "assets/memo/p-10.jpg", "assets/memo/p-11.jpg", "assets/memo/p-12.jpg", "assets/memo/p-13.jpg", "assets/memo/p-14.jpg", "assets/memo/p-15.jpg", "assets/memo/p-16.jpg", "assets/memo/p-17.jpg", "assets/memo/p-18.jpg", "assets/memo/p-19.jpg", "assets/memo/p-20.jpg", "assets/memo/p-21.jpg", "assets/memo/p-22.jpg", "assets/memo/p-23.jpg", "assets/memo/p-24.jpg", "assets/memo/p-25.jpg", "assets/memo/p-26.jpg", "assets/memo/p-27.jpg", "assets/memo/p-28.jpg", "assets/memo/p-29.jpg", "assets/memo/p-30.jpg", "assets/memo/p-31.jpg", "assets/memo/p-32.jpg", "assets/memo/p-33.jpg", "assets/memo/p-34.jpg", "assets/memo/p-35.jpg"],PF=["assets/pf/p-01.jpg", "assets/pf/p-02.jpg", "assets/pf/p-03.jpg", "assets/pf/p-04.jpg", "assets/pf/p-05.jpg", "assets/pf/p-06.jpg", "assets/pf/p-07.jpg", "assets/pf/p-08.jpg", "assets/pf/p-09.jpg", "assets/pf/p-10.jpg", "assets/pf/p-11.jpg", "assets/pf/p-12.jpg", "assets/pf/p-13.jpg", "assets/pf/p-14.jpg", "assets/pf/p-15.jpg", "assets/pf/p-16.jpg", "assets/pf/p-17.jpg", "assets/pf/p-18.jpg", "assets/pf/p-19.jpg", "assets/pf/p-20.jpg", "assets/pf/p-21.jpg", "assets/pf/p-22.jpg", "assets/pf/p-23.jpg", "assets/pf/p-24.jpg", "assets/pf/p-25.jpg", "assets/pf/p-26.jpg", "assets/pf/p-27.jpg", "assets/pf/p-28.jpg", "assets/pf/p-29.jpg", "assets/pf/p-30.jpg", "assets/pf/p-31.jpg", "assets/pf/p-32.jpg", "assets/pf/p-33.jpg", "assets/pf/p-34.jpg", "assets/pf/p-35.jpg", "assets/pf/p-36.jpg", "assets/pf/p-37.jpg"],ROLL="assets/roll-full.jpg",VID={"coffee": "assets/vid/coffee.mp4", "featured": "assets/vid/blender-featured.mp4", "v1": "assets/vid/blender-01.mp4", "v2": "assets/vid/blender-02.mp4", "v3": "assets/vid/blender-03.mp4", "v4": "assets/vid/blender-04.mp4"},PROJ={"p3": ["assets/proj/p3/p-02.jpg", "assets/proj/p3/p-03.jpg", "assets/proj/p3/p-04.jpg", "assets/proj/p3/p-05.jpg", "assets/proj/p3/p-06.jpg", "assets/proj/p3/p-07.jpg", "assets/proj/p3/p-08.jpg", "assets/proj/p3/p-09.jpg", "assets/proj/p3/p-10.jpg", "assets/proj/p3/p-11.jpg", "assets/proj/p3/p-12.jpg", "assets/proj/p3/p-13.jpg", "assets/proj/p3/p-14.jpg", "assets/proj/p3/p-15.jpg", "assets/proj/p3/p-16.jpg", "assets/proj/p3/p-17.jpg", "assets/proj/p3/p-18.jpg", "assets/proj/p3/p-19.jpg", "assets/proj/p3/p-20.jpg", "assets/proj/p3/p-21.jpg"], "p4": ["assets/proj/p4/p-01.jpg", "assets/proj/p4/p-02.jpg", "assets/proj/p4/p-03.jpg", "assets/proj/p4/p-04.jpg", "assets/proj/p4/p-05.jpg", "assets/proj/p4/p-06.jpg", "assets/proj/p4/p-07.jpg", "assets/proj/p4/p-08.jpg", "assets/proj/p4/p-09.jpg", "assets/proj/p4/p-10.jpg", "assets/proj/p4/p-11.jpg", "assets/proj/p4/p-12.jpg", "assets/proj/p4/p-13.jpg", "assets/proj/p4/p-14.jpg", "assets/proj/p4/p-15.jpg", "assets/proj/p4/p-16.jpg", "assets/proj/p4/p-17.jpg", "assets/proj/p4/p-18.jpg", "assets/proj/p4/p-19.jpg", "assets/proj/p4/p-20.jpg", "assets/proj/p4/p-21.jpg", "assets/proj/p4/p-22.jpg", "assets/proj/p4/p-23.jpg", "assets/proj/p4/p-24.jpg", "assets/proj/p4/p-25.jpg", "assets/proj/p4/p-26.jpg"]};
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
const WA='https://wa.me/963932400264?text=';
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}}),{threshold:0,rootMargin:'0px 0px 18% 0px'});
$$('.reveal').forEach(el=>io.observe(el));
const lb=$('#lightbox'),lbImg=$('#lbImg');
document.addEventListener('click',e=>{const im=e.target.closest('img[data-zoom]');if(im){viewer=null;setLb(im.dataset.full||im.src);$('#lbCount').textContent='';$('#lbPrev').style.display=$('#lbNext').style.display='none';lb.classList.add('open')}});
$('#lbClose').onclick=()=>lb.classList.remove('open');lb.onclick=e=>{if(e.target===lb)lb.classList.remove('open')};
let viewer=null;
function openViewer(fi,pageIdx){viewer={fi,page:pageIdx};showViewer();lb.classList.add('open');if(lbImg.animate)lbImg.animate([{transform:'translateY(46px) scale(.86)',opacity:0},{transform:'translateY(0) scale(1)',opacity:1}],{duration:560,easing:'cubic-bezier(.22,.8,.3,1)'})}
function setLb(src){if(lbImg.dataset.full===src)return;lbImg.dataset.full=src;const disp=src.replace('assets/','assets/display/');lbImg.src=disp;const pre=new Image();pre.decoding='async';
 const swap=()=>{lbImg.src=src};pre.onload=()=>{if(pre.decode)pre.decode().then(swap).catch(swap);else swap()};
 pre.onerror=swap;pre.src=src}
function showViewer(){const f=folders[viewer.fi];setLb(f.imgs[viewer.page]);
 [viewer.page+1,viewer.page-1].forEach(k=>{const n=f.imgs[(k+f.imgs.length)%f.imgs.length];if(n){const i=new Image();i.src=n.replace('assets/','assets/display/')}});
 $('#lbCount').textContent=f.t+' — Page '+(viewer.page+1)+' / '+f.imgs.length;
 $('#lbPrev').style.display=$('#lbNext').style.display=f.imgs.length>1?'':'none'}
function viewerStep(d){if(!viewer)return;const n=folders[viewer.fi].imgs.length;
 viewer.page=(viewer.page+d+n)%n;showViewer();if(lbImg.animate)lbImg.animate([{transform:`translateX(${d>0?64:-64}px) scale(.985)`,opacity:.25},{transform:'translateX(0) scale(1)',opacity:1}],{duration:440,easing:'cubic-bezier(.22,.8,.3,1)'})}
$('#lbPrev').onclick=e=>{e.stopPropagation();viewerStep(-1)};
$('#lbNext').onclick=e=>{e.stopPropagation();viewerStep(1)};
lb.addEventListener('wheel',e=>{if(viewer){e.preventDefault();viewerStep(e.deltaY>0?1:-1)}},{passive:false});
let lbTouchX=null;
lb.addEventListener('pointerdown',e=>lbTouchX=e.clientX);
lb.addEventListener('pointerup',e=>{if(lbTouchX!==null&&Math.abs(e.clientX-lbTouchX)>50)viewerStep(e.clientX<lbTouchX?1:-1);lbTouchX=null});
addEventListener('keydown',e=>{if(!lb.classList.contains('open'))return;
 if(e.key==='Escape')lb.classList.remove('open');
 if(e.key==='ArrowRight')viewerStep(1);if(e.key==='ArrowLeft')viewerStep(-1)});
/* preview23: a slider under the pointer moves alone; the page is released
   only when the slider reaches its end */
function normDelta(e){let d=Math.abs(e.deltaY)>=Math.abs(e.deltaX)?e.deltaY:e.deltaX;
 if(e.deltaMode===1)d*=33;else if(e.deltaMode===2)d*=innerHeight;return d}
let pageTarget=null,pageTargetT=0;
function pageScrollBy(d){const L=window.__lenis;
 if(L&&L.scrollTo){const now=performance.now();
  if(pageTarget===null||now-pageTargetT>900||Math.abs(pageTarget-scrollY)>innerHeight*2)pageTarget=(typeof L.targetScroll==='number'?L.targetScroll:scrollY);
  const max=document.documentElement.scrollHeight-innerHeight;
  pageTarget=Math.max(0,Math.min(max,pageTarget+d));pageTargetT=now;
  L.scrollTo(pageTarget,{duration:.85});}
 else scrollBy(0,d)}
/* waterwheel */
const slides=[[IMG.sel2,'Double-Height Living'],[IMG.salon5,'Living Room'],[IMG.salon,'Living Room'],[IMG.salon3,'Living Room'],[IMG.room1,'Room'],[IMG.room2,'Room'],[IMG.salon4,'Living Room'],[IMG.tech0,'Technical Perspective'],[IMG.tech1,'Technical Perspective'],[IMG.tech2,'Technical Perspective'],[IMG.zoomsec,'Section'],[IMG.int1,'Research Interior'],[IMG.int2,'Research Interior'],[IMG.int3,'Research Interior'],[IMG.int4,'Market Axonometric'],[IMG.sel1,'Double-Height Living'],[IMG.sel3,'Double-Height Living'],[IMG.sel4,'Double-Height Living'],[IMG.sel5,'Exterior Perspective'],[IMG.sel6,'Interior Perspective'],[IMG.sel7,'Interior Perspective'],[IMG.sel8,'Courtyard Pool'],[IMG.sel9,'Concept Section'],[IMG.sel10,'Dressing Room'],[IMG.sel11,'Market Axonometric'],[IMG.sel12,'Market Axonometric'],[IMG.sel13,'Heritage Interior'],[IMG.sel14,'Heritage Interior']];
const wheel=$('#wheel');let pos=0,vel=0,dragging=false,lastY=0,target=null;
const slideEls=slides.map(([src,cap])=>{const im=document.createElement('img');im.dataset.full=src;im.dataset.src=/\/(tech0|tech1|tech2|zoomsec)\.jpg$/.test(src)?'assets/img/carousel/'+src.split('/').pop():src;im.alt=cap;im.className='slide';im.draggable=false;wheel.appendChild(im);return im});
const dotsEl=$('#wheelDots');slides.forEach((_,i)=>{const d=document.createElement('button');d.className='dot';d.setAttribute('aria-label','Poster '+(i+1));d.onclick=()=>{target=i;kickWheel()};dotsEl.appendChild(d)});
function wrapDiff(d,n){d=((d%n)+n)%n;return d>n/2?d-n:d}
let wheelCur=-1,wheelRaf=null,wheelVisible=true;
const wheelDots=$$('#wheelDots .dot');
function drawWheel(){const n=slides.length;slideEls.forEach((el,i)=>{const d=i-pos,ad=Math.abs(d);
 if(ad>2.2){if(el.style.opacity!=='0'){el.style.opacity='0';el.style.pointerEvents='none'}return}
 if(!el.src&&el.dataset.src)el.src=el.dataset.src;
 const y=Math.sin(d*.92)*46,z=-Math.abs(Math.sin(d*.92))*360,rx=-d*38,sc=Math.max(.55,1-ad*.13);
 el.style.transform=`translate(-50%,-50%) translateY(${y.toFixed(2)}%) translateZ(${z.toFixed(1)}px) rotateX(${rx.toFixed(2)}deg) scale(${sc.toFixed(3)})`;
 const f=ad<.6?`brightness(${Math.max(.6,1-ad*.14).toFixed(2)})`:`blur(${Math.min(2,Math.round(ad))}px) brightness(${Math.max(.6,1-ad*.14).toFixed(2)})`;
 if(el._f!==f){el._f=f;el.style.filter=f}
 const zi=String(40-Math.round(ad*10));if(el._z!==zi){el._z=zi;el.style.zIndex=zi}
 const op=ad>2.6?'0':'1';if(el._o!==op){el._o=op;el.style.opacity=op;el.style.pointerEvents=ad<.5?'auto':'none'}
 if(ad<.5)el.dataset.zoom='1';else if(el.dataset.zoom)delete el.dataset.zoom});
 const cur=((Math.round(pos)%n)+n)%n;
 if(cur!==wheelCur){wheelCur=cur;$('#wheelNum').textContent=String(cur+1).padStart(2,'0');$('#wheelCap').textContent=slides[cur][1];
  wheelDots.forEach((d,i)=>d.classList.toggle('on',i===cur))}}
function tick(){wheelRaf=null;let moving=false;
 if(target!==null){target=Math.max(0,Math.min(slides.length-1,target));const d=target-pos;pos+=d*.11;vel=0;moving=true;if(Math.abs(d)<.002){pos=target;target=null}}
 else if(dragging){moving=true}
 else if(Math.abs(vel)>=.0004||Math.abs(Math.round(pos)-pos)>=.0004){pos+=vel;vel*=.94;if(Math.abs(vel)<.004)pos+=(Math.round(pos)-pos)*.1;
  if(pos<=0){pos=0;vel=0}if(pos>=slides.length-1){pos=slides.length-1;vel=0}moving=true}
 drawWheel();
 if(moving&&wheelVisible)wheelRaf=requestAnimationFrame(tick)}
function kickWheel(){if(!wheelRaf&&wheelVisible)wheelRaf=requestAnimationFrame(tick)}
new IntersectionObserver(es=>es.forEach(e=>{wheelVisible=e.isIntersecting;if(wheelVisible){drawWheel();kickWheel();
}else if(wheelRaf){cancelAnimationFrame(wheelRaf);wheelRaf=null}}),{rootMargin:'120px'}).observe(wheel);
wheel.addEventListener('wheel',e=>{e.preventDefault();e.stopPropagation();const d=normDelta(e),max=slides.length-1,step=d*.0016,np=pos+step;
 if(np>max){pos=max;vel=0;target=null;drawWheel();pageScrollBy((np-max)/.0016);return}
 if(np<0){pos=0;vel=0;target=null;drawWheel();pageScrollBy(np/.0016);return}
 target=null;vel+=d*.00045;pos=np;kickWheel()},{passive:false});
wheel.addEventListener('pointerdown',e=>{dragging=true;lastY=e.clientY;vel=0;target=null;wheel.setPointerCapture(e.pointerId)});
wheel.addEventListener('pointermove',e=>{if(!dragging)return;const dy=e.clientY-lastY;lastY=e.clientY;const max=slides.length-1,np=pos-dy*.0045;
 if(np>max){pos=max;vel=0;drawWheel();pageScrollBy((np-max)/.0045)}
 else if(np<0){pos=0;vel=0;drawWheel();pageScrollBy(np/.0045)}
 else{pos=np;vel=-dy*.0045;kickWheel()}});
wheel.addEventListener('pointerup',()=>{dragging=false;kickWheel()});
wheel.addEventListener('keydown',e=>{if(e.key==='ArrowDown')target=Math.min(slides.length-1,Math.round(pos)+1);if(e.key==='ArrowUp')target=Math.max(0,Math.round(pos)-1);kickWheel()});
$('#wheelNext').onclick=()=>{target=Math.min(slides.length-1,Math.round(pos)+1);kickWheel()};$('#wheelPrev').onclick=()=>{target=Math.max(0,Math.round(pos)-1);kickWheel()};drawWheel();
/* folders — one centre stage, scroll sideways, pull photos out one behind another */
const folders=[
 {t:'Cradle of Civilization',tag:'Syrian Embassy · Studio 13',y:'2025',p:'Mahd al-Hadara — the complete project file, all 20 pages inside this folder. Click the folder and flip through every page full screen.',imgs:PROJ.p3},
 {t:'Al-Qaboun Train Station',tag:'Damascus · Studio 13',y:'2025',p:'The complete project file — all 26 pages inside this folder. Click the folder and flip through every page full screen.',imgs:PROJ.p4}];
const stage=$('#folderStage'),ftrack=$('#folders');
ftrack.innerHTML=folders.map(f=>`<article class="folder"><div class="back"></div>
<div class="stack">${f.imgs.map(s=>`<img loading="lazy" decoding="async" data-src="${s}" alt="${f.t} board" draggable="false">`).join('')}</div>
<div class="folder-body"><span class="tag">${f.tag}</span><h3>${f.t}</h3><span class="items">${f.imgs.length} page${f.imgs.length>1?'s':''}</span><p>${f.p}</p>
<div class="row"><span class="year">${f.y}</span><span class="acts">
<button class="btn fopen">Open folder</button>
<button class="farrow" aria-label="Open ${f.t} folder">↗</button></span></div></div></article>`).join('');
const fEls=$$('#folders .folder');
const fState=folders.map(f=>({open:false,order:f.imgs.map((_,i)=>i)}));
let fIdx=0;
const fdots=$('#folderDots');folders.forEach((_,i)=>{const d=document.createElement('button');d.className='dot';d.setAttribute('aria-label','Folder '+(i+1));d.onclick=()=>goFolder(i);fdots.appendChild(d)});
function drawStack(i){
 const st=fState[i],imgs=[...fEls[i].querySelectorAll('.stack img')];
 st.order.forEach((imgIdx,depth)=>{
  const el=imgs[imgIdx];
  if(depth<=3&&!el.src&&el.dataset.src)el.src=el.dataset.src;
  el.classList.toggle('front',depth===0&&st.open);
  el.style.zIndex=String(30-depth);
  if(!st.open){
   /* closed: straight pages stepped back, tops peeking from the mouth */
   el.style.transform=`translate(${depth*8}px,${150-depth*11}px) scale(${1-depth*.025})`;
   el.style.opacity=depth>2?0:1;el.style.visibility=depth>2?'hidden':'visible';el.style.filter=depth===0?'none':`brightness(${1-depth*.05})`;
  }else{
   /* open: pages rise straight, each behind stepped higher and smaller */
   el.style.transform=`translate(${depth*14}px,${26-depth*13}px) scale(${1-depth*.04})`;
   el.style.opacity=depth>2?0:1;el.style.visibility=depth>2?'hidden':'visible';
   el.style.filter=depth===0?'none':`brightness(${1-depth*.06})`;
  }});
 fEls[i].classList.toggle('open',st.open);
 const btn=fEls[i].querySelector('.fopen');if(btn)btn.textContent=st.open?'Close folder':'Open folder';
 if(i===fIdx)updateFolderMode();
}
function updateFolderMode(){
 const m=$('#folderMode');if(!m)return;
 m.innerHTML='<b>Click a folder</b> — its pages open full screen at once · close with the ✕ in the corner · drag sideways for the next folder';
}
function flipBoard(i,dir){
 const st=fState[i];if(!st.open||st.flipping)return;st.flipping=true;
 const imgs=[...fEls[i].querySelectorAll('.stack img')];
 const front=imgs[st.order[0]];
 front.style.transition='transform .9s cubic-bezier(.3,.7,.3,1),opacity .8s ease';
 front.style.transform=`translate(0,${dir>0?-150:80}px) scale(.96)`;
 front.style.opacity='0';
 setTimeout(()=>{
  if(dir>0)st.order.push(st.order.shift());else st.order.unshift(st.order.pop());
  front.style.transition='';drawStack(i);st.flipping=false;
 },880);
}
/* simple horizontal slide: folders sit side by side and glide left/right,
   exactly like a plain slider — flat, no arc, no tilt, no blur */
function folderOff(){return Math.min(innerWidth*.84,740)}
function drawFolders(){
 const off=folderOff();
 fEls.forEach((el,i)=>{
  const d=i-fIdx;
  el.dataset.off=String(d*off);
  el.style.transform=`translate(calc(-50% + ${d*off}px),-50%) scale(${d===0?1:.94})`;
  el.style.opacity=d===0?'1':'.45';
  el.style.zIndex=d===0?'20':'10';
  el.style.pointerEvents='auto';
 });
 $('#folderCount').textContent=`${String(fIdx+1).padStart(2,'0')} / ${String(folders.length).padStart(2,'0')}`;
 $$('#folderDots .dot').forEach((d,i)=>d.classList.toggle('on',i===fIdx));
}
function goFolder(i){
 const n=folders.length;
 fIdx=((i%n)+n)%n; /* wraps around */
 fState.forEach((st,j)=>{if(j!==fIdx&&st.open){st.open=false;stopFolderAuto(j);drawStack(j)}});
 drawFolders();updateFolderMode();
}
function stopFolderAuto(i){const st=fState[i];if(st.autoTimer){clearInterval(st.autoTimer);st.autoTimer=null}}
function startFolderAuto(i){stopFolderAuto(i);
 fState[i].autoTimer=setInterval(()=>{
  if(!fState[i].open||i!==fIdx||document.hidden||viewer)return;
  const r=stage.getBoundingClientRect();
  if(r.bottom<0||r.top>innerHeight)return;
  flipBoard(i,1); /* first page slips to the back, then the next, slowly */
 },2800)}
function openFolderFull(i){stopFolderAuto(i);fState[i].open=false;drawStack(i);
 if(i!==fIdx){goFolder(i);setTimeout(()=>openViewer(i,0),430)}else openViewer(i,0)}
fEls.forEach((el,i)=>{
 const toggle=()=>openFolderFull(i);
 el._toggle=toggle;
 el.querySelector('.farrow').onclick=toggle;
 el.querySelector('.fopen').onclick=toggle;
 drawStack(i);
 /* pull the front photo out -> it slips behind the stack */
 const stack=el.querySelector('.stack');let pd=null;
 stack.addEventListener('pointerdown',e=>{
  const front=stack.querySelector('img.front');if(!front||e.target!==front)return;
  pd={x:e.clientX,y:e.clientY,el:front,id:e.pointerId,raf:null};front.setPointerCapture(e.pointerId);
  front.classList.add('dragging');front.style.transition='none';e.preventDefault();e.stopPropagation();
 });
 stack.addEventListener('pointermove',e=>{
  if(!pd)return;pd.dx=e.clientX-pd.x;pd.dy=e.clientY-pd.y;
  if(pd.raf)return;const p=pd;
  p.raf=requestAnimationFrame(()=>{p.raf=null;
   p.el.style.transform=`translate3d(${p.dx}px,${26+p.dy}px,0) scale(1.02)`});
 });
 const release=()=>{
  if(!pd)return;const el2=pd.el,dist=Math.hypot(pd.dx||0,pd.dy||0),pdx=pd.dx||0;if(pd.raf)cancelAnimationFrame(pd.raf);pd=null;
  el2.classList.remove('dragging');el2.style.transition='';
  if(dist<7){openViewer(i,fState[i].order[0])}
  else if(dist>70){ /* pulled out: send it behind the others, next board surfaces */
   el2.style.transform=`translate(${pdx}px,-130px) scale(.94)`;
   setTimeout(()=>{fState[i].order.push(fState[i].order.shift());drawStack(i)},260);
  }else drawStack(i);
 };
 stack.addEventListener('pointerup',release);stack.addEventListener('pointercancel',release);
});
/* sideways scroll / drag between folders */
let wheelAcc=0,wheelLock=0,flipAcc=0,flipLock=0;
stage.addEventListener('wheel',e=>{
 e.preventDefault();e.stopPropagation();
 const now=performance.now();
 const sideways=Math.abs(e.deltaX)>Math.abs(e.deltaY)||e.shiftKey;
 if(fState[fIdx].open&&!sideways){
  /* folder open: vertical scroll flips its boards */
  if(now<flipLock)return;
  flipAcc+=e.deltaY;
  if(Math.abs(flipAcc)>45){flipBoard(fIdx,flipAcc>0?1:-1);flipAcc=0;flipLock=now+520}
  return;
 }
 /* sideways scroll (or closed folder): move between folders */
 if(now<wheelLock)return;
 wheelAcc+=(sideways?(e.shiftKey&&Math.abs(e.deltaX)<1?e.deltaY:e.deltaX):e.deltaY);
 if(Math.abs(wheelAcc)>55){goFolder(fIdx+(wheelAcc>0?1:-1));wheelAcc=0;wheelLock=now+600}
},{passive:false});
let sDrag=null;
let suppressFolderClick=false;
stage.addEventListener('pointerdown',e=>{
 if(e.target.closest('button,a,.stack img.front'))return;
 const fEl=e.target.closest('.folder');
 sDrag={x:e.clientX,id:e.pointerId,fi:fEl?fEls.indexOf(fEl):-1,btn:!!e.target.closest('button'),front:!!e.target.closest('.stack img.front')};stage.setPointerCapture(e.pointerId);
});
stage.addEventListener('pointermove',e=>{
 if(!sDrag)return;const dx=e.clientX-sDrag.x;
 fEls.forEach((el,i)=>{
  el.style.transition='none';
  const base=Number(el.dataset.off||0);
  el.style.transform=`translate(calc(-50% + ${base+dx}px),-50%) scale(${i===fIdx?1:.94})`;
 });
 sDrag.dx=dx;
});
const sRelease=()=>{
 if(!sDrag)return;const dx=sDrag.dx||0,fi=sDrag.fi,sDragBtn=sDrag.btn,sDragFront=sDrag.front;sDrag=null;
 fEls.forEach(el=>el.style.transition='');
 if(Math.abs(dx)>60){suppressFolderClick=true;setTimeout(()=>suppressFolderClick=false,350);goFolder(fIdx+(dx<0?1:-1))}
 else if(fi>=0&&fi!==fIdx)openFolderFull(fi); /* tap the side folder: slide in, pages full screen */
 else if(fi===fIdx&&Math.abs(dx)<8&&!sDragBtn&&!sDragFront&&fEls[fi]._toggle){
  suppressFolderClick=true;setTimeout(()=>suppressFolderClick=false,350);
  fEls[fi]._toggle();drawFolders()}
 else drawFolders();
};
stage.addEventListener('pointerup',sRelease);stage.addEventListener('pointercancel',sRelease);
fEls.forEach((el,i)=>el.addEventListener('click',e=>{
 if(suppressFolderClick)return;
 if(e.target.closest('button'))return;
 if(i!==fIdx){openFolderFull(i);return}
 if(el._toggle)el._toggle();
}));
stage.addEventListener('keydown',e=>{if(e.key==='ArrowRight')goFolder(fIdx+1);if(e.key==='ArrowLeft')goFolder(fIdx-1)});
$('#folderNext').onclick=()=>goFolder(fIdx+1);$('#folderPrev').onclick=()=>goFolder(fIdx-1);
let fRsz;addEventListener('resize',()=>{clearTimeout(fRsz);fRsz=setTimeout(drawFolders,120)});drawFolders();updateFolderMode();
/* rollfull js */
const rollView=$('#rollView');$('#rollImg').src=ROLL;
function rollUI(){const max=rollView.scrollWidth-rollView.clientWidth;const p=max>0?Math.abs(rollView.scrollLeft)/max:0;
 $('#rollProg').style.width=(p*100)+'%';$('#rollPct').textContent=Math.round(p*100)+'%'}
rollView.addEventListener('scroll',rollUI,{passive:true});
rollView.addEventListener('wheel',e=>{if(Math.abs(e.deltaY)>Math.abs(e.deltaX)){e.preventDefault();e.stopPropagation();
 const before=rollView.scrollLeft;rollView.scrollLeft-=normDelta(e);
 if(Math.abs(rollView.scrollLeft-before)<.5)pageScrollBy(normDelta(e))}},{passive:false});
let rollDown=false,rollSX=0,rollSL=0;
rollView.addEventListener('pointerdown',e=>{rollDown=true;rollSX=e.clientX;rollSL=rollView.scrollLeft});
addEventListener('pointermove',e=>{if(rollDown)rollView.scrollLeft=rollSL+(e.clientX-rollSX)});
addEventListener('pointerup',()=>rollDown=false);
$('#rollImg').addEventListener('load',rollUI);rollUI();
/* book — centred spread; leaf of 16 hinged strips, each strip lagging the one
   before it, so the sheet curls across its width and stays visible the whole turn */
let page=0,busy=false;const STRIPS=64,stripEls=[],stripShades=[];
(function buildLeaf(){
 let parent=$('#leaf');
 for(let i=0;i<STRIPS;i++){
  const s=document.createElement('div');s.className='strip'+(i===0?' first':'');
  s.innerHTML='<div class="sface front"><div class="sshade"></div></div><div class="sface back"><div class="sshade"></div></div>';
  parent.appendChild(s);stripEls.push(s);stripShades.push([s.querySelector('.sface.front .sshade'),s.querySelector('.sface.back .sshade')]);parent=s;
 }
})();
function setLeaf(frontSrc,backSrc){
 stripEls.forEach((s,i)=>{
  const f=s.querySelector('.sface.front'),b=s.querySelector('.sface.back');
  f.style.backgroundImage=frontSrc?`url("${frontSrc.replace('assets/','assets/display/')}")`:'none';
  f.style.backgroundPosition=`${(STRIPS-1-i)/(STRIPS-1)*100}% 0`;
  b.style.backgroundImage=backSrc?`url("${backSrc.replace('assets/','assets/display/')}")`:'none';
  b.style.backgroundPosition=`${i/(STRIPS-1)*100}% 0`;
 });
}
function drawLeaf(p){
 /* p: 0 = leaf flat on the right page, 1 = leaf flat on the left page.
    Orientation of each strip lags toward the free edge -> real paper curl. */
 const phis=[];
 for(let i=0;i<STRIPS;i++){
  const x=(i+.5)/STRIPS;
  let s=Math.max(0,Math.min(1,p*1.55-x*.55));s=s*s*(3-2*s);
  phis.push(180*s);
 }
 stripEls.forEach((s,i)=>{
  const delta=phis[i]-(i===0?0:phis[i-1]);
  s.style.transform=`rotateY(${delta}deg)`;
  const bend=Math.min(1,Math.abs(delta)/14);
  stripShades[i][0].style.opacity=bend*.55;
  stripShades[i][1].style.opacity=bend*.55;
 });
 $('#castShade').style.opacity=Math.sin(Math.min(1,Math.max(0,p))*Math.PI)*.85;
 $('#leaf').dataset.p=p.toFixed(3);
}
/* decode every memo page ahead of time so no swap ever flickers */
(function preloadMemo(){let k=0;const step=()=>{if(k>=Math.min(6,MEMO.length))return;
 const im=new Image();im.decoding='async';im.src=MEMO[k++].replace('assets/','assets/display/');
 const next=()=>setTimeout(step,40);
 if(im.decode)im.decode().then(next).catch(next);else{im.onload=next;im.onerror=next}};
 if(window.requestIdleCallback)requestIdleCallback(step,{timeout:1500});else setTimeout(step,400)})();
function finishFlip(apply){/* hold the flat leaf two frames over the settled
   spread, then swap underneath it — no flicker, no page re-placing */
 requestAnimationFrame(()=>requestAnimationFrame(()=>{apply();bookUI();busy=false}))}
function bookUI(){
 $('#pageRight').src=MEMO[page];
 const l=MEMO[page+1];$('#pageLeft').src=l||'';
 $('#pageLeft').style.visibility=l?'visible':'hidden';
 setLeaf(l||'',MEMO[page+2]||'');drawLeaf(0);[page+2,page+3].forEach(k=>{if(MEMO[k]){const i=new Image();i.src=MEMO[k].replace('assets/','assets/display/')}});
 const last=Math.min(page+2,MEMO.length);
 $('#bookCount').textContent=`Pages ${page+1}–${last} / ${MEMO.length}`;
}
function animateLeaf(from,to,done,dur){
 const t0=performance.now(),DUR=dur||1450;
 function frame(now){
  const k=Math.min(1,(now-t0)/DUR);
  const e=k<.5?2*k*k:1-Math.pow(-2*k+2,2)/2;
  drawLeaf(from+(to-from)*e);
  if(k<1)requestAnimationFrame(frame);else{drawLeaf(to);done()}
 }
 requestAnimationFrame(frame);
}
function rewindBook(){
 if(page<=0){finishFlip(()=>{page=0});return}
 $('#pageRight').src=MEMO[page-2];
 const l=MEMO[page+1];$('#pageLeft').src=l||'';
 $('#pageLeft').style.visibility=l?'visible':'hidden';
 setLeaf(MEMO[page-1],MEMO[page]);drawLeaf(1);
 animateLeaf(1,0,()=>{page-=2;bookUI();requestAnimationFrame(rewindBook)},135);
}
function flip(dir){
 if(busy)return;
 if(dir>0){
  if(page+2>=MEMO.length){ /* last page: pages flip back fast, spread by
      spread in order, like a real book rewinding to the first page */
   busy=true;rewindBook();return}
  busy=true;
  $('#pageRight').src=MEMO[page];
  const l=MEMO[page+3];$('#pageLeft').src=l||'';
  $('#pageLeft').style.visibility=l?'visible':'hidden';
  setLeaf(MEMO[page+1],MEMO[page+2]||'');
  animateLeaf(0,1,()=>finishFlip(()=>{page+=2}));
 }else{
  if(page<=0)return;busy=true;
  $('#pageRight').src=MEMO[page-2];
  $('#pageLeft').src=MEMO[page+1]||'';
  $('#pageLeft').style.visibility=MEMO[page+1]?'visible':'hidden';
  setLeaf(MEMO[page-1],MEMO[page]);
  drawLeaf(1);
  animateLeaf(1,0,()=>finishFlip(()=>{page-=2}));
 }
}
$('#bookNext').onclick=()=>flip(1);$('#bookPrev').onclick=()=>flip(-1);
$('#book').addEventListener('click',e=>{const r=e.currentTarget.getBoundingClientRect();flip(e.clientX<r.left+r.width/2?1:-1)});bookUI();
/* rail */
const rail=$('#railTrack');let railX=0,railDrag=false,railSX=0,railStart=0;
rail.innerHTML=PF.map((s,i)=>`<figure class="board"><span class="bclip l"><i class="wire"></i><i class="ring"></i><i class="jaw"></i></span><span class="bclip r"><i class="wire"></i><i class="ring"></i><i class="jaw"></i></span>
<div class="mat"><img loading="${i<2?'eager':'lazy'}" ${i===0?'fetchpriority="high"':''} decoding="async" src="${s.replace('assets/','assets/thumbs/')}" data-full="${s}" alt="Portfolio board ${i+1}" data-zoom draggable="false"></div><figcaption>BOARD ${i+1} / ${PF.length}</figcaption></figure>`).join('');
const railBoards=$$('#railTrack .board');let railGeom=[],railMaxVal=0;
function measureRail(){railGeom=railBoards.map(b=>({c:b.offsetLeft+b.offsetWidth/2,w:b.offsetWidth}));
 railMaxVal=railGeom.length?Math.max(0,railGeom[railGeom.length-1].c-innerWidth/2):0}
function railMax(){if(!railGeom.length)measureRail();return railMaxVal}
let railCur=-1;
function drawRail(){railX=Math.max(0,Math.min(railMax(),railX));rail.style.transform=`translateX(${-railX}px)`;
 if(!railGeom.length)measureRail();
 const center=railX+innerWidth/2;let best=0,bd=1e9;
 railGeom.forEach((g,i)=>{const d=Math.abs(g.c-center),ad=Math.min(1,d/(innerWidth*.62)),b=railBoards[i];
  if(ad<1){const f=`blur(${(Math.round(ad*2.2*2)/2)}px) brightness(${(1-ad*.13).toFixed(2)})`,t=`scale(${(1-ad*.05).toFixed(3)})`;
   if(b._f!==f){b._f=f;b.style.filter=f}if(b._t!==t){b._t=t;b.style.transform=t}b._far=false}
  else if(!b._far){b._far=true;b._f='blur(2px) brightness(.88)';b.style.filter=b._f;b._t='scale(.95)';b.style.transform=b._t}
  if(d<bd){bd=d;best=i}});railBoards.forEach((b,i)=>{if(Math.abs(i-best)<=2){const im=b.querySelector('img');if(im&&!im.dataset.on){im.dataset.on=1;im.src=im.dataset.full}}});
 if(best!==railCur){railCur=best;$('#railCount').textContent=`Board ${best+1} / ${PF.length}`}}
/* preview24: ONE scroll over the rail = next board, gliding with the
   same smoothness as Selected Work; at either end the page is released */
let railWheelAcc=0,railWheelLock=0;
$('#railZone').addEventListener('wheel',e=>{
 const d=normDelta(e),dir=d>0?1:-1,cur=railCur<0?0:railCur;
 if((dir>0&&cur>=PF.length-1)||(dir<0&&cur<=0)){pageScrollBy(d);return}
 e.preventDefault();e.stopPropagation();
 const now=performance.now();if(now<railWheelLock)return;
 railWheelAcc+=d;
 if(Math.abs(railWheelAcc)>=36){railWheelAcc=0;railWheelLock=now+820;railGo(cur+dir)}
},{passive:false});
let railVel=0,railLastX=0,railLastT=0,railAnim=null;
let railTargetIdx=0;
function railGo(i){
 if(!railGeom.length)measureRail();
 railTargetIdx=Math.max(0,Math.min(PF.length-1,i));
 const to=Math.max(0,Math.min(railMax(),railGeom[railTargetIdx].c-innerWidth/2));
 const from=railX,t0=performance.now(),DUR=720;
 if(railAnim)cancelAnimationFrame(railAnim);rail.style.transition='';
 const step=now=>{const k=Math.min(1,(now-t0)/DUR);
  const e=k<.5?4*k*k*k:1-Math.pow(-2*k+2,3)/2;
  railX=from+(to-from)*e;drawRail();
  if(k<1)railAnim=requestAnimationFrame(step);else{railX=to;drawRail();railAnim=null}};
 railAnim=requestAnimationFrame(step);
}
$('#railNext').onclick=()=>railGo((railCur<0?0:railCur)+1);
$('#railPrev').onclick=()=>railGo((railCur<0?0:railCur)-1);
function railSnap(){
 if(!railGeom.length)measureRail();
 const center=railX+innerWidth/2;let best=null,bd=1e18;
 railGeom.forEach(g=>{const d=g.c-center;if(Math.abs(d)<bd){bd=Math.abs(d);best=d}});
 if(best!==null)railX=Math.max(0,railX+best);
 rail.style.transition='transform .7s cubic-bezier(.22,.9,.24,1)';drawRail();
 setTimeout(()=>rail.style.transition='',730);
}
let railSY=0,railLastY=0,railAxis=null,railGlideV=0;
rail.addEventListener('pointerdown',e=>{railDrag=true;railSX=e.clientX;railSY=e.clientY;railStart=railX;railVel=0;railAxis=null;railGlideV=0;
 railLastX=e.clientX;railLastY=e.clientY;railLastT=performance.now();if(railAnim)cancelAnimationFrame(railAnim);
 rail.style.transition='';rail.setPointerCapture(e.pointerId)});
rail.addEventListener('pointermove',e=>{if(!railDrag)return;
 const now=performance.now(),dt=Math.max(1,now-railLastT);
 const dx=e.clientX-railSX,dy=e.clientY-railSY;
 if(!railAxis&&Math.hypot(dx,dy)>7)railAxis=Math.abs(dx)>=Math.abs(dy)?'x':'y';
 if(railAxis==='y'){/* vertical swipe = page scroll (touch-action:pan-y) */}
 else if(railAxis==='x'){railVel=(e.clientX-railLastX)/dt;railGlideV=-railVel*16;
  railX=railStart-dx;drawRail()}
 railLastX=e.clientX;railLastY=e.clientY;railLastT=now});
const railRelease=()=>{if(!railDrag)return;railDrag=false;
 let v=railGlideV; /* inertia in the swipe direction */
 const glide=()=>{if(Math.abs(v)<.6){railSnap();return}
  railX+=v;v*=.93;drawRail();railAnim=requestAnimationFrame(glide)};
 glide()};
rail.addEventListener('pointerup',railRelease);rail.addEventListener('pointercancel',railRelease);addEventListener('resize',()=>{railGeom=[];drawRail()});measureRail();drawRail();addEventListener('load',()=>{railGeom=[];drawRail()});
$$('[data-hscroll]').forEach(el=>{el.addEventListener('wheel',e=>{if(Math.abs(e.deltaY)>Math.abs(e.deltaX)){e.preventDefault();e.stopPropagation();
 const before=el.scrollLeft;el.scrollLeft+=normDelta(e);
 if(Math.abs(el.scrollLeft-before)<.5)pageScrollBy(normDelta(e))}},{passive:false});
 let down=false,sx=0,sl=0;el.addEventListener('pointerdown',e=>{down=true;sx=e.clientX;sl=el.scrollLeft});
 addEventListener('pointermove',e=>{if(down)el.scrollLeft=sl-(e.clientX-sx)});addEventListener('pointerup',()=>down=false)});
/* courses */
const courses=[
 {kind:'Best Value',t:'The Complete Bundle',sub:'Revit + Massing + Lumion + AI',bundle:true,
  p:'Revit: architectural Revit from zero to advanced, with a simplified executive section and a dedicated Families section. Massing: thinking in volumes and developing varied architectural forms. Lumion: from zero to professional render settings and output. AI for Architecture: using AI in design and site analysis.',
  old:'1,200,000 SYP',price:'1,000,000',gift:'The AI course is free inside the Complete Bundle!',btn:'Register for the Bundle'},
 {kind:'Single Course',t:'Revit Course Online',sub:'Autodesk Revit · BIM',
  p:'Architectural Revit from zero to advanced, with a simplified executive section and a dedicated section on creating Families and using them in projects.',
  price:'550,000',gift:'Register and get the AI course free!',btn:'Register for Revit'},
 {kind:'Single Course',t:'Massing Course Online',sub:'Massing · Architectural Forms',
  p:'Architectural massing from zero: how to think in volumes, develop varied forms and ideas, and design forms of your own invention — not only apply the forms taught in the course.',
  price:'300,000',gift:'',btn:'Register for Massing'},
 {kind:'Special Offer',t:'Revit + Massing Offer',sub:'Revit + Massing',
  p:'Both together at a better price, with the AI course included free.',
  old:'800,000',price:'700,000',gift:'The AI course is included free!',btn:'Register for the Offer'},
 {kind:'Single Course',t:'Lumion Course Online',sub:'Lumion · Rendering · Animation',
  p:'Lumion from zero to professional in every aspect: materials, UV and displacement, lighting, 3D objects and effects, through to realistic, cinematic render settings and output.',
  price:'550,000',gift:'Register and get the AI course free!',btn:'Register for Lumion'}];
$('#coursesGrid').innerHTML=courses.map(c=>`<article class="course reveal ${c.bundle?'bundle':''}">${c.bundle?'<div class="ai-ghost">AI</div>':''}
<div class="kind">${c.kind} · ${c.sub}</div><h3>${c.t}</h3><p>${c.p}</p>${c.old?`<div class="old">${c.old}</div>`:''}
<div class="price">${c.price} <small>SYP</small></div><div class="gift">${c.gift}</div>
<a class="btn" target="_blank" rel="noopener" href="${WA+encodeURIComponent('Hello, I would like to register for '+c.t)}">${c.btn}</a></article>`).join('');
$$('#coursesGrid .reveal').forEach(el=>io.observe(el));
const range=$('#blocksRange');
function sliderUI(){const v=+range.value;$('#sliderVal').textContent=v.toLocaleString('en-US');
 $('#blocksBtn').href=WA+encodeURIComponent(`مرحباً، أنا بدي الكورس بهذا السعر: ${v.toLocaleString('en-US')} ليرة سورية`)}
range.addEventListener('input',sliderUI);sliderUI();
/* blender */
const vids=[[VID.featured,IMG.blf,'Latest Blender Project'],[VID.v1,IMG.bl1,'Project 01'],[VID.v2,IMG.bl2,'Project 02'],[VID.v3,IMG.bl3,'Project 03'],[VID.v4,IMG.bl4,'Project 04']];
const cv=$('#cinemaVideo');
$('#filmstrip').innerHTML=vids.map(([v,p,t],i)=>`<button data-i="${i}" class="${i===0?'on':''}"><img loading="lazy" decoding="async" src="${p.replace('assets/','assets/display/')}" alt="${t}"><span>${t}</span></button>`).join('');
let curVid=-1;
function playVid(i){if(i===curVid){cv.play().catch(()=>{});return}curVid=i;cv.poster=vids[i][1].replace('assets/','assets/display/');cv.src=vids[i][0];const cc=$('#cinemaCap');if(cc)cc.textContent=vids[i][2];cv.muted=true;cv.controls=false;cv.play().catch(()=>{});
 $$('#filmstrip button').forEach((b,j)=>b.classList.toggle('on',i===j))}
$$('#filmstrip button').forEach(b=>b.onclick=()=>playVid(+b.dataset.i));
cv.addEventListener('click',()=>{cv.muted=false;cv.controls=true;cv.play().catch(()=>{})});
cv.poster=vids[0][1].replace('assets/','assets/display/');cv.preload='none';
new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){if(curVid<0)playVid(0);else if(cv.paused)cv.play().catch(()=>{})}else if(!cv.paused)cv.pause()}),{rootMargin:'200px',threshold:.15}).observe(cv);
/* coffee gallery: the film (silent) + two stills */
$('#coffeeStills').innerHTML=
`<figure class="still still-hero"><video id="coffeeVideo" data-src="${VID.coffee}" poster="${IMG.coffee1.replace('assets/','assets/display/')}" muted loop playsinline preload="none" aria-label="Coffee film, silent"></video><figcaption><span>01</span>Coffee — Fluid &amp; Beans, the Film</figcaption></figure>`+
[[IMG.coffee1,'Coffee Pour — Fluid Study'],[IMG.coffee4,'Coffee Beans — Rigid Body']].map(([src,t],i)=>
`<figure class="still"><img loading="lazy" decoding="async" src="${src.replace('assets/','assets/display/')}" data-full="${src}" alt="${t}" data-zoom><figcaption><span>0${i+2}</span>${t}</figcaption></figure>`).join('');
const coffeeV=$('#coffeeVideo');
coffeeV.addEventListener('click',()=>{if(coffeeV.paused)coffeeV.play().catch(()=>{});else coffeeV.pause()});
new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){if(!coffeeV.src)coffeeV.src=coffeeV.dataset.src;coffeeV.play().catch(()=>{})}else coffeeV.pause()}),{rootMargin:'200px',threshold:.3}).observe(coffeeV);

/* ---- next module ---- */

/* depth parallax: direct transforms only (no root var repaint) */
(function(){if(matchMedia('(prefers-reduced-motion: reduce)').matches||matchMedia('(hover: none)').matches)return;
const grid=document.getElementById('axisGrid'),num=document.querySelector('.wheel-num'),ghost=document.querySelector('.welcome-ghost');
let tx=0,ty=0,cx=0,cy=0,raf=null;
addEventListener('pointermove',e=>{tx=e.clientX/innerWidth*2-1;ty=e.clientY/innerHeight*2-1;
 if(!raf)raf=requestAnimationFrame(step)},{passive:true});
function step(){raf=null;cx+=(tx-cx)*.06;cy+=(ty-cy)*.06;
 if(num)num.style.transform=`translate(${(cx*16).toFixed(1)}px,${(cy*8).toFixed(1)}px)`;
 if(ghost)ghost.style.transform=`translate(${(-cx*18).toFixed(1)}px,${(-cy*8).toFixed(1)}px)`;
 if(Math.abs(tx-cx)>.001||Math.abs(ty-cy)>.001)raf=requestAnimationFrame(step)}})();

/* ---- next module ---- */

if(window.Lenis){const lenis=new Lenis({lerp:.12,smoothWheel:true,prevent:node=>!!(node&&node.closest&&node.closest('[data-lenis-prevent]'))});window.__lenis=lenis;function raf(t){lenis.raf(t);requestAnimationFrame(raf)}requestAnimationFrame(raf)}

/* ---- next module ---- */

/* preview17: progress, counters, sound, theme, language, share */
(function(){
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
const bar=$('#readProgress');
const secs=['top','about','posters','projects','graduation','memo','courses','blender'].map(id=>document.getElementById(id)).filter(Boolean);
const navMap={top:'#portfolio-file',about:'#about',projects:'#projects',graduation:'#graduation',courses:'#courses',blender:'#blender'};
let secTops=[],scrollRaf=null,curSec='';
function measureSecs(){secTops=secs.map(sec=>sec.offsetTop)}
function onScroll(){scrollRaf=null;const h=document.documentElement;const max=h.scrollHeight-innerHeight;
 bar.style.transform=`scaleX(${max>0?Math.min(1,scrollY/max):0})`;
 let cur=secs[0];secs.forEach((sec,i)=>{if(secTops[i]<scrollY+innerHeight*.45)cur=sec});
 if(cur&&cur.id!==curSec){curSec=cur.id;$$('nav .links a').forEach(a=>a.classList.toggle('active',a.getAttribute('href')===navMap[cur.id]))}}
addEventListener('scroll',()=>{if(!scrollRaf)scrollRaf=requestAnimationFrame(onScroll)},{passive:true});
addEventListener('resize',()=>{measureSecs();onScroll()});measureSecs();onScroll();addEventListener('load',()=>{measureSecs();onScroll()});
/* counters */
const cio=new IntersectionObserver(es=>es.forEach(e=>{if(!e.isIntersecting)return;cio.unobserve(e.target);
 const end=+e.target.dataset.count,t0=performance.now();
 (function tick(t){const p=Math.min(1,(t-t0)/1400);e.target.textContent=Math.round(end*(1-Math.pow(1-p,3)));if(p<1)requestAnimationFrame(tick)})(t0)}),{threshold:.4});
$$('[data-count]').forEach(el=>cio.observe(el));
/* language */
let lang='en';
const AR={
'Portfolio':'البورتفوليو','Projects':'المشاريع','Graduation':'التخرج','Courses':'الكورسات','Blender':'بلندر','WhatsApp':'واتساب',
'Full Portfolio File · 37 Boards':'ملف البورتفوليو الكامل · 37 لوحة','The Complete Portfolio':'البورتفوليو الكامل',
'Open portfolio PDF ↗':'افتح ملف البورتفوليو PDF ↗','Curriculum Vitae ↗':'السيرة الذاتية ↗',
'About':'عن محمد','Portfolio boards':'لوحة بورتفوليو','Project pages in folders':'صفحة مشاريع في المجلدات','Graduation memo pages':'صفحة مذكرة تخرج','Online course offers':'عروض كورسات أونلاين',
'Selected Posters':'بوسترات مختارة','Selected Work':'أعمال مختارة','Drag up or down, or scroll over the carousel — the posters turn like a waterwheel':'اسحب لفوق أو لتحت، أو مرّر فوق الكاروسيل — البوسترات تدور مثل الناعورة',
'01 · Portfolio':'01 · البورتفوليو','Project Folders':'مجلدات المشاريع',
'One folder at a time, centre stage. Scroll sideways to move between folders; open one and scroll to flip through every page of its project file, right here in the browser — tap a page to view it full screen.':'مجلد واحد في المنتصف في كل مرة. مرّر جانبياً للتنقل بين المجلدات؛ افتح واحداً ومرّر لتقليب كل صفحات ملف مشروعه هنا في المتصفح — انقر صفحة لعرضها بملء الشاشة.',
'Graduation Project · 2026':'مشروع التخرج · 2026','The Graduation Roll':'رول التخرج',
'An urban intervention in Al-Halbouni, Damascus. The complete roll exactly as delivered — one uncut strip in high resolution. Starts at the right — scroll or drag to travel toward the left across it.':'مداخلة عمرانية في منطقة الحلبوني، دمشق. الرول الكامل كما هو — شريط واحد غير مقصوص وبدقته الأصلية. يبدأ من اليمين — مرّر أو اسحب للانتقال نحو اليسار.',
'Graduation Memo · Complete':'مذكرة التخرج · كاملة','The Memo, as a Book':'المذكرة، على شكل كتاب',
'The complete graduation memo, all 35 pages. Click the left side of the book or use the arrows — the page curls over by hand, bending as it turns.':'مذكرة التخرج كاملة، 35 صفحة. انقر الجهة اليسرى من الكتاب أو استخدم الأسهم — الصفحة تنطعج كأنها تُقلب باليد.',
'Additional Works':'أعمال إضافية','Experiments and side projects beyond the curriculum — pick from the index, tap the work to view it full screen.':'تجارب ومشاريع جانبية خارج المنهج — اختر من الفهرس، وانقر العمل لعرضه بملء الشاشة.',
'02 · Courses':'02 · الكورسات','Architecture & Design Courses, Online':'كورسات العمارة والتصميم أونلاين',
'Course offers — register or ask directly on WhatsApp. Everyone who registers receives a powerful Revit blocks library.':'عروض الكورسات — سجّل أو استفسر مباشرة عبر واتساب. كل من يسجّل يحصل على مكتبة بلوكات ريفيت قوية.',
'ADD-ON':'إضافة','Revit Blocks Library':'مكتبة بلوكات الريفيت','The blocks library on its own — pay what you choose within the range.':'مكتبة البلوكات لوحدها — ادفع ما تختاره ضمن المجال.',
'Order the blocks library':'اطلب مكتبة البلوكات','03 · Blender':'03 · بلندر','Blender Projects':'مشاريع بلندر',
'Animation and motion work from Blender, full screen. Click the screen for sound and controls; pick a film below to play it above.':'أعمال أنيميشن وحركة من بلندر بملء الشاشة. انقر الشاشة للصوت والتحكم؛ اختر مقطعاً من الأسفل ليعمل في الأعلى.',
'Contact':'تواصل','Register or Ask':'سجّل أو استفسر','Message me directly on WhatsApp: 0932400264':'راسلني مباشرة على واتساب: 0932400264',
'Share this portfolio':'شارك هذا البورتفوليو','Scan to open':'امسح للفتح','Open folder':'افتح المجلد','Close folder':'أغلق المجلد',
'Cradle of Civilization':'مهد الحضارة','Al-Qaboun Train Station':'محطة قطار القابون','Syrian Embassy · Studio 13':'السفارة السورية · المرسم 13','Damascus · Studio 13':'دمشق · المرسم 13',
'Architect, Faculty of Architecture, Damascus University (2026), specialized in architectural visualization, BIM and AI in design.':'معماري، كلية العمارة – جامعة دمشق (2026)، متخصص بالتصوير المعماري والـBIM والذكاء الاصطناعي في التصميم.',
'Online course instructor in Revit, Massing, Lumion, Blender and AI for Architecture.':'مدرّب كورسات أونلاين في الريفيت والماسنغ واللوميون وبلندر والذكاء الاصطناعي في العمارة.'};

Object.assign(AR,{
'Best Value · Revit + Massing + Lumion + AI':'الأفضل قيمة · ريفيت + ماسنغ + لوميون + ذكاء اصطناعي',
'Single Course · Autodesk Revit · BIM':'كورس منفرد · أوتوديسك ريفيت · BIM',
'Single Course · Massing · Architectural Forms':'كورس منفرد · ماسنغ · أشكال معمارية',
'Special Offer · Revit + Massing':'عرض خاص · ريفيت + ماسنغ',
'Single Course · Lumion · Rendering · Animation':'كورس منفرد · لوميون · رندر · أنيميشن',
'The Complete Bundle':'الباقة الشاملة','Revit Course Online':'كورس الريفيت أونلاين',
'Massing Course Online':'كورس الماسنغ أونلاين','Revit + Massing Offer':'عرض الريفيت + الماسنغ',
'Lumion Course Online':'كورس اللوميون أونلاين',
'Revit: architectural Revit from zero to advanced, with a simplified executive section and a dedicated Families section. Massing: thinking in volumes and developing varied architectural forms. Lumion: from zero to professional render settings and output. AI for Architecture: using AI in design and site analysis.':'الريفيت: ريفيت معماري من الصفر حتى الاحتراف، مع قسم تنفيذي مبسّط وقسم مخصص للعائلات (Families). الماسنغ: التفكير بالكتل وتطوير أشكال معمارية متنوعة. اللوميون: من الصفر حتى إعدادات الرندر الاحترافية والإخراج. الذكاء الاصطناعي في العمارة: استخدام AI في التصميم وتحليل الموقع.',
'Architectural Revit from zero to advanced, with a simplified executive section and a dedicated section on creating Families and using them in projects.':'ريفيت معماري من الصفر حتى الاحتراف، مع قسم تنفيذي مبسّط وقسم مخصص لإنشاء العائلات (Families) واستخدامها في المشاريع.',
'Architectural massing from zero: how to think in volumes, develop varied forms and ideas, and design forms of your own invention — not only apply the forms taught in the course.':'ماسنغ معماري من الصفر: كيف تفكّر بالكتل، وتطوّر أشكالاً وأفكاراً متنوعة، وتصمّم أشكالاً من ابتكارك — لا أن تطبّق فقط الأشكال المُدرَّسة في الكورس.',
'Both together at a better price, with the AI course included free.':'الاثنان معاً بسعر أفضل، مع كورس الذكاء الاصطناعي مجاناً.',
'Lumion from zero to professional in every aspect: materials, UV and displacement, lighting, 3D objects and effects, through to realistic, cinematic render settings and output.':'لوميون من الصفر حتى الاحتراف بكل جوانبه: المواد، الـUV والـdisplacement، الإضاءة، العناصر ثلاثية الأبعاد والمؤثرات، وصولاً إلى إعدادات رندر واقعية سينمائية والإخراج.',
'The AI course is free inside the Complete Bundle!':'كورس الذكاء الاصطناعي مجاناً داخل الباقة الشاملة!',
'Register and get the AI course free!':'سجّل واحصل على كورس الذكاء الاصطناعي مجاناً!',
'The AI course is included free!':'كورس الذكاء الاصطناعي مشمول مجاناً!',
'Register for the Bundle':'سجّل في الباقة','Register for Revit':'سجّل في الريفيت',
'Register for Massing':'سجّل في الماسنغ','Register for the Offer':'سجّل في العرض',
'Register for Lumion':'سجّل في اللوميون','SYP':'ليرة سورية',
'50,000 SYP':'50,000 ليرة سورية','150,000 SYP':'150,000 ليرة سورية',
'1,200,000 SYP':'1,200,000 ليرة سورية','800,000':'800,000'});

Object.assign(AR,{
'Every board of the portfolio file hangs here from a slim steel rod by small binder clips — one scroll or an arrow click glides to the next board, or drag it.':'كل لوحات ملف البورتفوليو معلّقة هنا على قضيب فولاذي رفيع بمشابك صغيرة — سكرول واحدة أو كبسة سهم تنقلك للوحة التالية بسلاسة، أو اسحبها.',
'One folder at a time, centre stage. Click a folder and its pages open full screen at once — flip through them there, then close with the ✕ in the corner.':'مجلد واحد في المنتصف في كل مرة. انقر المجلد فتفتح صفحاته بملء الشاشة مباشرة — قلّبها هناك ثم أغلق بعلامة ✕ في الزاوية.'});
const EN=Object.fromEntries(Object.entries(AR).map(([k,v])=>[v,k]));
function translate(map){const walker=document.createTreeWalker(document.body,NodeFilter.SHOW_TEXT);const nodes=[];
 while(walker.nextNode())nodes.push(walker.currentNode);
 nodes.forEach(n=>{const t=n.nodeValue.trim();if(map[t])n.nodeValue=n.nodeValue.replace(t,map[t])})}
const langBtn=$('#langBtn');
langBtn.onclick=()=>{lang=lang==='en'?'ar':'en';const ar=lang==='ar';
 document.documentElement.lang=ar?'ar':'en';document.documentElement.dir=ar?'rtl':'ltr';
 translate(ar?AR:EN);const pt=document.getElementById('portfolioTitle');if(pt)pt.textContent='Portfolio';langBtn.textContent=ar?'English':'العربية';langBtn.setAttribute('aria-pressed',ar);
};
/* share button removed (preview24) — QR alone, centred */
})();

