// Automatic slideshow logic
let slideIndex = 0;

function showSlides() {
    const slides = document.getElementsByClassName("slide");
    if (slides.length === 0) {
        return;
    }

    for (let i = 0; i < slides.length; i++) {
        slides[i].style.display = "none";
    }

    slideIndex++;
    if (slideIndex > slides.length) {
        slideIndex = 1;
    }

    slides[slideIndex - 1].style.display = "block";
    setTimeout(showSlides, 3000);
}

showSlides();

// Volunteer registration progress bar, reset, and completion state
let progress = 0;
const joinBtn = document.getElementById("join");
const resetBtn = document.getElementById("reset");
const barEl = document.getElementById("bar");
const progressTextEl = document.getElementById("progress-text");
const statusMessageEl = document.getElementById("status-message");

function updateProgressUI() {
    barEl.style.width = progress + "%";
    progressTextEl.textContent = progress + "%";

    if (progress >= 100) {
        progress = 100;
        barEl.style.width = "100%";
        progressTextEl.textContent = "100%";
        statusMessageEl.textContent = "Registration full!";
        joinBtn.disabled = true;
    } else {
        statusMessageEl.textContent = "";
        joinBtn.disabled = false;
    }
}

joinBtn.addEventListener("click", function () {
    if (progress < 100) {
        progress += 10;
        updateProgressUI();
    }
});

resetBtn.addEventListener("click", function () {
    progress = 0;
    updateProgressUI();
});

// Independent collapsible FAQ panels
const faqButtons = document.querySelectorAll(".collapsible");

faqButtons.forEach(function (button) {
    button.addEventListener("click", function () {
        const panel = this.nextElementSibling;
        if (!panel || !panel.classList.contains("content")) {
            return;
        }

        if (panel.style.display === "block") {
            panel.style.display = "none";
        } else {
            panel.style.display = "block";
        }
    });
});