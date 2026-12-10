/* Dr Ajay Chourasia - research portfolio. Plain JavaScript, no build step, works by double-clicking index.html.
   Content lives in /data/*.js; this file only renders it. */
(function(){
'use strict';
var $=function(s,r){return (r||document).querySelector(s)},$$=function(s,r){return Array.prototype.slice.call((r||document).querySelectorAll(s))};
var esc=function(s){return String(s==null?'':s).replace(/[&<>"']/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]})};
var IMG='assets/img/',P=window.PROFILE,NAV=window.NAV,SL=window.SLIDES||[],S=window.PPT_SLIDES,PUB=window.PUBLICATIONS,PRJ=window.PROJECTS;

/* ---------- link helpers ---------- */
function linkify(t){
  return esc(t).replace(/(https?:\/\/[^\s<]+)|(\b10\.\d{4,9}\/[^\s<,;)]+)/g,function(m,u,d){
    var x=u||d,tail='';
    var mm=x.match(/(?:[.,;:)]|&quot;|&#39;)+$/); if(mm){tail=mm[0];x=x.slice(0,-tail.length)}
    var href=u?x.replace(/&amp;/g,'&'):'https://doi.org/'+x.replace(/&amp;/g,'&');
    return '<a class="ext" href="'+esc(href)+'" target="_blank" rel="noopener noreferrer">'+x+'</a>'+tail;
  });
}

/* ---------- hero ---------- */
function initHero(){
  $('#h-name').textContent=P.name;$('#h-role').textContent=P.role;$('#h-intro').textContent=P.intro;
  $('#h-tags').innerHTML=P.tags.map(function(t){return '<span class="tag">'+esc(t)+'</span>'}).join('');
  /* CV buttons: open the PDF in a NEW TAB (target=_blank + rel=noopener noreferrer). No "download" attribute, so the
     browser shows the PDF instead of saving it. The file paths come from data/profile.js (briefCV, detailedCV). */
  var eye='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M14 3h7v7M21 3l-9 9M19 14v5a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2h5"/></svg>';
  $('#h-cv').innerHTML='<a class="btn solid" href="'+esc(P.briefCV)+'" target="_blank" rel="noopener noreferrer">'+eye+'Brief CV</a><a class="btn ghost" href="'+esc(P.detailedCV)+'" target="_blank" rel="noopener noreferrer">'+eye+'Detailed CV</a>';
  $('#initials').textContent=P.name.replace(/^Dr\.?\s*/i,'').split(/\s+/).map(function(w){return w[0]}).slice(0,2).join('');
  var im=new Image();im.onload=function(){var p=$('#portrait');p.style.backgroundImage='url("'+P.portrait+'")';$('#initials').style.display='none'};im.src=P.portrait;
}

/* ---------- carousel ---------- */
function initCarousel(){
  var host=$('#carousel'),track=$('#track'),n=SL.length,i=0,timer=null;
  if(!n){host.style.display='none';return}
  /* Images start with data-src only. paint() gives a real src to the current slide and its two
     neighbours on each side, so the browser downloads ~5 photos at a time instead of all of them. */
  track.innerHTML=SL.map(function(s,k){return '<div class="slide h" data-k="'+k+'"><img data-src="'+esc(s.src)+'" alt="'+esc(s.label||'Research photograph '+(k+1))+'" decoding="async" draggable="false"></div>'}).join('');
  $('#c-dots').innerHTML=SL.map(function(s,k){return '<button aria-label="Show photograph '+(k+1)+'" data-k="'+k+'"></button>'}).join('');
  $$('.slide img',track).forEach(function(im){im.onerror=function(){im.parentNode.classList.add('broken')}});
  function load(el){var im=el.querySelector('img');if(im&&!im.getAttribute('src')&&im.dataset.src)im.src=im.dataset.src}
  function paint(){
    $$('.slide',track).forEach(function(el,k){var o=(k-i+n)%n;el.className='slide '+(o===0?'c':o===1?'r':o===n-1?'l':'h')+(el.classList.contains('broken')?' broken':'');el.setAttribute('aria-hidden',o===0?'false':'true');if(o<=2||o>=n-2)load(el)});
    $$('#c-dots button').forEach(function(b,k){b.setAttribute('aria-current',k===i)});
    $('#c-label').textContent=SL[i].label||'';
  }
  function go(d){i=(i+d+n)%n;paint();restart()}
  function restart(){clearInterval(timer);if(window.matchMedia('(prefers-reduced-motion:reduce)').matches||n<2)return;timer=setInterval(function(){go(1)},5200)}
  $('#c-prev').onclick=function(){go(-1)};$('#c-next').onclick=function(){go(1)};
  $('#c-dots').onclick=function(e){var b=e.target.closest('button');if(b){i=+b.dataset.k;paint();restart()}};
  track.onclick=function(e){var s=e.target.closest('.slide');if(!s)return;if(s.classList.contains('l'))go(-1);else if(s.classList.contains('r'))go(1)};
  host.onmouseenter=function(){clearInterval(timer)};host.onmouseleave=restart;
  host.addEventListener('keydown',function(e){if(e.key==='ArrowLeft')go(-1);if(e.key==='ArrowRight')go(1)});
  var x0=null;host.addEventListener('pointerdown',function(e){x0=e.clientX});
  host.addEventListener('pointerup',function(e){if(x0!==null&&Math.abs(e.clientX-x0)>40)go(e.clientX<x0?1:-1);x0=null});
  document.addEventListener('visibilitychange',function(){document.hidden?clearInterval(timer):restart()});
  paint();restart();
}

/* ---------- generic slide renderer ---------- */
function labelBold(t){var m=t.match(/^([^:]{3,48}):\s+([\s\S]+)$/);return m?'<b>'+esc(m[1])+':</b> '+esc(m[2]):esc(t)}
function renderBlock(b){
  switch(b.type){
    case 'h':return '<h4>'+esc(b.x)+'</h4>';
    case 'p':return '<p>'+esc(b.x)+'</p>';
    case 'list':
      var it=b.items,head='';
      if(it.length>1&&it[0]===it[0].toUpperCase()&&it[0].length<50&&/[A-Z]/.test(it[0])){head='<h4>'+esc(it[0])+'</h4>';it=it.slice(1)}
      if(it.length===1)return head+'<p>'+labelBold(it[0])+'</p>';
      return head+'<ul>'+it.map(function(x){return '<li>'+labelBold(x)+'</li>'}).join('')+'</ul>';
    case 'stats':return '<div class="stats">'+b.items.map(function(s){return '<div class="stat"><div class="v">'+esc(s.v)+'</div><div class="d">'+esc(s.d)+'</div></div>'}).join('')+'</div>';
    case 'chips':return '<div class="cloud">'+b.items.map(function(x){return '<span>'+esc(x)+'</span>'}).join('')+'</div>';
    case 'table':return '<div class="tscroll"><table class="t">'+b.rows.map(function(r){return '<tr>'+r.map(function(c){return '<td>'+esc(c)+'</td>'}).join('')+'</tr>'}).join('')+'</table></div>';
    /* numbered list: each item {t:title, d:detail}; layout "stack" puts the detail on its own line */
    case 'olist':return '<ol class="olist'+(b.layout==='stack'?' stack':'')+'">'+b.items.map(function(x){return '<li><b>'+esc(x.t)+(b.layout==='stack'?'':':')+'</b> '+(x.d?'<span>'+esc(x.d)+'</span>':'')+'</li>'}).join('')+'</ol>';
  }return '';
}
function colsHTML(s){
  if(!s.cols.length)return '';
  if(s.cols.length===1&&s.cols[0].length===1&&s.cols[0][0].type==='stats'&&s.cols[0][0].items.length>=6)
    return '<div class="stats big">'+s.cols[0][0].items.map(function(x){return '<div class="stat"><div class="v">'+esc(x.v)+'</div><div class="d">'+esc(x.d)+'</div></div>'}).join('')+'</div>';
  return '<div class="cols">'+s.cols.map(function(c){return '<div class="col">'+c.map(renderBlock).join('')+'</div>'}).join('')+'</div>';
}
var galleryCache={};
/* Slides about awards / honours / certificates get a "fit" layout: every picture sits in the same-size frame and is
   shown whole (never cropped, stretched or distorted). Edit the words below to change which slides are treated this way. */
var AWARD_RE=/award|honou?r|recogni[sz]|felicitat|certificate|fellowship|medal|prize/i;
function isAward(s){return AWARD_RE.test((s.title||'')+' '+(s.section||''))}
function galleryHTML(s,gid){
  if(!s.imgs.length)return '';
  galleryCache[gid]=s.imgs;
  return '<div class="gallery'+(s.imgs.length===1?' one':'')+(isAward(s)?' awards':'')+'" data-g="'+gid+'">'+s.imgs.map(function(im,k){
    return '<figure data-k="'+k+'" tabindex="0" role="button" aria-label="Enlarge photograph '+(k+1)+(im.cap?': '+esc(im.cap):'')+'"><img src="'+IMG+im.f+'" alt="'+esc(im.cap||s.title)+'" loading="lazy" decoding="async">'+(im.cap?'<figcaption>'+esc(im.cap)+'</figcaption>':'')+'</figure>'}).join('')+'</div>';
}
/* UN SDG goals (Overview > Introduction): one tile per goal, in order 1-17, laid out row by row. */
function sdgHTML(s,gid){
  galleryCache[gid]=s.imgs.map(function(im){return {f:im.f,cap:im.sdg}});
  return '<div class="gallery sdg" data-g="'+gid+'" aria-label="UN Sustainable Development Goals">'+s.imgs.map(function(im,k){
    return '<figure data-k="'+k+'" tabindex="0" role="button" title="'+esc(im.sdg)+'" aria-label="Enlarge '+esc(im.sdg)+'"><img src="'+IMG+im.f+'" alt="'+esc(im.sdg)+'" loading="lazy" decoding="async"></figure>'}).join('')+'</div>';
}
// function slideBody(s,gid){
//   return (s.chips.length?'<div class="chips">'+s.chips.map(function(c){return '<span class="chip '+c+'">'+c+'</span>'}).join('')+'</div>':'')+colsHTML(s)+galleryHTML(s,gid);
// }

function slideBody(s,gid){

  var chips = s.chips.length
    ? '<div class="chips">'+s.chips.map(function(c){
        return '<span class="chip '+c+'">'+c+'</span>';
      }).join('')+'</div>'
    : '';

  // Special layout for Overview > Introduction (slide 2)
  if(s.n === 2 && s.cols.length >= 2 && s.imgs.length){

    var leftContent = s.cols[0].map(renderBlock).join('');

    var rightContent = s.cols.slice(1).map(function(c){
      return '<div class="col">'+c.map(renderBlock).join('')+'</div>';
    }).join('');

    return chips +
      '<div class="intro-sdg-layout">' +

        '<div class="intro-sdg-left">' +
          '<div class="col">'+leftContent+'</div>' +
          (s.imgs[0].sdg?sdgHTML(s,gid):galleryHTML(s,gid)) +
        '</div>' +

        '<div class="intro-sdg-right">' +
          rightContent +
        '</div>' +

      '</div>';
  }

  // Keep all other slides unchanged
  return chips + colsHTML(s) + galleryHTML(s,gid);

}

function slideInline(n){
  var s=S[n];if(!s)return '';
  return '<article class="spanel"><div>'+(s.section?'<div class="sect">'+esc(s.section)+'</div>':'')+'<h3>'+esc(s.title)+'</h3></div>'+slideBody(s,'i'+n)+'</article>';
}

/* ---------- modal + lightbox ---------- */
var M={list:null,i:0,opener:null,render:null};
function openModal(opts){
  M.list=opts.count;M.i=opts.index;M.render=opts.render;M.opener=document.activeElement;
  $('#modal').hidden=false;document.documentElement.classList.add('locked');paintModal();$('#m-close').focus();
}
function paintModal(){
  var r=M.render(M.i);$('#m-title').textContent=r.title;$('#m-count').textContent=r.kicker+'  ·  '+(M.i+1)+' / '+M.list;
  $('#m-body').innerHTML=r.html;$('#m-body').scrollTop=0;
  $('#m-prev').style.visibility=$('#m-next').style.visibility=M.list>1?'visible':'hidden';
}
function stepModal(d){M.i=(M.i+d+M.list)%M.list;paintModal()}
function closeModal(){$('#modal').hidden=true;document.documentElement.classList.remove('locked');if(M.opener&&M.opener.focus)M.opener.focus()}
$('#m-close').onclick=closeModal;$('#m-prev').onclick=function(){stepModal(-1)};$('#m-next').onclick=function(){stepModal(1)};
$('#modal').addEventListener('mousedown',function(e){if(e.target===this)closeModal()});
var LB={imgs:[],i:0};
function openLB(gid,k){LB.imgs=galleryCache[gid]||[];LB.i=k;$('#lb').hidden=false;paintLB();$('#lb-close').focus()}
function paintLB(){var im=LB.imgs[LB.i];$('#lb-img').src=IMG+im.f;$('#lb-img').alt=im.cap||'';$('#lb-cap').textContent=im.cap||'';$('#lb-prev').style.visibility=$('#lb-next').style.visibility=LB.imgs.length>1?'visible':'hidden'}
function stepLB(d){LB.i=(LB.i+d+LB.imgs.length)%LB.imgs.length;paintLB()}
function closeLB(){$('#lb').hidden=true;var f=$('#modal').hidden?null:$('#m-close');if(f)f.focus()}
$('#lb-close').onclick=closeLB;$('#lb-prev').onclick=function(){stepLB(-1)};$('#lb-next').onclick=function(){stepLB(1)};
$('#lb').addEventListener('mousedown',function(e){if(e.target===this)closeLB()});
document.addEventListener('click',function(e){var f=e.target.closest('.gallery figure');if(f)openLB(f.parentNode.dataset.g,+f.dataset.k)});
document.addEventListener('keydown',function(e){
  var lb=!$('#lb').hidden,md=!$('#modal').hidden;
  if(e.key==='Escape'){if(lb)closeLB();else if(md)closeModal();return}
  if(lb){if(e.key==='ArrowLeft')stepLB(-1);if(e.key==='ArrowRight')stepLB(1);return}
  if(md&&(e.target.tagName!=='INPUT')){if(e.key==='ArrowLeft')stepModal(-1);if(e.key==='ArrowRight')stepModal(1)}
  if((e.key==='Enter'||e.key===' ')&&e.target.matches&&e.target.matches('.gallery figure')){e.preventDefault();openLB(e.target.parentNode.dataset.g,+e.target.dataset.k)}
});

/* ---------- views ---------- */
function banner(sub,sec){
  var s=sub.intro?S[sub.intro]:null;if(!s)return '<div><h2 class="sub-h">'+esc(sub.label)+'</h2></div>';
  var txt=[];s.cols.forEach(function(c){c.forEach(function(b){if(b.type==='p')txt.push('<p>'+esc(b.x)+'</p>');if(b.type==='list')txt.push('<ul>'+b.items.map(function(x){return '<li>'+esc(x)+'</li>'}).join('')+'</ul>')})});
  var im=s.imgs[0];
  return '<div class="banner"><div><h2>'+esc(sub.label)+'</h2>'+txt.join('')+'</div>'+(im?'<img src="'+IMG+im.f+'" alt="" loading="lazy">':'')+'</div>';
}
function cardsView(sub,sec){
  var list=sub.slides.filter(function(n){return S[n]});
  var h=banner(sub,sec)+'<p class="lede">Select a card to open the full details, photographs and figures in a pop-up. Use ‹ › in the pop-up to move between topics.</p><div class="cardgrid">'+list.map(function(n,k){
    var s=S[n],im=s.imgs[0];
    return '<button class="rcard" data-k="'+k+'"><div class="th'+(isAward(s)?' fit':'')+'">'+(im?'<img src="'+IMG+im.f+'" alt="" loading="lazy" decoding="async">':'<span>'+String(k+1).padStart(2,'0')+'</span>')+'</div>'+(s.imgs.length>1?'<span class="nimg">'+s.imgs.length+' photos</span>':'')+'<div class="tx"><h3>'+esc(s.title)+'</h3>'+(s.chips.length?'<div class="chips">'+s.chips.slice(0,3).map(function(c){return '<span class="chip '+c+'">'+c+'</span>'}).join('')+'</div>':'')+'<span class="more">Open details →</span></div></button>'}).join('')+'</div>';
  return {html:h,bind:function(root){root.addEventListener('click',function(e){var c=e.target.closest('.rcard');if(!c)return;
    openModal({count:list.length,index:+c.dataset.k,render:function(i){var s=S[list[i]];return{title:s.title,kicker:sub.label,html:slideBody(s,'m'+list[i])}}})})}};
}
function inlineView(sub,sec){return sub.slides.map(slideInline).join('')}
function barRows(rows,alt){
  var mx=Math.max.apply(null,rows.map(function(r){return r.v}));
  return rows.map(function(r){return '<div class="bar"><span>'+esc(r.l)+'</span><div class="tr"><div class="fl'+(r.alt?' alt':'')+'" data-w="'+Math.round(r.v/mx*100)+'"></div></div><b>'+esc(r.t||r.v)+'</b></div>'}).join('');
}
function perfView(sub){
  var st=S[4].cols[0][0].items,rows=st.map(function(x){return{l:x.d.replace(/\s*\(.*$/,''),v:parseInt(x.v,10),t:x.v}});
  return slideInline(4)+
   '<section class="chart"><h3>Research output at a glance</h3>'+barRows(rows)+'</section>'+
   slideInline(5);
}
function listHTML(arr){return '<ol class="pubs">'+arr.map(function(e){return pubLi(e)}).join('')+'</ol>'}
function pubLi(e){
  var meta='';if(e.year)meta+='<span class="badge">'+e.year+'</span>';if(e.status)meta+='<span class="badge st">'+esc(e.status)+'</span>';
  (e.links||[]).slice(0,3).forEach(function(l){var d=/doi\.org|10\.\d{4}/.test(l);meta+='<a class="badge doi ext" href="'+esc(/^http/.test(l)?l:'https://doi.org/'+l)+'" target="_blank" rel="noopener noreferrer">'+(d?'DOI':'Link')+'</a>'});
  return '<li><div><p>'+linkify(e.text)+'</p>'+(meta?'<div class="meta">'+meta+'</div>':'')+'</div></li>';
}
function patentsView(sub){
  return slideInline(6)+'<section class="spanel"><div><div class="sect">Detailed listing</div><h3>Patents filed</h3></div>'+listHTML(PUB.patents)+'<h3>Technology transferred</h3>'+listHTML(PUB.transfer)+'<h3>Industry meets organised</h3>'+listHTML(PUB.meets)+'</section>';
}
function transferView(){
  var wd=null;S[72].cols.forEach(function(c){c.forEach(function(b,k){if(b.type==='h'&&/WIDER DISSEMINATION/.test(b.x)&&c[k+1]&&c[k+1].type==='stats')wd=c[k+1]})});
  return '<div><h2 class="sub-h">Technology Dissemination</h2><p class="lede">Transfer of technologies to industry, industry–academia engagement and wider dissemination of guidelines and knowledge products.</p></div>'+
   (wd?'<section class="spanel"><div><div class="sect">Societal impact &amp; capacity building</div><h3>Wider dissemination</h3></div>'+renderBlock(wd)+'</section>':'')+
   '<section class="spanel"><div><div class="sect">Detailed listing</div><h3>Technology transferred</h3></div>'+listHTML(PUB.transfer)+'<h3>Industry meets organised</h3>'+listHTML(PUB.meets)+'</section>';
}
function trainingView(sub){
  var t=PUB.trainingStats,lab={'Training programs organised':'training programmes organised','Lectures delivered':'lectures delivered','Engineers Trained':'engineers trained','Masons / Artisans Trained':'masons / artisans trained','Conference / Symposium Organised':'conferences / symposia organised'};
  var items=Object.keys(t).map(function(k){var v=t[k];if(/^\d+$/.test(v))v=(+v).toLocaleString('en-IN');return{v:v,d:lab[k]||k}});
  return '<section class="spanel"><div><div class="sect">Training programmes &amp; lectures delivered</div><h3>Training and capacity building in numbers</h3></div><div class="stats big">'+items.map(function(x){return '<div class="stat"><div class="v">'+esc(x.v)+'</div><div class="d">'+esc(x.d)+'</div></div>'}).join('')+'</div></section>'+slideInline(77);
}
function pubsView(sub){
  var all=PUB[sub.key].slice(),hasSt=all.some(function(e){return e.status});
  var years=Array.from(new Set(all.map(function(e){return e.year}).filter(Boolean))).sort(function(a,b){return b-a});
  var published=all.filter(function(e){return !e.status}).length;
  var h='<div class="hl"><span class="big">'+esc(sub.count)+'</span><small>'+esc(sub.countNote)+'. Listed below: <b>'+all.length+'</b> entr'+(all.length===1?'y':'ies')+(hasSt?' ('+published+' published, '+(all.length-published)+' accepted or under review)':'')+'.</small></div>'+
   '<div class="toolbar"><input type="search" id="q" placeholder="Search title, author, journal, DOI…" aria-label="Search this list">'+
   '<select id="yr" aria-label="Filter by year"><option value="">All years</option>'+years.map(function(y){return '<option>'+y+'</option>'}).join('')+'</select>'+
   (hasSt?'<select id="stf" aria-label="Filter by status"><option value="">All statuses</option><option value="pub">Published only</option><option value="acc">Accepted / in print</option><option value="sub">Submitted / communicated</option></select>':'')+
   '<span class="cnt" id="cnt"></span></div><div id="plist"></div>';
  return {html:h,bind:function(root){
    var accSet=['Accepted','In print','In press'];
    function draw(){
      var q=$('#q',root).value.trim().toLowerCase(),y=$('#yr',root).value,sf=hasSt?$('#stf',root).value:'';
      var f=all.filter(function(e){
        if(q&&e.text.toLowerCase().indexOf(q)<0)return false;if(y&&String(e.year)!==y)return false;
        if(sf==='pub'&&e.status)return false;if(sf==='acc'&&accSet.indexOf(e.status)<0)return false;if(sf==='sub'&&!(e.status&&accSet.indexOf(e.status)<0))return false;return true});
      var cmp=function(a,b){return (b.year||0)-(a.year||0)};
      var A=f.filter(function(e){return e.status&&accSet.indexOf(e.status)>=0}).sort(cmp),B=f.filter(function(e){return e.status&&accSet.indexOf(e.status)<0}).sort(cmp),C=f.filter(function(e){return !e.status}).sort(cmp);
      $('#cnt',root).textContent='Showing '+f.length+' of '+all.length;
      var out='';
      if(A.length)out+='<div class="grp">Accepted / in print (not yet published)</div>'+listHTML(A);
      if(B.length)out+='<div class="grp">Submitted / communicated / under review</div>'+listHTML(B);
      if(C.length)out+=(A.length||B.length?'<div class="grp">Published</div>':'')+listHTML(C);
      $('#plist',root).innerHTML=out||'<div class="empty">No entries match your search.</div>';
    }
    root.addEventListener('input',draw);root.addEventListener('change',draw);draw();
  }};
}
function projectModal(list,index){
  openModal({count:list.length,index:index,render:function(i){var p=list[i].p,key=list[i].key,d='<dl class="kv">';
    d+='<dt>Category</dt><dd>'+esc(PNAMES[key])+'</dd>';
    d+='<dt>Year / duration</dt><dd>'+esc(p.year||'Not stated')+'</dd>';
    if(p.sponsor)d+='<dt>Sponsor / funding agency</dt><dd>'+esc(p.sponsor)+'</dd>';
    else if(p.agencies)d+='<dt>Agencies named in entry</dt><dd>'+esc(p.agencies.join(', '))+'</dd>';
    if(p.role)d+='<dt>Role</dt><dd>'+esc(p.role)+'</dd>';
    if(p.amount)d+='<dt>Amount stated</dt><dd>'+esc(p.amount)+'</dd>';
    if(p.status)d+='<dt>Status</dt><dd>'+esc(p.status)+'</dd>';
    d+='<dt>Full entry</dt><dd>'+linkify(p.text)+'</dd></dl>';
    return{title:p.title,kicker:PNAMES[key],html:'<div class="spanel">'+d+'</div><p class="lede">Use ‹ › to move through the list, or close to return to it.</p>'}}});
}
var PNAMES={international:'International Projects',game:'Game-Changing Projects',rnd:'R&D Projects',sponsored:'Sponsored Research Projects',dev:'Developmental Projects'};
function projectsView(sub){
  var all=PRJ[sub.key],stats=S[5].cols[0][0].items;
  var total=Object.keys(PRJ).reduce(function(a,k){return a+PRJ[k].length},0);
  var years=Array.from(new Set(all.map(function(e){return e.year&&e.year.slice(0,4)}).filter(Boolean))).sort(function(a,b){return b-a});
  var h='<div class="stats">'+stats.map(function(s){return '<div class="stat"><div class="v">'+esc(s.v)+'</div><div class="d">'+esc(s.d)+'</div></div>'}).join('')+'</div>'+
   '<p class="lede">Funding figures are the external cash flow catalysed for CSIR-CBRI through this project portfolio, 2015–25. See every project location on the <a href="#overview-map">Impact Map of India</a>.</p>'+
   '<div class="toolbar"><input type="search" id="q" placeholder="Search projects, sponsors, places…" aria-label="Search projects"><select id="yr" aria-label="Filter by year"><option value="">All years</option>'+years.map(function(y){return '<option>'+y+'</option>'}).join('')+'</select><span class="cnt" id="cnt"></span></div><ol class="plist" id="plist"></ol>';
  return {html:h,bind:function(root){
    var cur=[];
    function draw(){
      var q=$('#q',root).value.trim().toLowerCase(),y=$('#yr',root).value;
      cur=all.filter(function(e){return (!q||e.text.toLowerCase().indexOf(q)>=0)&&(!y||(e.year&&e.year.slice(0,4)===y))});
      $('#cnt',root).textContent='Showing '+cur.length+' of '+all.length+' · click a project for details';
      $('#plist',root).innerHTML=cur.map(function(e,k){return '<li><button class="pbtn" data-k="'+k+'"><span class="pt">'+esc(e.title)+'</span><span class="py">'+esc(e.year||'')+'</span></button></li>'}).join('')||'<li class="empty">No projects match your search.</li>';
    }
    root.addEventListener('input',draw);root.addEventListener('change',draw);
    root.addEventListener('click',function(e){var b=e.target.closest('.pbtn');if(!b)return;
      projectModal(cur.map(function(p){return{p:p,key:sub.key}}),+b.dataset.k);});
    draw();
  }};
}

/* ---------- shell: navigation and independent scrolling ---------- */
var st={s:0,u:0},content=$('#content');
function viewFor(sub,sec){
  switch(sub.kind){
    case 'cards':return cardsView(sub,sec);case 'perf':return perfView(sub);case 'patents':return patentsView(sub);
    case 'transfer':return transferView();case 'training':return trainingView(sub);case 'pubs':return pubsView(sub);case 'projects':return projectsView(sub);
    default:if(window.VIEWS&&window.VIEWS[sub.kind])return window.VIEWS[sub.kind](sub,sec);return inlineView(sub,sec)}
}
function paintNav(){
  $('#mainnav').innerHTML=NAV.map(function(s,k){return '<button class="nv" data-s="'+k+'" aria-current="'+(k===st.s)+'" title="'+esc(s.label)+'"><b>'+String(k+1).padStart(2,'0')+'</b><span>'+esc(s.short||s.label)+'</span></button>'}).join('')+'<button class="totop" title="Back to top" aria-label="Back to top of page">↑</button>';
  var sec=NAV[st.s];
  $('#subnav').innerHTML='<span class="lead">Choose a topic ›</span>'+sec.subs.map(function(u,k){return '<button role="tab" data-u="'+k+'" aria-selected="'+(k===st.u)+'" tabindex="'+(k===st.u?0:-1)+'">'+esc(u.label)+'</button>'}).join('');
  var a=$('#subnav [aria-selected=true]');if(a&&a.scrollIntoView)a.scrollIntoView({inline:'center',block:'nearest'});
  measure();
}
function toTop(){var t=content.getBoundingClientRect().top+window.scrollY-$('#mainnav').offsetHeight-$('#subnav').offsetHeight;if(window.scrollY>t)window.scrollTo({top:Math.max(0,t),behavior:'auto'})}
function paintContent(){
  var sec=NAV[st.s],sub=sec.subs[st.u],v=viewFor(sub,sec),html=typeof v==='string'?v:v.html;
  content.innerHTML='<div class="panel" id="panel">'+html+'</div>';
  toTop();
  if(v&&v.bind)v.bind($('#panel'));
  requestAnimationFrame(function(){$$('.fl',content).forEach(function(el){el.style.width=el.dataset.w+'%'})});
  try{history.replaceState(null,'','#'+sec.id+'-'+sub.id)}catch(e){}
  document.title=sub.label+' · '+sec.label+' · '+P.name;
}
function show(s,u,scrollPage){
  st.s=s;st.u=u||0;paintNav();paintContent();
  if(scrollPage){var c=$('#carousel'),top=c.offsetTop+c.offsetHeight;if(window.scrollY<top-2)window.scrollTo({top:top,behavior:'smooth'})}
}
$('#mainnav').addEventListener('click',function(e){
  if(e.target.closest('.totop')){window.scrollTo({top:0,behavior:'smooth'});return}
  var b=e.target.closest('.nv');if(!b)return;var k=+b.dataset.s;
  if(k===st.s){var c=$('#carousel');if(window.scrollY<c.offsetTop+c.offsetHeight-2)window.scrollTo({top:c.offsetTop+c.offsetHeight,behavior:'smooth'});return}
  show(k,0,true);
});
$('#subnav').addEventListener('click',function(e){var b=e.target.closest('button[data-u]');if(!b)return;st.u=+b.dataset.u;paintNav();paintContent()});
$('#subnav').addEventListener('keydown',function(e){
  if(e.key!=='ArrowRight'&&e.key!=='ArrowLeft')return;var n=NAV[st.s].subs.length;st.u=(st.u+(e.key==='ArrowRight'?1:-1)+n)%n;paintNav();paintContent();var a=$('#subnav [aria-selected=true]');a&&a.focus();
});
function measure(){var r=document.documentElement.style;r.setProperty('--nav-h',$('#mainnav').offsetHeight+'px');r.setProperty('--sub-h',$('#subnav').offsetHeight+'px')}
if(window.ResizeObserver){var ro=new ResizeObserver(measure);ro.observe($('#mainnav'));ro.observe($('#subnav'))}
window.addEventListener('resize',measure);
window.addEventListener('hashchange',fromHash);
function fromHash(){
  var h=location.hash.slice(1);if(!h)return false;
  for(var i=0;i<NAV.length;i++)for(var j=0;j<NAV[i].subs.length;j++)if(NAV[i].id+'-'+NAV[i].subs[j].id===h){if(i!==st.s||j!==st.u)show(i,j,false);return true}
  return false;
}
window.APP={esc:esc,linkify:linkify,openModal:openModal,closeModal:closeModal,show:show,projectModal:projectModal,PNAMES:PNAMES};
initHero();initCarousel();if(window.FEATURES_INIT)window.FEATURES_INIT();
if(!fromHash()||!$('#panel'))show(st.s,st.u,false);
measure();
})();
