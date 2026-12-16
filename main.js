const GAMES = [
 {name:"Slope",category:"Arcade",emoji:"🟢",desc:"Race down a neon track and dodge every obstacle.",url:"https://bfc-games.github.io/Slope-Game/",tag:"Fan favorite",cover:"linear-gradient(135deg,#123b3c,#0d1726)"},
 {name:"SCP: Containment Breach",category:"Horror",emoji:"🧪",desc:"Explore a mysterious facility and try to survive.",url:"https://bfc-games.github.io/SCP-Containment-Breach-Web/",tag:"Spooky",cover:"linear-gradient(135deg,#39434b,#141923)"},
 {name:"Dead Valley",category:"Action",emoji:"🧟",desc:"Survive a zombie-filled open world.",url:"https://bfc-games.github.io/dead-valley/",tag:"Survival",cover:"linear-gradient(135deg,#38402b,#151a19)"},
 {name:"Five Nights at Epstein's",category:"Horror",emoji:"👁️",desc:"A strange night-shift survival horror game.",url:"https://bfc-games.github.io/Five-Nights-at-Epsteins/",tag:"Horror",cover:"linear-gradient(135deg,#45202b,#15121b)"},
 {name:"World's Hardest Game 2",category:"Puzzle",emoji:"🔴",desc:"Can you make it through the toughest levels?",url:"https://bfc-games.github.io/WorldsHardestGame2/",tag:"Challenge",cover:"linear-gradient(135deg,#582d32,#1a1721)"},
 {name:"Escape Road",category:"Racing",emoji:"🚔",desc:"Keep driving and escape the chase.",url:"https://bfc-games.github.io/Escaperoad/",tag:"Fast paced",cover:"linear-gradient(135deg,#34435c,#171a2b)"},
 {name:"Drive Mad",category:"Racing",emoji:"🚙",desc:"Balance your ride across wild obstacle courses.",url:"https://bfc-games.github.io/drive-mad/",tag:"Physics",cover:"linear-gradient(135deg,#4c3a24,#1c1a20)"},
 {name:"Thorns and Balloons",category:"Puzzle",emoji:"🎈",desc:"Pop balloons with clever shots and angles.",url:"https://bfc-games.github.io/thorns-and-balloons/",tag:"Casual",cover:"linear-gradient(135deg,#49305a,#1a1a2a)"},
 {name:"Cookie Clicker",category:"Arcade",emoji:"🍪",desc:"Click, bake, upgrade, and build a cookie empire.",url:"https://bfc-games.github.io/Cookie-Clicker/",tag:"Idle",cover:"linear-gradient(135deg,#60402d,#211a1a)"},
 {name:"Crazy Cattle 3D",category:"Action",emoji:"🐑",desc:"Chaotic physics-based cattle mayhem.",url:"https://bfc-games.github.io/crazycattle3d/",tag:"Popular",cover:"linear-gradient(135deg,#435c3d,#17231d)"},
 {name:"Learn to Fly",category:"Arcade",emoji:"🐧",desc:"Build, launch, and fly farther every time.",url:"https://bfc-games.github.io/learn-to-fly/",tag:"Classic",cover:"linear-gradient(135deg,#365777,#172235)"},
 {name:"Top Speed Racing 3D",category:"Racing",emoji:"🏎️",desc:"Hit the road in a 3D driving playground.",url:"https://bfc-games.github.io/top-speed-racing-3d/",tag:"3D",cover:"linear-gradient(135deg,#4e3039,#1a1b2a)"},
 {name:"Sketchbook",category:"Puzzle",emoji:"✏️",desc:"Play around in a 3D physics playground.",url:"https://bfc-games.github.io/Sketchbook/",tag:"Creative",cover:"linear-gradient(135deg,#384d62,#1a1d2a)"},
 {name:"Slow Roads",category:"Racing",emoji:"🌄",desc:"Take a relaxing drive through endless scenery.",url:"https://bfc-games.github.io/Slowroads/",tag:"Relaxing",cover:"linear-gradient(135deg,#42616b,#1c2630)"},
 {name:"Stickman Hook",category:"Action",emoji:"🪝",desc:"Swing through levels with perfect timing.",url:"https://bfc-games.github.io/Stickman-Hook/",tag:"Skill",cover:"linear-gradient(135deg,#563b68,#1b1b2a)"},
 {name:"Soundboard",category:"Arcade",emoji:"🔊",desc:"A collection of sounds ready to play.",url:"https://bfc-games.github.io/soundboard/",tag:"Sounds",cover:"linear-gradient(135deg,#3d4d69,#171b2a)"},
 {name:"Bloxorz",category:"Puzzle",emoji:"🧊",desc:"Roll the block into the goal without falling.",url:"https://bfc-games.github.io/Bloxorz/",tag:"Brain teaser",cover:"linear-gradient(135deg,#31536a,#151d2b)"},
 {name:"Ultimate OffRoad",category:"Racing",emoji:"🚜",desc:"Take on rough terrain and off-road routes.",url:"https://bfc-games.github.io/UltimateOffRoad/",tag:"Off-road",cover:"linear-gradient(135deg,#55452e,#1e1c1a)"},
 {name:"Electron Dash",category:"Arcade",emoji:"⚡",desc:"Dash through a glowing futuristic tunnel.",url:"https://bfc-games.github.io/ElectronDash/",tag:"Neon",cover:"linear-gradient(135deg,#3d3470,#17172b)"},
 {name:"Happy Wheels",category:"Action",emoji:"🚲",desc:"Navigate ridiculous obstacle courses.",url:"https://bfc-games.github.io/happywheels/",tag:"Classic",cover:"linear-gradient(135deg,#5a4232,#211b20)"},
 {name:"Vex 8",category:"Action",emoji:"🏃",desc:"Run, jump, and master the newest Vex stages.",url:"https://bfc-games.github.io/Vex8/",tag:"Platformer",cover:"linear-gradient(135deg,#3b5263,#171e29)"},
 {name:"Tap Tap Shots",category:"Sports",emoji:"🏀",desc:"Tap at the right time to sink the shot.",url:"https://bfc-games.github.io/TapTapShots/",tag:"Basketball",cover:"linear-gradient(135deg,#65432c,#211a1a)"},
 {name:"Vex 3",category:"Action",emoji:"🕹️",desc:"The classic stick-figure platform challenge.",url:"https://bfc-games.github.io/Vex3/",tag:"Classic",cover:"linear-gradient(135deg,#31545a,#171e29)"},
 {name:"Vex 4",category:"Action",emoji:"🕹️",desc:"More traps, jumps, and tricky platform levels.",url:"https://bfc-games.github.io/Vex4/",tag:"Platformer",cover:"linear-gradient(135deg,#31545a,#171e29)"},
 {name:"Vex 5",category:"Action",emoji:"🕹️",desc:"Test your timing in another Vex adventure.",url:"https://bfc-games.github.io/Vex5/",tag:"Platformer",cover:"linear-gradient(135deg,#31545a,#171e29)"},
 {name:"Vex 6",category:"Action",emoji:"🕹️",desc:"Take on new levels and tougher obstacles.",url:"https://bfc-games.github.io/Vex6/",tag:"Platformer",cover:"linear-gradient(135deg,#31545a,#171e29)"},
 {name:"Vex 7",category:"Action",emoji:"🕹️",desc:"Keep the Vex series challenge going.",url:"https://bfc-games.github.io/Vex7/",tag:"Platformer",cover:"linear-gradient(135deg,#31545a,#171e29)"},
 {name:"Rolling Ball 3D",category:"Arcade",emoji:"🔵",desc:"Guide a rolling ball through 3D tracks.",url:"https://bfc-games.github.io/RollingBall3D/",tag:"3D",cover:"linear-gradient(135deg,#344b76,#171b2a)"},
 {name:"Bottle Flip 3D",category:"Arcade",emoji:"🍾",desc:"Flip the bottle and land it just right.",url:"https://bfc-games.github.io/BottleFlip3D/",tag:"Skill",cover:"linear-gradient(135deg,#3c5b5a,#171f26)"},
 {name:"Snow Rider 3D",category:"Racing",emoji:"🛷",desc:"Ride downhill and dodge everything in your way.",url:"https://bfc-games.github.io/snowrider3D/",tag:"Winter",cover:"linear-gradient(135deg,#3d5c78,#17202c)"},
 {name:"Cookie Clicker Unblocked",category:"Arcade",emoji:"🍪",desc:"Another sweet cookie-clicking adventure.",url:"https://bfc-games.github.io/CookieClickerUnblocked/",tag:"Idle",cover:"linear-gradient(135deg,#60402d,#211a1a)"},
 {name:"Masked Forces Unlimited",category:"Action",emoji:"🎯",desc:"Fast-paced first-person action.",url:"https://bfc-games.github.io/maskedforcesunlimited/",tag:"Shooter",cover:"linear-gradient(135deg,#43504d,#171d21)"},
 {name:"Drift Hunters",category:"Racing",emoji:"🏁",desc:"Tune your car and slide through the corners.",url:"https://bfc-games.github.io/Drift-Hunters/",tag:"Drifting",cover:"linear-gradient(135deg,#5a3442,#1b1924)"},
 {name:"Basketball Stars",category:"Sports",emoji:"🏀",desc:"Go head-to-head on the basketball court.",url:"https://htmlxm.github.io/h/basketball-stars/",tag:"External pick",external:true,cover:"linear-gradient(135deg,#70452a,#241a1a)"},
 {name:"Class 441",category:"Arcade",emoji:"🎮",desc:"A bonus game from around the web.",url:"https://empinedu25.github.io/g5/class-441/",tag:"External pick",external:true},
 {name:"BlackJack",category:"Puzzle",emoji:"🃏",desc:"Test your luck and number sense at the table.",url:"https://funschoolmath.github.io/BlackJack/",tag:"Cards",external:true},
 {name:"Top Speed Racing 3D",category:"Racing",emoji:"🏎️",desc:"An alternate place to play Top Speed Racing.",url:"https://abinbins.github.io/a/top-speed-racing-3d/",tag:"External pick",external:true},
 {name:"PlayUFB",category:"Arcade",emoji:"🎲",desc:"Browse another collection of online games.",url:"https://playufb.com/",tag:"Game hub",external:true},
 {name:"Cluster Rush",category:"Action",emoji:"🚚",desc:"Leap between moving trucks and keep your balance.",url:"https://htmlxm.github.io/h8/cluster-rush/",tag:"Skill",external:true},
 {name:"Crossy Road",category:"Arcade",emoji:"🐔",desc:"Cross roads, rivers, and more without getting caught.",url:"https://lnahtml.github.io/a/crossy-road/",tag:"Classic",external:true},
 {name:"Drive Mad",category:"Racing",emoji:"🚙",desc:"Take on tricky driving levels in this alternate link.",url:"https://anonymousbirb5100.github.io/drive-mad/",tag:"Physics",external:true},
 {name:"Class 414",category:"Arcade",emoji:"🎮",desc:"A bonus game from around the web.",url:"https://empinedu25.github.io/g72/class-414/",tag:"External pick",external:true},
 {name:"Polytrack",category:"Racing",emoji:"🏎️",desc:"Race through sleek low-poly tracks.",url:"https://polytrack-online.github.io/file/",tag:"Time trial",external:true},
 {name:"Retro Bowl",category:"Sports",emoji:"🏈",desc:"Build a team and lead them to football glory.",url:"https://funschoolmath.github.io/retrobowl/",tag:"Sports",external:true},
 {name:"Snake.io",category:"Arcade",emoji:"🐍",desc:"Grow your snake and outlast the competition.",url:"https://nintendoboi222.github.io/games/snake-io/",tag:"Multiplayer",external:true},
 {name:"Class 496",category:"Arcade",emoji:"🎮",desc:"A bonus game from around the web.",url:"https://empinedu25.github.io/g26/class-496/",tag:"External pick",external:true},
 {name:"Tag",category:"Action",emoji:"🏃",desc:"A quick game of chase and movement.",url:"https://abinbins.github.io/a3/tag/",tag:"Skill",external:true},
 {name:"Temple Run 2",category:"Action",emoji:"🏃‍♂️",desc:"Run, dodge, and collect your way through the temple.",url:"https://funschoolmath.github.io/TempleRun2/",tag:"Runner",external:true},
 {name:"Toss the Turtle",category:"Arcade",emoji:"🐢",desc:"Launch into a silly distance challenge.",url:"https://1kh0.github.io/projects/tosstheturtle/index.html",tag:"Classic",external:true},
 {name:"Class 351",category:"Arcade",emoji:"🎮",desc:"A bonus game from around the web.",url:"https://labgstore311.github.io/g22/class-351/",tag:"External pick",external:true}
];
const $ = s => document.querySelector(s);
const $$ = s => [...document.querySelectorAll(s)];
const safeRead = (key,fallback) => {try{return JSON.parse(localStorage.getItem(key))??fallback}catch{return fallback}};
const state={view:"home",category:"All",query:"",sort:"popular",layout:"grid",favorites:new Set(safeRead("bfc-favorites",[])),recent:safeRead("bfc-recent",[]),settings:safeRead("bfc-settings",{theme:"dark",accent:"#a78bfa",sound:false,motion:false})};
const categories=[["Racing","⌁"],["Action","⚡"],["Sports","◉"],["Arcade","▣"],["Horror","☾"],["Puzzle","◇"]];
const featuredNames=["Slope","Drift Hunters","Crazy Cattle 3D"];
function persist(){localStorage.setItem("bfc-favorites",JSON.stringify([...state.favorites]));localStorage.setItem("bfc-recent",JSON.stringify(state.recent));localStorage.setItem("bfc-settings",JSON.stringify(state.settings))}
function applySettings(){const s=state.settings;document.body.classList.toggle("light-theme",s.theme==="light"||(s.theme==="system"&&matchMedia("(prefers-color-scheme: light)").matches));document.body.classList.toggle("reduce-motion",s.motion);document.documentElement.style.setProperty("--accent",s.accent);const rgb=s.accent.match(/[a-f\d]{2}/gi).map(x=>parseInt(x,16));document.documentElement.style.setProperty("--accent-rgb",rgb.join(","));$$("[data-theme]").forEach(b=>b.classList.toggle("selected",b.dataset.theme===s.theme));$$("[data-accent]").forEach(b=>b.classList.toggle("selected",b.dataset.accent===s.accent));$("#soundToggle").checked=s.sound;$("#motionToggle").checked=s.motion}
function toast(msg){const el=$("#toast");el.textContent=msg;el.classList.add("show");clearTimeout(toast.timer);toast.timer=setTimeout(()=>el.classList.remove("show"),2300)}
function playSound(){if(!state.settings.sound)return;try{const C=window.AudioContext||window.webkitAudioContext;if(!C)return;const c=new C(),o=c.createOscillator(),g=c.createGain();o.connect(g);g.connect(c.destination);o.frequency.value=540;g.gain.setValueAtTime(.035,c.currentTime);g.gain.exponentialRampToValueAtTime(.001,c.currentTime+.08);o.start();o.stop(c.currentTime+.08)}catch{}}
function gameCard(g,i){const saved=state.favorites.has(g.url);return `<article class="game-card" style="animation-delay:${Math.min(i%12,8)*25}ms"><div class="game-art" style="--cover:${g.cover||"linear-gradient(135deg,#34445c,#171b2a)"}"><span class="game-category">${g.category.toUpperCase()}</span><span class="game-emoji">${g.emoji}</span><button class="favorite-btn ${saved?"saved":""}" data-favorite="${encodeURIComponent(g.url)}" aria-label="${saved?"Remove from":"Add to"} favorites">${saved?"♥":"♡"}</button></div><div class="game-details"><h3 title="${g.name}">${g.name}</h3><p>${g.desc}</p><div class="game-card-bottom"><span class="game-tag">${g.external?"↗ EXTERNAL":"✦ BFC LIBRARY"} · ${g.tag}</span><a class="play-link" href="${g.url}" target="_blank" rel="noopener noreferrer" data-play="${encodeURIComponent(g.url)}">PLAY ↗</a></div></div></article>`}
function featuredCard(g){return `<a class="featured-card" href="${g.url}" target="_blank" rel="noopener noreferrer" data-play="${encodeURIComponent(g.url)}" style="--cover:${g.cover}"><span class="feature-art">${g.emoji}</span><div class="feature-info"><small>✦ FEATURED · ${g.category.toUpperCase()}</small><strong>${g.name}</strong><span>${g.desc}</span></div><span class="feature-play">↗</span></a>`}
function getGames(){let list=[...GAMES];if(state.view==="favorites")list=list.filter(g=>state.favorites.has(g.url));if(state.view==="recent")list=state.recent.map(url=>GAMES.find(g=>g.url===url)).filter(Boolean);if(state.view==="trending")list=list.filter(g=>["Slope","Drift Hunters","Basketball Stars","Crazy Cattle 3D","Drive Mad","Retro Bowl","Polytrack"].includes(g.name));if(state.view==="category"&&state.category!=="All")list=list.filter(g=>g.category===state.category);if(state.query)list=list.filter(g=>(g.name+" "+g.category+" "+g.desc+" "+g.tag).toLowerCase().includes(state.query.toLowerCase()));if(state.sort==="az")list.sort((a,b)=>a.name.localeCompare(b.name));if(state.sort==="za")list.sort((a,b)=>b.name.localeCompare(a.name));return list}
function render(){const all=GAMES.length;$("#totalCount").textContent=all;$("#heroGameCount").textContent=all+"+";$("#featuredGrid").innerHTML=featuredNames.map(n=>GAMES.find(g=>g.name===n)).filter(Boolean).map(featuredCard).join("");const games=getGames();$("#gameGrid").classList.toggle("list-mode",state.layout==="list");$("#gameGrid").innerHTML=games.map(gameCard).join("");$("#emptyState").classList.toggle("hidden",games.length>0);$("#gameGrid").classList.toggle("hidden",games.length===0);$("#resultCount").textContent=state.query?`${games.length} results for “${state.query}”`:`${games.length} games in this collection`;$("#libraryTitle").innerHTML=titleForView();$("#libraryEyebrow").textContent=state.view==="favorites"?"YOUR PERSONAL COLLECTION":state.view==="recent"?"PICK UP WHERE YOU LEFT OFF":state.view==="trending"?"WHAT PLAYERS ARE CLICKING":"THE FULL COLLECTION";$("#breadcrumbCurrent").textContent=state.view==="category"?state.category:({home:"Discover",all:"All games",trending:"Trending",favorites:"Favorites",recent:"Recently played"}[state.view]||"Discover");$("#favoriteSettingCount").textContent=state.favorites.size+" games saved";$("#featuredSection").classList.toggle("hidden",state.view!=="home"||!!state.query||state.category!=="All");$("#hero").classList.toggle("hidden",state.view!=="home"||!!state.query);$("#quickRow");$$(".nav-item[data-view]").forEach(b=>b.classList.toggle("active",b.dataset.view===state.view));$$(".quick-chip").forEach(b=>b.classList.toggle("active",b.dataset.category===state.category));$$(".category-nav [data-category]").forEach(b=>b.classList.toggle("active",state.view==="category"&&b.dataset.category===state.category));$("#gridView").classList.toggle("active",state.layout==="grid");$("#listView").classList.toggle("active",state.layout==="list")}
function titleForView(){if(state.query)return `Search <span>results</span>`;if(state.view==="favorites")return `Your <span>favorites</span>`;if(state.view==="recent")return `Recently <span>played</span>`;if(state.view==="trending")return `Trending <span>now</span>`;if(state.view==="category")return `Explore <span>${state.category}</span>`;return `Explore <span>all games</span>`}
function setView(view){state.view=view;state.category="All";$$(".nav-item[data-view]").forEach(b=>b.classList.toggle("active",b.dataset.view===view));render();if(innerWidth<650)$("#sidebar").classList.remove("open");if(view!=="home")$("#librarySection").scrollIntoView({behavior:"smooth",block:"start"})}
function setCategory(category){state.category=category;state.view=category==="All"?"all":"category";render();$("#librarySection").scrollIntoView({behavior:"smooth",block:"start"})}
function openGame(url){const g=GAMES.find(x=>x.url===url);if(!g)return;state.recent=[url,...state.recent.filter(x=>x!==url)].slice(0,12);persist();playSound()}
function toggleFavorite(url){if(state.favorites.has(url)){state.favorites.delete(url);toast("Removed from favorites")}else{state.favorites.add(url);toast("Added to favorites ♥")}persist();playSound();render()}
function openSettings(){$("#settingsModal").classList.add("open");$("#settingsModal").setAttribute("aria-hidden","false");document.body.style.overflow="hidden"}
function closeSettings(){$("#settingsModal").classList.remove("open");$("#settingsModal").setAttribute("aria-hidden","true");document.body.style.overflow=""}
function randomGame(){const list=state.query?getGames():GAMES;const g=list[Math.floor(Math.random()*list.length)];if(!g)return toast("No games to pick from");toast("Today's pick: "+g.name);window.open(g.url,"_blank","noopener")}
categories.forEach(([name,icon])=>{const b=document.createElement("button");b.className="nav-item";b.dataset.category=name;b.innerHTML=`<span class="nav-icon">${icon}</span> ${name}`;b.addEventListener("click",()=>setCategory(name));$("#categoryNav").append(b)});
$$(".nav-item[data-view]").forEach(b=>b.addEventListener("click",()=>setView(b.dataset.view)));
$$(".quick-chip").forEach(b=>b.addEventListener("click",()=>setCategory(b.dataset.category)));
document.addEventListener("click",e=>{const fav=e.target.closest("[data-favorite]");if(fav){toggleFavorite(decodeURIComponent(fav.dataset.favorite));return}const play=e.target.closest("[data-play]");if(play)openGame(decodeURIComponent(play.dataset.play));const view=e.target.closest("[data-view]:not(.nav-item)");if(view)setView(view.dataset.view)});
$("#searchInput").addEventListener("input",e=>{state.query=e.target.value;render();if(state.query)$("#librarySection").scrollIntoView({behavior:"smooth",block:"start"})});
$("#sortSelect").addEventListener("change",e=>{state.sort=e.target.value;render()});
$("#gridView").addEventListener("click",()=>{state.layout="grid";render()});$("#listView").addEventListener("click",()=>{state.layout="list";render()});
$("#exploreBtn").addEventListener("click",()=>{$("#librarySection").scrollIntoView({behavior:"smooth"});$("#searchInput").focus()});
$("#randomBtn").addEventListener("click",randomGame);$("#surpriseBtn").addEventListener("click",randomGame);
$("#settingsBtn").addEventListener("click",openSettings);$("#topSettings").addEventListener("click",openSettings);$("#closeSettings").addEventListener("click",closeSettings);
$("#settingsModal").addEventListener("click",e=>{if(e.target===$("#settingsModal"))closeSettings()});
document.addEventListener("keydown",e=>{if((e.metaKey||e.ctrlKey)&&e.key.toLowerCase()==="k"){e.preventDefault();$("#searchInput").focus()}if(e.key==="Escape")closeSettings()});
$$("[data-theme]").forEach(b=>b.addEventListener("click",()=>{state.settings.theme=b.dataset.theme;persist();applySettings()}));
$$("[data-accent]").forEach(b=>b.addEventListener("click",()=>{state.settings.accent=b.dataset.accent;persist();applySettings()}));
$("#soundToggle").addEventListener("change",e=>{state.settings.sound=e.target.checked;persist();if(e.target.checked)playSound()});
$("#motionToggle").addEventListener("change",e=>{state.settings.motion=e.target.checked;persist();applySettings()});
$("#clearFavorites").addEventListener("click",()=>{state.favorites.clear();persist();render();toast("Favorites cleared")});
$("#clearFilters").addEventListener("click",()=>{state.query="";$("#searchInput").value="";state.category="All";setView("all")});
$("#mobileMenu").addEventListener("click",()=>$("#sidebar").classList.toggle("open"));
$("#topSettings").addEventListener("click",openSettings);
applySettings();render();

