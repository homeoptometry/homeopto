// reviews.js — verified-review links, submission store, and homepage rendering.
// PROTOTYPE: data lives in localStorage so the flow works end-to-end in a browser.
// PRODUCTION: set HO_REVIEWS.endpoint to your Apps Script web-app URL; the same
// calls (createLink / validate / submit / list / moderate) go to the script, which
// stores everything in a Google Sheet under your Workspace BAA.
(function(){
const HO_REVIEWS={get endpoint(){return (window.HO_CONFIG||{}).endpoint||''},adminKey:sessionStorage.getItem('ho_admin_key')||''};
const LK='ho_review_links',RK='ho_reviews';
const read=k=>{try{return JSON.parse(localStorage.getItem(k))||[]}catch(e){return[]}};
const write=(k,v)=>localStorage.setItem(k,JSON.stringify(v));
const token=()=>{const a=new Uint8Array(12);crypto.getRandomValues(a);return Array.from(a,b=>b.toString(16).padStart(2,'0')).join('')};
async function api(action,body){
  const r=await fetch(HO_REVIEWS.endpoint,{method:'POST',headers:{'Content-Type':'text/plain'},body:JSON.stringify({action:'review_'+action,adminKey:HO_REVIEWS.adminKey,...body})});
  return r.json();
}
const store={
  async createLink(label){
    if(HO_REVIEWS.endpoint)return api('createLink',{label});
    const l={token:token(),label,created:new Date().toISOString(),used:false};
    write(LK,[l,...read(LK)]);return l;
  },
  async links(){return HO_REVIEWS.endpoint?api('links',{}):read(LK)},
  async validate(t){
    if(HO_REVIEWS.endpoint)return api('validate',{token:t});
    const l=read(LK).find(x=>x.token===t);
    return l?{ok:!l.used,used:l.used}:{ok:false};
  },
  async submit(t,review){
    if(HO_REVIEWS.endpoint)return api('submit',{token:t,review});
    const links=read(LK),l=links.find(x=>x.token===t);
    if(!l||l.used)return{ok:false};
    l.used=true;write(LK,links);
    write(RK,[{id:token(),token:t,label:l.label,...review,date:new Date().toISOString(),status:'pending'},...read(RK)]);
    return{ok:true};
  },
  async all(){return HO_REVIEWS.endpoint?api('all',{}):read(RK)},
  async moderate(id,status){
    if(HO_REVIEWS.endpoint)return api('moderate',{id,status});
    const r=read(RK);const x=r.find(v=>v.id===id);if(x)x.status=status;write(RK,r);return{ok:true};
  },
  async published(){
    if(HO_REVIEWS.endpoint){const r=await fetch(HO_REVIEWS.endpoint+'?action=review_published');return r.json();}
    return read(RK).filter(r=>r.status==='approved');
  }
};
const esc=s=>String(s||'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
async function renderGrid(el){
  let list=[];try{list=await store.published()}catch(e){}
  const note=document.querySelector('.hs-rev-note');
  el.hidden=!list.length;if(note)note.hidden=!list.length;
  if(!list.length){el.innerHTML='';return;}
  el.innerHTML=list.slice(0,6).map(r=>`<figure class="hs-rev"><div class="hs-stars" aria-label="${r.rating} out of 5 stars">${'★'.repeat(r.rating)}${'☆'.repeat(5-r.rating)}</div><blockquote>${esc(r.text)}</blockquote><figcaption><span><strong>${esc(r.name)}</strong>${esc(r.role)}${r.state?' · '+esc(r.state):''}</span><span class="hs-verified">Verified</span></figcaption></figure>`).join('');
}
window.HO_REVIEWS=HO_REVIEWS;window.HOReviewStore=store;
const init=()=>{const g=document.getElementById('reviews-grid');if(g)renderGrid(g);};
document.readyState==='loading'?document.addEventListener('DOMContentLoaded',init):init();
})();
