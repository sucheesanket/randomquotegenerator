let quotes = [
  "Believe in yourself.",
  "Stay positive, work hard, make it happen.",
  "Dream big and dare to fail.",
  "Success doesn’t come to you — you go to it.",
  "Be a voice, not an echo.",
  "Do something today that your future self will thank you for.",
  "Don’t stop until you’re proud.",
  "Push yourself, because no one else is going to do it for you.",
  "Great things never come from comfort zones.",
  "Doubt kills more dreams than failure ever will.",
  "Work hard in silence, let success make the noise.",
  "The harder you work for something, the greater you’ll feel when you achieve it.",
  "It always seems impossible until it’s done.",
  "Wake up with determination, go to bed with satisfaction.",
  "Small steps every day lead to big results.",
  "Your only limit is your mind.",
  "Make yourself a priority.",
  "Don’t wish for it, work for it.",
  "Discipline beats motivation.",
  "You are stronger than you think."
];
let colors = [
  "#FF6B6B",  // soft red
  "#FFD93D",  // warm yellow
  "#6BCB77",  // fresh green
  "#4D96FF",  // calm blue
  "#FF8C42",  // orange
  "#9D4EDD",  // purple
  "#00B4D8",  // cyan blue
  "#FF5C8D",  // pinkish red
  "#F8C291",  // peach
  "#48C9B0",  // sea green
  "#A29BFE",  // lavender
  "#E17055",  // coral orange
  "#81ECEC",  // light aqua
  "#FAB1A0",  // light peach
  "#55EFC4",  // mint green
  "#74B9FF",  // sky blue
  "#E84393",  // rose pink
  "#636EFA",  // indigo blue
  "#FFEAA7",  // light yellow
  "#BADC58"   // lime green
];


let quote=document.querySelector(".quote");
let btn=document.querySelector(".btn");
let body=document.querySelector("body");
let copy=document.querySelector(".copy");

let savedquote=localStorage.getItem("lastQuote");
if(savedquote){
    quote.textContent=savedquote;
}

btn.addEventListener("click",function(){
   let randomindex = Math.floor(Math.random()*quotes.length);
   let randomcolor = Math.floor(Math.random()*colors.length);
   let newQuote = quotes[randomindex];
   quote.textContent=newQuote;
   body.style.backgroundColor=colors[randomcolor];
   localStorage.setItem("lastQuote",newQuote);
});
copy.addEventListener("click",function(){
    navigator.clipboard.writeText(quote.textContent);
    alert("Quote copied ! ");
})
