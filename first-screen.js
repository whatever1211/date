const yesBtn = document.getElementById("yesBtn");
const noBtn = document.getElementById("noBtn");

const dateScreen = document.getElementById("dateScreen");
const mainContent = document.getElementById("mainContent");

/* YES button runs away from mouse */
document.addEventListener("mousemove", (e) => {
    yesBtn.style.left = e.clientX - 40 + "px";
    yesBtn.style.top = e.clientY - 20 + "px";

    const rect = noBtn.getBoundingClientRect();

    const dx = e.clientX - (rect.left + rect.width / 2);
    const dy = e.clientY - (rect.top + rect.height / 2);

    const distance = Math.sqrt(dx * dx + dy * dy);

    // If mouse gets close
    if (distance < 120) {
        const maxX = window.innerWidth - rect.width;
        const maxY = window.innerHeight - rect.height;

        const randomX = Math.random() * maxX;
        const randomY = Math.random() * maxY;

        noBtn.style.left = `${randomX}px`;
        noBtn.style.top = `${randomY}px`;
        noBtn.style.position = "fixed";
    }
});

/* Clicking NO opens your real page */
document.addEventListener("click", () => {
    dateScreen.style.display = "none";
    mainContent.style.display = "block";
});