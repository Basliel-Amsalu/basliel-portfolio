const views = {
  combined: {intro: 'I’m Basliel, an AI engineer and full-stack developer connecting intelligent systems with the software people use.', resume: 'Combined', filter: 'all'},
  fullstack: {intro: 'I’m Basliel, a full-stack developer building web applications with Laravel, React, and a focus on the systems behind the interface.', resume: 'Full-Stack', filter: 'fullstack'},
  ai: {intro: 'I’m Basliel, an AI engineer exploring pattern mining, symbolic intelligence, and practical machine learning applications.', resume: 'AI-Engineer', filter: 'ai'}
};
const art = {
  driftline: '<div class="driftline-study"><div class="driftline-head"><strong><i></i>driftline</strong><small>DATA CHANGE STUDIO</small></div><div class="driftline-meta"><span>BASELINE / CURRENT</span><b>04 <small>TO INSPECT</small></b></div><svg viewBox="0 0 360 115" aria-hidden="true"><path d="M0 30H360M0 60H360M0 90H360" stroke="#416076" stroke-width=".5"/><path d="M0 93C30 92 40 75 65 78S105 32 133 38S160 15 185 34S220 76 245 72S295 91 360 92" fill="none" stroke="#8cb7ce" stroke-width="3"/><path d="M0 96C40 96 53 89 80 87S117 75 145 70S182 48 210 53S240 25 267 33S311 54 360 75" fill="none" stroke="#fb705d" stroke-width="3"/></svg><div class="driftline-mini-row"><span>cart value usd</span><strong>KS 0.337</strong><em>INSPECT</em></div><div class="driftline-foot">SEE WHAT SHIFTED <span>↗</span></div></div>',
  fieldframe: '<div class="fieldframe-study"><div class="fieldframe-mast"><strong>fieldframe<span>✳</span></strong><small>FORM STUDIO / ISSUE 01</small></div><div class="fieldframe-paper"><small>YOUR FORM IS READY TO SHARE</small><h4>Tell us what<br>you think<span>.</span></h4><div class="fieldframe-question"><b>01</b><span>What should we make better?</span></div><div class="fieldframe-answer">Write your answer here...</div><div class="fieldframe-choices"><span>PRODUCT</span><span>EXPERIENCE</span><span>OTHER</span></div></div><div class="fieldframe-foot"><span>ASK WITH INTENTION</span><span>↗</span></div></div>',
  coworking: '<div class="coworking-study"><div><b>co.</b><span>COWORKING</span></div><strong>Find your<br>working <em>rhythm.</em></strong><svg viewBox="0 0 190 130"><path d="M5 5h180v120H5Z" fill="#faf9ff" stroke="#242033" stroke-width="3"/><path d="M110 5v52h75M5 85h70v40" fill="none" stroke="#242033" stroke-width="3"/><rect x="25" y="25" width="60" height="22" rx="3" fill="#a592d8" stroke="#242033" stroke-width="2"/><rect x="25" y="55" width="60" height="20" rx="3" fill="#a592d8" stroke="#242033" stroke-width="2"/><rect x="128" y="19" width="40" height="25" rx="12" fill="#d9e674" stroke="#242033" stroke-width="2"/><rect x="102" y="87" width="60" height="20" rx="3" fill="#a592d8" stroke="#242033" stroke-width="2"/><circle cx="37" cy="106" r="9" fill="#d9e674" stroke="#242033" stroke-width="2"/></svg><p>DESKS · MEETING ROOMS · YOUR WORKDAY</p></div>',

  booking: '<div class="slot-study"><div class="slot-wordmark">slotwell<span>GOOD SPACE. A SHARED PLAN.</span></div><div class="slot-date"><strong>Thursday, 3 December.</strong><span>EAT / UTC+3</span></div><div class="slot-week"><span>WED<b>2</b></span><span class="chosen">THU<b>3</b></span><span>FRI<b>4</b></span><span>SAT<b>5</b></span><span>SUN<b>6</b></span></div><div class="slot-mini-board"><div><b>Cedar studio</b><span class="slot-event">Design catch-up<small>09:00–10:00</small></span></div><div><b>Workshop</b><span class="slot-event second">Makers session<small>11:00–12:00</small></span></div></div></div>',
  proof: '<div class="rule-study"><div class="rule-study-brand">ruleloom<span>A SYMBOLIC REASONING LAB</span></div><strong class="rule-study-title">See why it follows.</strong><svg viewBox="0 0 410 160"><g fill="none" stroke="#8b9de2" stroke-width="2"><path d="M100 38h40v42h30M100 122h40V80M265 80h40"/></g><rect x="5" y="16" width="100" height="44" rx="4" fill="#fff0e5" stroke="#d58552"/><rect x="5" y="100" width="100" height="44" rx="4" fill="#fff0e5" stroke="#d58552"/><rect x="170" y="58" width="100" height="44" rx="4" fill="#edf1ff" stroke="#7990df"/><rect x="305" y="58" width="100" height="44" rx="4" fill="#214aeb"/><g font-family="monospace" font-size="9" text-anchor="middle" fill="#18233d"><text x="55" y="42">down(database)</text><text x="55" y="125">depends(...)</text><text x="220" y="84">affected(payments)</text><text x="355" y="84" fill="white">affected(checkout)</text></g></svg><div class="rule-study-foot"><span>SUPPLIED FACTS</span><span>TRACEABLE CONSEQUENCES</span></div></div>',
  ledger: '<div class="ledger-study"><div class="ledger-wordmark">tallygrove<span>THE SMALL-SHOP LEDGER</span></div><div class="ledger-position"><strong>A little order<br>for your stock.</strong><div><span>74<small>UNITS ON HAND</small></span><span>2<small>NEED ATTENTION</small></span></div></div><div class="ledger-line"><b>Highland coffee</b><span>28 units</span></div><div class="ledger-line"><b>Black tea</b><span>4 units · low</span></div><div class="ledger-line"><b>Wildflower honey</b><span>12 units</span></div></div>',
  tracefind: '<div class="trace-study"><div class="trace-study-bar">tracefind<span>RETRIEVAL LAB</span></div><div class="trace-study-work"><aside>SOURCES<i></i><i></i><i></i></aside><section><strong>Find the passage.<em>Keep the proof.</em></strong><div class="trace-mini-query">prevent duplicate events</div><div class="trace-mini-result"><b>reliable-webhooks.md</b><span>RRF 0.0325</span><p>Store a unique event identifier and apply each event once.</p></div></section></div></div>',
  recall: '<div class="recall-study"><div class="recall-study-brand">RECALL<br>RELAY<span>SMALL CARDS. STRONGER RECALL.</span></div><div class="recall-study-card"><small>THE QUESTION</small><strong>What does<br>idempotent mean?</strong><p>Try before you flip.</p><div><span>AGAIN</span><span>GOOD</span><span>EASY</span></div></div></div>',
  afterword: '<div class="afterword-study"><div class="afterword-masthead">afterword<span>·</span><small>LEAVE WITH A PLAN</small></div><div class="afterword-pages"><div><em>The conversation.</em><p>Sara will finish the onboarding copy by Thursday.</p><hr><p>Who will own support during the pilot?</p></div><div><em>The next chapter.</em><section><b>Finish the onboarding copy</b><small>Sara · Thursday</small><span>REVIEWED</span></section></div></div></div>',
  issues: '<div class="atlas-study"><div class="atlas-study-heading"><strong>atlas /</strong><span>THE ISSUE BOARD</span></div><div class="atlas-study-columns"><div><span>BACKLOG</span><section>Make the next step clear<small>Product · Medium</small></section></div><div><span>IN PROGRESS</span><section>Connect the moving parts<small>Engineering · High</small></section></div><div><span>DONE</span><section>Ship the small details<small>Quality · High</small></section></div></div></div>',
  evaluation: '<div class="eval-study"><div class="eval-study-top"><span>MODEL LENS</span><span>THRESHOLD 0.50</span></div><div class="eval-study-content"><div class="eval-mini-matrix"><span>TN<strong>8</strong></span><span>FP<strong>2</strong></span><span>FN<strong>2</strong></span><span>TP<strong>8</strong></span></div><svg viewBox="0 0 170 120"><path d="M15 105H160M15 105V10" fill="none" stroke="#46594e"/><path d="M15 105 160 10" fill="none" stroke="#566257" stroke-dasharray="4 4"/><path d="M15 105V70H30V45H60V24H100V10H160" fill="none" stroke="#b6f76b" stroke-width="3"/><circle cx="60" cy="24" r="4" fill="#baa7f5"/></svg></div><div class="eval-study-bottom">Precision · Recall · Ranking</div></div>',
  menu: '<div class="menu-device"><div class="mini-wordmark">qurve<em>.</em></div><div class="menu-plate"></div><div class="mini-line"></div><div class="mini-line short"></div><div class="mini-pill">Explore the menu</div></div><div class="order-ticket"><div class="ticket-label">THE KITCHEN VIEW</div><div class="ticket-title">A connected table.</div><div class="ticket-item">Menu · Order · Prepare</div><div class="ticket-status">A tracked order workflow</div></div>',
  rag: '<div class="rag-pipeline"><div class="rag-doc">DOCUMENT<div class="mini-line"></div><div class="mini-line"></div><div class="mini-line short"></div><div class="mini-line"></div></div><div class="connector"></div><div class="embedding">'+ '<i></i>'.repeat(20) +'</div><div class="connector"></div><div class="rag-answer"><strong>Context, then an answer.</strong><div class="mini-line"></div><div class="mini-line"></div><div class="mini-line short"></div><small>Retrieve · Ground · Generate</small></div></div>',
  shop: '<div class="shop-browser"><div class="browser-chrome"><i></i><i></i><i></i></div><div class="shop-nav"><span>PROSHOP</span><span>A considered collection.</span></div><div class="shop-products">'+ ['headphones','speaker','watch'].map(x=>`<div class="mini-product"><div class="product-object ${x}"></div><div class="mini-line"></div><div class="mini-line short"></div></div>`).join('')+'</div></div>',
  graph: '<svg class="knowledge-graph" viewBox="0 0 450 230" aria-hidden="true"><g><line x1="225" y1="115" x2="80" y2="60"/><line x1="225" y1="115" x2="370" y2="60"/><line x1="225" y1="115" x2="110" y2="190"/><line x1="225" y1="115" x2="350" y2="185"/><line x1="80" y1="60" x2="110" y2="190"/><line x1="370" y1="60" x2="350" y2="185"/><line x1="80" y1="60" x2="220" y2="25"/><line x1="220" y1="25" x2="370" y2="60"/><line x1="110" y1="190" x2="350" y2="185"/><circle cx="80" cy="60" r="18"/><circle cx="370" cy="60" r="14"/><circle cx="110" cy="190" r="13"/><circle cx="350" cy="185" r="19"/><circle cx="220" cy="25" r="7"/><circle class="central" cx="225" cy="115" r="36"/><text class="center-text" x="225" y="119" text-anchor="middle">PATTERN</text><text x="80" y="30" text-anchor="middle">knowledge</text><text x="370" y="30" text-anchor="middle">structure</text><text x="110" y="219" text-anchor="middle">frequency</text><text x="350" y="219" text-anchor="middle">surprisingness</text></g></svg>'
};
const $ = s => document.querySelector(s);
const element = (tag, className, text) => {const el=document.createElement(tag);if(className)el.className=className;if(text!==undefined)el.textContent=text;return el;};
const externalLink=(label,url)=>{const a=element('a','',label);a.href=url;a.target='_blank';a.rel='noopener noreferrer';return a;};
let projects=[], currentFilter='all', currentProfile='combined';
const catalogMode=document.body.dataset.page==='catalog';
const dialog=$('#project-dialog');
document.querySelector('.close-dialog').addEventListener('click',()=>dialog.close());
dialog.addEventListener('click',event=>{if(event.target===dialog){const r=dialog.getBoundingClientRect();if(event.clientX<r.left||event.clientX>r.right||event.clientY<r.top||event.clientY>r.bottom)dialog.close();}});
dialog.addEventListener('close',()=>{document.body.style.overflow='';});
function showProject(project){
  const target=$('#dialog-content');target.replaceChildren();
  target.append(element('p','project-label',project.label));
  const title=element('h2','dialog-title',project.title);title.id='dialog-title';target.append(title,element('p','dialog-description',project.description));
  const tags=element('div','tags');project.stack.forEach(s=>tags.append(element('span','',s)));target.append(tags);
  const list=element('ul','dialog-list');project.details.forEach(item=>list.append(element('li','',item)));target.append(list,element('p','scope',project.scope));
  const links=element('div','project-links');links.append(externalLink('Explore the repository',project.repo));if(project.demo)links.append(externalLink('Open live demo',project.demo));target.append(links);
  dialog.showModal();document.body.style.overflow='hidden';
}
function matchesCategory(p,filter){return filter==='all'||p.category===filter||p.category==='hybrid'&&['ai','fullstack'].includes(filter);}
function renderProjects(){
  const query=$('#project-search').value.trim().toLocaleLowerCase();
  const ranked=projects.slice().sort((a,b)=>(a.order??99)-(b.order??99));
  const selected=catalogMode?ranked:ranked.filter(p=>p.featured===true).slice(0,4);
  const filtered=selected.filter(p=>matchesCategory(p,currentFilter)&&[p.title,p.description,...p.stack].join(' ').toLocaleLowerCase().includes(query));
  const grid=$('#projects');grid.replaceChildren();
  filtered.forEach(p=>{
    const card=element('article','project-card');
    const visual=element('div','project-art art-'+p.art);visual.setAttribute('aria-hidden','true');visual.innerHTML=art[p.art]||art.graph;visual.append(element('span','art-caption','INTERFACE STUDY / ILLUSTRATION'));card.append(visual);
    const meta=element('div','project-meta');meta.append(element('span','project-label',p.label),element('span','project-note',p.statusLabel||(p.demo?'Live demo':'Code & case study')));card.append(meta,element('h3','',p.title),element('p','project-subtitle',p.description));
    const tags=element('div','tags');p.stack.forEach(s=>tags.append(element('span','',s)));card.append(tags);
    const links=element('div','project-links');const details=element('button','details-button','Inside the project');details.type='button';details.setAttribute('aria-label',`Read project notes for ${p.title}`);details.addEventListener('click',()=>showProject(p));links.append(details,externalLink('Source code',p.repo));if(p.demo)links.append(externalLink('Try the demo',p.demo));card.append(links);grid.append(card);
  });
  $('#empty-state').hidden=filtered.length>0;$('#project-count').textContent=selected.length;
  $('#results-status').textContent=`${filtered.length} project${filtered.length===1?'':'s'} shown`;
}
function setFilter(filter){currentFilter=filter;document.querySelectorAll('[data-filter]').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.filter===filter)));renderProjects();}
function setProfile(profile,updateUrl=true){
  if(!views[profile])profile='combined';currentProfile=profile;const view=views[profile];
  $('#hero-intro').textContent=view.intro;document.querySelectorAll('[data-profile]').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.profile===profile)));
  ['#hero-resume','#experience-resume','#contact-resume'].forEach(id=>$(id).href=`resumes/Basliel-Amsalu-${view.resume}.pdf?v=${view.resume === 'AI-Engineer' ? 15 : view.resume === 'Full-Stack' ? 18 : 14}`);
  setFilter(view.filter);
  if(updateUrl){const url=new URL(location.href);if(profile==='combined')url.searchParams.delete('profile');else url.searchParams.set('profile',profile);history.replaceState(null,'',url);}
}
document.querySelectorAll('[data-profile]').forEach(b=>b.addEventListener('click',()=>setProfile(b.dataset.profile)));
document.querySelectorAll('[data-filter]').forEach(b=>b.addEventListener('click',()=>setFilter(b.dataset.filter)));
$('#project-search').addEventListener('input',renderProjects);
$('#year').textContent=new Date().getFullYear();
async function load(){
  try{
    const [profileResponse,projectResponse]=await Promise.all([fetch('data/profile.json?v=18'),fetch('data/projects.json?v=34')]);
    if(!profileResponse.ok||!projectResponse.ok)throw Error('Content unavailable');
    const profile=await profileResponse.json();projects=await projectResponse.json();
    if(catalogMode){renderProjects();return;}
    const skills=$('#skills');skills.replaceChildren();Object.entries(profile.skills).forEach(([name,items])=>{const row=element('section','skill-group');row.append(element('h3','',name),element('p','',items.join(' · ')));skills.append(row);});
    const experience=$('#experience-list');profile.experience.forEach(job=>{const row=element('article','experience-row');row.append(element('div','experience-date',job.dates));const position=element('div','');position.append(element('h3','experience-company',job.company),element('p','experience-role',job.role));row.append(position,element('p','experience-description',job.roleSummary||job.bullets[0]));experience.append(row);});
    setProfile(new URL(location.href).searchParams.get('profile')||'combined',false);
  }catch(error){const note=element('p','error-note','The project library could not load. Please refresh, or explore the repositories on GitHub.');$('#projects').replaceChildren(note);$('#results-status').textContent='Project library unavailable.';console.error(error);}
}
load();
if('IntersectionObserver'in window&&!matchMedia('(prefers-reduced-motion: reduce)').matches){
  const observer=new IntersectionObserver(entries=>entries.forEach(entry=>{if(entry.isIntersecting){entry.target.classList.add('is-visible');observer.unobserve(entry.target);}}),{threshold:.08});
  document.documentElement.classList.add('motion-ready');document.querySelectorAll('.section-head,.about-grid,.experience-list,.contact-section').forEach(el=>{el.classList.add('reveal');observer.observe(el);});
}



