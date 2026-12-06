(() => {
  const body = document.body;
  const status = document.querySelector("#theme-status");
  const themeNames = { light: "Light", dark: "Dark", blue: "Blue" };

  document.querySelectorAll("[data-theme-choice]").forEach((button) => {
    button.addEventListener("click", () => {
      const theme = button.getAttribute("data-theme-choice");
      // setAttribute updates both the custom theme value and the body's theme class.
      body.setAttribute("data-theme", theme);
      body.setAttribute("class", `theme-${theme}`);
      status.textContent = `Current theme: ${themeNames[theme]}`;
    });
  });
})();
