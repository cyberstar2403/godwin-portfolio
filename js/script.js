/* =========================================================
   GODWIN EZEKIEL — PORTFOLIO V2
   Main JavaScript
   ========================================================= */


/* =========================================================
   1. SELECT ELEMENTS
   ========================================================= */

const header = document.querySelector(".header");

const menuBtn = document.querySelector(".menu-btn");

const navbar = document.querySelector(".navbar");

const navLinks = document.querySelectorAll(".nav-links a");

const sections = document.querySelectorAll("section[id]");

const contactForm = document.querySelector(".contact-form");


/* =========================================================
   2. MOBILE NAVIGATION
   ========================================================= */

if (menuBtn && navbar) {

    menuBtn.addEventListener("click", () => {

        navbar.classList.toggle("active");

        const icon = menuBtn.querySelector("i");

        if (navbar.classList.contains("active")) {

            icon.classList.remove("fa-bars");

            icon.classList.add("fa-xmark");

        } else {

            icon.classList.remove("fa-xmark");

            icon.classList.add("fa-bars");

        }

    });

}


/* =========================================================
   3. CLOSE MOBILE MENU
   When a navigation link is clicked
   ========================================================= */

navLinks.forEach(link => {

    link.addEventListener("click", () => {

        if (navbar) {

            navbar.classList.remove("active");

        }

        if (menuBtn) {

            const icon = menuBtn.querySelector("i");

            if (icon) {

                icon.classList.remove("fa-xmark");

                icon.classList.add("fa-bars");

            }

        }

    });

});


/* =========================================================
   4. HEADER SCROLL EFFECT
   ========================================================= */

function handleHeaderScroll() {

    if (!header) return;

    if (window.scrollY > 50) {

        header.classList.add("scrolled");

    } else {

        header.classList.remove("scrolled");

    }

}


window.addEventListener(
    "scroll",
    handleHeaderScroll
);


/* Run once when page loads */

handleHeaderScroll();


/* =========================================================
   5. ACTIVE NAVIGATION LINK
   Updates navbar based on current section
   ========================================================= */

function updateActiveNav() {

    let currentSection = "";

    sections.forEach(section => {

        const sectionTop =
            section.offsetTop - 150;

        const sectionHeight =
            section.offsetHeight;

        if (
            window.scrollY >= sectionTop &&
            window.scrollY <
            sectionTop + sectionHeight
        ) {

            currentSection =
                section.getAttribute("id");

        }

    });


    navLinks.forEach(link => {

        link.classList.remove("active");

        const linkTarget =
            link.getAttribute("href");

        if (
            linkTarget ===
            `#${currentSection}`
        ) {

            link.classList.add("active");

        }

    });

}


window.addEventListener(
    "scroll",
    updateActiveNav
);


/* Run once when page loads */

updateActiveNav();


/* =========================================================
   6. SMOOTH SCROLL
   ========================================================= */

navLinks.forEach(link => {

    link.addEventListener(
        "click",
        function (event) {

            const targetId =
                this.getAttribute("href");

            if (
                !targetId ||
                !targetId.startsWith("#")
            ) {

                return;

            }

            const targetSection =
                document.querySelector(
                    targetId
                );

            if (!targetSection) {

                return;

            }

            event.preventDefault();

            const headerHeight =
                header
                    ? header.offsetHeight
                    : 0;

            const targetPosition =
                targetSection.offsetTop -
                headerHeight;

            window.scrollTo({

                top: targetPosition,

                behavior: "smooth"

            });

        }
    );

});


/* =========================================================
   7. CLOSE MOBILE MENU WHEN CLICKING OUTSIDE
   ========================================================= */

document.addEventListener(
    "click",
    (event) => {

        if (
            !navbar ||
            !menuBtn
        ) {

            return;

        }


        const clickedInsideNavbar =
            navbar.contains(event.target);

        const clickedMenuButton =
            menuBtn.contains(event.target);


        if (
            navbar.classList.contains("active") &&
            !clickedInsideNavbar &&
            !clickedMenuButton
        ) {

            navbar.classList.remove(
                "active"
            );


            const icon =
                menuBtn.querySelector("i");


            if (icon) {

                icon.classList.remove(
                    "fa-xmark"
                );

                icon.classList.add(
                    "fa-bars"
                );

            }

        }

    }
);


/* =========================================================
   8. ESCAPE KEY CLOSES MOBILE MENU
   ========================================================= */

document.addEventListener(
    "keydown",
    (event) => {

        if (
            event.key === "Escape" &&
            navbar &&
            navbar.classList.contains("active")
        ) {

            navbar.classList.remove(
                "active"
            );


            if (menuBtn) {

                const icon =
                    menuBtn.querySelector("i");


                if (icon) {

                    icon.classList.remove(
                        "fa-xmark"
                    );

                    icon.classList.add(
                        "fa-bars"
                    );

                }

            }

        }

    }
);


/* =========================================================
   9. CONTACT FORM
   Basic frontend interaction
   ========================================================= */
/* =========================================================
   CONTACT FORM
   Basic frontend interaction
   ========================================================= */

if (contactForm) {

    contactForm.addEventListener(
        "submit",
        (event) => {

            event.preventDefault();


            /* Select fields by their IDs */

            const name =
                document.querySelector("#name");

            const email =
                document.querySelector("#email");

            const message =
                document.querySelector("#message");


            /* Make sure the fields exist */

            if (
                !name ||
                !email ||
                !message
            ) {

                console.error(
                    "Contact form fields could not be found."
                );

                return;

            }


            /* Validate required fields */

            if (
                !name.value.trim() ||
                !email.value.trim() ||
                !message.value.trim()
            ) {

                alert(
                    "Please fill in all required fields."
                );

                return;

            }


            /* Basic email validation */

            const emailPattern =
                /^[^\s@]+@[^\s@]+\.[^\s@]+$/;


            if (
                !emailPattern.test(
                    email.value.trim()
                )
            ) {

                alert(
                    "Please enter a valid email address."
                );

                return;

            }


            /* Temporary success message */

            alert(
                "Thanks for reaching out! Your message has been received."
            );


            /* Clear the form */

            contactForm.reset();

        }
    );

}

/* =========================================================
   10. PREVENT BROKEN EMPTY LINKS
   ========================================================= */

const emptyLinks =
    document.querySelectorAll(
        'a[href="#"]'
    );


emptyLinks.forEach(link => {

    link.addEventListener(
        "click",
        (event) => {

            event.preventDefault();

        }
    );

});


/* =========================================================
   11. PAGE LOAD
   ========================================================= */

window.addEventListener(
    "load",
    () => {

        document.body.classList.add(
            "loaded"
        );

    }
);