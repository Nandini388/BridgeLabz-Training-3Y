(() => {
  const form = document.querySelector("#multi-step-form");
  const steps = [...form.querySelectorAll(".form-step")];
  const backButton = document.querySelector("#step-back");
  const nextButton = document.querySelector("#step-next");
  const summary = document.querySelector("#step-summary");
  const fields = [
    document.querySelector("#step-name"),
    document.querySelector("#step-email"),
    document.querySelector("#step-password")
  ];
  const errorIds = ["name-error", "email-error", "password-error"];
  let currentStep = 0;

  function showStep() {
    steps.forEach((step, index) => { step.hidden = index !== currentStep; });
    backButton.disabled = currentStep === 0;
    nextButton.textContent = currentStep === steps.length - 1 ? "Finish" : "Next";
    fields[currentStep].focus();
  }

  function validateCurrentStep() {
    const field = fields[currentStep];
    const error = document.getElementById(errorIds[currentStep]);
    let message = "";
    if (!field.value.trim()) message = "This field is required.";
    else if (field.type === "email" && !field.validity.valid) message = "Enter a valid email address.";
    else if (field.type === "password" && field.value.length < 6) message = "Use at least 6 characters.";
    error.textContent = message;
    return !message;
  }

  nextButton.addEventListener("click", () => {
    if (!validateCurrentStep()) return;
    if (currentStep < steps.length - 1) {
      currentStep += 1;
      showStep();
    } else {
      summary.innerHTML = "";
      const heading = document.createElement("strong");
      heading.textContent = "All steps complete";
      const details = document.createElement("p");
      details.textContent = `Name: ${fields[0].value.trim()} · Email: ${fields[1].value.trim()}`;
      summary.append(heading, details);
      summary.hidden = false;
      nextButton.disabled = true;
    }
  });

  backButton.addEventListener("click", () => {
    if (currentStep > 0) {
      currentStep -= 1;
      showStep();
    }
  });

  fields.forEach((field, index) => field.addEventListener("input", () => {
    document.getElementById(errorIds[index]).textContent = "";
  }));
  showStep();
})();
