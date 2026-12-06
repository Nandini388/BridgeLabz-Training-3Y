(() => {
  const textarea = document.querySelector("#counter-text");
  const counter = document.querySelector("#char-counter");
  const reset = document.querySelector("#counter-reset");
  const maximum = 100;

  function updateCounter() {
    const remaining = maximum - textarea.value.length;
    counter.textContent = `${remaining} character${remaining === 1 ? "" : "s"} remaining`;
    counter.classList.toggle("warning", remaining <= 20 && remaining > 0);
    counter.classList.toggle("danger", remaining === 0);
  }

  // Block keystrokes that would add text once the limit has been reached.
  textarea.addEventListener("keydown", (event) => {
    const editingKeys = ["Backspace", "Delete", "ArrowLeft", "ArrowRight", "ArrowUp", "ArrowDown", "Home", "End", "Tab"];
    const isShortcut = event.ctrlKey || event.metaKey;
    if (textarea.value.length >= maximum && !editingKeys.includes(event.key) && !isShortcut) {
      event.preventDefault();
    }
  });

  // Limit pasted text too, while preserving the selected text replacement.
  textarea.addEventListener("paste", (event) => {
    event.preventDefault();
    const pastedText = event.clipboardData.getData("text");
    const start = textarea.selectionStart;
    const end = textarea.selectionEnd;
    const available = maximum - (textarea.value.length - (end - start));
    const insertedText = pastedText.slice(0, Math.max(0, available));
    textarea.setRangeText(insertedText, start, end, "end");
    updateCounter();
  });

  textarea.addEventListener("input", updateCounter);
  reset.addEventListener("click", () => {
    textarea.value = "";
    updateCounter();
    textarea.focus();
  });
  updateCounter();
})();
