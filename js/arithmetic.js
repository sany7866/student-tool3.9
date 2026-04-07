// =====================
// LOAD ARITHMETIC TOOL
// =====================
function loadArithmeticTool() {
  const area = document.getElementById("tool-area");

  area.innerHTML = `
    <h3>Arithmetic Calculator</h3>

    <p class="info-text">
      Examples:<br>
      5 + 3 + 2<br>
      10 + (5 × 2)<br>
      20 / 5 + 3
    </p>

    <!-- INPUT -->
    <input type="text" id="arithInput" placeholder="Write question here">

    <!-- OCR -->
    <input type="file" id="imageInput" accept="image/*">
    <button onclick="readArithmeticImage()">Upload Image 📷</button>

    <button onclick="solveArithmetic()">Calculate</button>

    <div id="result"></div>
    <div id="steps" class="steps-box"></div>
  `;
}

// =====================
// OCR (BASIC)
// =====================
function readArithmeticImage() {
  const file = document.getElementById("imageInput").files[0];
  if (!file) return alert("Select image first!");

  const reader = new FileReader();

  reader.onload = function () {
    // Future OCR API yahan add hogi
    alert("OCR basic mode: Please type manually for now.");
  };

  reader.readAsDataURL(file);
}

// =====================
// SOLVE ARITHMETIC
// =====================
function solveArithmetic() {
  let input = document.getElementById("arithInput").value;

  if (!input) {
    alert("Enter a calculation!");
    return;
  }

  let steps = [];

  try {
    // Replace symbols
    let cleanInput = input.replace(/×/g, "*").replace(/÷/g, "/");

    steps.push(`Given: ${input}`);

    // =====================
    // STEP 1: Solve brackets first
    // =====================
    let bracketMatch = cleanInput.match(/\(([^()]+)\)/);

    while (bracketMatch) {
      let inner = bracketMatch[1];

      let innerResult = eval(inner);

      steps.push(`Solve bracket: (${inner}) = ${innerResult}`);

      cleanInput = cleanInput.replace(`(${inner})`, innerResult);

      bracketMatch = cleanInput.match(/\(([^()]+)\)/);
    }

    steps.push(`After solving brackets: ${cleanInput}`);

    // =====================
    // STEP 2: Final calculation
    // =====================
    let result = eval(cleanInput);

    steps.push(`Final calculation: ${cleanInput} = ${result}`);
    steps.push(`Final Answer: ${result}`);

    document.getElementById("result").innerText = "Answer: " + result;

    document.getElementById("steps").innerHTML =
      "<h4>Step-by-step solution:</h4>" +
      steps.map(s => `<p>${s}</p>`).join("");

    recordUsage("arithmetic");

  } catch (e) {
    document.getElementById("result").innerText = "Invalid expression!";
  }
}