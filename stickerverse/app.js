const stickers=[
{id:1,name:"Good morning!",emoji:"🌞",cat:"Cute cats",tag:"sunshine"},
{id:2,name:"Sending hugs",emoji:"🐱",cat:"Cute cats",tag:"love"},
{id:3,name:"No thoughts, just vibes",emoji:"😽",cat:"Mood",tag:"chill"},
{id:4,name:"I’m baby",emoji:"🥺",cat:"Cute cats",tag:"please"},
{id:5,name:"LOL stoppp",emoji:"😂",cat:"Reactions",tag:"laugh"},
{id:6,name:"Main character",emoji:"💅",cat:"Mood",tag:"slay"},
{id:7,name:"You got this!",emoji:"🐾",cat:"Motivation",tag:"support"},
{id:8,name:"Tiny panic",emoji:"🙀",cat:"Reactions",tag:"shock"},
{id:9,name:"Love you meow",emoji:"😻",cat:"Cute cats",tag:"heart"},
{id:10,name:"Not today",emoji:"😾",cat:"Mood",tag:"nope"},
{id:11,name:"Big yawn",emoji:"🥱",cat:"Reactions",tag:"sleep"},
{id:12,name:"Party mode",emoji:"🥳",cat:"Mood",tag:"celebrate"},
{id:13,name:"Pretty please",emoji:"🐈",cat:"Cute cats",tag:"cute"},
{id:14,name:"Sending good luck",emoji:"🍀",cat:"Motivation",tag:"luck"},
{id:15,name:"Oopsie",emoji:"🤭",cat:"Reactions",tag:"oops"},
{id:16,name:"Bestie energy",emoji:"💖",cat:"Mood",tag:"bestie"}
];
const cats=["For you","Cute cats","Mood","Reactions","Motivation","♥ Saved"];
let active="For you", query="", saved=JSON.parse(localStorage.getItem("sv-saved")||"[]");
const grid=document.querySelector("#grid"), catNav=document.querySelector("#categories"), search=document.querySelector("#search");
function renderCats(){catNav.innerHTML=cats.map(c=>'<button class="chip '+(active===c?'active':'')+'" data-cat="'+c+'">'+c+'</button>').join("");}
function render(){let list=stickers.filter(s=>(active==="For you"||active==="♥ Saved"?(active==="♥ Saved"?saved.includes(s.id):true):s.cat===active)&&(!query||(s.name+" "+s.cat+" "+s.tag).toLowerCase().includes(query.toLowerCase())));grid.innerHTML=list.length?list.map(s=>'<article class="sticker-card"><button class="heart '+(saved.includes(s.id)?'on':'')+'" data-save="'+s.id+'" aria-label="Save sticker">'+(saved.includes(s.id)?"♥":"♡")+'</button><div class="art" data-sticker="'+s.id+'"><span class="emoji">'+s.emoji+'</span></div><p class="name">'+s.name+'</p><p class="meta">'+s.cat+'</p></article>').join(""):'<div class="empty"><b>No stickers found 🐾</b>Try another mood or category.</div>';document.querySelector("#sectionTitle").textContent=active;document.querySelector("#count").textContent=list.length+" stickers";}
function toast(msg){let t=document.querySelector("#toast");t.textContent=msg;t.classList.add("show");clearTimeout(window.toastTimer);window.toastTimer=setTimeout(()=>t.classList.remove("show"),1900)}
function svgFor(s){let colors=["#fff0e7","#f2efff","#fff0f4","#eef7f1"];let bg=colors[s.id%4];return '<svg xmlns="http://www.w3.org/2000/svg" width="512" height="512" viewBox="0 0 512 512"><rect width="512" height="512" rx="90" fill="'+bg+'"/><text x="256" y="315" text-anchor="middle" font-size="245">'+s.emoji+'</text><text x="256" y="430" text-anchor="middle" font-family="Arial" font-size="25" fill="#7c6b78">StickerVerse</text></svg>'}
async function useSticker(id){let s=stickers.find(x=>x.id===id);let blob=new Blob([svgFor(s)],{type:"image/svg+xml"});let file=new File([blob],s.name.toLowerCase().replace(/[^a-z0-9]+/g,"-")+".svg",{type:"image/svg+xml"});if(navigator.share&&navigator.canShare?.({files:[file]})){try{await navigator.share({files:[file],title:s.name});return}catch(e){if(e.name==="AbortError")return}}let url=URL.createObjectURL(blob),a=document.createElement("a");a.href=url;a.download=file.name;a.click();URL.revokeObjectURL(url);toast("Sticker saved ✨")}
catNav.addEventListener("click",e=>{let b=e.target.closest("[data-cat]");if(!b)return;active=b.dataset.cat;renderCats();render()});
grid.addEventListener("click",e=>{let h=e.target.closest("[data-save]");if(h){let id=Number(h.dataset.save);saved=saved.includes(id)?saved.filter(x=>x!==id):[...saved,id];localStorage.setItem("sv-saved",JSON.stringify(saved));render();toast(saved.includes(id)?"Added to saved ♥":"Removed from saved");return}let a=e.target.closest("[data-sticker]");if(a)useSticker(Number(a.dataset.sticker))});
search.addEventListener("input",()=>{query=search.value;render()});
document.addEventListener("keydown",e=>{if((e.metaKey||e.ctrlKey)&&e.key.toLowerCase()==="k"){e.preventDefault();search.focus()}});
renderCats();render();
if("serviceWorker" in navigator)window.addEventListener("load",()=>navigator.serviceWorker.register("./sw.js").catch(()=>{}));
let deferredPrompt;window.addEventListener("beforeinstallprompt",e=>{e.preventDefault();deferredPrompt=e;let b=document.querySelector("#installBtn");b.classList.remove("hidden");b.onclick=async()=>{deferredPrompt.prompt();await deferredPrompt.userChoice;deferredPrompt=null;b.classList.add("hidden")}});
