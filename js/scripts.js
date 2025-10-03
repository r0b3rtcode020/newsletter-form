const form = document.getElementById("form");
const emailInput = document.getElementById("email");
const errorMessage = document.querySelector(".newsletter__form-error");
const modal = document.querySelector(".newsletter__modal");
const dismissButton = modal.querySelector(".newsletter__button");
const emailDisplay = modal.querySelector(".newsletter__modal-text span");

const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

// Validation
const isValidEmail = email => emailRegex.test(email);

// Show/hide error
const toggleError = show => {
  emailInput.classList.toggle("error-email", show);
  errorMessage.classList.toggle("is-visible", show);
};

// Show error only when leaving the field (blur)
emailInput.addEventListener("blur", () => {
  const email = emailInput.value.trim();
  if (email === "" || !isValidEmail(email)) {
    toggleError(true);
  }
});

// While typing, if the error is corrected, we remove it
emailInput.addEventListener("input", () => {
  const email = emailInput.value.trim();
  if (isValidEmail(email)) {
    toggleError(false);
  }
});

// Form submission
form.addEventListener("submit", e => {
  e.preventDefault();

  const data = Object.fromEntries(new FormData(e.target));
  const email = data.email.trim();

  if (!isValidEmail(email)) {
    toggleError(true);
    return;
  }

  toggleError(false);
  emailDisplay.textContent = email;
  modal.showModal();
  form.reset();
});

// Close modal
dismissButton.addEventListener("click", () => modal.close());
