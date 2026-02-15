const envelope = document.getElementById("envelope-container");
const letterContainer = document.getElementById("letter-container");
const windowBox = document.getElementById("letter-window");
const stepProposal = document.getElementById("step-proposal");
const stepYippee = document.getElementById("step-yippee");
const stepLetter = document.getElementById("step-letter");
const yesBtn = document.getElementById("yesBtn");
const noBtn = document.getElementById("noBtn");
const nextBtn = document.getElementById("next-btn");

envelope.addEventListener("click", () => {
    envelope.style.display = "none";
    letterContainer.style.display = "flex";
    setTimeout(() => { windowBox.classList.add("open"); }, 50);
});

noBtn.addEventListener("mouseover", moveNoButton);
noBtn.addEventListener("touchstart", (e) => {
    e.preventDefault(); // Mobile par click hone se pehle bhagaye
    moveNoButton();
});

function moveNoButton() {
    // Screen ke boundaries ke andar rakhega
    const x = Math.random() * (window.innerWidth - 100);
    const y = Math.random() * (window.innerHeight - 50);
    noBtn.style.position = "fixed";
    noBtn.style.left = `${x}px`;
    noBtn.style.top = `${y}px`;
    noBtn.style.zIndex = "1000";
}

yesBtn.addEventListener("click", () => {
    stepProposal.style.display = "none";
    stepYippee.style.display = "block";
});

nextBtn.addEventListener("click", () => {
    stepYippee.style.display = "none";
    stepLetter.style.display = "flex";
    windowBox.style.paddingTop = "100px"; // Mobile fit
});