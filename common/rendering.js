function handleRendering() {
  paper.innerHTML = "";

  texts.forEach((item) => {
    if (item.id === editingId) {
      const input = document.createElement("input");

      input.className = "floatText";
      input.dataset.id = item.id;

      input.value = item.text;

      input.style.left = `${item.x}px`;
      input.style.top = `${item.y}px`;
      input.style.fontSize = `${item.fontSize}px`;

      input.addEventListener("blur", () => {
        item.text = input.value;
        editingId = null;
        handleRendering();
      });

      input.addEventListener("keydown", (e) => {
        if (e.key === "Enter") {
          item.text = input.value;
          editingId = null;
          handleRendering();
        }
      });

      paper.appendChild(input);

      setTimeout(() => {
        input.focus();
        input.select();
      }, 0);
    } else {
      const div = document.createElement("div");

      div.className = "floatText";
      div.dataset.id = item.id;

      div.textContent = item.text;

      div.style.left = `${item.x}px`;
      div.style.top = `${item.y}px`;
      div.style.fontSize = `${item.fontSize}px`;

      if (item.id === seletedId) {
        div.style.border = "1px solid #4285f4";
        div.style.color = "#4285f4";
        div.style.background = "#ddd";
      }

      if (item.vertical === true) {
        div.style.writingMode = "vertical-rl";
        div.style.textOrientation = "upright";
      }

      paper.appendChild(div);
    }
  });
}

handleRendering();
