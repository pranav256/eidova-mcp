const form = document.querySelector(".contact-form");
const status = document.querySelector(".status");
if (form && status) {
  form.addEventListener("submit", (event) => {
    event.preventDefault();
    if (!form.reportValidity()) return;
    status.textContent = "Thanks. This demo did not send or store your address.";
    form.reset();
  });
}