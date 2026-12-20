// =========================
// Smooth Scroll Animation
// =========================

const observer = new IntersectionObserver((entries) => {

    entries.forEach((entry) => {

        if (entry.isIntersecting) {
            entry.target.classList.add("show");
        }

    });

}, {
    threshold: 0.2
});

document.querySelectorAll(".feature-card,.work-card,.about-image,.about-content").forEach((el) => {

    observer.observe(el);

});

// =========================
// Navbar Background
// =========================

window.addEventListener("scroll", () => {

    const header = document.querySelector("header");

    if (window.scrollY > 50) {

        header.style.background = "rgba(5,15,45,.92)";
        header.style.backdropFilter = "blur(18px)";
        header.style.boxShadow = "0 8px 20px rgba(0,0,0,.25)";

    }

    else {

        header.style.background = "rgba(5,15,45,.45)";
        header.style.boxShadow = "none";

    }

});

// =========================
// Hero Button Hover
// =========================

const buttons = document.querySelectorAll(".start,.register");

buttons.forEach((btn)=>{

    btn.addEventListener("mouseenter",()=>{

        btn.style.transform="translateY(-4px) scale(1.03)";

    });

    btn.addEventListener("mouseleave",()=>{

        btn.style.transform="translateY(0) scale(1)";

    });

});

// =========================
// Counter Animation
// =========================

const counters = document.querySelectorAll(".stats h2");

let started = false;

window.addEventListener("scroll", () => {

    const stats = document.querySelector(".stats");

    if (!stats) return;

    const top = stats.getBoundingClientRect().top;

    if (top < window.innerHeight && !started) {

        started = true;

        counters.forEach((counter) => {
            
            const text = counter.innerText.trim();
            
            const number = parseInt(text, 10);
            
            if (isNaN(number)) {
                return;
            }
            
            const suffix = text.replace(String(number), "");


            let count = 0;

            const speed = number / 60;

            const update = () => {

                count += speed;

                if (count < number) {

                    counter.innerText = Math.floor(count) + suffix;

                    requestAnimationFrame(update);

                }

                else {

                    counter.innerText = number + suffix;

                }

            };

            update();

        });

    }

});