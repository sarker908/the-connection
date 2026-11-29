/* The Connection · Phase 1 discovery layer */
(()=>{
 "use strict";
 const $=s=>document.querySelector(s);
 const safe=s=>String(s??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));

 const normalize=s=>String(s??"").toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g,"").replace(/[^a-z0-9]+/g," ").trim();
 const editDistance=(a,b)=>{if(Math.abs(a.length-b.length)>2)return 3;let prev=Array.from({length:b.length+1},(_,i)=>i);for(let i=1;i<=a.length;i++){const row=[i];for(let j=1;j<=b.length;j++)row[j]=Math.min(row[j-1]+1,prev[j]+1,prev[j-1]+(a[i-1]===b[j-1]?0:1));prev=row;if(Math.min(...row)>2)return 3}return prev[b.length]};
 const matchesQuery=(values,query)=>{const q=normalize(query);if(!q)return true;const text=normalize(values.filter(Boolean).join(" "));if(text.includes(q))return true;const terms=q.split(/\s+/).filter(Boolean),words=text.split(/\s+/);return terms.every(term=>words.some(word=>word.startsWith(term)||(term.length>=5&&editDistance(term,word)<=1)||(term.length>=7&&editDistance(term,word)<=2)))};
 const uniqueSubjects=()=>{
  const seen=new Set();
  return (Array.isArray(nodes)?nodes:[]).filter(n=>n&&n.id&&n.title&&!seen.has(n.id)&&seen.add(n.id));
 };
 let mode="all",view="grid",limit=48,activeCategory="all";
 let directorySubjects=[];
 function injectLayout(){
  const nav=$(".main-nav");
  if(nav){
   const discover=nav.querySelector('a[href="#stories"]');
   if(discover){discover.href="#explore";discover.textContent="Explore";}
   if(!nav.querySelector('a[href="#explore"]')){
    const link=document.createElement("a");link.href="#explore";link.textContent="Explore";nav.prepend(link);
   }
  }
  const masthead=$(".masthead");
  if(masthead&&!$("#atlasMenuToggle")){
   const toggle=document.createElement("button");toggle.id="atlasMenuToggle";toggle.type="button";toggle.className="atlas-menu-toggle";toggle.setAttribute("aria-label","Open website menu");toggle.setAttribute("aria-expanded","false");toggle.setAttribute("aria-controls","atlasMenu");toggle.innerHTML='<span></span><span></span><span></span><b>Menu</b>';
   masthead.insertBefore(toggle,masthead.firstChild);
   const drawer=document.createElement("div");drawer.id="atlasMenu";drawer.className="atlas-menu-overlay";drawer.hidden=true;
   drawer.innerHTML='<aside class="atlas-menu-panel" role="dialog" aria-modal="true" aria-labelledby="atlasMenuTitle"><div class="atlas-menu-head"><div><p class="kicker">THE CONNECTION DIRECTORY</p><h2 id="atlasMenuTitle">Explore <em>everything.</em></h2><p class="atlas-menu-intro">Every subject, field and major destination in one place.</p></div><button type="button" class="atlas-menu-close" aria-label="Close menu">×</button></div><nav class="atlas-menu-links" aria-label="Website sections"><a href="#daily">Today’s discovery</a><a href="#on-this-day">On this day</a><a href="#journeys">Follow a thread</a><a href="#stories">Editor’s picks</a><a href="#your-discoveries">Your next discoveries</a><a href="#explore">All subjects directory</a><a href="#atlas">Collections</a><a href="#connection-map">Connection map</a><a href="#timeline">History & people</a></nav><div class="atlas-menu-directory"><div class="atlas-menu-directory-head"><div><small>THE COMPLETE SUBJECT INDEX</small><strong id="atlasMenuCount">All topics</strong></div><label class="atlas-menu-search"><span>⌕</span><input id="atlasMenuSearch" type="search" placeholder="Search all topics..." autocomplete="off" aria-label="Search all topics in menu"></label></div><div id="atlasMenuTopics" class="atlas-menu-topics"><p>Loading the subject directory…</p></div></div><div class="atlas-menu-footer"><button type="button" id="atlasMenuSaved">♡ Saved subjects</button><button type="button" id="atlasMenuSearchAll">Open full directory ↗</button></div></aside>';
   document.body.appendChild(drawer);
  }
  const journeys=$("#journeys"),stories=$("#stories");
  const heroExplore=document.querySelector('.hero-links a.solid-link[href="#stories"]');if(heroExplore)heroExplore.href="#explore";
  if(journeys&&stories&&!$("#explore")){
   const section=document.createElement("section");
   section.id="explore";section.className="explore-section";
   section.innerHTML='<div class="explore-inner"><div class="explore-heading"><div><p class="kicker">THE OPEN KNOWLEDGE DIRECTORY</p><h2>Find your next <em>curiosity.</em></h2><p>Browse the atlas your way. Start with a field of knowledge, jump to a letter, or explore every subject in one searchable directory.</p></div><div class="explore-total"><strong id="exploreCount">—</strong><span>SUBJECTS TO EXPLORE</span></div></div><div class="explore-toolbar"><label class="explore-search"><span>⌕</span><input id="exploreQuery" type="search" placeholder="Search every subject..." autocomplete="off" aria-label="Search all subjects in the directory"><button type="button" id="exploreClear" aria-label="Clear subject search" hidden>×</button></label><label class="explore-select"><span>FILTER BY FIELD</span><select id="exploreCategory"><option value="all">All fields</option></select></label><label class="explore-select"><span>SORT SUBJECTS</span><select id="exploreSort"><option value="az">A to Z</option><option value="za">Z to A</option><option value="category">By field</option></select></label></div><div class="explore-mode-row"><div class="explore-modes" role="group" aria-label="Choose browsing mode"><button class="explore-mode" data-mode="all" aria-pressed="true">All subjects</button><button class="explore-mode" data-mode="categories" aria-pressed="false">By category</button><button class="explore-mode" data-mode="alphabet" aria-pressed="false">A–Z index</button></div><div class="explore-view-switch" role="group" aria-label="Choose subject layout"><button class="explore-view" data-view="grid" aria-pressed="true">Grid</button><button class="explore-view" data-view="list" aria-pressed="false">List</button></div></div><div class="explore-results-meta"><span id="exploreResultCount" aria-live="polite">Loading subjects...</span><span id="exploreModeHint">Browse the full atlas</span></div><div id="exploreContent"></div><div class="explore-more-wrap" id="exploreMoreWrap"></div></div>';
   stories.parentNode.insertBefore(section,stories);
  }
  if(!$(".mobile-explore-dock")){
   const dock=document.createElement("nav");dock.className="mobile-explore-dock";dock.setAttribute("aria-label","Quick navigation");
   dock.innerHTML='<a href="#"><span>⌂</span><span>Home</span></a><a href="#explore"><span>⌕</span><span>Explore</span></a><a href="#atlas"><span>▦</span><span>Collections</span></a><button type="button" id="mobileSavedShortcut"><span>♡</span><span>Saved</span></button>';
   document.body.appendChild(dock);
   $("#mobileSavedShortcut").addEventListener("click",()=>$("#savedBtn")?.click());
  }
 }
 function categories(){
  const map=new Map();
  directorySubjects.forEach(n=>{const name=n.category||"Uncategorised";map.set(name,(map.get(name)||[]).concat(n))});
  return [...map.entries()].sort((a,b)=>a[0].localeCompare(b[0]));
 }
 function closeAtlasMenu(){
  const overlay=$("#atlasMenu"),toggle=$("#atlasMenuToggle");
  if(!overlay||overlay.hidden)return;
  overlay.hidden=true;document.body.classList.remove("atlas-menu-open");
  toggle?.setAttribute("aria-expanded","false");toggle?.setAttribute("aria-label","Open website menu");toggle?.focus();
 }
 function renderAtlasMenuTopics(){
  const host=$("#atlasMenuTopics"),count=$("#atlasMenuCount");if(!host)return;
  const q=$("#atlasMenuSearch")?.value||"";
  const groups=categories().map(([name,items])=>[name,items.filter(n=>matchesQuery([n.title,n.category,n.short,n.description,n.type],q))]).filter(([,items])=>items.length);
  const total=groups.reduce((sum,[,items])=>sum+items.length,0);
  if(count)count.textContent=total.toLocaleString()+" of "+directorySubjects.length.toLocaleString()+" topics";
  if(!total){host.innerHTML='<p class="atlas-menu-empty">No topics match that search. Try another keyword.</p>';return}
  host.innerHTML=groups.map(([name,items])=>'<details class="atlas-menu-category"><summary><span>'+safe(name)+'</span><small>'+items.length.toLocaleString()+' topics</small></summary><div class="atlas-menu-topic-list">'+items.map(n=>'<button type="button" data-menu-topic="'+safe(n.id)+'">'+safe(n.title)+'</button>').join("")+'</div></details>').join("");
  if(q)host.querySelectorAll("details").forEach(el=>el.open=true);
 }
 function openAtlasMenu(){
  const overlay=$("#atlasMenu"),toggle=$("#atlasMenuToggle");if(!overlay)return;
  overlay.hidden=false;document.body.classList.add("atlas-menu-open");
  toggle?.setAttribute("aria-expanded","true");toggle?.setAttribute("aria-label","Close website menu");
  renderAtlasMenuTopics();$("#atlasMenuSearch")?.focus();
 }
 function filtered(){
  const q=($("#exploreQuery")?.value||"").trim().toLowerCase();
  const category=$("#exploreCategory")?.value||"all";
  let list=directorySubjects.filter(n=>(category==="all"||(n.category||"Uncategorised")===category)&&matchesQuery([n.title,n.short,n.description,n.category,n.type,n.year],q));
  const sort=$("#exploreSort")?.value||"az";
  list.sort((a,b)=>sort==="za"?b.title.localeCompare(a.title):sort==="category"?(String(a.category).localeCompare(String(b.category))||a.title.localeCompare(b.title)):a.title.localeCompare(b.title));
  return list;
 }
  function card(n){
   return '<button type="button" class="explore-subject-card" data-explore-subject="'+safe(n.id)+'"><span class="explore-card-meta">'+safe(n.category||"General")+(n.year?" · "+safe(n.year):"")+'</span><strong>'+safe(n.title)+'</strong><span class="explore-card-summary">'+safe(n.short||n.description||"Open this subject to explore its story and connections.")+'</span><span class="explore-card-open">Explore subject ↗</span></button>';
  }
 function render(){
  const host=$("#exploreContent"),count=$("#exploreResultCount"),hint=$("#exploreModeHint"),more=$("#exploreMoreWrap");
  if(!host)return;
  const list=filtered(),q=($("#exploreQuery")?.value||"").trim();
   count.textContent=list.length.toLocaleString()+" subjects"+(activeCategory!=="all"?" in "+activeCategory:"");
  hint.textContent=q?"Search results":mode==="categories"?"Choose a field to explore":mode==="alphabet"?"Jump to a letter":"Browse the full atlas";
  more.innerHTML="";
  host.className="";
  if(mode==="categories"&&!q){
   const grouped=new Map();list.forEach(n=>{const name=n.category||"Uncategorised";grouped.set(name,(grouped.get(name)||[]).concat(n))});
   const cards=[...grouped.entries()].filter(([name])=>(activeCategory==="all"||name===activeCategory));
   host.innerHTML='<div class="explore-category-grid">'+cards.map(([name,items])=>'<button type="button" class="explore-category-card" data-explore-category="'+safe(name)+'"><span class="explore-category-letter">'+safe(name.slice(0,1))+'</span><strong>'+safe(name)+'</strong><small>'+items.length.toLocaleString()+' SUBJECTS</small><span class="explore-category-examples">'+items.slice(0,3).map(n=>safe(n.title)).join(" · ")+'</span></button>').join("")+'</div>';
   return;
  }
  if(mode==="alphabet"&&!q){
   const groups=new Map();
   list.forEach(n=>{const letter=(n.title.trim()[0]||"#").toUpperCase();if(!groups.has(letter))groups.set(letter,[]);groups.get(letter).push(n)});
   const letters=[...groups.keys()].sort((a,b)=>a.localeCompare(b));
   host.innerHTML='<nav class="explore-alpha" aria-label="Jump to subject letter">'+letters.map(letter=>'<a href="#explore-letter-'+encodeURIComponent(letter)+'">'+safe(letter)+'</a>').join("")+'</nav>'+letters.map(letter=>{const items=groups.get(letter),visible=items.slice(0,36);return '<section class="explore-letter-group" id="explore-letter-'+safe(letter)+'"><h3>'+safe(letter)+' <small>'+items.length+'</small></h3><div class="explore-letter-items">'+visible.map(n=>'<button type="button" class="explore-letter-item" data-explore-subject="'+safe(n.id)+'"><span>'+safe(n.title)+'</span><span>↗</span></button>').join("")+'</div>'+(items.length>36?'<button type="button" class="explore-alpha-more" data-alpha-more="'+safe(letter)+'">Show all '+items.length+' subjects beginning with '+safe(letter)+'</button>':"")+'</section>'}).join("");
   return;
  }
  const shown=list.slice(0,limit);
  host.className="explore-subject-grid"+(view==="list"?" is-list":"");
  host.innerHTML=shown.map(card).join("")||'<div class="explore-empty">No subjects match those filters. Try another search or clear the field filter.</div>';
  if(list.length>limit){
   const button=document.createElement("button");button.className="explore-more";button.type="button";button.textContent="Show "+Math.min(48,list.length-limit)+" more subjects";
   button.addEventListener("click",()=>{limit+=48;render()});more.appendChild(button);
  }
  const note=document.createElement("span");note.className="explore-control-label";note.textContent="Showing "+Math.min(limit,list.length)+" of "+list.length;more.appendChild(note);
 }
 function setMode(next){
  mode=next;limit=48;
  document.querySelectorAll("[data-mode]").forEach(b=>b.setAttribute("aria-pressed",String(b.dataset.mode===mode)));
  const viewSwitch=$(".explore-view-switch");if(viewSwitch)viewSwitch.hidden=mode!=="all";
  render();
 }
 function openCategory(name){
  activeCategory=name;
  const select=$("#exploreCategory");if(select)select.value=name;
  setMode("all");
  $("#explore")?.scrollIntoView({behavior:"smooth",block:"start"});
 }
 function init(){
  directorySubjects=uniqueSubjects();
  if(!directorySubjects.length)return false;
  $("#atlasMenuToggle")?.addEventListener("click",()=>$("#atlasMenu")?.hidden?openAtlasMenu():closeAtlasMenu());
  $("#atlasMenu .atlas-menu-close")?.addEventListener("click",closeAtlasMenu);
  $("#atlasMenu")?.addEventListener("click",e=>{
   if(e.target===$("#atlasMenu")){closeAtlasMenu();return}
   const topic=e.target.closest("[data-menu-topic]");
   if(topic){closeAtlasMenu();openTopic(topic.dataset.menuTopic);return}
   if(e.target.closest(".atlas-menu-links a"))closeAtlasMenu();
  });
  $("#atlasMenuSearch")?.addEventListener("input",renderAtlasMenuTopics);
  $("#atlasMenuSaved")?.addEventListener("click",()=>{closeAtlasMenu();$("#savedBtn")?.click()});
  $("#atlasMenuSearchAll")?.addEventListener("click",()=>{closeAtlasMenu();$("#explore")?.scrollIntoView({behavior:"smooth"});$("#exploreQuery")?.focus()});
  document.addEventListener("keydown",e=>{if(e.key==="Escape"&&!$("#atlasMenu")?.hidden)closeAtlasMenu()});

  const count=$("#exploreCount");if(count)count.textContent=directorySubjects.length.toLocaleString()+"+";
  const select=$("#exploreCategory");
  if(select)select.innerHTML='<option value="all">All fields</option>'+categories().map(([name,items])=>'<option value="'+safe(name)+'">'+safe(name)+' · '+items.length+'</option>').join("");
  render();
  $("#exploreQuery")?.addEventListener("input",()=>{limit=48;const clear=$("#exploreClear");if(clear)clear.hidden=!$("#exploreQuery").value;render()});
  $("#exploreClear")?.addEventListener("click",()=>{const input=$("#exploreQuery");if(input){input.value="";input.focus()}$("#exploreClear").hidden=true;limit=48;render()});
  select?.addEventListener("change",()=>{activeCategory=select.value;limit=48;render()});
  $("#exploreSort")?.addEventListener("change",()=>{limit=48;render()});
  document.querySelectorAll("[data-mode]").forEach(b=>b.addEventListener("click",()=>{if(b.dataset.mode==="all"){activeCategory="all";if(select)select.value="all"}setMode(b.dataset.mode)}));
  document.querySelectorAll("[data-view]").forEach(b=>b.addEventListener("click",()=>{view=b.dataset.view;document.querySelectorAll("[data-view]").forEach(x=>x.setAttribute("aria-pressed",String(x.dataset.view===view)));render()}));
  $("#exploreContent")?.addEventListener("click",e=>{
   const alphaMore=e.target.closest("[data-alpha-more]");if(alphaMore){const letter=alphaMore.dataset.alphaMore;const group=filtered().filter(n=>(n.title.trim()[0]||"#").toUpperCase()===letter).sort((a,b)=>a.title.localeCompare(b.title));const section=alphaMore.closest(".explore-letter-group");section.querySelector(".explore-letter-items").innerHTML=group.map(n=>'<button type="button" class="explore-letter-item" data-explore-subject="'+safe(n.id)+'"><span>'+safe(n.title)+'</span><span>↗</span></button>').join("");alphaMore.remove();return}
   const subject=e.target.closest("[data-explore-subject]");if(subject){openTopic(subject.dataset.exploreSubject);return}
   const category=e.target.closest("[data-explore-category]");if(category)openCategory(category.dataset.exploreCategory);
  });
  $("#exploreMoreWrap")?.addEventListener("click",e=>{if(e.target.closest(".explore-more"))return});
  const searchInput=$("#globalSearch");
  if(searchInput){
   searchInput.oninput=()=>renderGlobalSearch(searchInput.value);
  }
  const searchResults=$("#searchResults");
  if(searchResults)searchResults.addEventListener("click",e=>{
   const item=e.target.closest("[data-global-kind]");if(!item)return;
   const kind=item.dataset.globalKind,id=item.dataset.id,category=item.dataset.category;
   if(kind==="subject"&&id){closeSearch();openTopic(id)}
   else if(kind==="collection"&&category){closeSearch();selectCollection(category,true)}
   else if(kind==="history"&&id){const event=(historyData.events||[]).find(x=>String(x.sort)===id);if(event){closeSearch();if(event.topicId)openTopic(event.topicId);else if(/^https?:\/\//i.test(event.url||""))window.open(event.url,"_blank","noopener")}}
   else if(kind==="person"&&id){const person=(historyData.people||[]).find((x,i)=>String(i)===id);if(person){closeSearch();if(person.topicId)openTopic(person.topicId);else if(/^https?:\/\//i.test(person.url||""))window.open(person.url,"_blank","noopener")}}
  });
  const savedBtn=$("#savedBtn");if(savedBtn)savedBtn.setAttribute("aria-label","Open saved subjects and recently viewed topics");
  const globalQuery=$("#globalSearch")?.value;if(globalQuery)renderGlobalSearch(globalQuery);
  return true;
 }
 function renderGlobalSearch(value){
  const host=$("#searchResults");if(!host)return;
  const q=String(value||"").trim().toLowerCase();
  if(!q){host.innerHTML='<p>Search across subjects, collections, people and historical events. Try “printing press”, “Buddhism” or “Alan Turing”.</p>';return}
  const subjects=directorySubjects.filter(n=>matchesQuery([n.title,n.short,n.description,n.category,n.type],q)).slice(0,6);
  const collectionMatches=categories().filter(([name,items])=>matchesQuery([name,...items.slice(0,12).map(n=>n.title)],q)).slice(0,4);
  const people=(historyData.people||[]).map((p,i)=>({...p,__index:i})).filter(p=>(p.name+" "+p.role+" "+p.bio).toLowerCase().includes(q)).slice(0,4);
  const events=(historyData.events||[]).map(e=>({...e,__key:String(e.sort)})).filter(e=>(e.title+" "+e.summary+" "+e.date+" "+(e.region||"")).toLowerCase().includes(q)).slice(0,4);
  const group=(label,items,markup)=>items.length?'<section class="explore-search-group"><small>'+label+'</small>'+items.map(markup).join("")+'</section>':"";
  host.innerHTML='<div class="explore-search-results">'+
   group("Subjects",subjects,n=>'<button class="explore-search-result" data-global-kind="subject" data-id="'+safe(n.id)+'"><strong>'+safe(n.title)+'</strong><span>'+safe(n.category||"Subject")+'</span></button>')+
   group("Collections",collectionMatches,([name,items])=>'<button class="explore-search-result" data-global-kind="collection" data-category="'+safe(name)+'"><strong>'+safe(name)+'</strong><span>'+items.length+' subjects</span></button>')+
   group("People",people,p=>'<button class="explore-search-result" data-global-kind="person" data-id="'+p.__index+'"><strong>'+safe(p.name)+'</strong><span>'+safe(p.role||"Person")+'</span></button>')+
   group("Historical events",events,e=>'<button class="explore-search-result" data-global-kind="history" data-id="'+safe(e.__key)+'"><strong>'+safe(e.title)+'</strong><span>'+safe(e.date||e.region||"History")+'</span></button>')+
   '</div>'+(subjects.length+collectionMatches.length+people.length+events.length?"":'<p>No matches yet. Try a broader word or a different spelling.</p>');
 }
 injectLayout();
 let startupFrames=0;
 const start=()=>{
  if(init())return;
  startupFrames++;
  if(startupFrames<1800)requestAnimationFrame(start);
  else console.warn("The Connection Phase 1 explorer could not find the atlas data.");
 };
 if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",start,{once:true});else start();
})();
