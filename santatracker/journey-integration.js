(()=>{'use strict';
const by=id=>document.getElementById(id),token=new URLSearchParams(location.search).get('token');
// Mobile: host Aura handles Back navigation; no desktop HTTP bridge.
let switched=false;
function openJourney(){
  const button=by('rail')?.querySelector('[data-t="vi"]');
  if(button){switched=true;button.click()}
}
function deepLink(){
  if(location.hash==='#vi')openJourney();
}
function tick(){
  if(switched)return;
  const J=jT(),swap=zT(J.tz,J.y,11,27,0),end=zT(J.tz,J.y+1,0,16,0);
  if(J.ms>=swap&&J.ms<end)openJourney()
}
deepLink();
window.addEventListener('hashchange',deepLink);
tick();
setInterval(tick,1000);
})();
