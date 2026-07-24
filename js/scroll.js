/* =========================================================
   GODWIN EZEKIEL — PORTFOLIO V2
   Scroll Animation System
   ========================================================= */


/* =========================================================
   1. SELECT ELEMENTS
   ========================================================= */


/*
   Elements that reveal themselves
   when they enter the viewport.
*/

const revealElements =
    document.querySelectorAll(
        ".reveal, .reveal-left, .reveal-right, .reveal-scale"
    );


/*
   Cards that use the .show class.
*/

const animatedCards =
    document.querySelectorAll(
        ".skill-card, .service-card, .project-card"
    );


/*
   Timeline items.
*/

const timelineItems =
    document.querySelectorAll(
        ".timeline-item"
    );


/* =========================================================
   2. INTERSECTION OBSERVER
   ========================================================= */


/*
   IntersectionObserver detects when
   an element enters the visible area
   of the browser.
*/

const observerOptions = {

    threshold: 0.15,

    rootMargin:
        "0px 0px -50px 0px"

};


const revealObserver =
    new IntersectionObserver(
        (entries, observer) => {

            entries.forEach(entry => {

                /*
                   Check if element is visible.
                */

                if (
                    entry.isIntersecting
                ) {

                    /*
                       Add active class.
                    */

                    entry.target.classList.add(
                        "active"
                    );


                    /*
                       Stop observing this element.

                       This means the animation
                       only happens once.
                    */

                    observer.unobserve(
                        entry.target
                    );

                }

            });

        },
        observerOptions
    );


/* =========================================================
   3. OBSERVE REVEAL ELEMENTS
   ========================================================= */

revealElements.forEach(
    element => {

        revealObserver.observe(
            element
        );

    }
);


/* =========================================================
   4. CARD ANIMATION OBSERVER
   ========================================================= */

const cardObserver =
    new IntersectionObserver(
        (entries, observer) => {

            entries.forEach(entry => {

                if (
                    entry.isIntersecting
                ) {

                    /*
                       Add .show class.

                       CSS handles the actual
                       animation.
                    */

                    entry.target.classList.add(
                        "show"
                    );


                    /*
                       Stop observing once
                       animation has started.
                    */

                    observer.unobserve(
                        entry.target
                    );

                }

            });

        },
        {

            threshold: 0.1,

            rootMargin:
                "0px 0px -30px 0px"

        }
    );


/* =========================================================
   5. OBSERVE CARDS
   ========================================================= */

animatedCards.forEach(
    card => {

        cardObserver.observe(
            card
        );

    }
);


/* =========================================================
   6. TIMELINE OBSERVER
   ========================================================= */

const timelineObserver =
    new IntersectionObserver(
        (entries, observer) => {

            entries.forEach(entry => {

                if (
                    entry.isIntersecting
                ) {

                    entry.target.classList.add(
                        "show"
                    );


                    observer.unobserve(
                        entry.target
                    );

                }

            });

        },
        {

            threshold: 0.15,

            rootMargin:
                "0px 0px -40px 0px"

        }
    );


/* =========================================================
   7. OBSERVE TIMELINE ITEMS
   ========================================================= */

timelineItems.forEach(
    item => {

        timelineObserver.observe(
            item
        );

    }
);


/* =========================================================
   8. FALLBACK FOR OLDER BROWSERS
   ========================================================= */


/*
   If IntersectionObserver is not supported,
   show everything immediately.
*/

if (
    !("IntersectionObserver" in window)
) {

    revealElements.forEach(
        element => {

            element.classList.add(
                "active"
            );

        }
    );


    animatedCards.forEach(
        card => {

            card.classList.add(
                "show"
            );

        }
    );


    timelineItems.forEach(
        item => {

            item.classList.add(
                "show"
            );

        }
    );

}


/* =========================================================
   9. PAGE LOAD CHECK
   ========================================================= */


/*
   Sometimes elements near the top of the page
   may already be visible when the page loads.

   This ensures they appear correctly.
*/

window.addEventListener(
    "load",
    () => {

        const viewportHeight =
            window.innerHeight;


        revealElements.forEach(
            element => {

                const rect =
                    element.getBoundingClientRect();


                if (
                    rect.top <
                    viewportHeight
                ) {

                    element.classList.add(
                        "active"
                    );

                }

            }
        );


        animatedCards.forEach(
            card => {

                const rect =
                    card.getBoundingClientRect();


                if (
                    rect.top <
                    viewportHeight
                ) {

                    card.classList.add(
                        "show"
                    );

                }

            }
        );


        timelineItems.forEach(
            item => {

                const rect =
                    item.getBoundingClientRect();


                if (
                    rect.top <
                    viewportHeight
                ) {

                    item.classList.add(
                        "show"
                    );

                }

            }
        );

    }
);