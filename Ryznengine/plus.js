'use strict';
const byId=id=>document.getElementById(id);
const mobile=byId('mobile'),nav=byId('links');
function toggle(open){
 nav.classList.toggle('open',open);mobile.setAttribute('aria-expanded',String(open));
 mobile.querySelector('use').setAttribute('href',open?'#close':'#menu');
}
mobile.onclick=()=>toggle(!nav.classList.contains('open'));
document.addEventListener('click',event=>{if(!event.target.closest('#mobile'))toggle(false)});
window.addEventListener('keydown',e=>{if(e.key==='Escape')toggle(false)});
let timer;
async function copy(value,success){
 let done=false;
 try{await navigator.clipboard.writeText(value);done=true}catch{
  const area=document.createElement('textarea');area.value=value;document.body.append(area);area.select();
  try{done=document.execCommand('copy')}finally{area.remove()}
 }
 const feedback=byId('feedback');feedback.textContent=tr(done?success:'Seleziona e copia il testo manualmente');feedback.hidden=false;
 clearTimeout(timer);timer=setTimeout(()=>feedback.hidden=true,2800);
}
const listen=(id,event,handler)=>byId(id)?.addEventListener(event,handler);
document.querySelectorAll('[data-copy]').forEach(btn=>btn.onclick=()=>copy(btn.nextElementSibling.textContent,'Codice copiato'));
document.querySelectorAll('[data-preview]').forEach(btn=>btn.onclick=()=>enlarge(btn.querySelector('img')));
document.querySelectorAll('[data-filter]').forEach(btn=>btn.onclick=()=>{
 for(const b of document.querySelectorAll('[data-filter]'))b.setAttribute('aria-pressed',String(b===btn));
 for(const card of document.querySelectorAll('[data-cat]'))card.hidden=btn.dataset.filter!=='Tutte'&&card.dataset.cat!==btn.dataset.filter
});
document.querySelector('.compare input')?.addEventListener('input',e=>e.target.parentElement.style.setProperty('--pos',e.target.value+'%'));
listen('query','input',e=>{
 let shown=0;const items=document.querySelectorAll('.command');
 for(const item of items){
  item.hidden=!item.textContent.toLowerCase().includes(e.target.value.trim().toLowerCase());
  if(!item.hidden)shown++
 }
 byId('none').hidden=shown>0;byId('found').textContent=shown+' / '+items.length
});
const zoom=byId('zoom'),pan=byId('pan');
function openZoom(title){
 const isCover=title==='The Last Moichan';
 const file=isCover?'moichan':title;
 const poster=pan.querySelector('img');
 poster.src='assets/'+file+'-8k.webp';poster.alt=byId('scene').alt;
 zoom.querySelector('strong').textContent=title;
 zoom.setAttribute('aria-label',title);
 zoom.querySelector('p').hidden=byId('bug').hidden=!isCover;
 zoom.querySelector('a').href=poster.src;
 zoom.showModal();scaleZoom(1,.5,.5);
}
let ratio=1;
function scaleZoom(value,fx,fy){
 if(!pan)return;
 fx=fx??(pan.scrollLeft+pan.clientWidth/2)/pan.scrollWidth;
 fy=fy??(pan.scrollTop+pan.clientHeight/2)/pan.scrollHeight;
 const width=Math.min(pan.clientWidth,pan.clientHeight*16/9);
 ratio=Math.max(1,Math.min(value,Math.max(2,7680/width)));
 const img=pan.querySelector('img');img.style.width=width*ratio+'px';
 zoom.querySelector('output').textContent=Math.round(ratio*100)+'%';
 pan.scrollTo(fx*pan.scrollWidth-pan.clientWidth/2,fy*pan.scrollHeight-pan.clientHeight/2)
}
listen('double','click',()=>scaleZoom(2,.61,.49));
listen('plus','click',()=>scaleZoom(ratio*1.5));
listen('minus','click',()=>scaleZoom(ratio/1.5));
listen('bug','click',()=>scaleZoom(7680/Math.min(pan.clientWidth,pan.clientHeight*16/9),.447,.945));
listen('zoomClose','click',()=>zoom.close());
listen('pan','dblclick',e=>{const box=pan.querySelector('img').getBoundingClientRect();scaleZoom(ratio===1?2:1,(e.clientX-box.x)/box.width,(e.clientY-box.y)/box.height)});
let drag;
listen('pan','pointerdown',e=>{if(e.pointerType==='mouse'){pan.setPointerCapture(e.pointerId);drag=[e.clientX+pan.scrollLeft,e.clientY+pan.scrollTop]}});
listen('pan','pointermove',e=>{if(drag)pan.scrollTo(drag[0]-e.clientX,drag[1]-e.clientY)});
listen('pan','lostpointercapture',()=>drag=null);
window.addEventListener('resize',()=>{if(zoom?.open)scaleZoom(ratio)});
if(byId('resolution')){
 const calc=()=>{
  const x=Number(byId('resolution').value)*Number(byId('scale').value),y=x*9/16;
  byId('dims').textContent=x+' × '+y;
  byId('pixels').textContent=(x*y).toLocaleString(document.documentElement.lang);
  byId('mem').textContent=(x*y*4/1048576).toFixed(2)+' MiB'
 };
 for(const id of ['resolution','scale'])listen(id,'change',calc);calc()
}
if(byId('report')){
 const show=async fromFile=>{
  const out=byId('result'),panel=byId('stats');panel.hidden=true;
  try{
   const file=byId('report').files[0];
   if(fromFile&&file?.size>1048576)throw Error();
   const report=fromFile?JSON.parse(await file.text()):await (await fetch('benchmark.json')).json();
   const {fps,first_frame_ms,p99_ms,frames,sample_seconds,viewport,scene}=report;
   if(!Array.isArray(viewport)||viewport.length!==2||![fps,first_frame_ms,p99_ms,frames,sample_seconds,...viewport].every(n=>Number.isFinite(n)&&n>=0)||typeof scene!=='string')throw Error();
   out.textContent=scene.slice(0,100);
   const fields=[fps.toFixed(2),first_frame_ms+' ms',p99_ms.toFixed(2)+' ms',frames,sample_seconds.toFixed(2)+' s',viewport.join(' × ')];
   panel.querySelectorAll('b').forEach((el,i)=>el.textContent=fields[i]);panel.hidden=false
  }catch{out.textContent=tr('Seleziona un rapporto Ryzn valido in formato JSON fino a 1 MiB.')}
 };
 listen('report','change',()=>show(true));listen('sampleReport','click',()=>show(false))
}
if(byId('lab')){
 const params=[...document.querySelectorAll('#lab input')],wave=byId('wave'),save=byId('waveSave'),togglePlay=byId('toggle');
 let time=0,last=0,playing=!matchMedia('(prefers-reduced-motion: reduce)').matches,config;
 function draw(){
  const [n,a,s,p]=config;
  [...wave.children].forEach((b,i)=>b.style.height=(2+a*Math.sin(s*time+i*p))*24+'%')
 }
 function change(){
  config=params.map(slider=>{slider.nextElementSibling.textContent=slider.value;return Number(slider.value)});
  const [n,a,s,p]=config;
  wave.replaceChildren(...Array.from({length:n},()=>document.createElement('i')));
  const expr='sin(t*'+s+(p<0?'-':'+')+'i*'+Math.abs(p)+')';
  const text=['sky #0c1935 #407799 0.025','camera 2 4 '+Math.max(9,n)+' 0 1 0','surface blu #39d6ed 0.6 0.22 0','repeat i '+n,' mesh A$i box blu i-'+(n-1)/2+' 0 0 0.8 1 1',' drive A$i sy 2+'+a+'*'+expr,' drive A$i y 1+'+a/2+'*'+expr,'end','light Sole sun #ffedc9 4 4 9 4'].join('\n')+'\n';
  byId('codice').querySelector('code').textContent=text;
  if(save.href)URL.revokeObjectURL(save.href);
  save.href=URL.createObjectURL(new Blob([text],{type:'text/plain'}));draw()
 }
 function animate(now){
  if(!playing)return;
  time+=Math.min(.08,(now-last)/1000);last=now;draw();requestAnimationFrame(animate)
 }
 const label=()=>togglePlay.textContent=playing?tr('Pausa'):tr('Riproduci');
 params.forEach(p=>p.oninput=change);
 listen('reset','click',()=>{params.forEach(p=>p.value=p.defaultValue);time=0;change()});
 togglePlay.onclick=()=>{playing=!playing;label();if(playing)requestAnimationFrame(animate)};
 document.addEventListener('ryznready',label);
 change();label();requestAnimationFrame(animate)
}
