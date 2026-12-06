(() => {
  const gallery = document.querySelector("#gallery");
  const modal = document.querySelector("#image-modal");
  const modalContent = modal.querySelector(".modal-content");
  const modalImage = document.querySelector("#modal-image");
  const caption = document.querySelector("#modal-caption");
  const closeButton = document.querySelector("#modal-close");

  function closeModal() {
    modal.setAttribute("aria-hidden", "true");
    modalImage.src = "";
  }

  gallery.addEventListener("click", (event) => {
    const image = event.target.closest("img");
    if (!image) return;
    modalImage.src = image.src.replace("/400/260", "/1200/780");
    modalImage.alt = image.alt;
    caption.textContent = image.alt;
    modal.setAttribute("aria-hidden", "false");
  });

  // Stop clicks inside the dialog from bubbling to the modal backdrop.
  modalContent.addEventListener("click", (event) => event.stopPropagation());
  modal.addEventListener("click", closeModal);
  closeButton.addEventListener("click", closeModal);
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") closeModal();
  });
})();
