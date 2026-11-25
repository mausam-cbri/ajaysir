/* Dr Ajay Chourasia - portfolio features: impact band, dark mode, Impact Map of India, Journey timeline,
   Downloads (book reader), Invite me to speak (mailto link). Plain JavaScript, no build step.
   Data: data/profile.js, data/mapdata.js, data/journey.js, data/downloads.js, data/projects.js, data/publications.js */
(function(){
'use strict';
var $=function(s,r){return (r||document).querySelector(s)},$$=function(s,r){return Array.prototype.slice.call((r||document).querySelectorAll(s))};
var esc=function(s){return String(s==null?'':s).replace(/[&<>"']/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]})};
/* ===== INVITE ME TO SPEAK: the email address that receives invitations. Change it here only. =====
   The button opens the visitor's own email app (a mailto: link). Nothing is sent through any website or service. */
var INVITE_EMAIL='ajaycbri@gmail.com';
var INVITE_SUBJECT='Invitation to speak';
var INVITE_BODY='Dear Dr Chourasia,\n\nI am writing to invite you to speak at the following event.\n\nEvent name:\nDate and time:\nVenue / online link:\nType of engagement (keynote, lecture, panel, training):\nExpected audience:\nTopic of interest:\n\nAdditional details:\n\nRegards,\n';
function inviteHref(){return 'mailto:'+INVITE_EMAIL+'?subject='+encodeURIComponent(INVITE_SUBJECT)+'&body='+encodeURIComponent(INVITE_BODY)}
var P=window.PROFILE||{},reduce=window.matchMedia&&matchMedia('(prefers-reduced-motion:reduce)').matches;
var store={get:function(k){try{return localStorage.getItem(k)}catch(e){return null}},set:function(k,v){try{localStorage.setItem(k,v)}catch(e){}}};
var CAT={disaster:['Disaster resilience & risk','#D9475E'],heritage:['Heritage & conservation','#C9962B'],housing:['Housing & construction technology','#14A3A8'],
  shm:['Structural health & rehabilitation','#6C63D9'],covid:['COVID-19 hospitals','#E07A2E'],design:['Design review & quality assurance','#3F7FC8']};

/* ================= theme (dark / light) ================= */
function initTheme(){
  var saved=store.get('theme'),dark=saved?saved==='dark':(window.matchMedia&&matchMedia('(prefers-color-scheme: dark)').matches);
  document.documentElement.dataset.theme=dark?'dark':'light';
  var b=document.createElement('button');b.className='theme-tg';b.type='button';
  function lab(){var d=document.documentElement.dataset.theme==='dark';b.setAttribute('aria-label',d?'Switch to light mode':'Switch to dark mode');b.title=b.getAttribute('aria-label');
    b.innerHTML=d?'<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="4.5"/><path d="M12 2v2.5M12 19.5V22M2 12h2.5M19.5 12H22M4.9 4.9l1.8 1.8M17.3 17.3l1.8 1.8M4.9 19.1l1.8-1.8M17.3 6.7l1.8-1.8"/></svg>':'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M20 14.5A8 8 0 1 1 9.5 4a6.5 6.5 0 0 0 10.5 10.5z"/></svg>'}
  b.onclick=function(){var d=document.documentElement.dataset.theme==='dark'?'light':'dark';document.documentElement.dataset.theme=d;store.set('theme',d);lab()};
  lab();$('.hero').appendChild(b);
}

/* ================= impact band (count-up numbers) ================= */
function splitNum(v){var m=String(v).match(/^(\D*?)([\d,]*\.?\d+)(.*)$/);if(!m)return null;return{pre:m[1],num:parseFloat(m[2].replace(/,/g,'')),dec:(m[2].split('.')[1]||'').length,comma:/,/.test(m[2]),post:m[3]}}
function fmt(n,p){var s=n.toFixed(p.dec);if(p.comma)s=Number(s).toLocaleString('en-IN',{minimumFractionDigits:p.dec,maximumFractionDigits:p.dec});return p.pre+s+p.post}
function countUp(el){
  var p=splitNum(el.dataset.v);if(!p||reduce){el.textContent=el.dataset.v;return}
  var t0=null,dur=1600;function f(t){if(!t0)t0=t;var k=Math.min(1,(t-t0)/dur),e=1-Math.pow(1-k,3);el.textContent=fmt(p.num*e,p);if(k<1)requestAnimationFrame(f);else el.textContent=el.dataset.v}
  requestAnimationFrame(f);
}
function initImpact(){
  var host=$('#impact');if(!host||!P.impact||!P.impact.length){if(host)host.remove();return}
  host.innerHTML='<div class="impact-in"><p class="impact-k">Contribution to nation-building</p><div class="impact-grid">'+P.impact.map(function(x){
    return '<div class="imp"><div class="iv" data-v="'+esc(x.v)+'">'+esc(x.v)+'</div><div class="id">'+esc(x.d)+'</div></div>'}).join('')+
    '</div><a class="impact-more" href="#overview-map">See where on the Impact Map →</a></div>';
  var done=false;
  if('IntersectionObserver' in window){var io=new IntersectionObserver(function(es){if(!done&&es.some(function(e){return e.isIntersecting})){done=true;$$('.iv',host).forEach(countUp);io.disconnect()}},{threshold:.35});io.observe(host)}
}

/* ================= hero buttons + floating invite button ================= */
function initHeroExtras(){
  var cv=$('#h-cv');if(!cv)return;
  var mic='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" aria-hidden="true"><rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5 11a7 7 0 0 0 14 0M12 18v3"/></svg>';
  var a=document.createElement('a');a.className='btn invite';a.href=inviteHref();a.innerHTML=mic+'Invite me to speak';cv.appendChild(a);
  var f=document.createElement('a');f.className='fab';f.href=inviteHref();f.innerHTML=mic+'<span>Invite to speak</span>';f.setAttribute('aria-label','Invite Dr Chourasia to speak (opens your email app)');document.body.appendChild(f);
  if('IntersectionObserver' in window){new IntersectionObserver(function(es){f.classList.toggle('on',!es[0].isIntersecting)}).observe($('.hero'))}
  // footer with profile links
  var L=P.links||{},names={scholar:'Google Scholar',orcid:'ORCID',scopus:'Scopus',linkedin:'LinkedIn',vidwan:'Vidwan (IRINS)',institute:'CSIR-CBRI profile'};
  var links=Object.keys(names).filter(function(k){return L[k]}).map(function(k){return '<a href="'+esc(L[k])+'" target="_blank" rel="noopener">'+names[k]+'</a>'}).join('');
  var ft=document.createElement('footer');ft.className='site-foot';
  ft.innerHTML='<div><b>'+esc(P.name)+'</b> · '+esc(P.role)+'</div><div class="fl-links">'+links+(P.email?'<a href="mailto:'+esc(P.email)+'">'+esc(P.email)+'</a>':'')+'<a class="linkbtn" id="ft-invite" href="'+esc(inviteHref())+'">Invite me to speak</a></div>';
  $('#content').insertAdjacentElement('afterend',ft);
}

/* ================= Impact Map of India ================= */
function projectsAt(place){var PR=window.PROJECTS||{};return place.items.map(function(it){return{p:PR[it.k][it.i],key:it.k,c:it.c,lab:it.lab}}).filter(function(x){return x.p})}
function mapView(sub){
  var M=window.MAPDATA;if(!M)return '<div class="empty">Map data not found (data/mapdata.js).</div>';
  var places=M.places,nProj=0,stSet={},ctry={India:1};
  places.forEach(function(p){nProj+=p.items.length;if(p.state)stSet[p.state]=1;if(p.id==='nepal')ctry.Nepal=1;if(p.id==='rakhine')ctry.Myanmar=1});
  var maxHit=Math.max.apply(null,Object.keys(M.stateHits).map(function(k){return M.stateHits[k]}));
  var svg='<svg class="imap" id="imap" viewBox="0 0 '+M.w+' '+M.h+'" role="img" aria-label="Map of India and Nepal showing project locations">'+
    '<defs><filter id="glow" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="3" result="b"/><feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge></filter></defs>'+
    '<g class="vp">'+
    Object.keys(M.neighbours).map(function(k){return '<path class="nb'+(k==='Nepal'?' hl':'')+'" d="'+M.neighbours[k]+'"><title>'+esc(k)+'</title></path>'}).join('')+
    '<path class="in-land" d="'+M.india+'"/>'+
    Object.keys(M.states).map(function(k){var h=M.stateHits[k]||0;return '<path class="st'+(h?' hit':'')+'" data-st="'+esc(k)+'" d="'+M.states[k]+'"'+(h?' style="fill-opacity:'+(0.18+0.5*Math.sqrt(h/maxHit)).toFixed(2)+'"':'')+'><title>'+esc(k)+(h?' · '+h+' project'+(h>1?'s':''):'')+'</title></path>'}).join('')+
    '<path class="in-edge" d="'+M.india+'"/>'+
    M.labels.map(function(l){return '<text class="ctry" x="'+l.x+'" y="'+l.y+'">'+l.t+'</text>'}).join('')+
    '<g class="pins">'+places.slice().sort(function(a,b){return b.items.length-a.items.length}).map(function(p){
      var n=p.items.length||1,r=(3.2+Math.sqrt(n)*1.9).toFixed(1),col=CAT[p.cat][1];
      return '<g class="pin" data-id="'+p.id+'" data-cat="'+p.cat+'" tabindex="0" role="button" aria-label="'+esc(p.name)+': '+(p.items.length||'')+(p.items.length?' projects':'see details')+'" transform="translate('+p.x+' '+p.y+')">'+
        (n>=5&&!reduce?'<circle class="pulse" r="'+r+'" fill="'+col+'"/>':'')+'<circle class="dot" r="'+r+'" fill="'+col+'"/>'+(n>=5?'<text class="pn" dy="3.2">'+n+'</text>':'')+'</g>'}).join('')+'</g></g></svg>';
  var legend='<div class="mlegend" role="group" aria-label="Filter by type of work">'+Object.keys(CAT).map(function(k){var c=places.reduce(function(a,p){return a+p.items.filter(function(i){return i.c===k}).length},0);
    return '<button type="button" class="lg on" data-cat="'+k+'" aria-pressed="true"><i style="background:'+CAT[k][1]+'"></i>'+CAT[k][0]+' <b>'+c+'</b></button>'}).join('')+'</div>';
  var h='<div class="map-head"><div><h2 class="sub-h">Impact Map of India</h2><p class="lede">Every pin is a place where Dr Chourasia’s projects were carried out, taken from the project records. Select a pin to see the projects there; select a project for full details.</p></div>'+
    '<div class="mstats"><div><b data-v="'+places.length+'">'+places.length+'</b><span>locations</span></div><div><b>'+Object.keys(stSet).length+'</b><span>states & UTs</span></div><div><b>'+Object.keys(ctry).length+'</b><span>countries</span></div><div><b>'+nProj+'</b><span>project records mapped</span></div></div></div>'+
    legend+'<div class="map-wrap"><div class="map-stage">'+svg+'<div class="mtip" id="mtip" hidden></div>'+
    '<div class="mzoom"><button type="button" data-z="in" aria-label="Zoom in">+</button><button type="button" data-z="out" aria-label="Zoom out">−</button><button type="button" data-z="him" title="Zoom to the Himalaya">Himalaya</button><button type="button" data-z="reset" aria-label="Show whole map">⟲</button></div></div>'+
    '<aside class="mpanel" id="mpanel" aria-live="polite"></aside></div>'+
    '<p class="mnote">Map: official boundary of India (Survey of India, via DataMeet). Locations are approximate. Lab-based CSIR research without a field site is grouped at CSIR-CBRI, Roorkee.</p>';
  return {html:h,bind:function(root){bindMap(root,M)}};
}
function bindMap(root,M){
  var svg=$('#imap',root),vp=$('.vp',svg),tip=$('#mtip',root),panel=$('#mpanel',root),byId={};
  M.places.forEach(function(p){byId[p.id]=p});
  var vb={x:0,y:0,w:M.w,h:M.h};function setVB(){svg.setAttribute('viewBox',vb.x+' '+vb.y+' '+vb.w+' '+vb.h);svg.style.setProperty('--k',(M.w/vb.w).toFixed(2))}
  function zoom(f,cx,cy){var nw=Math.max(M.w/8,Math.min(M.w,vb.w*f)),nh=nw*M.h/M.w;cx=cx==null?vb.x+vb.w/2:cx;cy=cy==null?vb.y+vb.h/2:cy;
    vb.x=Math.max(0,Math.min(M.w-nw,cx-(cx-vb.x)*nw/vb.w));vb.y=Math.max(0,Math.min(M.h-nh,cy-(cy-vb.y)*nh/vb.h));vb.w=nw;vb.h=nh;setVB()}
  $('.mzoom',root).onclick=function(e){var b=e.target.closest('button');if(!b)return;var z=b.dataset.z;
    if(z==='in')zoom(.66);else if(z==='out')zoom(1.5);else if(z==='reset'){vb={x:0,y:0,w:M.w,h:M.h};setVB()}else if(z==='him'){var r=byId.roorkee;vb={x:r.x-70,y:r.y-95,w:M.w/3.2,h:M.h/3.2};vb.x=Math.max(0,vb.x);vb.y=Math.max(0,vb.y);setVB()}};
  // drag to pan
  var drag=null;
  svg.addEventListener('pointerdown',function(e){if(e.target.closest('.pin')||vb.w>=M.w)return;drag={x:e.clientX,y:e.clientY,vx:vb.x,vy:vb.y,s:vb.w/svg.getBoundingClientRect().width};svg.setPointerCapture(e.pointerId)});
  svg.addEventListener('pointermove',function(e){if(!drag)return;vb.x=Math.max(0,Math.min(M.w-vb.w,drag.vx-(e.clientX-drag.x)*drag.s));vb.y=Math.max(0,Math.min(M.h-vb.h,drag.vy-(e.clientY-drag.y)*drag.s));setVB()});
  svg.addEventListener('pointerup',function(){drag=null});
  svg.addEventListener('wheel',function(e){if(!e.ctrlKey&&!e.metaKey)return;e.preventDefault();var r=svg.getBoundingClientRect();zoom(e.deltaY<0?.8:1.25,vb.x+(e.clientX-r.left)/r.width*vb.w,vb.y+(e.clientY-r.top)/r.height*vb.h)},{passive:false});
  // tooltip
  function showTip(g,e){var p=byId[g.dataset.id],r=root.querySelector('.map-stage').getBoundingClientRect(),b=g.getBoundingClientRect();
    tip.innerHTML='<b>'+esc(p.name)+'</b><span>'+(p.items.length?p.items.length+' project'+(p.items.length>1?'s':''):esc(p.note||''))+'</span>';tip.hidden=false;
    tip.style.left=(b.left-r.left+b.width/2)+'px';tip.style.top=(b.top-r.top)+'px'}
  svg.addEventListener('pointerover',function(e){var g=e.target.closest('.pin');if(g)showTip(g,e)});
  svg.addEventListener('pointerout',function(e){if(e.target.closest('.pin'))tip.hidden=true});
  svg.addEventListener('focusin',function(e){var g=e.target.closest('.pin');if(g)showTip(g)});
  svg.addEventListener('focusout',function(){tip.hidden=true});
  // select
  var cur=null;
  function overview(){
    var tops=M.places.filter(function(p){return p.items.length}).slice().sort(function(a,b){return b.items.length-a.items.length}).slice(0,8);
    var st=Object.keys(M.stateHits).sort(function(a,b){return M.stateHits[b]-M.stateHits[a]}).slice(0,6);
    panel.innerHTML='<h3>Where the work is</h3><p class="muted">Most active locations</p><ol class="toplist">'+tops.map(function(p){return '<li><button type="button" data-go="'+p.id+'"><span>'+esc(p.name)+'</span><b>'+p.items.length+'</b></button></li>'}).join('')+'</ol>'+
      '<p class="muted">Most active states</p><div class="stchips">'+st.map(function(s){return '<span>'+esc(s)+' <b>'+M.stateHits[s]+'</b></span>'}).join('')+'</div>';
  }
  function select(id){
    var p=byId[id];if(!p)return;cur=id;$$('.pin',svg).forEach(function(g){g.classList.toggle('sel',g.dataset.id===id)});
    var list=projectsAt(p);
    panel.innerHTML='<button type="button" class="mback">← All locations</button><h3>'+esc(p.name)+'</h3><p class="muted">'+esc(p.state||'')+(p.state?' · ':'')+(list.length?list.length+' project'+(list.length>1?'s':''):'')+'</p>'+
      (p.note?'<p>'+esc(p.note)+'</p>':'')+
      '<ul class="mprojects">'+list.map(function(x,k){return '<li><button type="button" data-k="'+k+'"><i style="background:'+CAT[x.c][1]+'"></i><span>'+esc(x.p.title)+'</span><em>'+esc((x.p.year||'').toString())+(x.lab?' · lab research':'')+'</em></button></li>'}).join('')+'</ul>';
    panel._list=list;panel.scrollTop=0;
    if(window.innerWidth<900)panel.scrollIntoView({behavior:reduce?'auto':'smooth',block:'start'});
  }
  panel.addEventListener('click',function(e){
    var g=e.target.closest('[data-go]');if(g){select(g.dataset.go);return}
    if(e.target.closest('.mback')){cur=null;$$('.pin.sel',svg).forEach(function(x){x.classList.remove('sel')});overview();return}
    var b=e.target.closest('.mprojects button');if(b&&panel._list)window.APP.projectModal(panel._list.map(function(x){return{p:x.p,key:x.key}}),+b.dataset.k);
  });
  svg.addEventListener('click',function(e){var g=e.target.closest('.pin');if(g)select(g.dataset.id)});
  svg.addEventListener('keydown',function(e){var g=e.target.closest('.pin');if(g&&(e.key==='Enter'||e.key===' ')){e.preventDefault();select(g.dataset.id)}});
  // category filter
  $('.mlegend',root).onclick=function(e){var b=e.target.closest('.lg');if(!b)return;var on=!b.classList.contains('on');b.classList.toggle('on',on);b.setAttribute('aria-pressed',on);
    var act={};$$('.lg.on',root).forEach(function(x){act[x.dataset.cat]=1});
    $$('.pin',svg).forEach(function(g){var p=byId[g.dataset.id],vis=p.items.length?p.items.some(function(i){return act[i.c]}):act[p.cat];g.classList.toggle('off',!vis)})};
  overview();setVB();
}

/* ================= Journey timeline ================= */
function yearOf(v){var m=String(v||'').match(/(19|20)\d{2}/);return m?+m[0]:null}
function journeyView(){
  var J=(window.JOURNEY||[]).slice().sort(function(a,b){return a.y-b.y}),PUB=window.PUBLICATIONS||{},PR=window.PROJECTS||{};
  var y0=Math.min(1990,J.length?J[0].y:1990),y1=new Date().getFullYear(),pubs={},prjs={},seen={};
  ['international','national','conference','chapters','books','technical'].forEach(function(k){(PUB[k]||[]).forEach(function(e){if(e.status||!e.year||e.year>y1)return;pubs[e.year]=(pubs[e.year]||0)+1})});
  Object.keys(PR).forEach(function(k){PR[k].forEach(function(e){var y=yearOf(e.year)||yearOf(e.text),sig=(e.title||'').toLowerCase().slice(0,60);if(!y||seen[sig])return;seen[sig]=1;prjs[y]=(prjs[y]||0)+1})});
  var W=1000,H=330,L=36,R=14,T=96,B=40,n=y1-y0+1,bw=(W-L-R)/n,mx=1;
  for(var y=y0;y<=y1;y++)mx=Math.max(mx,(pubs[y]||0),(prjs[y]||0));
  var sy=function(v){return H-B-(v/mx)*(H-B-T)},sx=function(y){return L+(y-y0)*bw};
  var cum=0,line=[],tp=0;for(y=y0;y<=y1;y++){cum+=pubs[y]||0;line.push([sx(y)+bw/2,cum])}tp=cum;
  var cy=function(v){return H-B-(v/tp)*(H-B-T)};
  var g='<svg class="jchart" viewBox="0 0 '+W+' '+H+'" role="img" aria-label="Publications and projects per year from '+y0+' to '+y1+', with career milestones">';
  [0,.5,1].forEach(function(f){var v=Math.round(mx*f);g+='<line class="gl" x1="'+L+'" x2="'+(W-R)+'" y1="'+sy(v)+'" y2="'+sy(v)+'"/><text class="ax" x="'+(L-6)+'" y="'+(sy(v)+4)+'" text-anchor="end">'+v+'</text>'});
  for(y=y0;y<=y1;y++){
    var x=sx(y),a=pubs[y]||0,b=prjs[y]||0,w=Math.max(2,bw/2-1.5);
    g+='<g class="yr" data-y="'+y+'"><rect class="hit" x="'+x+'" y="'+T+'" width="'+bw+'" height="'+(H-B-T)+'"/>'+
      (a?'<rect class="b1" x="'+(x+1)+'" y="'+sy(a)+'" width="'+w+'" height="'+(H-B-sy(a))+'" rx="1.5"/>':'')+
      (b?'<rect class="b2" x="'+(x+1+w+1)+'" y="'+sy(b)+'" width="'+w+'" height="'+(H-B-sy(b))+'" rx="1.5"/>':'')+
      '<title>'+y+': '+a+' publication'+(a===1?'':'s')+', '+b+' project'+(b===1?'':'s')+' started</title></g>';
    if((y-y0)%5===0||(y===y1&&(y-y0)%5>2))g+='<text class="ax" x="'+(x+bw/2)+'" y="'+(H-B+18)+'" text-anchor="middle">'+y+'</text>';
  }
  g+='<path class="cum" d="M'+line.map(function(p){return p[0].toFixed(1)+' '+cy(p[1]).toFixed(1)}).join('L')+'"/>';
  // milestone markers along the top, staggered in 3 rows
  J.forEach(function(m,k){var x=sx(m.y)+bw/2,row=k%3,yy=18+row*24;
    g+='<g class="ms k-'+m.k+'" data-j="'+k+'" tabindex="0" role="button" aria-label="'+m.y+': '+esc(m.t)+'"><line x1="'+x+'" x2="'+x+'" y1="'+(yy+7)+'" y2="'+(H-B)+'"/><circle cx="'+x+'" cy="'+yy+'" r="7"/><text x="'+x+'" y="'+(yy+3.5)+'" text-anchor="middle">'+String(m.y).slice(2)+'</text><title>'+m.y+' · '+esc(m.t)+'</title></g>'});
  g+='</svg>';
  var K={career:'Career',education:'Education',landmark:'Landmark work',award:'Award',leadership:'Leadership'};
  var h='<div><h2 class="sub-h">Journey Timeline</h2><p class="lede">Three and a half decades from CSIR-NEERI to leading India’s 3D concrete printing for rural housing. The chart shows publications and new projects each year; the line is the running total of publications. Select a numbered marker to jump to that milestone.</p></div>'+
    '<section class="chart jwrap"><div class="jlegend"><span><i class="b1"></i>Publications per year</span><span><i class="b2"></i>Projects started per year</span><span><i class="cl"></i>Cumulative publications ('+tp+' to date)</span>'+Object.keys(K).map(function(k){return '<span><i class="mk k-'+k+'"></i>'+K[k]+'</span>'}).join('')+'</div><div class="jscroll">'+g+'</div></section>'+
    '<ol class="tl">'+J.map(function(m,k){return '<li class="tli k-'+m.k+'" id="jm-'+k+'"><div class="ty">'+m.y+'</div><div class="tc"><span class="tk">'+K[m.k]+'</span><h3>'+esc(m.t)+'</h3><p>'+esc(m.d)+'</p></div></li>'}).join('')+'</ol>';
  return {html:h,bind:function(root){
    root.addEventListener('click',function(e){var m=e.target.closest('.ms');if(m)go(m.dataset.j)});
    root.addEventListener('keydown',function(e){var m=e.target.closest('.ms');if(m&&(e.key==='Enter'||e.key===' ')){e.preventDefault();go(m.dataset.j)}});
    function go(k){var el=$('#jm-'+k,root);if(!el)return;el.scrollIntoView({behavior:reduce?'auto':'smooth',block:'center'});el.classList.add('flash');setTimeout(function(){el.classList.remove('flash')},1600)}
    if('IntersectionObserver' in window&&!reduce){var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}})},{threshold:.15});
      $$('.tli',root).forEach(function(li){li.classList.add('rv');io.observe(li)})}
  }};
}

