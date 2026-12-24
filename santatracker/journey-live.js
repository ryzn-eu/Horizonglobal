(()=>{'use strict';
const D=window.ORION_ROUTE,$=id=>document.getElementById(id),C=$('world'),g=C.getContext('2d'),cl=(x,a,b)=>Math.max(a,Math.min(b,x)),mix=(a,b,t)=>a+(b-a)*t;
const HT = 512;
let WLD = 0;
const art = {"panels":[{"title":"Nazaret","file":"route-hd/01","source":"day","start":0,"end":740,"ground":0.79,"w":1672,"h":941,"legacy":false},{"title":"Galilea","file":"route-hd/02","source":"day","start":740,"end":1480,"ground":0.79,"w":1536,"h":1024,"legacy":false},{"title":"Valle di Esdrelon","file":"route-hd/03","source":"day","start":1480,"end":2200,"ground":0.78,"w":1672,"h":941,"legacy":false},{"title":"Sentiero tra i villaggi","file":"route-hd/04","source":"dusk","start":2200,"end":2880,"ground":0.87,"w":2172,"h":724,"legacy":false},{"title":"Alture di Samaria","file":"route-hd/05","source":"night","start":2880,"end":3220,"ground":0.85,"w":2172,"h":724,"legacy":false},{"title":"Strada sotto le stelle","file":"route-hd/06","source":"night","start":3220,"end":3550,"ground":0.85,"w":2172,"h":724,"legacy":false},{"title":"Ponte nella valle","file":"route-hd/07","source":"night","start":3550,"end":4200,"ground":0.88,"w":2172,"h":724,"legacy":false},{"title":"Ripari lungo il cammino","file":"route-hd/08","source":"dusk","start":4200,"end":4850,"ground":0.85,"w":2172,"h":724,"legacy":false},{"title":"Colline della Giudea","file":"route-hd/09","source":"dusk","start":4850,"end":5500,"ground":0.87,"w":2172,"h":724,"legacy":false},{"title":"Passaggio tra le rocce","file":"route-hd/10","source":"night","start":5500,"end":5810,"ground":0.88,"w":2172,"h":724,"legacy":false},{"title":"Campi della Giudea di notte","file":"route-hd/11","source":"night","start":5810,"end":6120,"ground":0.79,"w":1672,"h":941,"legacy":false},{"title":"Ingresso a Betlemme","file":"route-hd/12","source":"day","start":6120,"end":6750,"ground":0.84,"w":2172,"h":724,"legacy":false},{"title":"Locanda e periferia","file":"route-hd/13","source":"night","start":6750,"end":7000,"ground":0.85,"w":2172,"h":724,"legacy":false},{"title":"Betlemme e la Natività","file":"route-hd/14","source":"dusk","start":7000,"end":7700,"ground":0.85,"w":2172,"h":724,"legacy":false},{"title":"Case di Betlemme","file":"route-hd/15","source":"day","start":7700,"end":8600,"ground":0.85,"w":2172,"h":724,"legacy":false},{"title":"Gola verso il deserto","file":"route-hd/16","source":"dusk","start":8600,"end":9550,"ground":0.79,"w":2172,"h":724,"legacy":false},{"title":"Attraversamento del deserto","file":"route-hd/17","source":"day","start":9550,"end":10248,"ground":0.84375,"w":732,"h":512,"legacy":true},{"title":"Oasi verso l’Egitto","file":"route-hd/18","source":"day","start":10248,"end":10980,"ground":0.84375,"w":732,"h":512,"legacy":true},{"title":"Rifugio in Egitto","file":"route-hd/19","source":"day","start":10980,"end":11712,"ground":0.84375,"w":732,"h":512,"legacy":true}],"buildings":[{"panel":1,"id":"house","x":560,"originalPX":1193,"px":1193,"py":743,"box":[1008,465,371,278],"engine":true},{"panel":3,"id":"stand","x":1510,"originalPX":66,"px":227,"py":734,"box":[116,567,223,167],"engine":true},{"panel":4,"id":"arch","x":2440,"originalPX":741,"px":741,"py":630,"box":[648,490,187,140],"engine":true},{"panel":5,"id":"inn","x":3200,"originalPX":1975,"px":1873,"py":615,"box":[1668,384,410,231],"engine":true},{"panel":7,"id":"bridge","x":3875,"originalPX":1049,"px":1049,"py":637,"box":[916,487,267,150],"engine":false},{"panel":8,"id":"oasis","x":4210,"originalPX":32,"px":198,"py":615,"box":[94,434,208,181],"engine":true},{"panel":9,"id":"shed","x":5060,"originalPX":678,"px":678,"py":630,"box":[585,490,187,140],"engine":true},{"panel":13,"id":"inn","x":6770,"originalPX":168,"px":299,"py":615,"box":[94,384,410,231],"engine":true},{"panel":14,"id":"stable","x":7150,"originalPX":450,"px":450,"py":615,"box":[251,316,399,299],"engine":true},{"panel":14,"id":"pen","x":7550,"originalPX":1649,"px":1649,"py":615,"box":[1584,542,130,73],"engine":true},{"panel":15,"id":"house","x":8000,"originalPX":699,"px":699,"py":615,"box":[516,340,367,275],"engine":true},{"panel":17,"id":"oasis","x":9860,"originalPX":302,"px":302,"py":432,"box":[214,278,177,154],"engine":true},{"panel":19,"id":"egypt","x":11420,"originalPX":440,"px":440,"py":432,"box":[311,238,259,194],"engine":true}],"events":{"stand_wait":[104,555,351,746],"inn":[1656,372,2090,627],"camp_wait":[82,422,314,627],"shed_wait":[573,478,784,642],"nativity":[239,304,662,627],"shepherds":[239,304,662,627],"stable_wait":[239,304,662,627],"epiphany":[504,328,895,627],"house_wait":[504,328,895,627],"oasis":[202,266,403,444],"egypt":[299,226,582,444]},"gap":256.0,"shoulder":52.0};
const anchors=[560,1510,2440,3200,4210,5060,6200,7150,7150,8000,8000,8000,8660,9250,9860,10300,10770,11080,11420];
const panels = art.panels;
const tiles = [];
const markers = new Map(art.buildings.map(b => [b.x, b]));
const overlayByEvent = new Map(Object.entries(art.events));
function initWorld() {
  let x = 0;
  for (const [i,p] of panels.entries()) {
    const first = i === 0;
    const last = i === panels.length - 1;
    const scale = HT / p.h;
    const width = p.w * scale;
    const opening = first ? 0 : art.shoulder;
    const closing = last ? 0 : art.shoulder;
    p.x = x;
    p.width = width;
    p.number = i + 1;
    p.knots = [[p.start, x - (first ? 0 : art.gap / 2)]];
    for (const b of art.buildings.filter(b => b.panel === p.number)) {
      p.knots.push([b.x, x + b.px * scale]);
    }
    p.knots.push([p.end, x + width + (last ? 0 : art.gap / 2)]);
    tiles.push({
      x: x + opening,
      width: width - opening - closing,
      panel: p,
      opening,
      closing,
      path: 'panels/' + String(p.number).padStart(2,'0')
    });
    if (!last) {
      tiles.push({
        x: x + width - closing,
        width: art.gap + 2 * art.shoulder,
        left: p,
        right: panels[i+1],
        path: 'seams/' + String(p.number).padStart(2,'0')
      });
    }
    x += width + (last ? 0 : art.gap);
  }
  WLD = x;
}
function worldX(logicalX) {
  const x = cl(logicalX, panels[0].start, panels[panels.length-1].end);
  const p = panels.find(p => x < p.end) || panels[panels.length-1];
  for (let i=1;i<p.knots.length;i++) {
    const [to, right] = p.knots[i];
    if (x <= to) {
      const [from,left] = p.knots[i-1];
      return mix(left,right,(x-from)/(to-from));
    }
  }
  return p.x + p.width;
}
function groundAt(x) {
  const tile = tiles.find(tile => x < tile.x + tile.width) || tiles[tiles.length-1];
  if (tile.panel) return HT * tile.panel.ground;
  const amount = cl((x-tile.x)/tile.width,0,1);
  return HT * mix(tile.left.ground,tile.right.ground,amount);
}
function panelAt(x) {
  const tile = tiles.find(tile => x < tile.x + tile.width) || tiles[tiles.length-1];
  return tile.panel || (x < tile.x+tile.width/2 ? tile.left : tile.right);
}

const flight=[['Betlemme',31.66,35.27],['Ebron',31.5326,35.0998],['Be’er Sheva',31.252,34.7915],['Negev occidentale',31.17,34.42],['Rafah',31.2969,34.2437],['El Arish',31.1316,33.7984],['Sinai',30.95,32.55],['Rifugio in Egitto',30.80,32.27]];
const extra=[['Natività',D.NATX],['Attesa dei Magi','La famiglia rimane a Betlemme in attesa dei Magi.'],['Epifania','I Magi offrono oro, incenso e mirra al bambino Gesù.'],['Fuga in Egitto','Avvertito in sogno, Giuseppe parte con Maria e il bambino.']];
const names={};function load(n,path){return new Promise((ok,no)=>{const a=new Image();a.onload=()=>{names[n]=a;ok()};a.onerror=()=>{a.onerror=()=>no(new Error(path));a.src="journey-assets/"+n+".webp"};a.src="journey-fast/sprites/"+n+".webp"})}
let cam=0,targetCam=0,live=0,follow=true,ready=false,frames=0,state=null,dir=0,t0=0,loading=false,running=false,drag=null,visible=0,scale=1,limit=0,lastUi="";const view=$("vi"),active=()=>view.classList.contains("on");
let season=null;function clock(){const J=jT();if(!season||season.year!==J.y||season.tz!==J.tz)season={year:J.y,tz:J.tz,swap:zT(J.tz,J.y,11,27,0),magis:zT(J.tz,J.y+1,0,6,0),flight:zT(J.tz,J.y+1,0,7,0),end:zT(J.tz,J.y+1,0,16,0)};return {...season,ms:J.ms,start:J.s,arrival:J.e,birth:J.n}}
function stage(s){let m=s.ms;if(m<s.arrival)return cl((m-s.start)/(s.arrival-s.start),0,1)*7;if(m<s.birth)return 7;if(m<s.swap)return 8;if(m<s.magis)return 9;if(m<s.flight)return 10;if(m<s.end)return 11+7*cl((m-s.flight)/(s.end-s.flight),0,1);return 18}
function xat(t){let i=Math.min(17,Math.floor(t)),f=t-i;if(t<7)f=cl((f-.12)/.76,0,1);return mix(anchors[i],anchors[i+1],f)}
function coords(t){if(t<=7){let i=Math.min(6,Math.floor(t)),f=cl((t-i-.12)/.76,0,1),n=mix(D.SI[i],D.SI[i+1],f),j=Math.min(D.RP.length-2,Math.floor(n)),u=n-j;return [mix(D.RP[j][0],D.RP[j+1][0],u),mix(D.RP[j][1],D.RP[j+1][1],u)]}if(t<11)return [31.66,35.27];let n=cl(t-11,0,7),i=Math.min(6,Math.floor(n)),f=n-i;return [mix(flight[i][1],flight[i+1][1],f),mix(flight[i][2],flight[i+1][2],f)]}
function phase(t){if(t<7){let i=Math.min(7,Math.floor(t+.12));return [D.JS[i][0],(D.EV.filter(e=>e[0]<=t).slice(-1)[0]||D.EV[0])[1]]}if(t<8)return ['Betlemme · Attesa',D.EV[D.EV.length-1][1]];if(t<11)return extra[Math.floor(t)-8];if(t<18)return ['Fuga in Egitto · '+flight[Math.min(7,Math.floor(t-11))][0],extra[3][1]];return ['Rifugio in Egitto','La Sacra Famiglia trova rifugio in Egitto. Matteo non precisa la località.']}
function occupancy(t){if(t>=7&&t<9)return {x:7150,key:t<8?'stable_wait':(state.ms-state.birth>6*3600000?'shepherds':'nativity')};if(t>=9&&t<11)return {x:8000,key:t>=10?'epiphany':'house_wait'};if(t>=18)return {x:11420,key:'egypt'};if(t>=13.9&&t<14.12)return {x:9860,key:'oasis'};if(t>=2.88&&t<3.12)return {x:3200,key:'inn'};if(t>=3.88&&t<4.12)return {x:4210,key:'camp_wait'};if(t>=.88&&t<1.12)return {x:1510,key:'stand_wait'};if(t>=4.88&&t<5.12)return {x:5060,key:'shed_wait'};return null}
function drawImg(a,x,y,h){if(!a)return;let w=h*a.width/a.height;g.drawImage(a,x-w/2,y-h,w,h)}
function shadow(x,y,h){g.save();let grd=g.createRadialGradient(x,y,0,x,y,h*.33);grd.addColorStop(0,'#1b140b7c');grd.addColorStop(1,'#1b140b00');g.scale(1,.25);g.fillStyle=grd;/* gradient scales differently; small oval instead */g.restore();g.fillStyle='#281e1640';g.beginPath();g.ellipse(x,y-2,h*.33,h*.055,0,0,Math.PI*2);g.fill()}
const rig={mary:[[88/450,320/450],[129/450,332/450],[251/450,323/450],[295/450,320/450]],joseph:[[137/450,375/450],[280/450,379/450]]};
function walk(k,x,y,h,sec,moving){const a=names[k==='mary'?'mary-donkey':'joseph'];if(!moving){drawImg(lit(a),x,y,h);return}let w=h*a.width/a.height;g.save();g.translate(x,y-Math.abs(Math.sin(sec*8))*h*.009);rig[k].forEach(([px,py],i)=>{g.save();g.translate(-w/2+px*w,-h+py*h);g.rotate(Math.sin(sec*8+i*Math.PI+(k==='mary'&&i>1?Math.PI/2:0))*.13);g.drawImage(lit(names[k+'-leg'+i]),-px*w,-py*h,w,h);g.restore()});g.drawImage(lit(names[k+'-body']),-w/2,-h,w,h);g.restore()}
const later=[
 {at:'birth',title:'La Natività',text:D.NATX,ref:'Luca 2,1–20'},
 {at:'shepherds',title:'La visita dei pastori',text:'I pastori raggiungono il luogo della nascita e raccontano quanto hanno udito. Maria custodisce queste parole nel cuore.',ref:'Luca 2,8–20'},
 {at:'swap',title:'La casa di Betlemme',text:'Nella ricostruzione del viaggio, la famiglia trova un riparo più stabile. Il Vangelo di Matteo racconta che i Magi incontrano il bambino e sua madre in una casa.',ref:'Matteo 2,11'},
 {at:'magis',title:'L’Epifania',text:'I Magi giungono a Betlemme, si prostrano davanti al bambino e offrono oro, incenso e mirra. Ripartono per un’altra strada.',ref:'Matteo 2,1–12'},
 {at:'flight',title:'La fuga in Egitto',text:'Giuseppe riceve in sogno l’avvertimento di partire. Prende Maria e Gesù e lascia Betlemme verso l’Egitto per metterli in salvo.',ref:'Matteo 2,13–15'},
 {at:'end',title:'Il rifugio in Egitto',text:'La Sacra Famiglia trova rifugio in Egitto. Matteo non precisa la città né la durata esatta del viaggio. Il 16 gennaio è una data narrativa dell’app.',ref:'Matteo 2,13–15'}];
function chronicle(s,t){const ts={...s,shepherds:s.birth+6*3600000};const entries=D.EV.map(([q,text])=>({ms:s.start+q/7*(s.arrival-s.start),title:text.split(' · ')[0],text:text.split(' · ').slice(1).join(' · '),ref:'Ricostruzione narrativa · Luca 2,1–7'})).concat(later.map(e=>({...e,ms:ts[e.at]})));entries.sort((a,b)=>a.ms-b.ms);let completed=entries.filter(e=>e.ms<=s.ms);let next=entries.find(e=>e.ms>s.ms);$('journey-next').textContent=next?next.title:'Permanenza in Egitto';$('journey-next-date').textContent=next?new Date(next.ms).toLocaleString('it-IT',{timeZone:s.tz,day:'numeric',month:'long',hour:'2-digit',minute:'2-digit'}):'Il viaggio narrativo è concluso.';let current=completed[completed.length-1];let key=completed.length+':'+s.year;if(key!==lastUi){lastUi=key;const feed=$('journey-chronicle');feed.replaceChildren();for(const e of completed.slice().reverse()){const card=document.createElement('article'),h=document.createElement('strong'),time=document.createElement('small'),p=document.createElement('p');h.textContent=e.title;time.textContent=new Date(e.ms).toLocaleString('it-IT',{timeZone:s.tz,day:'numeric',month:'long',hour:'2-digit',minute:'2-digit'});p.textContent=e.text;card.append(time,h,p);feed.append(card)}if(!current)feed.textContent='Il viaggio inizierà il 1 dicembre.';}
 $('story-title').textContent=current?current.title:'In attesa della partenza';$('story').textContent=current?current.text:'Maria e Giuseppe si preparano a lasciare Nazaret.';$('story-ref').textContent=current?current.ref:'Luca 2,1–7';
 const steps=[s.start,s.start+1000,s.arrival,s.birth,s.birth+6*3600000,s.magis,s.flight,s.end];let cur=steps.filter(x=>x<=s.ms).length-1;document.querySelectorAll('#journey-timeline li').forEach((el,i)=>{el.classList.toggle('done',i<cur);el.classList.toggle('current',i===cur);if(i===cur)el.setAttribute('aria-current','step');else el.removeAttribute('aria-current')});$('journey-progress').style.width=cl((s.ms-s.start)/(s.end-s.start)*100,0,100)+'%';$('journey-percent').textContent=Math.round(cl((s.ms-s.start)/(s.end-s.start)*100,0,100))+'%';}
function ui(s,t){let [name,desc]=phase(t),c=coords(t);$('mode').textContent=follow?'POSIZIONE ATTUALE':'PANORAMA · LA POSIZIONE LIVE NON CAMBIA';$('place').textContent=name;$('date').textContent=new Date(s.ms).toLocaleString('it-IT',{dateStyle:'long',timeStyle:'short',timeZone:s.tz})+' · Palestina';$('sun-phase').textContent=sun.label+' · ora locale di Betlemme';$('coords').textContent='Posizione live indicativa: '+c.map(x=>x.toFixed(3)+'°').join(' · ');chronicle(s,t);const p=panelAt(cam+visible*.5);$('scene-position').textContent=p.title+' · '+p.number+' / '+panels.length;}
const radians=Math.PI/180;
function smooth(a,b,x){const t=cl((x-a)/(b-a),0,1);return t*t*(3-2*t)}
function solar(ms){const d=new Date(ms),y=d.getUTCFullYear(),day=(Date.UTC(y,d.getUTCMonth(),d.getUTCDate())-Date.UTC(y,0,1))/86400000+1,hr=d.getUTCHours()+d.getUTCMinutes()/60+d.getUTCSeconds()/3600,yearDays=(Date.UTC(y+1,0,1)-Date.UTC(y,0,1))/86400000;const f=2*Math.PI/yearDays*(day-1+(hr-12)/24),eq=229.18*(.000075+.001868*Math.cos(f)-.032077*Math.sin(f)-.014615*Math.cos(2*f)-.040849*Math.sin(2*f)),dec=.006918-.399912*Math.cos(f)+.070257*Math.sin(f)-.006758*Math.cos(2*f)+.000907*Math.sin(2*f)-.002697*Math.cos(3*f)+.00148*Math.sin(3*f),ha=(hr*60+eq+4*35.20)/4-180,lat=31.70*radians;return Math.asin(cl(Math.sin(lat)*Math.sin(dec)+Math.cos(lat)*Math.cos(dec)*Math.cos(ha*radians),-1,1))/radians;}
let sun={elevation:0,night:0,day:0,label:'—'},solarMinute=-1;
function light(ms){let minute=Math.floor(ms/60000);if(minute===solarMinute)return sun;solarMinute=minute;const el=solar(ms),morning=solar(ms+60000)>el;return sun={elevation:el,night:1-smooth(-12,-3,el),day:smooth(-3,10,el),label:el>=10?'Giorno':el<=-12?'Notte':morning?'Alba':'Tramonto / crepuscolo'}}
const integrated = 'journey-integrated/';
const textures = new Map();
const failures = new Map();
const overlaySurface = document.createElement('canvas');
const overlayContext = overlaySurface.getContext('2d');
const viewTiles = (x,span) => tiles.filter(tile => tile.x+tile.width>x && tile.x<x+span);

function currentLight() {
  const amount = sun.night > 0 ? 1-sun.night : sun.day;
  const base = sun.night > 0 ? 'night' : 'dusk';
  const next = sun.night > 0 ? 'dusk' : 'day';
  if (amount <= 0) return [[base,1]];
  if (amount >= 1) return [[next,1]];
  return [[base,1-amount],[next,amount]];
}
function requestImage(path, keep) {
  keep.add(path);
  const resident = textures.get(path);
  if (resident) return resident.image;
  if ((failures.get(path) || 0) > Date.now()) return null;
  const pending = { image:null };
  textures.set(path,pending);
  const image = new Image();
  image.onload = () => {
    if (textures.get(path) !== pending) return;
    pending.image = image;
    failures.delete(path);
  };
  image.onerror = () => {
    if (textures.get(path) !== pending) return;
    textures.delete(path);
    failures.set(path,Date.now()+1500);
    console.error('Risorsa grafica non caricata',path);
  };
  if (path.startsWith('overlays/')) {
    image.src = integrated+path;
  } else {
    const failed = image.onerror;
    image.onerror = () => {
      image.onerror = failed;
      image.src = integrated+path;
    };
    image.src = 'journey-fast/'+path;
  }
  return null;
}
function tileKey(tile, light) {
  return tile.path+'-'+light+'.webp';
}
function overlayKey(event, light, frame) {
  return 'overlays/'+event.key+'/'+light+'-'+frame+'.webp';
}
function residentImage(key) {
  return textures.get(key)?.image;
}
function preload(next, span, occ, frame, lights) {
  const keep = new Set();
  const actual = viewTiles(cam,span);
  const entries = viewTiles(next,span);
  let ready = true;

  // Load the target viewport first. Keep the current frame while it arrives.
  for (const tile of entries) {
    for (const [key] of lights) {
      if (!requestImage(tileKey(tile,key),keep)) ready = false;
    }
  }
  for (const tile of actual) {
    for (const [key] of lights) keep.add(tileKey(tile,key));
  }
  if (occ) {
    const marker = markers.get(occ.x);
    const panel = panels[marker.panel-1];
    const crop = overlayByEvent.get(occ.key);
    const start = panel.x + crop[0]*HT/panel.h;
    const end = panel.x + crop[2]*HT/panel.h;
    if (end > next && start < next+span) {
      // Prefer all four registered frames before displaying the occupied scene.
      for (let i=0;i<4;i++) {
        for (const [key] of lights) {
          if (!requestImage(overlayKey(occ,key,(frame+i)%4),keep)) ready = false;
        }
      }
    }
  }
  // Prefetch nearby scenery only once the visible frame is ready.
  if (ready) {
    const pad = Math.min(720,span*.7);
    for (const tile of viewTiles(next-pad,span+2*pad)) {
      for (const [key] of lights) requestImage(tileKey(tile,key),keep);
    }
  }
  for (const path of textures.keys()) {
    if (!keep.has(path)) textures.delete(path);
  }
  return ready;
}
function drawTile(tile, image) {
  if (tile.panel) {
    const unit = image.height / HT;
    g.drawImage(image,tile.opening*unit,0,image.width-(tile.opening+tile.closing)*unit,
      image.height,tile.x,0,tile.width,HT);
  } else {
    g.drawImage(image,tile.x,0,tile.width,HT);
  }
}
function panorama(lights) {
  for (const tile of viewTiles(cam,visible)) {
    g.globalAlpha = 1;
    drawTile(tile,residentImage(tileKey(tile,lights[0][0])));
    if (lights.length === 2) {
      g.globalAlpha = lights[1][1];
      drawTile(tile,residentImage(tileKey(tile,lights[1][0])));
    }
  }
  g.globalAlpha = 1;
}
function drawOccupied(occ, frame, lights) {
  const marker = markers.get(occ.x);
  const panel = panels[marker.panel-1];
  const crop = overlayByEvent.get(occ.key);
  const scale = HT / panel.h;
  const x = panel.x + crop[0]*scale;
  const width = (crop[2]-crop[0])*scale;
  if (x+width<=cam || x>=cam+visible) return;
  let image = residentImage(overlayKey(occ,lights[0][0],frame));
  if (lights.length === 2) {
    if (overlaySurface.width !== image.width) overlaySurface.width = image.width;
    if (overlaySurface.height !== image.height) overlaySurface.height = image.height;
    overlayContext.clearRect(0,0,image.width,image.height);
    overlayContext.globalCompositeOperation = 'lighter';
    for (const [light,weight] of lights) {
      overlayContext.globalAlpha = weight;
      overlayContext.drawImage(residentImage(overlayKey(occ,light,frame)),0,0);
    }
    image = overlaySurface;
  }
  g.drawImage(image,x,crop[1]*scale,width,(crop[3]-crop[1])*scale);
}

const shades=new WeakMap();function lit(a,interior=false){if(!a)return a;let strength=Math.round((sun.night*.42+(1-sun.night-sun.day)*.13)*(interior?.32:1)*20)/20;if(strength<=0)return a;let cached=shades.get(a);if(cached&&cached.strength===strength)return cached.c;const c=document.createElement('canvas');c.width=a.width;c.height=a.height;let x=c.getContext('2d');x.drawImage(a,0,0);x.globalCompositeOperation='source-atop';x.fillStyle='rgba(16,35,69,'+strength+')';x.fillRect(0,0,c.width,c.height);shades.set(a,{strength,c});return c}
function render(ms) {
  if (!active() || !ready) {
    running=false;
    dir=0;
    t0=0;
    return;
  }
  requestAnimationFrame(render);
  const dt = Math.min(.05,(ms-t0)/1000 || 0);
  t0 = ms;
  state = clock();
  const t = stage(state);
  const occ = occupancy(t);
  live = worldX(occ ? occ.x : xat(t));
  const {width:w,height:h} = C.getBoundingClientRect();
  if (w<1 || h<1) return;
  const dpr = Math.min(2,window.devicePixelRatio || 1,724/h);
  const pixelsX = Math.round(w*dpr);
  const pixelsY = Math.round(h*dpr);
  scale = h/HT;
  const span = w/scale;
  limit = Math.max(0,WLD-span);
  if (follow) targetCam = cl(live-span*.46,0,limit);
  else targetCam = cl(targetCam+dir*dt*720,0,limit);
  const next = follow ? targetCam : cl(mix(cam,targetCam,Math.min(1,dt*22)),0,limit);
  light(state.ms);
  const lights = currentLight();
  const frame = Math.floor(ms/430)%4;
  if (!preload(next,span,occ,frame,lights)) {
    if (!frames) $('place').textContent = 'Caricamento panorama…';
    return;
  }
  cam = next;
  visible = span;
  if (C.width !== pixelsX) C.width = pixelsX;
  if (C.height !== pixelsY) C.height = pixelsY;
  g.imageSmoothingEnabled = true;
  if ('imageSmoothingQuality' in g) g.imageSmoothingQuality = 'high';
  g.setTransform(dpr,0,0,dpr,0,0);
  g.clearRect(0,0,w,h);
  g.save();
  g.scale(scale,scale);
  g.translate(-cam,0);
  panorama(lights);
  if (occ) drawOccupied(occ,frame,lights);

// same world x and ground line, not viewport center. Character animation doesn't alter world x.
if(!occ&&live>=cam-200&&live<=cam+visible+200){let x=live,y=groundAt(x),h=138;shadow(x-32,y,h);shadow(x+40,y,h*.9);let moving=t<7?(t%1>.12&&t%1<.88):t>=11&&t<18;walk('mary',x-37,y,h,ms/1000,moving);walk('joseph',x+44,y,h*.96,ms/1000+.2,moving);if(t>=8){let a=names.child;g.drawImage(lit(a),x-35,y-h*.72,h*.19,h*.085)}}
if(sun.night>.1&&t>=8&&t<11){g.save();g.globalAlpha=sun.night;drawImg(names['comet-star'],live+90,155,66);g.restore()}g.restore();if(frames++%15===0)ui(state,t);}
function move(delta){if(follow){targetCam=cam;follow=false}targetCam=cl(targetCam+delta,0,limit);if(state)ui(state,stage(state))}
const scene=$('scene');$('return').onclick=()=>{follow=true;dir=0;drag=null;if(state)ui(state,stage(state));scene.focus({preventScroll:true})};
function key(e){if(!active()||!ready||e.altKey||e.ctrlKey||e.metaKey||document.querySelector('#modal.on,#gate.on')||e.target.closest?.('input,textarea,select,[contenteditable=true]'))return;const k=e.key||({37:'ArrowLeft',39:'ArrowRight'})[e.keyCode];if(k!=='ArrowLeft'&&k!=='ArrowRight')return;e.preventDefault();e.stopImmediatePropagation();const sign=k==='ArrowLeft'?-1:1;move(sign*(e.repeat?50:Math.max(180,visible*.23)));dir=sign;}
window.addEventListener('keydown',key,true);window.addEventListener('keyup',e=>{if(e.key==='ArrowLeft'||e.key==='ArrowRight'||e.keyCode===37||e.keyCode===39)dir=0},true);window.addEventListener('blur',()=>{dir=0;drag=null});
scene.addEventListener('pointerdown',e=>{if(e.target.closest('button')||e.button!==0)return;drag={id:e.pointerId,x:e.clientX};scene.focus({preventScroll:true});try{scene.setPointerCapture?.(e.pointerId)}catch(_){}});scene.addEventListener('pointermove',e=>{if(!drag||drag.id!==e.pointerId)return;move((drag.x-e.clientX)/scale);drag.x=e.clientX});for(const type of ['pointerup','pointercancel','lostpointercapture'])scene.addEventListener(type,()=>{drag=null});
scene.addEventListener('wheel',e=>{if(Math.abs(e.deltaX)>0||e.shiftKey){e.preventDefault();move((e.deltaX||e.deltaY)/scale)}},{passive:false});
window.orionJourneyLive = {
  get state() {
    return {ready,frames,live,cam,follow,worldWidth:WLD,visible,limit,timezone:state?.tz,
      solar:sun.elevation,night:sun.night,day:sun.day,light:sun.label,panels:panels.length,
      visibleLoaded:frames>0 && viewTiles(cam,visible).every(tile =>
        currentLight().every(([key]) => !!residentImage(tileKey(tile,key)))),
      stage:state?stage(state):null,occupied:state?occupancy(stage(state)):null,
      cachedImages:[...textures.values()].filter(item=>item.image).length};
  }
};
function initialize() {
  if (ready || loading) return;
  loading = true;
  const sprites = ['mary-donkey','joseph','mary-body','joseph-body','mary-leg0',
    'mary-leg1','mary-leg2','mary-leg3','joseph-leg0','joseph-leg1','comet-star','child'];
  if (!tiles.length) initWorld();
  const initial = clock();
  const t = stage(initial);
  const center = worldX(occupancy(t)?.x ?? xat(t));
  const rect = C.getBoundingClientRect();
  if (rect.height && rect.width) {
    const span = rect.width * HT / rect.height;
    light(initial.ms);
    preload(cl(center-span*.46,0,Math.max(0,WLD-span)),span,occupancy(t),0,currentLight());
  }
  Promise.all(sprites.map(name => load(name,`assets/${name}.webp`))).then(() => {
    ready = true;
    loading = false;
    activate();
  }).catch(error => {
    loading = false;
    $('place').textContent = 'Risorsa non caricata: '+error.message;
    console.error(error);
  });
}

function activate(){if(!active()){dir=0;return}if(!ready){initialize();return}if(!running){running=true;t0=0;$('scene').focus({preventScroll:true});requestAnimationFrame(render)}}
new MutationObserver(activate).observe(view,{attributes:true,attributeFilter:['class']});activate();
})();
