/* =========================================================
   GODWIN EZEKIEL PORTFOLIO
   STABLE TYPING ANIMATION
========================================================= */


/* =========================================================
   SELECT ELEMENT
========================================================= */

const typingElement =
    document.querySelector(
        ".typing-text"
    );


/* =========================================================
   WORDS
========================================================= */

const words = [

    "Frontend Developer",

    "Backend Developer",

    "Cybersecurity Enthusiast",

    "Full Stack Developer",

    "Technology Entrepreneur"

];


/* =========================================================
   SETTINGS
========================================================= */

const typingSpeed = 80;

const deletingSpeed = 45;

const pauseAfterTyping = 1800;

const pauseAfterDeleting = 500;


/* =========================================================
   STATE
========================================================= */

let wordIndex = 0;

let characterIndex = 0;

let deleting = false;


/* =========================================================
   TYPE FUNCTION
========================================================= */

function typeEffect() {


    /* Stop if element doesn't exist */

    if (!typingElement) {

        return;

    }


    /* Get current word */

    const currentWord =
        words[wordIndex];


    /* =====================================================
       ADD OR REMOVE CHARACTER
    ===================================================== */

    if (deleting) {

        characterIndex--;

    } else {

        characterIndex++;

    }


    /* =====================================================
       UPDATE ONLY TEXT CONTENT
       
       IMPORTANT:
       We do NOT change:
       - width
       - height
       - min-height
       - display
       - position

       This is what prevents layout shifts.
    ===================================================== */

    typingElement.textContent =
        currentWord.substring(
            0,
            characterIndex
        );


    /* =====================================================
       WORD FINISHED TYPING
    ===================================================== */

    if (
        !deleting &&
        characterIndex >=
        currentWord.length
    ) {

        deleting = true;

        setTimeout(
            typeEffect,
            pauseAfterTyping
        );

        return;

    }


    /* =====================================================
       WORD FINISHED DELETING
    ===================================================== */

    if (
        deleting &&
        characterIndex <= 0
    ) {

        deleting = false;

        characterIndex = 0;


        wordIndex++;


        /* Loop back */

        if (
            wordIndex >=
            words.length
        ) {

            wordIndex = 0;

        }


        setTimeout(
            typeEffect,
            pauseAfterDeleting
        );

        return;

    }


    /* =====================================================
       CONTINUE ANIMATION
    ===================================================== */

    setTimeout(

        typeEffect,

        deleting
            ? deletingSpeed
            : typingSpeed

    );

}


/* =========================================================
   START
========================================================= */

function startTyping() {

    if (!typingElement) {

        console.warn(
            "Typing element .typing-text was not found."
        );

        return;

    }


    /* Start animation */

    typeEffect();

}


/* =========================================================
   DOM READY
========================================================= */

if (
    document.readyState ===
    "loading"
) {

    document.addEventListener(

        "DOMContentLoaded",

        startTyping

    );

} else {

    startTyping();

}