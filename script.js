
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


// TWINKLING STARS

const stars = document.getElementById("stars");

for (let i = 0; i < 65; i++) {
    const star = document.createElement("span");

    star.className = "star";
    star.textContent = "✦";
    star.style.left = Math.random() * 100 + "%";
    star.style.top = Math.random() * 100 + "%";
    star.style.fontSize = (5 + Math.random() * 12) + "px";
    star.style.animationDelay = Math.random() * 3 + "s";

    stars.appendChild(star);
}


// FLOATING HEARTS

function createHeart() {
    const heart = document.createElement("span");

    heart.className = "floating-heart";
    heart.textContent = ["💙", "💜", "♡", "✨"][
        Math.floor(Math.random() * 4)
    ];

    heart.style.left = Math.random() * 100 + "vw";
    heart.style.fontSize = (15 + Math.random() * 15) + "px";

    document.body.appendChild(heart);

    setTimeout(() => {
        heart.remove();
    }, 6000);
}

setInterval(createHeart, 1500);


// LOVE LETTER

const openLetter = document.getElementById("openLetter");
const closeLetter = document.getElementById("closeLetter");
const envelope = document.getElementById("envelope");
const letterContent = document.getElementById("letterContent");

openLetter.addEventListener("click", () => {
    envelope.classList.add("open");
    letterContent.classList.remove("hidden");
    openLetter.textContent = "Your Letter Is Open! 💜";
    openLetter.disabled = true;
});

closeLetter.addEventListener("click", () => {
    envelope.classList.remove("open");
    letterContent.classList.add("hidden");
    openLetter.textContent = "Open Your Letter 💌";
    openLetter.disabled = false;
});


// PHOTO GALLERY


const photos = [
    {
        src: "images/photo1.jpg",
        caption: "The beginning of our beautiful story 💜"
    },
    {
        src: "images/photo2.jpg",
        caption: "One of my favorite moments with you ✨"
    },
    {
        src: "images/photo3.jpg",
        caption: "Forever in our memories 🌙"
    },
    {
        src: "images/photo4.jpg",
        caption: "Every little moment means everything 🥹"
    },
    {
        src: "images/photo5.jpg",
        caption: "A memory I will always treasure 💗"
    },
    {
        src: "images/photo6.jpg",
        caption: "My favorite kind of happiness ☁️"
    },
    {
        src: "images/photo7.jpg",
        caption: "Another beautiful chapter of us 📖"
    },
    {
        src: "images/photo8.jpg",
        caption: "Making memories, one picture at a time 📸"
    },
    {
        src: "images/photo9.jpg",
        caption: "Little moments, endless memories ⭐"
    },
    {
        src: "images/photo10.jpg",
        caption: "Here's to more beautiful memories together 🦋"
    },
    {
        src: "images/photo11.jpg",
        caption: "And my favorite story is still ours 💜"
    }
];


let currentPhoto = 0;

const galleryImage = document.getElementById("galleryImage");
const photoCaption = document.getElementById("photoCaption");
const photoCounter = document.getElementById("photoCounter");

function showPhoto() {
    galleryImage.src = photos[currentPhoto].src;
    galleryImage.alt = photos[currentPhoto].caption;
    photoCaption.textContent = photos[currentPhoto].caption;

    photoCounter.textContent =
        `${currentPhoto + 1} / ${photos.length}`;
}

document.getElementById("nextPhoto").addEventListener("click", () => {
    currentPhoto = (currentPhoto + 1) % photos.length;
    showPhoto();
});

document.getElementById("prevPhoto").addEventListener("click", () => {
    currentPhoto =
        (currentPhoto - 1 + photos.length) % photos.length;
    showPhoto();
});

showPhoto();


// MONTHSARY COUNTDOWN

// August 11, 2026
const startDate = new Date(2026, 7, 11);

document.getElementById("startDateDisplay").textContent =
    startDate.toLocaleDateString("en-US", {
        month: "long",
        day: "numeric",
        year: "numeric"
    });

function getNextMonthsary(now) {
    let months =
        (now.getFullYear() - startDate.getFullYear()) * 12 +
        now.getMonth() - startDate.getMonth();

    let nextDate = new Date(
        startDate.getFullYear(),
        startDate.getMonth() + months,
        startDate.getDate()
    );

    if (nextDate <= now) {
        months++;

        nextDate = new Date(
            startDate.getFullYear(),
            startDate.getMonth() + months,
            startDate.getDate()
        );
    }

    return nextDate;
}

function updateCountdown() {
    const now = new Date();
    const nextDate = getNextMonthsary(now);

    const difference = Math.max(0, nextDate - now);

    const days = Math.floor(
        difference / (1000 * 60 * 60 * 24)
    );

    const hours = Math.floor(
        (difference / (1000 * 60 * 60)) % 24
    );

    const minutes = Math.floor(
        (difference / (1000 * 60)) % 60
    );

    const seconds = Math.floor(
        (difference / 1000) % 60
    );

    document.getElementById("days").textContent =
        String(days).padStart(2, "0");

    document.getElementById("hours").textContent =
        String(hours).padStart(2, "0");

    document.getElementById("minutes").textContent =
        String(minutes).padStart(2, "0");

    document.getElementById("seconds").textContent =
        String(seconds).padStart(2, "0");
}

updateCountdown();
setInterval(updateCountdown, 1000);


// SURPRISE BUTTON

const surpriseButton = document.getElementById("surpriseButton");
const surpriseMessage = document.getElementById("surpriseMessage");
const giftIcon = document.getElementById("giftIcon");

surpriseButton.addEventListener("click", () => {
    surpriseMessage.classList.remove("hidden");

    surpriseButton.textContent = "Surprise Unlocked! 💙";
    surpriseButton.disabled = true;

    giftIcon.textContent = "🎉";

    for (let i = 0; i < 12; i++) {
        setTimeout(createHeart, i * 150);
    }
});


// BACK TO TOP BUTTON

const topButton = document.getElementById("topButton");

window.addEventListener("scroll", () => {
    if (window.scrollY > 400) {
        topButton.classList.add("show");
    } else {
        topButton.classList.remove("show");
    }
});

topButton.addEventListener("click", () => {
    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });
});


// VIDEO PLAYER

const ourVideo = document.getElementById("ourVideo");

ourVideo.addEventListener("error", () => {
    console.error(
        "Video could not be loaded. Check videos/our-video.mp4."
    );
});

console.log("Our Forever Universe website is ready! 💙💜");

