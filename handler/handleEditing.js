paper.addEventListener("dblclick", (e) => {
  const target = e.target;

  if (!target.dataset.id) return;
  clearTimeout(clickTimer);

  seletedId = Number(target.dataset.id);
  editingId = Number(target.dataset.id);

  handleRendering();
});
