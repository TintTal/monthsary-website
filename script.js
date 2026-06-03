const letters = [

{
title: "Open Me 💌",
text: "Hi, Ko Ko 🥰. If you're reading this, it means you've opened the little gift I made for you. I know I couldn't give you a big or expensive present, but I wanted to create something special with my own hands and heart. Every page, every word, and every memory here is for you. So, welcome to my little love letter. ❤️"
},

{
title: "Thank You ❤️",
text: "Before anything else, I want to thank you. Thank you for loving me. Thank you for caring about me. Thank you for listening to me, understanding me, and staying by my side. I was so happy and confused on the night you confessed to me. There were so many emotions going through my mind at once, but now, when I look back on that moment, I'm so grateful that you told me how you felt. Being with you always makes me happy, and every moment we spend together becomes a memory I treasure."
},

{
title: "What I Love About You 💕",
text: "There are so many things I love about you that I don't think I could fit them all into one letter. I love how you make me laugh. I love how patient you are with me. I love how you listen to me. I love the way you make me feel cared for and understood. Most of all, I love that you're simply you."
},

{
title: "Our Memories 📸",
text: "Every memory with you is special to me. The conversations. The laughter. The random moments. The times we stayed up talking. The times we supported each other. Even though we're far apart, you've created so many memories that make me smile whenever I think about them."
},

{
title: "My Dreams With You ✨",
text: "One of my biggest dreams is to finally meet you in person. I want to walk beside you instead of looking at you through a screen. I want to go out with you. I want to go on dates together. I want to travel together and explore new places. I want to take pictures together. I want to experience all the fun and exciting things life has to offer with you. More than anything, I simply want to be with you."
},

{
title: "The Future ❤️",
text: "I don't know exactly what the future will look like, but one thing I know is that meeting you changed my life in a beautiful way. I hope we continue creating memories together, supporting each other, and growing together. I hope one day we'll look back at these moments and smile at how far we've come."
},

{
title: "Happy Monthsary ❤️",
text: "Happy Monthsary, Ko Ko. Thank you for every smile you've given me. Thank you for every moment we've shared. Thank you for loving me. This website may not be a big gift, but it is filled with my thoughts, my memories, and my love for you. Thank you for being my favorite person. I love you so much. ❤️"
}

];

let currentLetter = 0;

function openLetter() {

document.getElementById("envelopePage").style.display = "none";

document.getElementById("letterPage").classList.remove("hidden");

showLetter();

}

function showLetter() {

document.getElementById("letterTitle").innerText =
letters[currentLetter].title;

document.getElementById("letterText").innerText =
letters[currentLetter].text;

// Hide Previous button on first letter
if (currentLetter === 0) {
    document.getElementById("prevBtn").style.display = "none";
} else {
    document.getElementById("prevBtn").style.display = "inline-block";
}

// Hide Next button on last letter
if (currentLetter === letters.length - 1) {
    document.getElementById("nextBtn").style.display = "none";
} else {
    document.getElementById("nextBtn").style.display = "inline-block";
}

}

function nextLetter() {

if (currentLetter < letters.length - 1) {

currentLetter++;

showLetter();

}

}

function previousLetter() {

if (currentLetter > 0) {

currentLetter--;

showLetter();

}

}