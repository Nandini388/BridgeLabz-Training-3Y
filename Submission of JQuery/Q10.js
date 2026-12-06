$(function () {
  const registeredEmails = new Set(["student@example.com"]);
  const form = $("#registration-form");

  function validateName() {
    const input = $("#registration-name");
    const valid = input.val().trim().length > 0;
    input.toggleClass("invalid", !valid);
    $("#name-error").text(valid ? "" : "Name is required.");
    return valid;
  }

  function validateEmail() {
    const input = $("#registration-email");
    const value = input.val().trim();
    const validFormat = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
    const unique = value && !registeredEmails.has(value.toLowerCase());
    const valid = validFormat && unique;
    input.toggleClass("invalid", !valid);
    $("#email-error").text(!value ? "Email is required." : (!validFormat ? "Enter a valid email address." : (!unique ? "This email is already registered." : "")));
    return valid;
  }

  function validatePassword() {
    const input = $("#registration-password");
    const valid = input.val().length >= 8;
    input.toggleClass("invalid", !valid);
    $("#password-error").text(valid ? "" : "Password must contain at least 8 characters.");
    return valid;
  }

  $("#registration-name").on("input", validateName);
  $("#registration-email").on("input", validateEmail);
  $("#registration-password").on("input", validatePassword);

  form.on("submit", function (event) {
    event.preventDefault();
    const isValid = [validateName(), validateEmail(), validatePassword()].every(Boolean);
    if (!isValid) { $("#registration-success").prop("hidden", true); return; }
    registeredEmails.add($("#registration-email").val().trim().toLowerCase());
    $("#registration-success").prop("hidden", false);
    form[0].reset();
    $(".invalid").removeClass("invalid");
  });
});
