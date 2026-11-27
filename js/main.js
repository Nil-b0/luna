const audio = document.getElementById("moonMusic");
const toggle = document.getElementById("soundToggle");
const label = document.getElementById("soundLabel");

toggle.addEventListener("click", async () => {
  if (audio.paused) {
    try {
      await audio.play();
      toggle.setAttribute("aria-pressed", "true");
      label.textContent = "PAUSE CLAIR DE LUNE";
    } catch (error) {
      label.textContent = "ADD YOUR AUDIO FILE";
      console.warn("Add a licensed recording at assets/clair-de-lune.mp3.", error);
    }
  } else {
    audio.pause();
    toggle.setAttribute("aria-pressed", "false");
    label.textContent = "PLAY CLAIR DE LUNE";
  }
});
audio.addEventListener("ended", () => {
  toggle.setAttribute("aria-pressed", "false");
  label.textContent = "PLAY CLAIR DE LUNE";
});


// A tiny floating drawer of original, short poems.
const poemToggle = document.getElementById("poemToggle");
const poemPanel = document.getElementById("poemPanel");
const poemClose = document.getElementById("poemClose");
const poemNext = document.getElementById("poemNext");
const poemText = document.getElementById("poemText");

const littlePoems = [
  "The night keeps its silver\nwhere the day lets go;\nthe Moon says nothing,\nand still we look below.",
  "A crater is a memory\nthat learned to hold its shape;\nlight crosses its quiet rim\nand makes a map of escape.",
  "No hurried answer,\nno grand design—\njust borrowed light\nand a little time.",
  "I asked the dark for distance;\nit answered with a sphere.\nSome things are far away\nand somehow always near."
];
let poemIndex = 0;

function setPoemOpen(open) {
  if (!poemPanel || !poemToggle) return;
  poemPanel.classList.toggle("is-open", open);
  poemPanel.setAttribute("aria-hidden", String(!open));
  poemToggle.setAttribute("aria-expanded", String(open));
}
if (poemToggle) poemToggle.addEventListener("click", () => {
  setPoemOpen(!poemPanel.classList.contains("is-open"));
});
if (poemClose) poemClose.addEventListener("click", () => setPoemOpen(false));
if (poemNext) poemNext.addEventListener("click", () => {
  poemIndex = (poemIndex + 1) % littlePoems.length;
  poemText.textContent = littlePoems[poemIndex];
});
