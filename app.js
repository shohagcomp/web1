import { initializeApp } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-app.js";
import { getFirestore, collection, getDocs, doc, getDoc } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-firestore.js";
import { firebaseConfig } from "./firebase-config.js";
const defaults={
 services:[
  {icon:"▣",bn:"ফটোকপি",en:"Photocopy",descBn:"সাদা-কালো ও কালার ফটোকপি।",descEn:"Black & white and colour photocopy."},
  {icon:"▤",bn:"প্রিন্টিং",en:"Printing",descBn:"ডকুমেন্ট, ছবি ও প্রয়োজনীয় কাগজ প্রিন্ট।",descEn:"Document, photo and everyday printing."},
  {icon:"▧",bn:"অনলাইন সেবা",en:"Online Services",descBn:"অনলাইন আবেদন, ফর্ম পূরণ ও CV তৈরি।",descEn:"Online applications, form fill-up and CV."},
  {icon:"▣",bn:"স্ক্যান ও লেমিনেশন",en:"Scan & Lamination",descBn:"ডকুমেন্ট স্ক্যান ও লেমিনেশন সেবা।",descEn:"Document scanning and lamination."},
  {icon:"⌨",bn:"কম্পিউটার কম্পোজ",en:"Computer Compose",descBn:"বাংলা ও ইংরেজি টাইপিং এবং ডকুমেন্ট তৈরি।",descEn:"Bangla and English typing and document setup."},
  {icon:"▥",bn:"পাসপোর্ট ছবি",en:"Passport Photo",descBn:"পাসপোর্ট সাইজ ছবি ও ফটো প্রিন্ট।",descEn:"Passport-size photos and photo printing."}
 ],
 products:[
  {icon:"⌨",bn:"কম্পিউটার এক্সেসরিজ",en:"Computer Accessories",descBn:"কিবোর্ড, মাউস, পেনড্রাইভ ও অন্যান্য।",descEn:"Keyboard, mouse, pen drives and more."},
  {icon:"▤",bn:"প্রিন্টার ও টোনার",en:"Printers & Toner",descBn:"প্রিন্টার, কালি, টোনার ও আনুষঙ্গিক পণ্য।",descEn:"Printers, ink, toner and supplies."},
  {icon:"✎",bn:"খাতা ও স্টেশনারি",en:"Notebooks & Stationery",descBn:"খাতা, কলম, পেন্সিল ও শিক্ষা উপকরণ।",descEn:"Notebooks, pens, pencils and school supplies."}
 ],
 gallery:[
  "https://images.unsplash.com/photo-1587829741301-dc798b83add3?auto=format&fit=crop&w=900&q=80",
  "https://images.unsplash.com/photo-1612815154858-60aa4c59eaa6?auto=format&fit=crop&w=900&q=80",
  "https://images.unsplash.com/photo-1455390582262-044cdead277a?auto=format&fit=crop&w=900&q=80",
  "https://images.unsplash.com/photo-1507842217343-583bb7270b66?auto=format&fit=crop&w=900&q=80"
 ],
 settings:{phone:"",addressBn:"",addressEn:"",facebook:"",heroImages:[
   "https://images.unsplash.com/photo-1587829741301-dc798b83add3?auto=format&fit=crop&w=1200&q=85",
   "https://images.unsplash.com/photo-1612815154858-60aa4c59eaa6?auto=format&fit=crop&w=1200&q=85",
   "https://images.unsplash.com/photo-1512820790803-83ca734da794?auto=format&fit=crop&w=1200&q=85",
   "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=1200&q=85"
 ]}
};
let lang=localStorage.getItem("sc-lang")||"bn", heroIndex=0, heroTimer;
const $=id=>document.getElementById(id);
function applyLang(){document.documentElement.lang=lang;document.querySelectorAll("[data-bn]").forEach(el=>el.textContent=el.dataset[lang]);$("langBtn").textContent=lang==="bn"?"EN":"বাংলা";$("addressText").textContent=lang==="bn"?(window.shopSettings?.addressBn||"আপনার দোকানের ঠিকানা যোগ করুন"):(window.shopSettings?.addressEn||"Add your shop address");}
function card(item,product=false){let title=lang==="bn"?item.bn:item.en,desc=lang==="bn"?item.descBn:item.descEn;return `<article class="info-card"><div class="card-icon">${item.icon||"✦"}</div><h3>${escapeHtml(title||"")}</h3><p>${escapeHtml(desc||"")}</p></article>`}
function escapeHtml(s){return String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));}
function render(data){window.shopSettings=data.settings||defaults.settings;$("serviceGrid").innerHTML=(data.services||defaults.services).map(x=>card(x)).join("");$("productGrid").innerHTML=(data.products||defaults.products).map(x=>card(x,true)).join("");let imgs=data.gallery?.length?data.gallery:defaults.gallery;$("galleryGrid").innerHTML=imgs.map(src=>`<img loading="lazy" src="${escapeHtml(src)}" alt="Shohag Computer gallery">`).join("");$("phoneText").textContent=window.shopSettings.phone||"আপনার ফোন নম্বর যোগ করুন";$("phoneLink").href=window.shopSettings.phone?"tel:"+window.shopSettings.phone.replace(/\s/g,""):"#";$("addressText").textContent=lang==="bn"?(window.shopSettings.addressBn||"আপনার দোকানের ঠিকানা যোগ করুন"):(window.shopSettings.addressEn||"Add your shop address");$("facebookText").textContent=window.shopSettings.facebook?"Visit our Facebook Page":"Facebook Page";$("facebookLink").href=window.shopSettings.facebook||"#";startHero(window.shopSettings.heroImages||defaults.settings.heroImages);applyLang();}
function startHero(images){let list=images?.length?images:defaults.settings.heroImages;$("heroDots").innerHTML=list.map((_,i)=>`<button aria-label="Slide ${i+1}" class="${i===0?"active":""}"></button>`).join("");const show=i=>{heroIndex=i;const bg=$("heroBg");if(bg){bg.style.backgroundImage=`url("${list[i]}")`;bg.setAttribute("aria-label",`Welcome background ${i+1}`);}const photo=$("heroPhoto");if(photo)photo.src=list[i];$("heroDots").querySelectorAll("button").forEach((b,j)=>b.classList.toggle("active",j===i));};$("heroDots").querySelectorAll("button").forEach((b,i)=>b.onclick=()=>{show(i);clearInterval(heroTimer);heroTimer=setInterval(()=>show((heroIndex+1)%list.length),4500)});show(0);clearInterval(heroTimer);heroTimer=setInterval(()=>show((heroIndex+1)%list.length),4500);}
async function load(){try{if(firebaseConfig.apiKey.startsWith("YOUR_"))throw new Error("Firebase config not set");let app=initializeApp(firebaseConfig),db=getFirestore(app);let [s,p,g,st]=await Promise.all(["services","products","gallery","settings"].map(c=>getDocs(collection(db,c))));let settings=st.docs.find(d=>d.id==="main")?.data()||defaults.settings;render({services:s.empty?defaults.services:s.docs.map(d=>d.data()),products:p.empty?defaults.products:p.docs.map(d=>d.data()),gallery:g.empty?defaults.gallery:g.docs.map(d=>d.data().url),settings});}catch(e){console.info("Showing demo content. Configure Firebase to load live shop data.",e.message);render(defaults);}}
$("langBtn").onclick=()=>{lang=lang==="bn"?"en":"bn";localStorage.setItem("sc-lang",lang);applyLang();load();};$("menuBtn").onclick=()=>document.querySelector("nav").classList.toggle("open");$("year").textContent=new Date().getFullYear();load();