/* ================= Downloads (books & documents) ================= */
var PAL=[['#0E3563','#14A3A8'],['#3A1F5D','#C9962B'],['#5B1A2B','#E07A2E'],['#0E4D3A','#7BC67E'],['#1E2A44','#6C63D9'],['#4A2C0F','#D9A441']];
/* ===== BOOK COVERS =====
   Books are listed in data/downloads.js (window.DOWNLOADS.books). For each book set:
     cover: "assets/books/covers/<name>.jpg"   <- put the cover picture in assets/books/covers/
   Every cover is shown in the same frame (7:10 portrait). A cover about 600 x 850 px (JPG/PNG/WebP) fits perfectly.
   If "cover" is empty, or the picture file is missing, a designed cover (title, year, author) is drawn instead. */
function genCover(b,k){
  var c=PAL[k%PAL.length];
  return '<div class="gcover" style="--c1:'+c[0]+';--c2:'+c[1]+'"><span class="gy">'+esc(b.year||'')+'</span><span class="gt">'+esc(b.title)+'</span><span class="ga">'+esc(b.by||P.name)+'</span></div>';
}
function coverHTML(b,k){
  if(b.cover)return '<img class="bimg" src="'+esc(b.cover)+'" alt="Cover of '+esc(b.title)+'" loading="lazy" data-k="'+k+'">';
  return genCover(b,k);
}
function canEmbed(){return navigator.pdfViewerEnabled!==false&&!/Android|iPhone|iPad|iPod/i.test(navigator.userAgent)}
function openReader(b){
  var isPdf=/\.pdf($|[?#])/i.test(b.file),src=b.file+(isPdf&&!/^https?:/i.test(b.file)?'#view=FitH&toolbar=1':'');
  var tools='<div class="rd-tools"><a class="btn2" href="'+esc(b.file)+'" target="_blank" rel="noopener">Open in new tab ↗</a>'+(b.download?'<a class="btn2" href="'+esc(b.file)+'" download>Download PDF</a>':'')+'</div>';
  var body=(canEmbed()||!isPdf)?'<div class="reader"><iframe src="'+esc(src)+'" title="'+esc(b.title)+'" loading="lazy" allow="fullscreen"></iframe></div>'+tools
    :'<div class="reader-m"><div class="bk">'+coverHTML(b,0)+'</div><p>Your device opens books in its own PDF reader.</p><a class="btn2 big" href="'+esc(b.file)+'" target="_blank" rel="noopener">Read the book ↗</a>'+(b.download?' <a class="btn2" href="'+esc(b.file)+'" download>Download</a>':'')+'</div>';
  window.APP.openModal({count:1,index:0,render:function(){return{title:b.title,kicker:'Read online',html:body}}});
  $('#modal .dialog').classList.add('wide');
  var mo=new MutationObserver(function(){if($('#modal').hidden){$('#modal .dialog').classList.remove('wide');mo.disconnect()}});mo.observe($('#modal'),{attributes:true,attributeFilter:['hidden']});
}
function downloadsView(sub){
  var D=window.DOWNLOADS||{},list=(D[sub.key]||[]).slice(),isBooks=sub.key==='books';
  var avail=list.filter(function(b){return b.file}).length;
  var h='<div><h2 class="sub-h">'+esc(sub.label)+'</h2><p class="lede">'+(isBooks?'Books, guidebooks and compendia authored or edited by Dr Chourasia. '+(avail?avail+' of '+list.length+' can be read online here. ':'')+(avail<list.length?'Use “Request a copy” for any title not yet online.':''):'Curriculum vitae and profile documents.')+'</p></div>'+
    (list.length>6?'<div class="toolbar"><input type="search" id="dq" placeholder="Search books…" aria-label="Search books"><span class="cnt" id="dcnt"></span></div>':'')+
    '<div class="shelf" id="shelf"></div>';
  return {html:h,bind:function(root){
    function draw(){
      var q=($('#dq',root)||{value:''}).value.trim().toLowerCase();
      var f=list.map(function(b,k){return{b:b,k:k}}).filter(function(x){return !q||(x.b.title+' '+(x.b.pub||'')+' '+(x.b.by||'')+' '+x.b.year).toLowerCase().indexOf(q)>=0});
      if($('#dcnt',root))$('#dcnt',root).textContent='Showing '+f.length+' of '+list.length;
      $('#shelf',root).innerHTML=f.map(function(x){var b=x.b,k=x.k;
        var act=b.file?'<button type="button" class="btn2 pri" data-read="'+k+'">Read</button>'+(b.download?'<a class="btn2" href="'+esc(b.file)+'" download>Download</a>':'')
          :(b.link?'<a class="btn2 pri" href="'+esc(b.link)+'" target="_blank" rel="noopener">Publisher page ↗</a>':'')+'<a class="btn2" href="mailto:'+esc(P.email||'')+'?subject='+encodeURIComponent('Request for a copy: '+b.title)+'">Request a copy</a>';
        return '<article class="book'+(b.file?'':' nofile')+'"><button type="button" class="cov" '+(b.file?'data-read="'+k+'" aria-label="Read '+esc(b.title)+'"':'tabindex="-1" aria-hidden="true"')+'>'+coverHTML(b,k)+(b.file?'<span class="rbadge">Read online</span>':'')+'</button>'+
          '<div class="bi"><h3>'+esc(b.title)+'</h3><p class="bm">'+esc(b.year||'')+(b.lang?' · '+esc(b.lang):'')+(b.note?' · '+esc(b.note):'')+'</p><p class="bp">'+esc(b.pub||'')+'</p><div class="ba">'+act+'</div></div></article>'}).join('')||'<div class="empty">No books match your search.</div>';
    }
    root.addEventListener('input',draw);
    // a missing/broken cover picture is replaced by the designed cover, so the shelf never shows a broken image
    root.addEventListener('error',function(e){var im=e.target;if(!im||!im.classList||!im.classList.contains('bimg'))return;var b=list[+im.dataset.k];if(b)im.outerHTML=genCover(b,+im.dataset.k)},true);
    root.addEventListener('click',function(e){var b=e.target.closest('[data-read]');if(b)openReader(list[+b.dataset.read])});
    draw();
  }};
}

window.VIEWS={map:mapView,journey:journeyView,downloads:downloadsView};
window.FEATURES_INIT=function(){initTheme();initImpact();initHeroExtras()};
})();
