/*==================================================
Gourab Bhanja Portfolio
script.js
Part 1
==================================================*/

/*-------------------------------
Typing Animation
--------------------------------*/

const words = [
  "Quantum Optics",
  "Quantum Thermodynamics",
  "Open Quantum Systems",
  "Quantum Information"
];

const typing = document.getElementById("typing");

let wordIndex = 0;
let charIndex = 0;
let deleting = false;

function typeEffect() {

  const current = words[wordIndex];

  if (!deleting) {

    typing.textContent = current.substring(0, charIndex);

    charIndex++;

    if (charIndex > current.length) {

      deleting = true;

      setTimeout(typeEffect, 1500);

      return;

    }

  } else {

    typing.textContent = current.substring(0, charIndex);

    charIndex--;

    if (charIndex < 0) {

      deleting = false;

      wordIndex = (wordIndex + 1) % words.length;

      charIndex = 0;

    }

  }

  setTimeout(typeEffect, deleting ? 40 : 80);

}

typeEffect();

/*-------------------------------
Scroll Progress Bar
--------------------------------*/

const progressBar = document.getElementById("progress-bar");

window.addEventListener("scroll", () => {

  const winScroll =
    document.documentElement.scrollTop;

  const height =
    document.documentElement.scrollHeight -
    document.documentElement.clientHeight;

  const progress =
    (winScroll / height) * 100;

  progressBar.style.width = progress + "%";

});

/*-------------------------------
Navbar Shadow
--------------------------------*/

const navbar = document.getElementById("navbar");

window.addEventListener("scroll", () => {

  if (window.scrollY > 50) {

    navbar.style.padding = "14px 8%";

    navbar.style.boxShadow =
      "0 8px 25px rgba(0,0,0,.25)";

  } else {

    navbar.style.padding = "18px 8%";

    navbar.style.boxShadow = "none";

  }

});

/*==================================================
Scroll Reveal Animation
==================================================*/

const observer = new IntersectionObserver(

(entries) => {

entries.forEach(entry => {

if (entry.isIntersecting) {

entry.target.classList.add("show");

}

});

},

{

threshold: 0.15

}

);

document.querySelectorAll(

".research-card,.conference-card,.publication-card,.timeline-item,.about-image,.about-content,.stat-box,.contact-card,.contact-form"

).forEach(el => {

el.classList.add("fade");

observer.observe(el);

});

/*==================================================
Active Navigation Link
==================================================*/

const sections = document.querySelectorAll("section");

const navLinks = document.querySelectorAll("#nav-links a");

window.addEventListener("scroll", () => {

let current = "";

sections.forEach(section => {

const top = section.offsetTop - 120;

const height = section.offsetHeight;

if (window.scrollY >= top) {

current = section.getAttribute("id");

}

});

navLinks.forEach(link => {

link.classList.remove("active");

if (link.getAttribute("href") === "#" + current) {

link.classList.add("active");

}

});

});

/*==================================================
Smooth Scroll
==================================================*/

document.querySelectorAll('a[href^="#"]').forEach(anchor => {

anchor.addEventListener("click", function(e) {

e.preventDefault();

const target = document.querySelector(

this.getAttribute("href")

);

if (target) {

target.scrollIntoView({

behavior: "smooth"

});

}

});

});

/*==================================================
Parallax Hero Effect
==================================================*/

const hero = document.querySelector("header");

window.addEventListener("scroll", () => {

const y = window.pageYOffset;

hero.style.backgroundPositionY = `${y * 0.4}px`;

});

/*==================================================
Profile Image Hover Glow
==================================================*/

const profile = document.querySelector(".profile-card");

if(profile){

profile.addEventListener("mousemove", () => {

profile.style.boxShadow =

"0 20px 60px rgba(96,165,250,.45)";

});

profile.addEventListener("mouseleave", () => {

profile.style.boxShadow =

"0 20px 40px rgba(0,0,0,.3)";

});

}

/*==================================================
Dark / Light Theme
==================================================*/

const themeButton = document.getElementById("theme-toggle");
const themeIcon = themeButton.querySelector("i");

const savedTheme = localStorage.getItem("theme");

if(savedTheme === "light"){

document.body.classList.add("light");

themeIcon.className = "fas fa-sun";

}

themeButton.addEventListener("click",()=>{

document.body.classList.toggle("light");

if(document.body.classList.contains("light")){

localStorage.setItem("theme","light");

themeIcon.className = "fas fa-sun";

}else{

localStorage.setItem("theme","dark");

themeIcon.className = "fas fa-moon";

}

});

/*==================================================
Mobile Menu
==================================================*/

