const elements = document.querySelectorAll(
            "section h2, section h3, " +
            "section .intro, section .section-intro, " +
            "section .narrative, section figure, " +
            "section .takeaway, section .conclusion, " +
            "section .data-sources"
        );

        const reduceMotion = window.matchMedia(
            "(prefers-reduced-motion: reduce)"
        ).matches;

        if ("IntersectionObserver" in window && !reduceMotion) {

            const observer = new IntersectionObserver((entries) => {
                entries.forEach((entry) => {
                    if (entry.isIntersecting) {
                        entry.target.classList.add("visible");
                        observer.unobserve(entry.target);
                    }
                });
            }, {
                threshold: 0.1,
                rootMargin: "0px 0px -30px 0px"
            });

            elements.forEach((element) => {
                element.classList.add("reveal");
                observer.observe(element);
            });

        } else {
            elements.forEach((element) => {
                element.classList.add("visible");
            });
        }

        
