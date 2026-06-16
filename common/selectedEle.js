paper.addEventListener("click", (e) => {
  const target = e.target;

  if (!target.dataset.id) {
    seletedId = null;
    handleRendering();
    return;
  }

  seletedId = Number(target.dataset.id);

  clearTimeout(clickTimer);
  clickTimer = setTimeout(() => {
    seletedId = Number(target.dataset.id);

    handleRendering();
  }, 200);
});

function getSelectedElement() {
  if (seletedId == null) return null;

  const element = texts.find((v) => v.id === seletedId);

  if (!element) return null;

  const el = document.querySelector(`[data-id="${element.id}"]`);

  if (!el) return null;

  return { element, el };
}
