// Show a message after a valid submission
const form = document.getElementById("form");
const message = document.getElementById("message");
form.addEventListener("submit", e => {
  e.preventDefault();
  message.textContent = "Registration submitted!";
});
form.addEventListener("reset", () => message.textContent = "");
