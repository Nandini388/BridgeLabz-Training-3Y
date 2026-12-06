(() => {
  const box = document.querySelector("#mouse-box");
  const coordinates = document.querySelector("#mouse-coordinates");

  box.addEventListener("mousemove", (event) => {
    coordinates.textContent = `clientX: ${event.clientX}, clientY: ${event.clientY}`;
  });

  box.addEventListener("dblclick", (event) => {
    const bounds = box.getBoundingClientRect();
    const dot = document.createElement("span");
    dot.className = "mouse-dot";
    dot.setAttribute("aria-label", "Double-click marker");
    dot.style.left = `${event.clientX - bounds.left}px`;
    dot.style.top = `${event.clientY - bounds.top}px`;
    box.append(dot);
  });
})();
