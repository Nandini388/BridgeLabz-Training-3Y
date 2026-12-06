(() => {
  const form = document.querySelector("#validation-form");
  const nameField = document.querySelector("#full-name");
  const emailField = document.querySelector("#form-email");
  const passwordField = document.querySelector("#form-password");
  const success = document.querySelector("#submit-success");

  const fields = [
    { input: nameField, error: document.querySelector("#full-name-error"), validate: (value) => value.trim() ? "" : "Name is required." },
    { input: emailField, error: document.querySelector("#form-email-error"), validate: (value) => {
      if (!value.trim()) return "Email is required.";
      return value.includes("@") && emailField.validity.valid ? "" : "Enter a valid email address containing @.";
    }},
    { input: passwordField, error: document.querySelector("#form-password-error"), validate: (value) => {
      if (value.length === 0) return "Password is required.";
      return value.length >= 6 ? "" : "Password must be at least 6 characters.";
    }}
  ];

  function validateField(field) {
    const message = field.validate(field.input.value);
    field.error.textContent = message;
    field.input.setAttribute("aria-invalid", String(Boolean(message)));
    return !message;
  }

  fields.forEach((field) => {
    field.input.addEventListener("input", () => {
      validateField(field);
      success.hidden = true;
    });
  });

  form.addEventListener("submit", (event) => {
    // This demo validates locally and never sends the form to a server.
    event.preventDefault();
    const allValid = fields.map(validateField).every(Boolean);
    success.hidden = !allValid;
  });
})();
