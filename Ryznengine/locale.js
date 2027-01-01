'use strict';
(()=>{
 const supported=["en", "it", "ro", "de", "fr", "es", "pt", "pl", "hu", "nl", "sv", "da", "ru", "tr", "ar", "ur", "hi", "pa", "bn", "zh", "ja", "ko", "th", "vi", "id", "sw", "sq", "he", "el", "cs", "bg", "sl", "uk", "sr", "hr", "fi", "no", "ms", "tl"];
 const normalize=value=>{let k=(value||'').toLowerCase().split('-')[0];return ({fil:'tl',nb:'no',nn:'no',iw:'he',in:'id'})[k]||k};
 const link=new URL(location.href),key='ryzn_locale';
 let saved;
 try{saved=localStorage.getItem(key)}catch{}
 const lang=[link.searchParams.get('lang'),saved,...(navigator.languages||[navigator.language])].map(normalize).find(k=>supported.includes(k))||'en';
 const html=document.documentElement;
 const setLang=k=>{html.lang=k;html.dir=['ar','he','ur'].includes(k)?'rtl':'ltr'};
 setLang(lang);
 let messages={};
 window.tr=k=>Object.hasOwn(messages,k)?messages[k]:k;
 const ready=new Promise(r=>document.addEventListener('DOMContentLoaded',r,{once:true}));
 const data=lang==='it'?{}:fetch('languages/'+lang+'.json').then(r=>r.json()).catch(()=>null);
 Promise.all([ready,data]).then(([,pack])=>{
  if(!pack)setLang('it');
  messages=pack||{};
  const current=html.lang,selector=document.querySelector('#locale');
  selector.value=current;
  selector.onchange=()=>{
   try{localStorage.setItem(key,selector.value)}catch{}
   link.searchParams.set('lang',selector.value);location.replace(link.href)
  };
  document.querySelector('#short').textContent=current.toUpperCase();
  if(current!=='it'){
   const tw=document.createTreeWalker(document.body,NodeFilter.SHOW_TEXT);
   let text;
   while(text=tw.nextNode()){
    const s=text.data.trim();
    if(s&&Object.hasOwn(messages,s)&&!text.parentElement.closest('pre,code,script,style,[translate=no],svg,#locale'))text.data=text.data.replace(s,()=>tr(s))
   }
   document.title=tr(document.title);
   document.querySelectorAll('[title],[alt],[placeholder],[aria-label]').forEach(n=>{
    for(const a of ['title','alt','placeholder','aria-label'])if(n.hasAttribute(a))n.setAttribute(a,tr(n.getAttribute(a)))
   });
   document.querySelectorAll('meta[content]').forEach(n=>n.content=tr(n.content));
  }
  for(const a of document.querySelectorAll('a[href]')){
   const h=a.getAttribute('href');
   if(!h.startsWith('#')&&!a.hasAttribute('download')&&/^(?:\.\/|\/|[a-z]+\.html)(?:#.*)?$/.test(h)){
    const dest=new URL(h,location.href);dest.searchParams.set('lang',current);a.href=dest.href
   }
  }
  html.dataset.locale=current;
  document.dispatchEvent(new Event('ryznready'));
  if(location.hash.length>1)document.getElementById(location.hash.slice(1))?.scrollIntoView({behavior:'instant'})
 })
})();
