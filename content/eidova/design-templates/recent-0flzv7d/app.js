const radar = document.querySelector(".radar");
const button = document.querySelector(".toggle");
if (radar && button) {
  button.addEventListener("click", () => {
    const paused = button.getAttribute("aria-pressed") === "true";
    radar.dataset.running = String(paused);
    button.setAttribute("aria-pressed", String(!paused));
    button.querySelector(".toggle-label").textContent = paused ? "Pause scan" : "Resume scan";
    button.querySelector("span").textContent = paused ? "Ⅱ" : "▶";
  });
}