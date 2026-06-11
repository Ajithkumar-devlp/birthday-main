const slides = [
  "1.jpeg",
  "2.jpeg",
  "3.jpeg",
  "4.jpeg",
  "5.jpeg",
  "6.jpeg",
  "7.jpeg",
  "8.jpeg",
  "9.jpeg",
  "10.jpeg",
  "11.jpeg",
  "12.jpeg",
  "13.jpeg",
  "14.jpeg",
  "15.jpeg"
];

let current = 0;

const image =
document.getElementById("memorySlide");

if (image) {
  setInterval(()=>{

  current++;

  if(current >= slides.length){

  current = 0;

  }

  image.src = slides[current];

  },3000);
}

setInterval(()=>{

const sparkle =
document.createElement("div");

sparkle.innerHTML="✨";

sparkle.style.position="fixed";

sparkle.style.left=
Math.random()*100+"vw";

sparkle.style.top=
Math.random()*100+"vh";

sparkle.style.fontSize=
Math.random()*20+10+"px";

document.body.appendChild(sparkle);

setTimeout(()=>{

sparkle.remove();

},3000);

},400);