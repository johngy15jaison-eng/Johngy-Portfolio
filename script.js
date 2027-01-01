document.addEventListener("DOMContentLoaded", function () {

    const navLinks = document.querySelectorAll(".nav-links a");
    const sections = document.querySelectorAll("section[id]");
    const cards = document.querySelectorAll(
        ".project-card, .skill-card, .about-card, .contact-card"
    );

    // Scroll reveal animation
    const reducedMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
    ).matches;

    if ("IntersectionObserver" in window && !reducedMotion) {

        const observer = new IntersectionObserver(
            function (entries, observer) {

                entries.forEach(entry => {

                    if (entry.isIntersecting) {

                        entry.target.animate(
                            [
                                {
                                    opacity: 0,
                                    transform: "translateY(25px)"
                                },
                                {
                                    opacity: 1,
                                    transform: "translateY(0)"
                                }
                            ],
                            {
                                duration: 650,
                                easing: "ease-out"
                            }
                        );

                        observer.unobserve(entry.target);
                    }
                });
            },
            { threshold: 0.1 }
        );

        cards.forEach(card => observer.observe(card));
    }

    // Active navigation
    function updateNavigation() {

        let currentSection = "home";

        sections.forEach(section => {

            if (section.getBoundingClientRect().top <= 150) {
                currentSection = section.id;
            }

        });

        navLinks.forEach(link => {

            if (link.getAttribute("href") === "#" + currentSection) {

                link.style.color = "#635bff";
                link.style.fontWeight = "700";

            } else {

                link.style.color = "";
                link.style.fontWeight = "";

            }

        });
    }

    window.addEventListener("scroll", updateNavigation);
    updateNavigation();

    console.log("Johngy Portfolio Loaded Successfully!");

});
