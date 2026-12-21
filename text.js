
// OPEN THE SURPRISE SECTION

function showSurprise() {

    const surprise = document.getElementById("surprise");

    surprise.style.display = "block";

    surprise.scrollIntoView({
        behavior: "smooth"
    });
}


// OPEN LOVE LETTER

function openLetter() {

    const envelope = document.getElementById("envelope");
    const letter = document.getElementById("letterContent");

    envelope.style.display = "none";
    letter.style.display = "block";

    letter.scrollIntoView({
        behavior: "smooth",
        block: "center"
    });
}


// CLOSE LOVE LETTER

function closeLetter() {

    const envelope = document.getElementById("envelope");
    const letter = document.getElementById("letterContent");

    letter.style.display = "none";
    envelope.style.display = "block";

    envelope.scrollIntoView({
        behavior: "smooth",
        block: "center"
    });
}


// FLOATING HEARTS ANIMATION

function createHeart() {

    const container = document.getElementById("hearts");

    const heart = document.createElement("span");

    heart.classList.add("floating-heart");

    heart.innerHTML = ["❤️", "💗", "💕", "💖", "🌸"][
        Math.floor(Math.random() * 5)
    ];

    heart.style.left = Math.random() * 100 + "vw";

    heart.style.fontSize =
        (Math.random() * 20 + 15) + "px";

    heart.style.animationDuration =
        (Math.random() * 4 + 4) + "s";

    container.appendChild(heart);

    setTimeout(() => {
        heart.remove();
    }, 8000);
}


// CREATE HEARTS EVERY 500 MILLISECONDS

setInterval(createHeart, 500);
v