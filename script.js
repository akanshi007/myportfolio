function scrollToSection(id){
document.getElementById(id).scrollIntoView({behavior:"smooth"});
}

/* typing */
const words=["Web Developer","Problem Solver","Tech Enthusiast"];
let i=0,j=0,del=false;

function type(){
let w=words[i];
if(!del){
document.getElementById("typing").innerText=w.substring(0,j++);
if(j===w.length)del=true;
}else{
document.getElementById("typing").innerText=w.substring(0,j--);
if(j===0){del=false;i=(i+1)%words.length;}
}
setTimeout(type,100);
}
type();

/* dark mode */
document.getElementById("darkToggle").onclick=()=>{
document.body.classList.toggle("light");
};

/* animations */
const elements=document.querySelectorAll(".animate");
const cards=document.querySelectorAll(".card");

window.addEventListener("scroll",()=>{
elements.forEach(el=>{
if(el.getBoundingClientRect().top<window.innerHeight-100){
el.classList.add("show");
}
});

cards.forEach((card,index)=>{
if(card.getBoundingClientRect().top<window.innerHeight-50){
setTimeout(()=>card.style.opacity=1,index*150);
}
});
});

/* filter */
function filterProjects(type){
document.querySelectorAll(".card").forEach(c=>{
c.style.display=(type==="all"||c.dataset.type===type)?"block":"none";
});
}

/* top button */
const topBtn=document.getElementById("topBtn");
window.onscroll=()=>topBtn.style.display=window.scrollY>300?"block":"none";
topBtn.onclick=()=>window.scrollTo({top:0,behavior:"smooth"});

/* contact */
document.getElementById("contactForm").onsubmit=e=>{
e.preventDefault();
document.getElementById("msg").innerText="Message sent!";
};