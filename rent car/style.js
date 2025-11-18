window.addEventListener("load", () => {
    const intro = document.querySelector(".intro");
    const main = document.getElementById("main-content");

    // Wait for car to finish driving
    setTimeout(() => {
        intro.classList.add("fade-out");
        main.classList.add("show");
    }, 3200); // match drive animation duration (3s + a bit buffer)
});
