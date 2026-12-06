(() => {
  const dropdown = document.querySelector("#custom-dropdown");
  const toggle = document.querySelector("#dropdown-toggle");
  const options = document.querySelector("#dropdown-options");

  function setOpen(isOpen) {
    options.hidden = !isOpen;
    toggle.setAttribute("aria-expanded", String(isOpen));
  }

  toggle.addEventListener("click", () => {
    setOpen(options.hidden);
  });

  options.addEventListener("click", (event) => {
    const option = event.target.closest("[data-option]");
    if (!option) return;
    toggle.textContent = option.getAttribute("data-option");
    setOpen(false);
  });

  // Capture the click before it reaches page elements and close only for outside clicks.
  document.addEventListener("click", (event) => {
    if (!dropdown.contains(event.target)) setOpen(false);
  }, true);
})();
