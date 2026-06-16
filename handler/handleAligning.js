function alignSelected(type) {
  const target = getSelectedElement();

  if (!target) {
    alert("정렬할 글자를 선택해주세요");
    return;
  }

  const { element, el } = target;

  if (type === "horizontal" || type === "both") {
    element.x = (paper.clientWidth - el.offsetWidth) / 2;
  }

  if (type === "vertical" || type === "both") {
    element.y = (paper.clientHeight - el.offsetHeight) / 2;
  }

  handleRendering();
}

btnH.addEventListener("click", () => alignSelected("horizontal"));
btnV.addEventListener("click", () => alignSelected("vertical"));
btnC.addEventListener("click", () => alignSelected("both"));
