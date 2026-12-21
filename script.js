
// MOBILE NAVIGATION

const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

menuToggle.addEventListener("click", () => {
    navLinks.classList.toggle("active");
});

document.querySelectorAll(".nav-links a").forEach(link => {
    link.addEventListener("click", () => {
        navLinks.classList.remove("active");
    });
});


// OPEN LOVE LETTER

const openButton = document.getElementById("openLetter");
const envelope = document.getElementById("envelope");
const letterContent = document.getElementById("letterContent");

openButton.addEventListener("click", () => {
    envelope.classList.add("open");
    letterContent.classList.remove("hidden");
    openButton.textContent = "Letter Opened 💗";
    openButton.disabled = true;
});


// FLOATING HEARTS

function createHeart() {
    const heart = document.createElement("span");

    heart.className = "floating-heart";
    heart.textContent = ["💗", "💕", "♡", "💖"][
        Math.floor(Math.random() * 4)
    ];

    heart.style.left = Math.random() * 100 + "vw";
    heart.style.fontSize = (15 + Math.random() * 20) + "px";

    document.body.appendChild(heart);

    setTimeout(() => {
        heart.remove();
    }, 7000);
}

setInterval(createHeart, 1000);


// MONTHSARY DATE AND COUNTDOWN

// CHANGE THIS TO YOUR ACTUAL START DATE.
const startDate = new Date(2026, 0, 21);

function getNextMonthsary(date, now) {
    let months =
        (now.getFullYear() - date.getFullYear()) * 12 +
        now.getMonth() - date.getMonth();

    let nextDate = new Date(
        date.getFullYear(),
        date.getMonth() + months,
        date.getDate()
    );

    if (nextDate <= now) {
        months++;
        nextDate = new Date(
            date.getFullYear(),
            date.getMonth() + months,
            date.getDate()
        );
    }

    return nextDate;
}

function updateCountdown() {
    const now = new Date();
    const nextDate = getNextMonthsary(startDate, now);

    document.getElementById("startDateDisplay").textContent =
        startDate.toLocaleDateString("en-US", {
            year: "numeric",
            month: "long",
            day: "numeric"
        });

    const difference = nextDate - now;

    const days = Math.floor(
        difference / (1000 * 60 * 60 * 24)
    );

    const hours = Math.floor(
        (difference / (1000 * 60 * 60)) % 24
    );

    const minutes = Math.floor(
        (difference / (1000 * 60)) % 60
    );

    document.getElementById("countdown").textContent =
        `${days} days, ${hours} hours, ${minutes} minutes 💗`;
}

updateCountdown();
setInterval(updateCountdown, 60000);


// SURPRISE BUTTON

const surpriseButton = document.getElementById("surpriseButton");
const surpriseMessage = document.getElementById("surpriseMessage");

surpriseButton.addEventListener("click", () => {
    surpriseMessage.classList.remove("hidden");
    surpriseButton.textContent = "Surprise Unlocked! 💖";
});
