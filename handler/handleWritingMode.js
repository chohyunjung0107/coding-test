const alertHo = "가로 쓰기 할 글자를 선택해주세요";
const alertVer = "세로 쓰기 할 글자를 선택해주세요";

btnHoriz.addEventListener("click", () => {
  const target = getSelectedElement();
  if (!target) {
    alert(alertHo);
    return;
  }

  target.element.vertical = false;

  handleRendering();
});

btnVert.addEventListener("click", () => {
  const target = getSelectedElement();
  if (!target) {
    alert(alertVer);
    return;
  }

  target.element.vertical = true;

  handleRendering();
});
