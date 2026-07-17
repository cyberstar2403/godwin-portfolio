/* ==========================================
   PORTFOLIO JAVASCRIPT
   Godwin Portfolio
========================================== */

/* =========================
   TYPING ANIMATION
========================= */

const typingElement = document.getElementById("typing");

const words = [
    "Full Stack Developer",
    "Cybersecurity Enthusiast",
    "Product Builder"
];

let wordIndex = 0;
let charIndex = 0;
let deleting = false;

function typeWriter(){

    if(!typingElement) return;

    const currentWord = words[wordIndex];

    if(!deleting){

        typingElement.textContent =
        currentWord.substring(0,charIndex + 1);

        charIndex++;

        if(charIndex === currentWord.length){

            deleting = true;

            setTimeout(typeWriter,1800);

            return;

        }

    }else{

        typingElement.textContent =
        currentWord.substring(0,charIndex - 1);

        charIndex--;

        if(charIndex === 0){

            deleting = false;

            wordIndex++;

            if(wordIndex >= words.length){

                wordIndex = 0;

            }

        }

    }

    setTimeout(typeWriter, deleting ? 60 : 100);

}

typeWriter();


/* =========================
   MOBILE MENU
========================= */

const menuBtn = document.querySelector(".menu-btn");

const navLinks = document.querySelector(".nav-links");

if(menuBtn){

    menuBtn.addEventListener("click",()=>{

        navLinks.classList.toggle("show");

        const icon = menuBtn.querySelector("i");

        if(navLinks.classList.contains("show")){

            icon.className = "ri-close-line";

        }else{

            icon.className = "ri-menu-3-line";

        }

    });

}


/* Close menu after clicking */

document.querySelectorAll(".nav-links a").forEach(link=>{

    link.addEventListener("click",()=>{

        navLinks.classList.remove("show");

        if(menuBtn){

            menuBtn.querySelector("i").className =
            "ri-menu-3-line";

        }

    });

});


/* =========================
   ACTIVE NAVIGATION
========================= */

const sections = document.querySelectorAll("section");

const navItems = document.querySelectorAll(".nav-links a");

window.addEventListener("scroll",()=>{

    let current = "";

    sections.forEach(section=>{

        const top = section.offsetTop - 150;

        const height = section.offsetHeight;

        if(pageYOffset >= top){

            current = section.getAttribute("id");

        }

    });

    navItems.forEach(link=>{

        link.classList.remove("active");

        if(link.getAttribute("href") === "#" + current){

            link.classList.add("active");

        }

    });

});


/* =========================
   HEADER SHADOW
========================= */

const header = document.querySelector("header");

window.addEventListener("scroll",()=>{

    if(window.scrollY > 60){

        header.style.boxShadow =
        "0 15px 40px rgba(0,0,0,.25)";

    }

    else{

        header.style.boxShadow = "none";

    }

});


/* =========================
   SCROLL REVEAL
========================= */

const revealElements =
document.querySelectorAll(
".section-title,.about-grid,.skills-grid,.projects-grid,.contact-box"
);

const reveal = ()=>{

    revealElements.forEach(item=>{

        const windowHeight =
        window.innerHeight;

        const top =
        item.getBoundingClientRect().top;

        if(top < windowHeight - 120){

            item.classList.add("active");

        }

    });

};

window.addEventListener("scroll",reveal);

reveal();


/* =========================
   SMOOTH SCROLL
========================= */

document.querySelectorAll('a[href^="#"]').forEach(anchor=>{

    anchor.addEventListener("click",function(e){

        e.preventDefault();

        const target =
        document.querySelector(this.getAttribute("href"));

        if(target){

            target.scrollIntoView({

                behavior:"smooth"

            });

        }

    });

});


/* =========================
   PARALLAX PROFILE
========================= */

const profile = document.querySelector(".profile-card");

window.addEventListener("mousemove",(e)=>{

    if(!profile) return;

    const x =
    (window.innerWidth/2 - e.clientX)/35;

    const y =
    (window.innerHeight/2 - e.clientY)/35;

    profile.style.transform =
    `rotateY(${x}deg) rotateX(${-y}deg)`;

});


/* =========================
   COUNTER ANIMATION
========================= */

const counters =
document.querySelectorAll(".stat-card h2");

let started = false;

function runCounter(){

    if(started) return;

    const trigger =
    document.querySelector("#about");

    if(!trigger) return;

    const top =
    trigger.getBoundingClientRect().top;

    if(top < window.innerHeight - 100){

        started = true;

        counters.forEach(counter=>{

            const target =
            parseInt(counter.innerText);

            if(isNaN(target)) return;

            let count = 0;

            const update = ()=>{

                count += Math.ceil(target/40);

                if(count >= target){

                    counter.innerText = target + "+";

                    return;

                }

                counter.innerText = count + "+";

                requestAnimationFrame(update);

            };

            update();

        });

    }

}

window.addEventListener("scroll",runCounter);


/* =========================
   PRELOADER
========================= */

window.addEventListener("load",()=>{

    document.body.classList.add("loaded");

});


/* =========================
   CONSOLE MESSAGE
========================= */

console.log(
"%cWelcome to Godwin's Portfolio 🚀",
"color:#00d4ff;font-size:18px;font-weight:bold;"
);