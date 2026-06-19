const navButtons = Array.from(document.querySelectorAll(".steps__item"));
const panels = Array.from(document.querySelectorAll(".panel"));
const form = document.querySelector(".task-form");

function activatePanel(id) {
  panels.forEach((panel) => panel.classList.toggle("is-active", panel.id === id));
  navButtons.forEach((button) => {
    const isActive = button.dataset.target === id;
    button.classList.toggle("is-active", isActive);
    button.setAttribute("aria-current", isActive ? "step" : "false");
  });
}

navButtons.forEach((button) => {
  button.addEventListener("click", () => activatePanel(button.dataset.target));
});

form.addEventListener("submit", (event) => {
  event.preventDefault();
  form.querySelector("output").textContent = "Данные не отправлены, но форма работает.";
});
