
const birthdate = new Date("2001-04-15T00:00:00");
const lifeExpectancyYears = 78;
const deathDate = new Date(birthdate);
deathDate.setFullYear(birthdate.getFullYear() + lifeExpectancyYears);

const quotes = [
    "“Some people never go crazy. What truly horrible lives they must lead.” – Charles Bukowski",
    "“Never drink unless you’re alone or with somebody.”",
    "“If you climb in the saddle, be ready for the ride.”"
];
let quoteIndex = 0;
const quoteBox = document.getElementById("quote");

function updateQuote() {
    quoteBox.textContent = quotes[quoteIndex];
    quoteIndex = (quoteIndex + 1) % quotes.length;
}
updateQuote();
setInterval(updateQuote, 15000);

const countdownEl = document.getElementById("countdown");

function updateCountdown() {
    const now = new Date();
    let diff = deathDate - now;
    if (diff < 0) diff = 0;

    const seconds = Math.floor(diff / 1000) % 60;
    const minutes = Math.floor(diff / 60000) % 60;
    const hours = Math.floor(diff / 3600000) % 24;
    const days = Math.floor(diff / 86400000);
    const weeks = Math.floor(days / 7);
    const years = Math.floor(weeks / 52);

    countdownEl.textContent = `${years}y ${weeks % 52}w ${days % 7}d ${hours}h ${minutes}m ${seconds}s remaining`;
}

setInterval(updateCountdown, 1000);
updateCountdown();

const grid = document.getElementById("weeks-grid");
const totalWeeks = lifeExpectancyYears * 52;

function generateGrid() {
    const now = new Date();
    const livedWeeks = Math.floor((now - birthdate) / (7 * 86400000));
    for (let i = 0; i < totalWeeks; i++) {
        const box = document.createElement("div");
        box.classList.add("week");
        if (i < livedWeeks) box.classList.add("past");
        grid.appendChild(box);
    }
}
generateGrid();
