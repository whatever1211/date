/* FLOWERS */
const flowers = ["🌸", "🌺", "🌷", "🌹", "💐"];

function createFlower() {
    const flower = document.createElement("div");

    flower.classList.add("flower");

    flower.innerHTML =
    flowers[Math.floor(Math.random() * flowers.length)];

    document.getElementById("dateScreen").appendChild(flower);

    const size = Math.random() * 30 + 20;
    flower.style.fontSize = size + "px";

    const side = Math.floor(Math.random() * 4);

    let startX, startY, endX, endY;

    switch (side) {
    /* LEFT */
    case 0:
        startX = -100;
        startY = Math.random() * window.innerHeight;

        endX = window.innerWidth + 100;
        endY = Math.random() * window.innerHeight;
        break;

    /* RIGHT */
    case 1:
        startX = window.innerWidth + 100;
        startY = Math.random() * window.innerHeight;

        endX = -100;
        endY = Math.random() * window.innerHeight;
        break;

    /* TOP */
    case 2:
        startX = Math.random() * window.innerWidth;
        startY = -100;

        endX = Math.random() * window.innerWidth;
        endY = window.innerHeight + 100;
        break;

    /* BOTTOM */
    case 3:
        startX = Math.random() * window.innerWidth;
        startY = window.innerHeight + 100;

        endX = Math.random() * window.innerWidth;
        endY = -100;
        break;
    }

    flower.style.left = startX + "px";
    flower.style.top = startY + "px";

    const duration = Math.random() * 5000 + 5000;

    flower.animate(
    [
        {
        transform: `translate(0,0) rotate(0deg)`,
        opacity: 0
        },
        {
        opacity: 1
        },
        {
        transform:
            `translate(${endX - startX}px,
            ${endY - startY}px)
            rotate(${Math.random() * 720}deg)`,

        opacity: 0
        }
    ],
    {
        duration: duration,
        easing: "linear"
    }
    );

    setTimeout(() => {
    flower.remove();
    }, duration);
}

setInterval(createFlower, 250);

/* FLOATING HEARTS */
function createHeart() {
    const heart = document.createElement("div");

    heart.classList.add("heart");
    heart.innerHTML = "❤";

    heart.style.left =
    Math.random() * window.innerWidth + "px";

    heart.style.animationDuration =
    Math.random() * 6 + 4 + "s";

    heart.style.fontSize =
    Math.random() * 25 + 15 + "px";

    document.getElementById("dateScreen").appendChild(heart);

    setTimeout(() => {
    heart.remove();
    }, 10000);
}

setInterval(createHeart, 400);