const hamburger=document.getElementById("hamburger");

const navMenu=document.getElementById("nav-links");

hamburger.addEventListener("click",()=>{

navMenu.classList.toggle("active");

hamburger.classList.toggle("open");

});

document.querySelectorAll("#nav-links a").forEach(link=>{

link.addEventListener("click",()=>{

navMenu.classList.remove("active");

hamburger.classList.remove("open");

});

});

/*==================================================
Animated Background Particles
==================================================*/

const particleContainer=document.getElementById("particles");

if(particleContainer){

for(let i=0;i<45;i++){

const particle=document.createElement("span");

particle.classList.add("particle");

particle.style.left=Math.random()*100+"%";

particle.style.top=Math.random()*100+"%";

particle.style.animationDuration=

(6+Math.random()*10)+"s";

particle.style.animationDelay=

(Math.random()*6)+"s";

particle.style.opacity=

0.15+Math.random()*0.4;

particle.style.transform=

`scale(${0.5+Math.random()*1.5})`;

particleContainer.appendChild(particle);

}

}

/*==================================================
Gallery Image Zoom
==================================================*/

document.querySelectorAll(".gallery-grid img").forEach(img=>{

img.addEventListener("click",()=>{

const overlay=document.createElement("div");

overlay.className="image-overlay";

const imageBox=document.createElement("div");

imageBox.className="image-box";

const enlargedImage=document.createElement("img");

enlargedImage.src=img.src;
enlargedImage.alt=img.alt;

imageBox.appendChild(enlargedImage);
overlay.appendChild(imageBox);

document.body.appendChild(overlay);

overlay.addEventListener("click",()=>{

overlay.remove();

});

});

});

/*==================================================
Navbar Active Background
==================================================*/

window.addEventListener("scroll",()=>{

if(window.scrollY>120){

navbar.style.background="rgba(7,19,33,.92)";

}else{

navbar.style.background="rgba(7,19,33,.75)";

}

});

/*==================================================
Contact Form Submission
==================================================*/

const contactForm = document.getElementById("contact-form");

const formStatus = document.getElementById("form-status");

const submitButton = contactForm?.querySelector("button[type='submit']");

function setFormState(isSending) {

if (!contactForm || !submitButton) return;

const buttonLabel = submitButton.querySelector(".button-label");

submitButton.disabled = isSending;

submitButton.classList.toggle("is-loading", isSending);

if (buttonLabel) {

buttonLabel.textContent = isSending ? "Sending..." : "Send Message";

}

}

function showFormStatus(message, type = "") {

if (!formStatus) return;

formStatus.textContent = message;

formStatus.className = `form-status ${type}`.trim();

}

if (contactForm) {

contactForm.addEventListener("submit", async (event) => {

event.preventDefault();

const formData = new FormData(contactForm);

const name = (formData.get("name") || "").toString().trim();

const email = (formData.get("email") || "").toString().trim();

const subject = (formData.get("subject") || "").toString().trim();

const message = (formData.get("message") || "").toString().trim();

const honey = (formData.get("_honey") || "").toString().trim();

if (!name || !email || !subject || !message) {

showFormStatus("Please fill in your name, email, subject, and message.", "error");

return;

}

if (honey) {

showFormStatus("Your message was flagged as spam.", "error");

return;

}

setFormState(true);

showFormStatus("Sending your message...");

try {

const response = await fetch("https://formsubmit.co/ajax/gbquantum23@gmail.com", {

method: "POST",

headers: {

"Content-Type": "application/x-www-form-urlencoded"

},

body: new URLSearchParams({

name,

email,

subject: subject || "Website inquiry",

message,

_subject: `New message from GBsite: ${subject || "Website inquiry"}`,

_template: "table",

_captcha: "false",

_honey: ""

}).toString()

});

if (!response.ok) {

throw new Error("Network response was not ok");

}

contactForm.reset();

showFormStatus("Thanks! Your message has been sent.", "success");

} catch (error) {

showFormStatus("Sorry, the message could not be sent right now. Please email me directly instead.", "error");

} finally {

setFormState(false);

}

});

}

/*==================================================
Current Year Footer
==================================================*/

const year=document.querySelector(".copyright");

if(year){

year.textContent=

`© ${new Date().getFullYear()} Gourab Bhanja`;

}

/*==================================================
Console Greeting
==================================================*/

console.log(
"%cWelcome to Gourab Bhanja's Academic Website",
"color:#60A5FA;font-size:18px;font-weight:bold;"
);

console.log(
"%cDeveloped using HTML • CSS • JavaScript",
"color:#94A3B8;font-size:14px;"
);

/*==================================================
Finished
==================================================*/
