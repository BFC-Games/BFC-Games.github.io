const GAMES = [
 {name:"Slope",category:"Arcade",emoji:"🟢",desc:"Race down a neon track and dodge every obstacle.",url:"https://bfc-games.github.io/Slope-Game/",tag:"Fan favorite",cover:"linear-gradient(135deg,#123b3c,#0d1726)"},
 {name:"SCP: Containment Breach",category:"Horror",emoji:"🧪",desc:"Explore a mysterious facility and try to survive.",url:"https://bfc-games.github.io/SCP-Containment-Breach-Web/",tag:"Spooky",cover:"linear-gradient(135deg,#39434b,#141923)"},
 {name:"Dead Valley",category:"Action",emoji:"🧟",desc:"Survive a zombie-filled open world.",url:"https://bfc-games.github.io/dead-valley/",tag:"Survival",cover:"linear-gradient(135deg,#38402b,#151a19)"},
  {name:"World's Hardest Game 2",category:"Puzzle",emoji:"🔴",desc:"Can you make it through the toughest levels?",url:"https://bfc-games.github.io/WorldsHardestGame2/",tag:"Challenge",cover:"linear-gradient(135deg,#582d32,#1a1721)"},
 {name:"Escape Road",category:"Racing",emoji:"🚔",desc:"Keep driving and escape the chase.",url:"https://bfc-games.github.io/Escaperoad/",tag:"Fast paced",cover:"linear-gradient(135deg,#34435c,#171a2b)"},
 {name:"Drive Mad",category:"Racing",emoji:"🚙",desc:"Balance your ride across wild obstacle courses.",url:"https://bfc-games.github.io/drive-mad/",tag:"Physics",cover:"linear-gradient(135deg,#4c3a24,#1c1a20)"},
 {name:"Thorns and Balloons",category:"Puzzle",emoji:"🎈",desc:"Pop balloons with clever shots and angles.",url:"https://bfc-games.github.io/thorns-and-balloons/",tag:"Casual",cover:"linear-gradient(135deg,#49305a,#1a1a2a)"},
 {name:"Crazy Cattle 3D",category:"Action",emoji:"🐑",desc:"Chaotic physics-based cattle mayhem.",url:"https://bfc-games.github.io/crazycattle3d/",tag:"Popular",cover:"linear-gradient(135deg,#435c3d,#17231d)"},
 {name:"Learn to Fly",category:"Arcade",emoji:"🐧",desc:"Build, launch, and fly farther every time.",url:"https://bfc-games.github.io/learn-to-fly/",tag:"Classic",cover:"linear-gradient(135deg,#365777,#172235)"},
 {name:"Top Speed Racing 3D",category:"Racing",emoji:"🏎️",desc:"Hit the road in a 3D driving playground.",url:"https://bfc-games.github.io/top-speed-racing-3d/",tag:"3D",cover:"linear-gradient(135deg,#4e3039,#1a1b2a)"},
 {name:"Sketchbook",category:"Puzzle",emoji:"✏️",desc:"Play around in a 3D physics playground.",url:"https://bfc-games.github.io/Sketchbook/",tag:"Creative",cover:"linear-gradient(135deg,#384d62,#1a1d2a)"},
 {name:"Slow Roads",category:"Racing",emoji:"🌄",desc:"Take a relaxing drive through endless scenery.",url:"https://bfc-games.github.io/Slowroads/",tag:"Relaxing",cover:"linear-gradient(135deg,#42616b,#1c2630)"},
 {name:"Stickman Hook",category:"Action",emoji:"🪝",desc:"Swing through levels with perfect timing.",url:"https://bfc-games.github.io/Stickman-Hook/",tag:"Skill",cover:"linear-gradient(135deg,#563b68,#1b1b2a)"},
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
 {name:"Masked Forces Unlimited",category:"Action",emoji:"🎯",desc:"Fast-paced first-person action.",url:"https://bfc-games.github.io/maskedforcesunlimited/",tag:"Shooter",cover:"linear-gradient(135deg,#43504d,#171d21)"},
 {name:"Drift Hunters",category:"Racing",emoji:"🏁",desc:"Tune your car and slide through the corners.",url:"https://bfc-games.github.io/Drift-Hunters/",tag:"Drifting",cover:"linear-gradient(135deg,#5a3442,#1b1924)"},
 {name:"Basketball Stars",category:"Sports",emoji:"🏀",desc:"Go head-to-head on the basketball court.",url:"https://htmlxm.github.io/h/basketball-stars/",tag:"External pick",external:true,cover:"linear-gradient(135deg,#70452a,#241a1a)"},
 {name:"BitLife",category:"Simulation",emoji:"🧬",desc:"A life simulation game where you shape a character’s story.",url:"https://empinedu25.github.io/g5/class-441/",tag:"Life sim",external:true},
 {name:"BlackJack",category:"Puzzle",emoji:"🃏",desc:"Test your luck and number sense at the table.",url:"https://funschoolmath.github.io/BlackJack/",tag:"Cards",external:true},
 {name:"PlayUFB",category:"Arcade",emoji:"🎲",desc:"Browse another collection of online games.",url:"https://playufb.com/",tag:"Game hub",external:true},
 {name:"Cluster Rush",category:"Action",emoji:"🚚",desc:"Leap between moving trucks and keep your balance.",url:"https://htmlxm.github.io/h8/cluster-rush/",tag:"Skill",external:true},
 {name:"Crossy Road",category:"Arcade",emoji:"🐔",desc:"Cross roads, rivers, and more without getting caught.",url:"https://lnahtml.github.io/a/crossy-road/",tag:"Classic",external:true},
 {name:"Drive Mad",category:"Racing",emoji:"🚙",desc:"Take on tricky driving levels in this alternate link.",url:"https://anonymousbirb5100.github.io/drive-mad/",tag:"Physics",external:true},
 {name:"Monster Tracks",category:"Racing",emoji:"🚙",desc:"Drive a monster truck over hills, ramps, and rough terrain.",url:"https://empinedu25.github.io/g72/class-414/",tag:"Monster truck",external:true},
 {name:"Polytrack",category:"Racing",emoji:"🏎️",desc:"Race through sleek low-poly tracks.",url:"https://polytrack-online.github.io/file/",tag:"Time trial",external:true},
 {name:"Retro Bowl",category:"Sports",emoji:"🏈",desc:"Build a team and lead them to football glory.",url:"https://funschoolmath.github.io/retrobowl/",tag:"Sports",external:true},
 {name:"Snake.io",category:"Arcade",emoji:"🐍",desc:"Grow your snake and outlast the competition.",url:"https://nintendoboi222.github.io/games/snake-io/",tag:"Multiplayer",external:true},
 {name:"SUPERHOT",category:"Action",emoji:"⏱️",desc:"A first-person action game where time moves when you move.",url:"https://empinedu25.github.io/g26/class-496/",tag:"Time-bending",external:true},
 {name:"Tag",category:"Action",emoji:"🏃",desc:"A quick game of chase and movement.",url:"https://abinbins.github.io/a3/tag/",tag:"Skill",external:true},
 {name:"Temple Run 2",category:"Action",emoji:"🏃‍♂️",desc:"Run, dodge, and collect your way through the temple.",url:"https://funschoolmath.github.io/TempleRun2/",tag:"Runner",external:true},
 {name:"Toss the Turtle",category:"Arcade",emoji:"🐢",desc:"Launch into a silly distance challenge.",url:"https://1kh0.github.io/projects/tosstheturtle/index.html",tag:"Classic",external:true},
 {name:"Zeepkist",category:"Racing",emoji:"🛞",desc:"Race downhill in wild soapbox courses.",url:"https://labgstore311.github.io/g22/class-351/",tag:"Soapbox racing",external:true}
];

