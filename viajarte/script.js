let pos = 0;
const slides = document.querySelectorAll(".slide");

setInterval(() => {
    pos = (pos + 1) % slides.length;
    document.querySelector(".carousel").scrollTo({
        left: pos * window.innerWidth,
        behavior: "smooth",
    });
}, 3000);
