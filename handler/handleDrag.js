let isDragging = false;
let dragTargetId = null;
let offsetX = 0;
let offsetY = 0;

paper.addEventListener("mousedown", (e) => {
  const target = e.target;

  if (!target.classList.contains("floatText")) return;

  dragTargetId = Number(target.dataset.id);

  const text = texts.find((v) => v.id === dragTargetId);

  const rect = paper.getBoundingClientRect();

  isDragging = true;

  offsetX = e.clientX - rect.left - text.x;
  offsetY = e.clientY - rect.top - text.y;
});

document.addEventListener("mousemove", (e) => {
  if (!isDragging) return;

  const text = texts.find((v) => v.id === dragTargetId);
  const rect = paper.getBoundingClientRect();

  text.x = e.clientX - rect.left - offsetX;
  text.y = e.clientY - rect.top - offsetY;

  handleRendering();
});

document.addEventListener("mouseup", () => {
  isDragging = false;
  dragTargetId = null;
});