/* BFC Games — stable arcade app */
const $ = (s, root=document) => root.querySelector(s);
const $$ = (s, root=document) => [...root.querySelectorAll(s)];
const read = (key, fallback) => { try { const v=JSON.parse(localStorage.getItem(key)); return v ?? fallback; } catch { return fallback; } };
const defaults = {theme:"dark",accent:"#a78bfa",sound:false,motion:false,particles:true,particleSpeed:.65,particleCount:72,particleColor:"#a78bfa",siteColor:"#090b12"};
const state = {
 view:"home", category:"All", query:"", sort:"popular", layout:"grid",
 favorites:new Set(Array.isArray(read("bfc-favorites",[]))?read("bfc-favorites",[]):[]),
 recent:Array.isArray(read("bfc-recent",[]))?read("bfc-recent",[]):[],
 settings:{...defaults,...(read("bfc-settings",{})||{})},
 profile:{username:"BFC Player",bio:"Ready to play.",avatar:"B",color:"#a78bfa",frame:"glow",...(read("bfc-profile",{})||{})}
};
const categories=[["Racing","⌁"],["Action","⚡"],["Sports","◉"],["Arcade","▣"],["Horror","☾"],["Puzzle","◇"],["Simulation","◎"]];
const featuredNames=["Slope","Drift Hunters","Crazy Cattle 3D"];
const bannedWords=["fuck","shit","bitch","asshole","bastard","dick","pussy","cunt","nigger","faggot","retard","whore","slut","motherfucker"];
let audioContext=null, particleCanvas=null, particleCtx=null, particles=[], particleRAF=0;
function persist(){
 try {
  localStorage.setItem("bfc-favorites",JSON.stringify([...state.favorites]));
  localStorage.setItem("bfc-recent",JSON.stringify(state.recent));
  localStorage.setItem("bfc-settings",JSON.stringify(state.settings));
  localStorage.setItem("bfc-profile",JSON.stringify(state.profile));
 } catch(e){ console.warn("Could not save preferences",e); }
}
function toast(message){
 const el=$("#toast"); if(!el)return;
 el.textContent=message;el.classList.add("show");
 clearTimeout(toast.timer);toast.timer=setTimeout(()=>el.classList.remove("show"),2400);
}
function playSound(kind="tap"){
 if(!state.settings.sound)return;
 try{
  const AC=window.AudioContext||window.webkitAudioContext;if(!AC)return;
  if(!audioContext)audioContext=new AC();
  const ctx=audioContext;
  const tone=()=>{
   const osc=ctx.createOscillator(),gain=ctx.createGain();
   const now=ctx.currentTime;
   osc.type="sine";osc.frequency.setValueAtTime(kind==="success"?760:kind==="open"?520:430,now);
   osc.frequency.exponentialRampToValueAtTime(kind==="success"?980:kind==="open"?680:350,now+.075);
   gain.gain.setValueAtTime(.0001,now);gain.gain.exponentialRampToValueAtTime(.085,now+.012);gain.gain.exponentialRampToValueAtTime(.0001,now+.17);
   osc.connect(gain);gain.connect(ctx.destination);osc.start(now);osc.stop(now+.14);
  };
  if(ctx.state==="suspended")ctx.resume().then(tone).catch(()=>{});else tone();
 }catch(err){console.warn("Audio unavailable",err);}
}
function applySettings(){
 const s=state.settings;
 document.body.classList.toggle("light-theme",s.theme==="light"||(s.theme==="system"&&window.matchMedia("(prefers-color-scheme: light)").matches));
 document.body.classList.toggle("reduce-motion",!!s.motion);
 document.documentElement.style.setProperty("--accent",s.accent);
 const hex=(s.accent||"#a78bfa").replace("#","");
 const rgb=hex.match(/.{2}/g)?.map(v=>parseInt(v,16)).join(",")||"167,139,250";
 document.documentElement.style.setProperty("--accent-rgb",rgb);
 document.body.style.backgroundColor=s.siteColor||defaults.siteColor;
 $$("[data-theme]").forEach(b=>b.classList.toggle("selected",b.dataset.theme===s.theme));
 $$("[data-accent]").forEach(b=>b.classList.toggle("selected",b.dataset.accent===s.accent));
 if($("#soundToggle"))$("#soundToggle").checked=!!s.sound;
 if($("#motionToggle"))$("#motionToggle").checked=!!s.motion;
 if($("#particleToggle"))$("#particleToggle").checked=!!s.particles;
 if($("#particleSpeed"))$("#particleSpeed").value=s.particleSpeed;
 if($("#particleCount"))$("#particleCount").value=s.particleCount;
 if($("#particleColor"))$("#particleColor").value=s.particleColor;
 if($("#siteColor"))$("#siteColor").value=s.siteColor;
 if($("#particleSpeedValue"))$("#particleSpeedValue").textContent=Number(s.particleSpeed).toFixed(2)+"×";
 if($("#particleCountValue"))$("#particleCountValue").textContent=s.particleCount;
 drawParticles();
}
function titleForView(){
 if(state.query)return "Search <span>results</span>";
 if(state.view==="favorites")return "Your <span>favorites</span>";
 if(state.view==="recent")return "Recently <span>played</span>";
 if(state.view==="trending")return "Trending <span>now</span>";
 if(state.view==="category")return "Explore <span>"+state.category+"</span>";
 return "Explore <span>all games</span>";
}
function getGames(){
 let list=[...GAMES];
 if(state.view==="favorites")list=list.filter(g=>state.favorites.has(g.url));
 if(state.view==="recent")list=state.recent.map(url=>GAMES.find(g=>g.url===url)).filter(Boolean);
 if(state.view==="trending")list=list.filter(g=>["Slope","Drift Hunters","Basketball Stars","Crazy Cattle 3D","Drive Mad","Retro Bowl","Polytrack"].includes(g.name));
 if(state.view==="category"&&state.category!=="All")list=list.filter(g=>g.category===state.category);
 if(state.query)list=list.filter(g=>(g.name+" "+g.category+" "+g.desc+" "+g.tag).toLowerCase().includes(state.query.toLowerCase()));
 if(state.sort==="az")list.sort((a,b)=>a.name.localeCompare(b.name));
 if(state.sort==="za")list.sort((a,b)=>b.name.localeCompare(a.name));
 return list;
}
function gameCard(g,i){
 const saved=state.favorites.has(g.url);
 return '<article class="game-card" style="animation-delay:'+Math.min(i%12,8)*25+'ms"><div class="game-art" style="--cover:'+(g.cover||"linear-gradient(135deg,#34445c,#171b2a)")+'"><span class="game-category">'+g.category.toUpperCase()+'</span><span class="game-emoji">'+g.emoji+'</span><button class="favorite-btn '+(saved?"saved":"")+'" data-favorite="'+encodeURIComponent(g.url)+'" aria-label="'+(saved?"Remove from":"Add to")+' favorites">'+(saved?"♥":"♡")+'</button></div><div class="game-details"><h3 title="'+g.name+'">'+g.name+'</h3><p>'+g.desc+'</p><div class="game-card-bottom"><span class="game-tag">'+(g.external?"↗ EXTERNAL":"✦ BFC LIBRARY")+' · '+g.tag+'</span><a class="play-link" href="'+g.url+'" target="_blank" rel="noopener noreferrer" data-play="'+encodeURIComponent(g.url)+'">PLAY ↗</a></div>'+(state.view==="recent"?'<button class="remove-recent-btn" data-remove-recent="'+encodeURIComponent(g.url)+'" type="button">Remove from recently played <span>×</span></button>':'')+'</div></article>';
}
function featuredCard(g){
 return '<a class="featured-card" href="'+g.url+'" target="_blank" rel="noopener noreferrer" data-play="'+encodeURIComponent(g.url)+'" style="--cover:'+(g.cover||"linear-gradient(135deg,#29234c,#111827)")+'"><span class="feature-art">'+g.emoji+'</span><div class="feature-info"><small>✦ FEATURED · '+g.category.toUpperCase()+'</small><strong>'+g.name+'</strong><span>'+g.desc+'</span></div><span class="feature-play">↗</span></a>';
}
function render(){
 const grid=$("#gameGrid");if(!grid)return;
 const all=GAMES.length;
 if($("#totalCount"))$("#totalCount").textContent=all;
 if($("#heroGameCount"))$("#heroGameCount").textContent=all+"+";
 if($("#featuredGrid"))$("#featuredGrid").innerHTML=featuredNames.map(n=>GAMES.find(g=>g.name===n)).filter(Boolean).map(featuredCard).join("");
 const games=getGames();
 grid.classList.toggle("list-mode",state.layout==="list");
 grid.innerHTML=games.map(gameCard).join("");
 $("#emptyState")?.classList.toggle("hidden",games.length>0);
 grid.classList.toggle("hidden",games.length===0);
 if($("#resultCount"))$("#resultCount").textContent=state.query?games.length+' results for “'+state.query+'”':games.length+" games in this collection";
 if($("#libraryTitle"))$("#libraryTitle").innerHTML=titleForView();
 if($("#libraryEyebrow"))$("#libraryEyebrow").textContent=state.view==="favorites"?"YOUR PERSONAL COLLECTION":state.view==="recent"?"PICK UP WHERE YOU LEFT OFF":state.view==="trending"?"WHAT PLAYERS ARE CLICKING":"THE FULL COLLECTION";
 if($("#breadcrumbCurrent"))$("#breadcrumbCurrent").textContent=state.view==="category"?state.category:({home:"Discover",all:"All games",trending:"Trending",favorites:"Favorites",recent:"Recently played"}[state.view]||"Discover");
 if($("#favoriteSettingCount"))$("#favoriteSettingCount").textContent=state.favorites.size+" games saved";
 if($("#clearRecentList"))$("#clearRecentList").classList.toggle("hidden",state.view!=="recent"||state.recent.length===0);
 $("#featuredSection")?.classList.toggle("hidden",state.view!=="home"||!!state.query||state.category!=="All");
 $("#hero")?.classList.toggle("hidden",state.view!=="home"||!!state.query);
 $$(".nav-item[data-view]").forEach(b=>b.classList.toggle("active",b.dataset.view===state.view));
 $$(".quick-chip").forEach(b=>b.classList.toggle("active",b.dataset.category===state.category));
 $$(".category-nav [data-category]").forEach(b=>b.classList.toggle("active",state.view==="category"&&b.dataset.category===state.category));
 $("#gridView")?.classList.toggle("active",state.layout==="grid");
 $("#listView")?.classList.toggle("active",state.layout==="list");
 updateProfileDisplay();
}
function setView(view){
 state.view=view;state.category="All";render();
 if(innerWidth<650)$("#sidebar")?.classList.remove("open");
 if(view!=="home")$("#librarySection")?.scrollIntoView({behavior:state.settings.motion?"auto":"smooth",block:"start"});
}
function setCategory(category){
 state.category=category;state.view=category==="All"?"all":"category";render();
 $("#librarySection")?.scrollIntoView({behavior:state.settings.motion?"auto":"smooth",block:"start"});
}
function openGame(url){
 const g=GAMES.find(x=>x.url===url);if(!g)return;
 state.recent=[url,...state.recent.filter(x=>x!==url)].slice(0,20);persist();
}
function removeRecent(url){state.recent=state.recent.filter(item=>item!==url);persist();render();toast("Removed from recently played");}
function toggleFavorite(url){
 if(state.favorites.has(url)){state.favorites.delete(url);toast("Removed from favorites");}
 else{state.favorites.add(url);toast("Added to favorites ♥");}
 persist();render();playSound("success");
}
function openModal(id){
 const modal=$(id);if(!modal)return;
 modal.classList.add("open");modal.setAttribute("aria-hidden","false");document.body.style.overflow="hidden";playSound("open");
}
function closeModal(id){
 const modal=$(id);if(!modal)return;
 modal.classList.remove("open");modal.setAttribute("aria-hidden","true");document.body.style.overflow="";playSound();
}
function randomGame(){
 const list=getGames().length?getGames():GAMES;
 const g=list[Math.floor(Math.random()*list.length)];
 if(!g)return toast("No games to pick from");
 toast("Today's pick: "+g.name);window.open(g.url,"_blank","noopener");
}
function updateProfileDisplay(){
 const p=state.profile;
 const avatar=$(".profile-mini .avatar");
 if(avatar){avatar.textContent=p.avatar||p.username.slice(0,1).toUpperCase();avatar.style.background=p.color||defaults.accent;}
 const name=$(".profile-mini strong");if(name)name.textContent=p.username;
 const status=$(".profile-mini small");if(status)status.textContent=p.bio||"Ready to play";
 if($("#profileNameDisplay"))$("#profileNameDisplay").textContent=p.username;
 if($("#profileBioDisplay"))$("#profileBioDisplay").textContent=p.bio||"No bio yet";
 if($("#profileAvatarPreview")){const el=$("#profileAvatarPreview");el.textContent=p.avatar||p.username.slice(0,1).toUpperCase();el.style.background=p.color||defaults.accent;el.dataset.frame=p.frame||"glow";}
}
function normalizeForFilter(value){
 return value.toLowerCase().normalize("NFKD").replace(/[\u0300-\u036f]/g,"").replace(/[@4]/g,"a").replace(/[3]/g,"e").replace(/[1!|]/g,"i").replace(/[0]/g,"o").replace(/[$5]/g,"s").replace(/[^a-z]/g,"");
}
function validUsername(name){
 const clean=name.trim().replace(/\s+/g," ");
 if(clean.length<3||clean.length>18)return "Use 3–18 characters.";
 if(!/^[a-zA-Z0-9 _.-]+$/.test(clean))return "Use letters, numbers, spaces, . _ or - only.";
 const normalized=normalizeForFilter(clean);
 if(bannedWords.some(word=>normalized.includes(normalizeForFilter(word))))return "That username isn't allowed. Try another one.";
 return "";
}
function saveProfile(){
 const name=$("#profileUsername").value.trim(),bio=$("#profileBio").value.trim();
 const error=validUsername(name);
 if(error){$("#profileError").textContent=error;$("#profileError").classList.add("visible");return;}
 if(bio.length>70){$("#profileError").textContent="Keep your bio under 70 characters.";$("#profileError").classList.add("visible");return;}
 state.profile={...state.profile,username:name,bio,avatar:$("#profileAvatar").value.trim().slice(0,2)||name.slice(0,1).toUpperCase(),color:$("#profileColor").value,frame:$("#profileFrame").value};
 persist();updateProfileDisplay();$("#profileError").classList.remove("visible");closeModal("#profileModal");toast("Profile saved on this device");playSound("success");
}
function setupProfile(){
 $("#profileUsername").value=state.profile.username;
 $("#profileBio").value=state.profile.bio;
 $("#profileAvatar").value=state.profile.avatar||"";
 $("#profileColor").value=state.profile.color||defaults.accent;
 $("#profileFrame").value=state.profile.frame||"glow";
 updateProfileDisplay();
}
function setupParticles(){
 if(particleCanvas)return;
 particleCanvas=document.createElement("canvas");particleCanvas.id="particleCanvas";particleCanvas.setAttribute("aria-hidden","true");
 document.body.prepend(particleCanvas);particleCtx=particleCanvas.getContext("2d",{alpha:true});
 resizeParticles();window.addEventListener("resize",resizeParticles,{passive:true});
 const loop=()=>{drawParticles();particleRAF=requestAnimationFrame(loop);};
 loop();
 document.addEventListener("visibilitychange",()=>{if(document.hidden){cancelAnimationFrame(particleRAF);particleRAF=0;}else if(!particleRAF){const loopAgain=()=>{drawParticles();particleRAF=requestAnimationFrame(loopAgain);};loopAgain();}});
}
function resizeParticles(){
 if(!particleCanvas||!particleCtx)return;
 const dpr=Math.min(devicePixelRatio||1,2);
 particleCanvas.width=Math.round(innerWidth*dpr);particleCanvas.height=Math.round(innerHeight*dpr);
 particleCanvas.style.width=innerWidth+"px";particleCanvas.style.height=innerHeight+"px";
 particleCtx.setTransform(dpr,0,0,dpr,0,0);seedParticles();
}
function seedParticles(){
 if(!particleCtx)return;
 particles=Array.from({length:Math.max(0,Math.min(180,Number(state.settings.particleCount)||72))},()=>({x:Math.random()*innerWidth,y:Math.random()*innerHeight,vx:(Math.random()-.5)*.65,vy:(Math.random()-.5)*.65,r:.7+Math.random()*1.4}));
}
function drawParticles(){
 if(!particleCtx)return;
 const ctx=particleCtx,w=innerWidth,h=innerHeight;ctx.clearRect(0,0,w,h);
 if(!state.settings.particles)return;
 const color=state.settings.particleColor||state.settings.accent;
 const rgb=color.replace("#","").match(/.{2}/g)?.map(v=>parseInt(v,16)).join(",")||"167,139,250";
 const speed=Number(state.settings.particleSpeed)||0;
 for(let i=0;i<particles.length;i++){
  const p=particles[i];p.x+=p.vx*speed;p.y+=p.vy*speed;
  if(p.x<0)p.x=w;if(p.x>w)p.x=0;if(p.y<0)p.y=h;if(p.y>h)p.y=0;
  ctx.beginPath();ctx.arc(p.x,p.y,p.r,0,Math.PI*2);ctx.fillStyle="rgba("+rgb+",.75)";ctx.fill();
  for(let j=i+1;j<particles.length;j++){const q=particles[j],d=Math.hypot(p.x-q.x,p.y-q.y);if(d<105){ctx.beginPath();ctx.moveTo(p.x,p.y);ctx.lineTo(q.x,q.y);ctx.strokeStyle="rgba("+rgb+","+(1-d/105)*.13+")";ctx.lineWidth=.7;ctx.stroke();}}
 }
}
function installSettingsControls(){
 const groups=$$("#settingsModal .setting-group");
 if(!groups.length||$("#particleSettings"))return;
 const group=document.createElement("div");group.className="setting-group";group.id="particleSettings";
 group.innerHTML='<h3>Particles & colors</h3><div class="particle-toggle"><strong>Animated background particles</strong><label class="switch"><input type="checkbox" id="particleToggle"><span></span></label></div><div class="particle-settings"><div class="particle-control"><label for="particleSpeed">Particle speed</label><output id="particleSpeedValue">0.65×</output><input id="particleSpeed" type="range" min="0" max="2" step=".05"></div><div class="particle-control"><label for="particleCount">Particle amount</label><output id="particleCountValue">72</output><input id="particleCount" type="range" min="20" max="160" step="4"></div><label class="color-control"><span>Particle color</span><input type="color" id="particleColor"></label><label class="color-control"><span>Site background</span><input type="color" id="siteColor"></label></div>';
 groups[0].after(group);
 const soundRow=$("#soundToggle")?.closest(".setting-row");
 if(soundRow&&!$("#testSound")){const b=document.createElement("button");b.id="testSound";b.className="subtle-btn";b.textContent="Test sound";soundRow.append(b);}
 $("#particleToggle").addEventListener("change",e=>{state.settings.particles=e.target.checked;persist();drawParticles();});
 $("#particleSpeed").addEventListener("input",e=>{state.settings.particleSpeed=Number(e.target.value);$("#particleSpeedValue").textContent=state.settings.particleSpeed.toFixed(2)+"×";persist();});
 $("#particleCount").addEventListener("input",e=>{state.settings.particleCount=Number(e.target.value);$("#particleCountValue").textContent=state.settings.particleCount;persist();seedParticles();});
 $("#particleColor").addEventListener("input",e=>{state.settings.particleColor=e.target.value;persist();drawParticles();});
 $("#siteColor").addEventListener("input",e=>{state.settings.siteColor=e.target.value;persist();applySettings();});
 $("#testSound")?.addEventListener("click",()=>{if(!state.settings.sound){toast("Turn on interface sounds first");return;}playSound("success");toast("Sound test played");});
 const library=groups[groups.length-1];
 if(library&&!$("#clearRecent")){const row=document.createElement("div");row.className="setting-row";row.innerHTML='<div><strong>Recently played</strong><small>Clear your play history.</small></div><button class="subtle-btn" id="clearRecent">Clear history</button>';library.append(row);}
 $("#clearRecent")?.addEventListener("click",()=>{state.recent=[];persist();render();toast("Play history cleared");});
 $("#aboutBlankCloak")?.addEventListener("click",()=>{
  const win=window.open("about:blank","_blank");
  if(!win){toast("Allow pop-ups to use about:blank Cloak");return;}
  win.document.title="BFC Games";
  win.document.body.style.margin="0";
  win.document.body.style.height="100vh";
  win.document.body.style.overflow="hidden";
  const frame=win.document.createElement("iframe");
  frame.title="BFC Games";
  frame.src="https://bfc-games.github.io";
  frame.style.cssText="display:block;border:0;width:100%;height:100%;margin:0";
  win.document.body.appendChild(frame);
  toast("about:blank Cloak opened");
 });
}
function init(){
 /* Create category buttons before first render. */
 categories.forEach(([name,icon])=>{const b=document.createElement("button");b.className="nav-item";b.dataset.category=name;b.innerHTML='<span class="nav-icon">'+icon+'</span> '+name;b.addEventListener("click",()=>setCategory(name));$("#categoryNav")?.append(b);});
 installSettingsControls();setupParticles();applySettings();setupProfile();
 /* Repair older localStorage values safely and render the grid immediately. */
 persist();render();
 $$(".nav-item[data-view]").forEach(b=>b.addEventListener("click",()=>setView(b.dataset.view)));
 $$(".quick-chip").forEach(b=>b.addEventListener("click",()=>setCategory(b.dataset.category)));
 document.addEventListener("click",e=>{
  const remove=e.target.closest("[data-remove-recent]");if(remove){e.preventDefault();e.stopPropagation();removeRecent(decodeURIComponent(remove.dataset.removeRecent));return;}
  const fav=e.target.closest("[data-favorite]");if(fav){e.preventDefault();e.stopPropagation();toggleFavorite(decodeURIComponent(fav.dataset.favorite));return;}
  const play=e.target.closest("[data-play]");if(play)openGame(decodeURIComponent(play.dataset.play));
  const view=e.target.closest("[data-view]:not(.nav-item)");if(view)setView(view.dataset.view);
  if(e.target.closest("button")&&!e.target.closest("#soundToggle"))playSound();
 });
 $("#searchInput")?.addEventListener("input",e=>{state.query=e.target.value;render();if(state.query)$("#librarySection")?.scrollIntoView({behavior:"smooth",block:"start"});});
 $("#sortSelect")?.addEventListener("change",e=>{state.sort=e.target.value;render();});
 $("#gridView")?.addEventListener("click",()=>{state.layout="grid";render();});
 $("#listView")?.addEventListener("click",()=>{state.layout="list";render();});
 $("#exploreBtn")?.addEventListener("click",()=>{$("#librarySection")?.scrollIntoView({behavior:"smooth"});$("#searchInput")?.focus();});
 $("#randomBtn")?.addEventListener("click",randomGame);$("#surpriseBtn")?.addEventListener("click",randomGame);
 $("#settingsBtn")?.addEventListener("click",()=>openModal("#settingsModal"));$("#topSettings")?.addEventListener("click",()=>openModal("#settingsModal"));
 $("#closeSettings")?.addEventListener("click",()=>closeModal("#settingsModal"));
 $("#settingsModal")?.addEventListener("click",e=>{if(e.target.id==="settingsModal")closeModal("#settingsModal");});
 $("#profileOpen")?.addEventListener("click",()=>{setupProfile();openModal("#profileModal");});
 $("#profileEdit")?.addEventListener("click",()=>{setupProfile();openModal("#profileModal");});
 $("#closeProfile")?.addEventListener("click",()=>closeModal("#profileModal"));
 $("#profileModal")?.addEventListener("click",e=>{if(e.target.id==="profileModal")closeModal("#profileModal");});
 $("#saveProfile")?.addEventListener("click",saveProfile);
 $("#profileUsername")?.addEventListener("input",()=>$("#profileError")?.classList.remove("visible"));
 $("#soundToggle")?.addEventListener("change",e=>{state.settings.sound=e.target.checked;persist();if(e.target.checked){playSound("success");toast("Interface sounds enabled");}else toast("Interface sounds muted");});
 $("#motionToggle")?.addEventListener("change",e=>{state.settings.motion=e.target.checked;persist();applySettings();});
 $$("[data-theme]").forEach(b=>b.addEventListener("click",()=>{state.settings.theme=b.dataset.theme;persist();applySettings();}));
 $$("[data-accent]").forEach(b=>b.addEventListener("click",()=>{state.settings.accent=b.dataset.accent;state.settings.particleColor=b.dataset.accent;persist();applySettings();}));
 $("#clearFavorites")?.addEventListener("click",()=>{state.favorites.clear();persist();render();toast("Favorites cleared");});
 $("#clearRecentList")?.addEventListener("click",()=>{state.recent=[];persist();render();toast("Recently played cleared");});
 $("#clearFilters")?.addEventListener("click",()=>{state.query="";$("#searchInput").value="";state.category="All";setView("all");});
 $("#mobileMenu")?.addEventListener("click",()=>$("#sidebar")?.classList.toggle("open"));
 document.addEventListener("keydown",e=>{
  if((e.metaKey||e.ctrlKey)&&e.key.toLowerCase()==="k"){e.preventDefault();$("#searchInput")?.focus();}
  if(e.key==="/"&&!e.ctrlKey&&!e.metaKey&&!["INPUT","TEXTAREA"].includes(document.activeElement.tagName)){e.preventDefault();$("#searchInput")?.focus();}
  if(e.key==="Escape"){closeModal("#settingsModal");closeModal("#profileModal");}
 });
 window.addEventListener("storage",e=>{if(e.key==="bfc-profile"){state.profile={...state.profile,...read("bfc-profile",{})};updateProfileDisplay();}});
}
if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",init,{once:true});else init();

/* Features: game discovery, live search, category filters, featured picks, trending,
   favorites, recently played, random pick, sort A-Z/Z-A, grid/list layouts,
   responsive sidebar, mobile menu, keyboard search shortcut, settings modal,
   light/dark/system themes, accent presets, custom page color, particle toggle,
   particle speed/count/color controls, animated linked particles, reduce motion,
   interface sound effects, sound test, saved preferences, profile username,
   profanity screening, profile bio, avatar initials/custom avatar, avatar color,
   avatar frame style, persistent profile, clear favorites, remove individual recent games, clear recent history,
   empty-state recovery, toast alerts, game count, category counts, smooth scroll,
   external-link safety, responsive card animations, focus-visible controls,
   search result count, local profile sync, accessible modal labels, random game
   from filtered results, theme preference detection, saved favorites per browser. */
