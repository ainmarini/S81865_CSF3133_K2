// Coach Contact button interaction
const contactBtn = document.getElementById("contact-coach-btn");
const contactInfo = document.getElementById("contact-info");

contactBtn.addEventListener("click", function () {
    contactInfo.textContent = "Email Coach Daniel at coach.daniel@kampusfit.edu.my or visit the Fitness Studio (Mon–Fri, 4:00 PM – 6:30 PM).";
});

// Form completion progress bar (25% per filled required field, 4 fields total)
const form = document.getElementById("membership-form");
const trackedFields = [
    document.getElementById("full-name"),
    document.getElementById("email"),
    document.getElementById("phone"),
    document.getElementById("activity")
];

const progressBar = document.getElementById("form-progress-bar");
const progressPercent = document.getElementById("progress-percent");
const readyMessage = document.getElementById("ready-message");
const formFeedback = document.getElementById("form-feedback");

function updateCompletionProgress() {
    let completedCount = 0;

    trackedFields.forEach(function (field) {
        if (field.value.trim() !== "") {
            completedCount++;
        }
    });

    const percentage = completedCount * 25;
    progressBar.style.width = percentage + "%";
    progressPercent.textContent = percentage + "%";

    if (percentage === 100) {
        readyMessage.textContent = "Ready to submit!";
    } else {
        readyMessage.textContent = "";
    }
}

trackedFields.forEach(function (field) {
    field.addEventListener("input", updateCompletionProgress);
    field.addEventListener("change", updateCompletionProgress);
});

// Handle form submission validation
form.addEventListener("submit", function (event) {
    event.preventDefault();

    const allFilled = trackedFields.every(function (field) {
        return field.value.trim() !== "";
    });

    if (!allFilled) {
        formFeedback.style.color = "#b91c1c";
        formFeedback.textContent = "Please complete all required fields before submitting.";
        return;
    }

    formFeedback.style.color = "#15803d";
    formFeedback.textContent = "Thank you for joining KampusFit Club! Your membership request has been recorded.";
    form.reset();
    updateCompletionProgress();
});

// Initialize progress bar state on load
updateCompletionProgress();