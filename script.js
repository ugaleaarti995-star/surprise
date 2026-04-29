let attempts=0;

// 🔐 LOGIN + RIDDLE
function checkName(){
let name=document.getElementById("name").value.toLowerCase();
let correct="नवरा-बायको";

if(name===correct){
window.location.href="page2.html";
}else{
attempts++;
if(attempts<3){
error.innerText="👉 अरे चुकलं!😅";
}else{
riddle.innerText="सुख-दुःखात नेहमी सोबत राहतात,भांडतातही कधी, पण लगेच जुळून येतात… एकमेकांशिवाय अपूर्ण वाटतात,ओळखा पाहू कोण? 😊";
}
}
}
function playSong() {
    document.getElementById("mySong").play();
}

// ❓ BIRTHDAY CHECK (23 पासून lifetime open)
function checkAnswer(ans){
let msg=document.getElementById("msg");

let d=new Date();
let day=d.getDate();
let m=d.getMonth()+1;

if(ans==="no"){
msg.innerText="Try on your birthday 😝💖";
return;
}

// before April
if(m<4){
msg.innerText="Thoda wait kara 😏💖";
return;
}

// before 23 April
if(m===4 && day<29){
return;
}

// ✅ 23 April onwards
window.location.href="page3.html";
}

// ➡️ NEXT
function nextPage(){
window.location.href="page4.html";
}

// ✍️ TYPING
let text="You are the best thing in my life 💖";
let i=0;
function typeEffect(){
let el=document.getElementById("typing");
if(el && i<text.length){
el.innerHTML+=text[i];
i++;
setTimeout(typeEffect,50);
}
}
typeEffect();

// ❤️ HEART SNOW
setInterval(()=>{
let h=document.createElement("div");
h.className="heart";
h.innerHTML="❤️";
h.style.left=Math.random()*100+"vw";
h.style.animationDuration=(Math.random()*3+3)+"s";
document.body.appendChild(h);
setTimeout(()=>h.remove(),4000);
},300);

// 📸 + 🎵 + 🎥
window.onload=()=>{
let music=document.getElementById("bgMusic");
if(music) music.play();


let imgs=["specialphoto1.jpeg","specialphoto2.jpeg","specialphoto3.jpeg","specialphoto4.jpeg"];
let i=0;

let int=setInterval(()=>{
let slide=document.getElementById("slide");

if(slide && i<imgs.length){
slide.src=imgs[i];
i++;
}else{
clearInterval(int);

if(music){
music.pause();
music.currentTime=0;
}

slide.style.display="none";

}
},2000);
}