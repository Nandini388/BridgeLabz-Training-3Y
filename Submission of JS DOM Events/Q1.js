(() => {
  const form = document.querySelector("#product-form");
  const input = document.querySelector("#product-input");
  const list = document.querySelector("#product-list");
  let activeEdit = null;

  function finishEditing(item) {
    if (!item) return;
    const editor = item.querySelector(".product-edit-input");
    if (!editor) return;
    const name = editor.value.trim();
    if (name) item.querySelector(".product-name").textContent = name;
    editor.remove();
    item.querySelector(".product-name").hidden = false;
    item.querySelector('[data-action="edit"]').textContent = "Edit";
    activeEdit = null;
  }

  function beginEditing(item) {
    if (activeEdit && activeEdit !== item) finishEditing(activeEdit);
    const name = item.querySelector(".product-name");
    const editor = document.createElement("input");
    editor.className = "product-edit-input";
    editor.value = name.textContent;
    editor.setAttribute("aria-label", "Edit product name");
    name.hidden = true;
    item.insertBefore(editor, name);
    item.querySelector('[data-action="edit"]').textContent = "Save";
    activeEdit = item;
    editor.focus();
    editor.select();
  }

  form.addEventListener("submit", (event) => {
    event.preventDefault();
    const value = input.value.trim();
    if (!value) return;
    const item = document.createElement("li");
    const name = document.createElement("span");
    name.className = "product-name";
    name.textContent = value;
    const editButton = document.createElement("button");
    editButton.type = "button";
    editButton.dataset.action = "edit";
    editButton.textContent = "Edit";
    const deleteButton = document.createElement("button");
    deleteButton.type = "button";
    deleteButton.dataset.action = "delete";
    deleteButton.className = "secondary";
    deleteButton.textContent = "Delete";
    item.append(name, editButton, deleteButton);
    list.append(item);
    input.value = "";
    input.focus();
  });

  // One listener on the parent UL handles buttons for every current or future item.
  list.addEventListener("click", (event) => {
    const button = event.target.closest("button[data-action]");
    if (!button || !list.contains(button)) return;
    const item = button.closest("li");
    if (button.dataset.action === "delete") {
      if (activeEdit === item) activeEdit = null;
      item.remove();
    } else if (item.querySelector(".product-edit-input")) {
      finishEditing(item);
    } else {
      beginEditing(item);
    }
  });

  // Clicking elsewhere auto-saves the active inline edit.
  document.addEventListener("click", (event) => {
    if (activeEdit && !activeEdit.contains(event.target)) finishEditing(activeEdit);
  });

  list.addEventListener("keydown", (event) => {
    if (event.key === "Enter" && event.target.matches(".product-edit-input")) {
      finishEditing(event.target.closest("li"));
    }
    if (event.key === "Escape" && event.target.matches(".product-edit-input")) {
      const item = event.target.closest("li");
      event.target.value = item.querySelector(".product-name").textContent;
      finishEditing(item);
    }
  });
})();
