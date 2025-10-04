let container = document.getElementById("paletteContainer");
let refreshBtn = document.getElementById("refreshBtn");

const maxColors = 32;

function generatePalette() {
  container.innerHTML = "";

  for (let i = 0; i < maxColors; i++) {
    let randomHex = Math.floor(Math.random() * 0xffffff).toString(16);
    randomHex = `#${randomHex.padStart(6, "0")}`;

    let colorBox = document.createElement("div");
    colorBox.classList.add("color-box");

    colorBox.innerHTML = `
      <div class="color-swatch" style="background: ${randomHex};"></div>
      <span class="hex-value">${randomHex}</span>
    `;

    colorBox.addEventListener("click", () => copyColor(colorBox, randomHex));
    container.appendChild(colorBox);
  }
}

function copyColor(elem, hexValue) {
  const textElem = elem.querySelector(".hex-value");
  navigator.clipboard.writeText(hexValue)
    .then(() => {
      textElem.innerText = "Copied";
      setTimeout(() => textElem.innerText = hexValue, 1000);
    })
    .catch(() => alert("Failed to copy color code!"));
}

refreshBtn.addEventListener("click", generatePalette);
window.addEventListener("load", generatePalette);
