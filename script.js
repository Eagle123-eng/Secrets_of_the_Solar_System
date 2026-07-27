function scrollToSection(id) {
    document.getElementById(id).scrollIntoView({
        behavior: "smooth"
    });
}

/* =====================
   ⭐ النجوم
===================== */
function createStars() {
    const starsContainer = document.querySelector(".stars");

    for (let i = 0; i < 120; i++) {
        let star = document.createElement("div");
        star.classList.add("star");

        star.style.left = Math.random() * 100 + "vw";
        star.style.top = Math.random() * 100 + "vh";

        let size = Math.random() * 3;
        star.style.width = size + "px";
        star.style.height = size + "px";

        let xMove = (Math.random() * 300 - 150) + "px";
        let yMove = (Math.random() * 300 - 150) + "px";

        star.style.setProperty("--x", xMove);
        star.style.setProperty("--y", yMove);

        star.style.animationDuration = (Math.random() * 10 + 5) + "s";

        starsContainer.appendChild(star);
    }
}

createStars();

/* =====================
   ☄️ الشهب
===================== */
function createShootingStar() {
    const star = document.createElement("div");
    star.classList.add("shooting-star");

    star.style.left = Math.random() * window.innerWidth + "px";
    star.style.top = Math.random() * window.innerHeight / 2 + "px";

    document.body.appendChild(star);

    setTimeout(() => {
        star.remove();
    }, 2000);
}

setInterval(createShootingStar, 4000);

/* =====================
   🖱️ الكروت
===================== */
const cards = document.querySelectorAll(".card");

cards.forEach(card => {
    card.addEventListener("mouseenter", () => {
        card.style.transform = "translateY(-10px)";
        card.style.transition = ".4s";
    });

    card.addEventListener("mouseleave", () => {
        card.style.transform = "translateY(0px)";
    });
});

/* =====================
   🌌 سكرول الخلفية
===================== */
window.addEventListener("scroll", () => {
    let value = window.scrollY;
    document.body.style.backgroundPositionY = value * 0.3 + "px";
});

