(()=>{'use strict';
const by=id=>document.getElementById(id),token=new URLSearchParams(location.search).get('token');
// Mobile: host Aura handles Back navigation; no desktop HTTP bridge.
let switched=false;function tick(){const J=jT(),swap=zT(J.tz,J.y,11,27,0),end=zT(J.tz,J.y+1,0,16,0);if(!switched&&J.ms>=swap&&J.ms<end){switched=true;const rail=by('rail'),b=rail.querySelector('[data-t="vi"]');b.click()}}tick();setInterval(tick,1000);
})();
