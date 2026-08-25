const root = document.documentElement;
const toggle = document.getElementById("themeToggle");
const icon = document.getElementById("themeIcon");
const menuBtn = document.getElementById("menuBtn");
const navLinks = document.querySelector(".nav-links");

const saved = localStorage.getItem("seya-theme");
if (saved) root.setAttribute("data-theme", saved);
updateIcon();

function updateIcon() {
  icon.textContent = root.getAttribute("data-theme") === "dark" ? "☀" : "☾";
}

toggle.addEventListener("click", () => {
  const dark = root.getAttribute("data-theme") === "dark";
  root.setAttribute("data-theme", dark ? "light" : "dark");
  localStorage.setItem("seya-theme", dark ? "light" : "dark");
  updateIcon();
});

menuBtn.addEventListener("click", () => {
  navLinks.classList.toggle("open");
});

document.querySelectorAll(".nav-links a").forEach(link => {
  link.addEventListener("click", () => navLinks.classList.remove("open"));
});

document.getElementById("year").textContent = new Date().getFullYear();

/* Presentation loader + one-section navigation */
const loader=document.getElementById("loader"), progress=document.getElementById("loaderProgress");
const scroller=document.querySelector("main"), slides=[...document.querySelectorAll(".snap-section")];
const dots=document.getElementById("slideDots"), current=document.getElementById("slideCurrent"), total=document.getElementById("slideTotal");
if(loader&&progress){const start=performance.now(),duration=3200;function load(now){const p=Math.min((now-start)/duration,1);progress.style.width=(p*100)+"%";if(p<1)requestAnimationFrame(load)}requestAnimationFrame(load);setTimeout(()=>loader.classList.add("done"),duration)}
if(scroller&&slides.length&&dots){total.textContent=String(slides.length).padStart(2,"0");slides.forEach((s,i)=>{const d=document.createElement("button");d.className="slide-dot";d.title=s.dataset.slide;d.setAttribute("aria-label","Go to "+s.dataset.slide);d.onclick=()=>s.scrollIntoView({behavior:"smooth"});dots.appendChild(d)});const ds=[...dots.children];new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting&&e.intersectionRatio>.55){const i=slides.indexOf(e.target);current.textContent=String(i+1).padStart(2,"0");ds.forEach((d,j)=>d.classList.toggle("active",i===j))}}),{root:scroller,threshold:.55}).observe(slides[0]);slides.slice(1).forEach(s=>new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting&&e.intersectionRatio>.55){const i=slides.indexOf(e.target);current.textContent=String(i+1).padStart(2,"0");ds.forEach((d,j)=>d.classList.toggle("active",i===j))}}),{root:scroller,threshold:.55}).observe(s));ds[0].classList.add("active");let locked=false;scroller.addEventListener("wheel",e=>{if(Math.abs(e.deltaY)<8||locked)return;e.preventDefault();locked=true;let tops=slides.map(s=>Math.abs(s.getBoundingClientRect().top-scroller.getBoundingClientRect().top));let i=tops.indexOf(Math.min(...tops));i=e.deltaY>0?Math.min(slides.length-1,i+1):Math.max(0,i-1);slides[i].scrollIntoView({behavior:"smooth"});setTimeout(()=>locked=false,750)},{passive:false})}
