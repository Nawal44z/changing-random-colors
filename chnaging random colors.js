HTML

<div class="container">
  <button id="color-btn">Change Color</button>
  <span id="color-code">#ffffff</span>
</div>

CSS

*, *::before, *::after {
  padding: 0;
  margin: 0;
  box-sizing: border-box;
}

body {
  background-color: #ffffff;
  height: 100vh;
  display: flex;
  justify-content: center;
  align-items: center;
  font-family: 'DM Sans', sans-serif;
  transition: background 0.4s ease; /* Makes the color change smooth */
}

.container {
  text-align: center;
  background: #ffffff;
  padding: 40px;
  border-radius: 8px;
  box-shadow: 0 4px 12px rgba(0,0,0,0.1);
}

button {
  padding: 12px 24px;
  font-size: 16px;
  font-weight: 500;
  background-color: #b156fe;
  color: white;
  border: none;
  border-radius: 4px;
  cursor: pointer;
}

#color-code {
  display: block;
  margin-top: 15px;
  font-weight: bold;
  font-size: 18px;
  color: #333;
}

JS

// 1. Select the button and text elements
const btn = document.getElementById("color-btn");
const colorText = document.getElementById("color-code");

// 2. Function to build a random 6-character Hex color
function getRandomColor() {
  const hexLetters = "0123456789ABCDEF";
  let color = "#";
  
  for (let i = 0; i < 6; i++) {
    color += hexLetters[Math.floor(Math.random() * 16)];
  }
  return color;
}

// 3. Listen for the button click to apply the color
btn.addEventListener("click", function() {
  const newColor = getRandomColor();
  
  // Update the background color of the page
  document.body.style.backgroundColor = newColor;
  
  // Update the text to display the current hex code
  colorText.textContent = newColor;
});