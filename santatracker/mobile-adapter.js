/* Keep the original engine; only mobile hints and lifecycle adaptation. */
(()=>{'use strict';const scene=document.getElementById('scene');
if(!scene)return;
const update=()=>{const foot=scene.parentElement.querySelector('.scenefooter');if(!foot)return;for(const e of foot.querySelectorAll('span'))if(/frecce|trascin/i.test(e.textContent)&&!e.id)e.textContent='Scorri con il dito · torna alla posizione live';};
update();
})();