/* BFC polish update: robust audio, configurable ambient particles and utility controls. */
state.settings={theme:"dark",accent:"#a78bfa",sound:false,motion:false,particles:true,particleSpeed:0.55,particleCount:76,particleColor:"#a78bfa",siteColor:"#090b12",...state.settings};
let bfcAudioContext=null;
function playSound(){
 if(!state.settings.sound)return;
 try{
  const AudioContextClass=window.AudioContext||window.webkitAudioContext;
  if(!AudioContextClass)return;
  if(!bfcAudioContext)bfcAudioContext=new AudioContextClass();
  const ctx=bfcAudioContext;
  const run=()=>{
   const osc=ctx.createOscillator(),gain=ctx.createGain();
   osc.type="sine";osc.frequency.setValueAtTime(620,ctx.currentTime);
   osc.frequency.exponentialRampToValueAtTime(430,ctx.currentTime+.075);
   gain.gain.setValueAtTime(.0001,ctx.currentTime);
   gain.gain.exponentialRampToValueAtTime(.045,ctx.currentTime+.012);
   gain.gain.exponentialRampToValueAtTime(.0001,ctx.currentTime+.12);
   osc.connect(gain);gain.connect(ctx.destination);osc.start();osc.stop(ctx.currentTime+.13);
  };
  if(ctx.state==="suspended")ctx.resume().then(run).catch(()=>{});else run();
 }catch(error){console.warn("BFC audio unavailable",error)}
}
function applySettings(){
 const s=state.settings;
 document.body.classList.toggle("light-theme",s.theme==="light"||(s.theme==="system"&&matchMedia("(prefers-color-scheme: light)").matches));
 document.body.classList.toggle("reduce-motion",s.motion);
 document.documentElement.style.setProperty("--accent",s.accent);
 const rgb=s.accent.match(/[a-f\d]{2}/gi).map(x=>parseInt(x,16));
 document.documentElement.style.setProperty("--accent-rgb",rgb.join(","));
 document.body.style.backgroundColor=s.siteColor;
 $$("[data-theme]").forEach(b=>b.classList.toggle("selected",b.dataset.theme===s.theme));
 $$("[data-accent]").forEach(b=>b.classList.toggle("selected",b.dataset.accent===s.accent));
 $("#soundToggle").checked=s.sound;$("#motionToggle").checked=s.motion;
 const set=(id,value)=>{const el=$(id);if(el)el.value=value};
 set("#particleToggle",s.particles?"on":"off");set("#particleSpeed",s.particleSpeed);set("#particleCount",s.particleCount);
 set("#particleColor",s.particleColor);set("#siteColor",s.siteColor);
 const speedOut=$("#particleSpeedValue"),countOut=$("#particleCountValue");
 if(speedOut)speedOut.textContent=Number(s.particleSpeed).toFixed(2)+"×";
 if(countOut)countOut.textContent=s.particleCount;
 if(typeof drawParticles==="function")drawParticles();
}
function persist(){localStorage.setItem("bfc-favorites",JSON.stringify([...state.favorites]));localStorage.setItem("bfc-recent",JSON.stringify(state.recent));localStorage.setItem("bfc-settings",JSON.stringify(state.settings))}
function openSettings(){
 $("#settingsModal").classList.add("open");$("#settingsModal").setAttribute("aria-hidden","false");document.body.style.overflow="hidden";
 const modal=$("#settingsModal .settings-modal");if(modal)modal.scrollTop=0;
}
function closeSettings(){$("#settingsModal").classList.remove("open");$("#settingsModal").setAttribute("aria-hidden","true");document.body.style.overflow="";playSound()}
function setSetting(key,value){state.settings[key]=value;persist();applySettings()}
function installExtraSettings(){
 const groups=$$("#settingsModal .setting-group");
 if(!groups.length||$("#particleSettings"))return;
 const group=document.createElement("div");group.className="setting-group";group.id="particleSettings";
 group.innerHTML=`<h3>Particles & colors</h3>
 <div class="particle-toggle"><strong>Animated background particles</strong><label class="switch"><input type="checkbox" id="particleToggle"><span></span></label></div>
 <div class="particle-settings">
  <div class="particle-control"><label for="particleSpeed">Particle speed</label><output id="particleSpeedValue">0.55×</output><input id="particleSpeed" type="range" min="0" max="2" step=".05" value="0.55"></div>
  <div class="particle-control"><label for="particleCount">Particle amount</label><output id="particleCountValue">76</output><input id="particleCount" type="range" min="20" max="160" step="4" value="76"></div>
  <label class="color-control"><span>Particle color</span><input type="color" id="particleColor" value="#a78bfa"></label>
  <label class="color-control"><span>Site background color</span><input type="color" id="siteColor" value="#090b12"></label>
 </div>
 <div class="modal-foot">Changes preview instantly and are saved on this device.</div>`;
 const libraryGroup=groups[groups.length-1];libraryGroup.parentNode.insertBefore(group,libraryGroup);
 const soundRow=$("#soundToggle")?.closest(".setting-row");
 if(soundRow&&!$("#testSound")){const btn=document.createElement("button");btn.id="testSound";btn.className="subtle-btn";btn.textContent="Test sound";soundRow.append(btn)}
 const library=groups[groups.length-1];
 if(library&&!$("#clearRecent")){const row=document.createElement("div");row.className="setting-row";row.innerHTML='<div><strong>Recently played</strong><small>Clear your play history on this device.</small></div><button class="subtle-btn" id="clearRecent">Clear history</button>';library.append(row)}
 $("#particleToggle").addEventListener("change",e=>setSetting("particles",e.target.checked));
 $("#particleSpeed").addEventListener("input",e=>{state.settings.particleSpeed=Number(e.target.value);$("#particleSpeedValue").textContent=state.settings.particleSpeed.toFixed(2)+"×";persist()});
 $("#particleCount").addEventListener("input",e=>{state.settings.particleCount=Number(e.target.value);$("#particleCountValue").textContent=state.settings.particleCount;persist();drawParticles()});
 $("#particleColor").addEventListener("input",e=>setSetting("particleColor",e.target.value));
 $("#siteColor").addEventListener("input",e=>setSetting("siteColor",e.target.value));
 $("#testSound")?.addEventListener("click",()=>{if(!state.settings.sound){toast("Turn on interface sounds first");return}playSound();toast("Sound test played")});
 $("#clearRecent")?.addEventListener("click",()=>{state.recent=[];persist();render();toast("Play history cleared")});
}
let particleCanvas,particleCtx,particleItems=[],particleFrame=0,particleWidth=0,particleHeight=0;
function resizeParticles(){
 if(!particleCanvas)return;
 const dpr=Math.min(window.devicePixelRatio||1,2);
 particleWidth=window.innerWidth;particleHeight=window.innerHeight;
 particleCanvas.width=Math.round(particleWidth*dpr);particleCanvas.height=Math.round(particleHeight*dpr);
 particleCanvas.style.width=particleWidth+"px";particleCanvas.style.height=particleHeight+"px";
 particleCtx.setTransform(dpr,0,0,dpr,0,0);seedParticles();
}
function seedParticles(){
 if(!particleCtx)return;
 const count=state.settings.particleCount||76;
 particleItems=Array.from({length:count},()=>({x:Math.random()*particleWidth,y:Math.random()*particleHeight,vx:(Math.random()-.5),vy:(Math.random()-.5),r:.7+Math.random()*1.5}));
}
function drawParticles(){
 if(!particleCtx)return;
 const ctx=particleCtx;ctx.clearRect(0,0,particleWidth,particleHeight);
 if(!state.settings.particles)return;
 const speed=Number(state.settings.particleSpeed)||0;
 const color=state.settings.particleColor||state.settings.accent;
 const rgb=color.match(/[a-f\d]{2}/gi).map(x=>parseInt(x,16)).join(",");
 for(let i=0;i<particleItems.length;i++){
  const p=particleItems[i];p.x+=p.vx*speed;p.y+=p.vy*speed;
  if(p.x<0)p.x=particleWidth;if(p.x>particleWidth)p.x=0;
  if(p.y<0)p.y=particleHeight;if(p.y>particleHeight)p.y=0;
  ctx.beginPath();ctx.arc(p.x,p.y,p.r,0,Math.PI*2);ctx.fillStyle="rgba("+rgb+",.72)";ctx.fill();
  for(let j=i+1;j<particleItems.length;j++){
   const q=particleItems[j],dx=p.x-q.x,dy=p.y-q.y,dist=Math.hypot(dx,dy);
   if(dist<105){ctx.beginPath();ctx.moveTo(p.x,p.y);ctx.lineTo(q.x,q.y);ctx.strokeStyle="rgba("+rgb+","+(1-dist/105)*.12+")";ctx.lineWidth=.7;ctx.stroke()}
  }
 }
}
function particleLoop(){drawParticles();particleFrame=requestAnimationFrame(particleLoop)}
function initParticles(){
 particleCanvas=document.createElement("canvas");particleCanvas.id="particleCanvas";particleCanvas.setAttribute("aria-hidden","true");
 document.body.prepend(particleCanvas);particleCtx=particleCanvas.getContext("2d",{alpha:true});
 resizeParticles();window.addEventListener("resize",resizeParticles,{passive:true});
 if(!particleFrame)particleLoop();
 document.addEventListener("visibilitychange",()=>{if(document.hidden){cancelAnimationFrame(particleFrame);particleFrame=0}else if(!particleFrame)particleLoop()});
}
function attachPolishControls(){
 installExtraSettings();initParticles();applySettings();
 const soundToggle=$("#soundToggle");
 soundToggle.addEventListener("change",e=>{state.settings.sound=e.target.checked;persist();if(e.target.checked){playSound();toast("Interface sounds enabled")}});
 document.addEventListener("click",e=>{if(e.target.closest("button")&&!e.target.closest("#soundToggle"))playSound()},{capture:true});
 document.addEventListener("keydown",e=>{if(e.key==="/"&&!e.ctrlKey&&!e.metaKey&&!["INPUT","TEXTAREA"].includes(document.activeElement.tagName)){e.preventDefault();$("#searchInput").focus()}});
}
attachPolishControls();

/* Final control wiring: one sound-toggle handler and live particle density. */
const soundControl=$("#soundToggle");
if(soundControl){
 const cleanControl=soundControl.cloneNode(true);
 soundControl.replaceWith(cleanControl);
 cleanControl.addEventListener("change",e=>{
  state.settings.sound=e.target.checked;persist();
  if(e.target.checked){playSound();toast("Interface sounds enabled")}
  else toast("Interface sounds muted");
 });
}
$("#particleCount").addEventListener("input",e=>{
 state.settings.particleCount=Number(e.target.value);
 $("#particleCountValue").textContent=state.settings.particleCount;
 persist();seedParticles();drawParticles();
});
