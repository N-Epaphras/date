
// Switch between website screens
function showPage(pageId) {

    document.querySelectorAll(".screen").forEach(page => {
        page.classList.remove("active");
    });

    document.getElementById(pageId).classList.add("active");
}


// Open the invitation
function openInvitation() {
    showPage("welcome");
}


// YES button
function sayYes() {
    showPage("datePage");
}


// NO button
function sayNo() {
    showPage("noPage");
}


// Set the earliest selectable date to today
const dateInput = document.getElementById("date");

const today = new Date();
const localToday =
    today.getFullYear() + "-" +
    String(today.getMonth() + 1).padStart(2, "0") + "-" +
    String(today.getDate()).padStart(2, "0");

dateInput.min = localToday;


// Confirm the selected date
function confirmDate() {

    const date = document.getElementById("date").value;
    const time = document.getElementById("time").value;

    const placeSelect = document.getElementById("place");

    // Get the currently selected location
    const place = placeSelect.value;

    if (!date || !time || !place) {
        alert("Please complete all the details ");
        return;
    }

    const selectedDate = new Date(date + "T" + time);

    if (selectedDate <= new Date()) {
        alert("Please choose a future date and time ");
        return;
    }

    document.getElementById("finalDate").innerText =
        "📅 Date: " + selectedDate.toDateString();

    document.getElementById("finalTime").innerText =
        "⏰ Time: " + time;

    document.getElementById("finalPlace").innerText =
        "📍 Place: " + place;

    showPage("finalPage");

    startCountdown(selectedDate);

    celebrate();
}

// Countdown
let countdownInterval;

function startCountdown(targetDate) {

    clearInterval(countdownInterval);

    function updateCountdown() {

        const now = new Date();
        const difference = targetDate - now;

        if (difference <= 0) {

            document.getElementById("countdown").innerHTML =
                "<h2>Today is our special day! </h2>";

            clearInterval(countdownInterval);
            return;
        }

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

        document.getElementById("countdown").innerHTML = `
            <div class="time-box">
                <strong>${days}</strong>
                <small>Days</small>
            </div>

            <div class="time-box">
                <strong>${hours}</strong>
                <small>Hours</small>
            </div>

            <div class="time-box">
                <strong>${minutes}</strong>
                <small>Minutes</small>
            </div>

            <div class="time-box">
                <strong>${seconds}</strong>
                <small>Seconds</small>
            </div>
        `;
    }

    updateCountdown();

    countdownInterval = setInterval(updateCountdown, 1000);
}


// Background music
const music = document.getElementById("backgroundMusic");

async function toggleMusic() {

    const musicButton = document.getElementById("musicButton");

    if (music.paused) {

        try {
            await music.play();

            musicButton.innerText = "⏸ Pause Music";
        } catch (error) {
            alert("Please add music.mp3 to your project folder first.");
        }

    } else {

        music.pause();

        musicButton.innerText = "🎵 Play Music";
    }
}


// Floating background hearts
function createFloatingHeart() {

    const heart = document.createElement("div");

    heart.className = "floating-heart";

    heart.innerHTML = ["❤️", "💕", "💗", "💖"][
        Math.floor(Math.random() * 4)
    ];

    heart.style.left = Math.random() * 100 + "vw";

    heart.style.animationDuration =
        (4 + Math.random() * 4) + "s";

    document.body.appendChild(heart);

    setTimeout(() => heart.remove(), 8000);
}

setInterval(createFloatingHeart, 700);


// Celebration animation
function celebrate() {

    for (let i = 0; i < 35; i++) {

        setTimeout(() => {

            const heart = document.createElement("div");

            heart.className = "celebration";

            heart.innerHTML = ["❤️", "💖", "💕", "✨"][
                Math.floor(Math.random() * 4)
            ];

            heart.style.left = Math.random() * 100 + "vw";

            document.body.appendChild(heart);

            setTimeout(() => heart.remove(), 3000);

        }, i * 80);
    }
}


// WhatsApp sharing
function shareOnWhatsApp() {

    const date = document.getElementById("finalDate").innerText;
    const time = document.getElementById("finalTime").innerText;
    const place = document.getElementById("finalPlace").innerText;

    const message =
        "Hey! ❤️ Our date is confirmed!\n\n" +
        date + "\n" +
        time + "\n" +
        place + "\n\n" +
        "Looking forward to it! 🥰";

    const whatsappURL =
        "https://wa.me/?text=" + encodeURIComponent(message);

    window.open(whatsappURL, "_blank");
}
