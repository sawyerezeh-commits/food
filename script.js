const dialog = document.querySelector(".lightbox");
const preview = document.querySelector(".lightbox-art");
const previewTitle = document.querySelector(".lightbox-title");

document.querySelectorAll(".artwork").forEach((artwork) => {
  artwork.addEventListener("click", () => {
    const title = artwork.closest(".art-card").querySelector("h3").textContent;
    const styles = getComputedStyle(artwork);

    preview.style.setProperty("--art-bg", styles.backgroundColor);
    preview.className = `lightbox-art ${artwork.classList[1]}`;
    previewTitle.textContent = title;
    dialog.showModal();
  });
});

document.querySelector(".lightbox-close").addEventListener("click", () => dialog.close());

dialog.addEventListener("click", (event) => {
  if (event.target === dialog) dialog.close();
});
