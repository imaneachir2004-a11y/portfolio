"use strict";
const toggle=document.querySelector(".mobile-toggle");
const menu=document.querySelector("#nav-links");
function closeMenu(){menu.classList.remove("open");toggle.setAttribute("aria-expanded","false");toggle.setAttribute("aria-label","Ouvrir le menu")}
toggle.addEventListener("click",()=>{const opened=menu.classList.toggle("open");toggle.setAttribute("aria-expanded",String(opened));toggle.setAttribute("aria-label",opened?"Fermer le menu":"Ouvrir le menu")});
menu.querySelectorAll("a").forEach(a=>a.addEventListener("click",closeMenu));
document.addEventListener("keydown",e=>{if(e.key==="Escape"&&menu.classList.contains("open")){closeMenu();toggle.focus()}});
const filters=[...document.querySelectorAll(".filter")],projects=[...document.querySelectorAll(".project")];
filters.forEach(filter=>filter.addEventListener("click",()=>{const category=filter.dataset.filter;filters.forEach(b=>{const selected=b===filter;b.classList.toggle("active",selected);b.setAttribute("aria-pressed",String(selected))});let count=0;projects.forEach(card=>{const show=category==="all"||card.dataset.categories.split(" ").includes(category);card.hidden=!show;if(show)count++;});document.querySelector("#project-count").textContent=count+" projet"+(count===1?"":"s")+" affiché"+(count===1?"":"s")}));
const copyButton=document.querySelector("#copy-email");
copyButton.addEventListener("click",async()=>{const status=document.querySelector("#copy-status");try{await navigator.clipboard.writeText("imaneachir2004@gmail.com");copyButton.textContent="Copié";status.textContent="Adresse e-mail copiée."}catch{copyButton.textContent="Réessayer";status.textContent="Impossible de copier automatiquement. Vous pouvez sélectionner l'adresse e-mail."}setTimeout(()=>{copyButton.textContent="Copier"},2300)});
if("IntersectionObserver"in window){const anchors=[...menu.querySelectorAll("a")];const observer=new IntersectionObserver(entries=>{for(const entry of entries){if(entry.isIntersecting){anchors.forEach(a=>{if(a.hash==="#"+entry.target.id)a.setAttribute("aria-current","location");else a.removeAttribute("aria-current")})}}},{rootMargin:"-20% 0px -60% 0px"});anchors.forEach(a=>{const section=document.querySelector(a.hash);if(section)observer.observe(section)})}
