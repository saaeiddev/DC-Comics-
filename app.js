const characters = [
{id:"batman",name:"BATMAN",alias:"THE DARK KNIGHT",realName:"Bruce Wayne",type:"hero",typeLabel:"HERO / DETECTIVE",number:"001",first:"Detective Comics #27 · 1939",base:"Gotham City",team:"Justice League / Bat-Family",summary:"A brilliant strategist, master detective and relentless protector of Gotham City. After witnessing his parents' murder as a child, Bruce Wayne devoted his life to making sure no one else would have to endure the same fear.",powers:["Peak human conditioning","Master detective","Martial arts","Stealth & tactics","Advanced technology"],uid:"b8678f8039454dfb836006f69ffdf03e",modelName:"Batman (Textured) (Rigged)",creator:"3D MODELS",license:"CC Attribution",modelUrl:"https://sketchfab.com/3d-models/batmantexturedrigged-b8678f8039454dfb836006f69ffdf03e",tris:"123.7K triangles",color:"#3c526a",ink:"#ffffff",symbol:"🦇",cardClass:"batman"},
{id:"superman",name:"SUPERMAN",alias:"THE MAN OF STEEL",realName:"Clark Kent / Kal-El",type:"hero",typeLabel:"HERO / KRYPTONIAN",number:"002",first:"Action Comics #1 · 1938",base:"Metropolis",team:"Justice League",summary:"Sent from the doomed planet Krypton and raised on Earth, Clark Kent chooses to use extraordinary abilities in service of hope, compassion and the people around him.",powers:["Super strength","Flight","Heat vision","Super speed","X-ray vision","Invulnerability"],uid:"ccad133a5a684003a059a01c89216780",modelName:"Superman — DC",creator:"Chechorams16",license:"CC Attribution",modelUrl:"https://sketchfab.com/3d-models/superman-dc-ccad133a5a684003a059a01c89216780",tris:"19.9K triangles",color:"#e33b32",ink:"#ffffff",symbol:"S",cardClass:"superman"},
{id:"wonder-woman",name:"WONDER WOMAN",alias:"PRINCESS OF THE AMAZONS",realName:"Diana of Themyscira",type:"hero",typeLabel:"HERO / AMAZON",number:"003",first:"All Star Comics #8 · 1941",base:"Themyscira / Washington, D.C.",team:"Justice League",summary:"An Amazon warrior and ambassador from Themyscira, Diana brings compassion and courage into a world that often mistakes strength for violence. Her mission is to build understanding as much as to win battles.",powers:["Superhuman strength","Combat mastery","Lasso of Truth","Divine resilience","Enhanced speed"],uid:"9c34bd5c4fd24dcd885362e41673da06",modelName:"Wonder Woman",creator:"kleberkts",license:"CC Attribution",modelUrl:"https://sketchfab.com/3d-models/wonder-woman-9c34bd5c4fd24dcd885362e41673da06",tris:"1.8M triangles · detailed face sculpt",color:"#d64a3b",ink:"#ffffff",symbol:"WW",cardClass:"wonder"},
{id:"flash",name:"THE FLASH",alias:"THE FASTEST MAN ALIVE",realName:"Barry Allen",type:"hero",typeLabel:"HERO / SPEEDSTER",number:"004",first:"Showcase #4 · 1956 (Barry Allen)",base:"Central City",team:"Justice League",summary:"A forensic scientist whose connection to the Speed Force gives him extraordinary speed. Barry Allen uses that gift to protect people, solve impossible problems and sometimes push the limits of time itself.",powers:["Super speed","Speed Force access","Phasing","Accelerated healing","Time travel"],uid:"86b814063019432e8f32afc5b91b5e58",modelName:"The Flash",creator:"Jacob Center",license:"CC Attribution",modelUrl:"https://sketchfab.com/3d-models/the-flash-86b814063019432e8f32afc5b91b5e58",tris:"524.2K triangles",color:"#ee3f35",ink:"#ffffff",symbol:"⚡",cardClass:"flash"},
{id:"joker",name:"THE JOKER",alias:"THE CLOWN PRINCE OF CRIME",realName:"Unknown / varies by continuity",type:"villain",typeLabel:"VILLAIN / CHAOS",number:"005",first:"Batman #1 · 1940",base:"Gotham City",team:"Independent",summary:"Batman's most infamous adversary is an agent of chaos whose shifting stories and unpredictable schemes challenge Gotham's greatest detective. His identity and origin are deliberately uncertain across many versions.",powers:["Criminal genius","Psychological manipulation","Unpredictability","Chemistry & gadgets","Master of deception"],uid:"ba3c1d6f2c8a4cbb89a414c4520e45a9",modelName:"Joker",creator:"SpatialNeglect",license:"CC Attribution-NonCommercial",modelUrl:"https://sketchfab.com/3d-models/joker-ba3c1d6f2c8a4cbb89a414c4520e45a9",tris:"43.2K triangles",color:"#7d4cb7",ink:"#ffffff",symbol:"J",cardClass:"joker"},
{id:"harley-quinn",name:"HARLEY QUINN",alias:"THE CLOWN PRINCESS OF CRIME",realName:"Harleen Quinzel",type:"antihero",typeLabel:"ANTI-HERO / WILDCARD",number:"006",first:"Batman: The Animated Series · 1992",base:"Gotham City / varies",team:"Suicide Squad / Gotham City Sirens",summary:"Once a psychiatrist, Harleen Quinzel became Harley Quinn after falling into the Joker's orbit. Across modern stories she has carved out her own identity: chaotic, unpredictable, fiercely independent and often surprisingly heroic.",powers:["Acrobatics","Close-quarters combat","Unpredictable tactics","Psychological insight","Improvised weapons"],uid:"417fa2575dda4eacbaee67631343c2b4",modelName:"Harley Quinn",creator:"creator234",license:"CC Attribution",modelUrl:"https://sketchfab.com/3d-models/harley-quinn-417fa2575dda4eacbaee67631343c2b4",tris:"64.5K triangles",color:"#e8455e",ink:"#ffffff",symbol:"HQ",cardClass:"harley"}
];
const grid=document.getElementById("characterGrid"),searchInput=document.getElementById("characterSearch"),emptyState=document.getElementById("emptyState"),modal=document.getElementById("characterModal"),modalViewer=document.getElementById("modalViewer");
let activeFilter="all",lastFocused=null;
function escapeHtml(value){return String(value).replace(/[&<>"']/g,function(char){return {"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#039;"}[char];});}
function renderCharacters(){
 const query=searchInput.value.trim().toLowerCase();
 const matches=characters.filter(function(c){const category=activeFilter==="all"||c.type===activeFilter;const searchable=[c.name,c.alias,c.realName,c.typeLabel,c.base].join(" ").toLowerCase();return category&&searchable.includes(query);});
 grid.innerHTML=matches.map(function(c){return '<button class="character-card" type="button" data-character="'+c.id+'" style="--card-color:'+c.color+';--card-ink:'+c.ink+'"><div class="card-topline"><span>DC ARCHIVE / '+c.number+'</span><span class="card-file">FILE '+c.number+'</span></div><span class="card-type">'+escapeHtml(c.typeLabel)+'</span><div class="card-art card-art-'+c.cardClass+'"><span class="card-symbol">'+c.symbol+'</span></div><div class="card-bottom"><div><div class="card-name">'+escapeHtml(c.name)+'</div><div class="card-alias">'+escapeHtml(c.alias)+'</div></div><span class="card-open">↗</span></div></button>';}).join("");
 emptyState.hidden=matches.length>0;grid.hidden=matches.length===0;
}
function openCharacter(id){
 const c=characters.find(function(item){return item.id===id;});if(!c)return;
 lastFocused=document.activeElement;
 document.getElementById("modalKicker").textContent="CHARACTER DOSSIER / EARTH-0";
 document.getElementById("modalNumber").textContent="FILE "+c.number;
 document.getElementById("modalCategory").textContent=c.typeLabel;
 document.getElementById("modalName").textContent=c.name;
 document.getElementById("modalAlias").textContent=c.alias;
 document.getElementById("modalSummary").textContent=c.summary;
 document.getElementById("modalRealName").textContent=c.realName;
 document.getElementById("modalFirst").textContent=c.first;
 document.getElementById("modalBase").textContent=c.base;
 document.getElementById("modalTeam").textContent=c.team;
 document.getElementById("modalPowers").innerHTML=c.powers.map(function(p){return '<span class="power-chip">'+escapeHtml(p)+'</span>';}).join("");
 document.getElementById("modelCredit").innerHTML='3D model: <strong>'+escapeHtml(c.modelName)+'</strong> by <strong>'+escapeHtml(c.creator)+'</strong> · '+escapeHtml(c.license)+' · '+escapeHtml(c.tris)+'. <a href="'+c.modelUrl+'" target="_blank" rel="noreferrer">View creator page</a>.';
 document.getElementById("modalSource").href=c.modelUrl;
 modalViewer.src="https://sketchfab.com/models/"+c.uid+"/embed?autostart=1&preload=1&ui_controls=1&ui_infos=1&ui_hint=0&ui_theme=dark&dnt=1";
 modal.classList.add("is-open");modal.setAttribute("aria-hidden","false");document.body.classList.add("modal-open");document.getElementById("modalClose").focus();
}
function closeModal(){if(!modal.classList.contains("is-open"))return;modal.classList.remove("is-open");modal.setAttribute("aria-hidden","true");document.body.classList.remove("modal-open");modalViewer.src="about:blank";if(lastFocused&&typeof lastFocused.focus==="function")lastFocused.focus();}
grid.addEventListener("click",function(event){const card=event.target.closest("[data-character]");if(card)openCharacter(card.dataset.character);});
searchInput.addEventListener("input",renderCharacters);
document.querySelectorAll(".filter-btn").forEach(function(button){button.addEventListener("click",function(){activeFilter=button.dataset.filter;document.querySelectorAll(".filter-btn").forEach(function(item){item.classList.toggle("active",item===button);});renderCharacters();});});
document.getElementById("modalClose").addEventListener("click",closeModal);modal.addEventListener("click",function(event){if(event.target===modal)closeModal();});document.addEventListener("keydown",function(event){if(event.key==="Escape")closeModal();});
document.getElementById("meetBatman").addEventListener("click",function(){openCharacter("batman");});
document.getElementById("menuToggle").addEventListener("click",function(){const nav=document.querySelector(".main-nav");const isOpen=nav.classList.toggle("nav-open");this.setAttribute("aria-expanded",String(isOpen));});
document.querySelectorAll(".main-nav a").forEach(function(link){link.addEventListener("click",function(){document.querySelector(".main-nav").classList.remove("nav-open");document.getElementById("menuToggle").setAttribute("aria-expanded","false");});});
renderCharacters();


const batmobileVariants = {
  batman2022: {
    uid:"53ee4c6aa8df4315993a99f0fddb35c9",
    edition:"THE BATMAN (2022)",
    alias:"THE BATMAN · 2022 EDITION",
    description:"A brutal, road-built muscle car with a menacing silhouette. This 3D model is based on the 2022 film interpretation of the Batmobile, with detailed geometry and separate materials.",
    triangles:"1.3M triangles",
    creator:"ImADefaultCube117",
    license:"CC Attribution",
    url:"https://sketchfab.com/3d-models/the-batman-2022-batmobile-53ee4c6aa8df4315993a99f0fddb35c9"
  },
  tumbler: {
    uid:"3543bd1c6e6e48c9b55fded42329516a",
    edition:"THE DARK KNIGHT TRILOGY",
    alias:"THE TUMBLER · ARMORED ASSAULT VEHICLE",
    description:"The imposing Tumbler from The Dark Knight trilogy: a heavily armored, tactical Batmobile with a compact, aggressive silhouette. This textured and rigged model is built with game-ready detail.",
    triangles:"202.5K triangles",
    creator:"Light.k",
    license:"CC Attribution",
    url:"https://sketchfab.com/3d-models/the-tumbler-textured-and-rigged-3543bd1c6e6e48c9b55fded42329516a"
  },
  batmobile1989: {
    uid:"ce3cdc1af30448019458beae1ca97eb6",
    edition:"BATMAN (1989) · CLASSIC BATMOBILE",
    alias:"THE CLASSIC BATMOBILE · 1989",
    description:"The classic, long-bodied Batmobile with its signature front turbine intake, sculpted fenders and sweeping rear fins — a close match to the reference vehicle. This detailed Sketchfab model is listed by its creator, Guxart3D.",
    triangles:"411.7K triangles",
    creator:"Guxart3D",
    license:"Sketchfab Store · creator terms apply",
    url:"https://sketchfab.com/3d-models/batmobile-1989-batman-ce3cdc1af30448019458beae1ca97eb6"
  }
};
const batmobileViewer=document.getElementById("batmobileViewer");
if(batmobileViewer){
  document.querySelectorAll(".vehicle-choice").forEach(function(button){
    button.addEventListener("click",function(){
      const variant=batmobileVariants[button.dataset.vehicle];
      if(!variant)return;
      document.querySelectorAll(".vehicle-choice").forEach(function(item){item.classList.toggle("active",item===button);});
      document.getElementById("vehicleEdition").textContent=variant.edition;
      document.getElementById("vehicleAlias").textContent=variant.alias;
      document.getElementById("vehicleDescription").textContent=variant.description;
      document.getElementById("vehicleTriangles").textContent=variant.triangles;
      document.getElementById("vehicleCreator").textContent=variant.creator;
      document.getElementById("vehicleCredit").innerHTML='3D model by <strong>'+escapeHtml(variant.creator)+'</strong> · '+escapeHtml(variant.license)+'. <a href="'+variant.url+'" target="_blank" rel="noreferrer">View original model ↗</a>';
      batmobileViewer.src="https://sketchfab.com/models/"+variant.uid+"/embed?autostart=1&preload=1&ui_controls=1&ui_infos=1&ui_hint=0&ui_theme=dark&dnt=1";
    });
  });
}
