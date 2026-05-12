console.log("Etch-a-Sketch loaded");

const container = document.getElementById("container");
const button = document.getElementById("resizeBtn");

// Safety check
if (!container || !button) {
  console.error("Missing container or button in HTML");
}

// Create grid
function createGrid(size) {
  container.innerHTML = "";

  const squareSize = 960 / size;

  for (let i = 0; i < size * size; i++) {
    const square = document.createElement("div");

    square.style.width = squareSize + "px";
    square.style.height = squareSize + "px";
    square.style.boxSizing = "border-box";
    square.style.border = "1px solid #ddd";

    // store darkness level (0 to 1)
    square.dataset.darkness = 0;

    square.addEventListener("mouseover", () => {

      // increase darkness step by step
      let current = Number(square.dataset.darkness);

      if (current < 1) {
        current += 0.1;
        square.dataset.darkness = current;
      }

      // random RGB color
      const r = Math.floor(Math.random() * 255);
      const g = Math.floor(Math.random() * 255);
      const b = Math.floor(Math.random() * 255);

      // apply color with darkness effect
      square.style.backgroundColor = `rgba(${r}, ${g}, ${b}, ${current})`;
    });

    container.appendChild(square);
  }
}

// default grid
createGrid(16);

// resize button
button.addEventListener("click", () => {
  let size = prompt("Enter grid size (max 100):");

  size = Number(size);

  if (!size || size > 100 || size <= 0) return;

  createGrid(size);
});