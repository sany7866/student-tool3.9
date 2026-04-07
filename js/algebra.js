// =====================
// LOAD ALGEBRA TOOL UI
// =====================
function loadAlgebraTool() {
  const area = document.getElementById("tool-area");

  area.innerHTML = `
    <h3>Algebra Solver</h3>

    <p class="info-text">
      Examples:<br>
      2x + 4 = 10<br>
      x² + 5x + 6 = 0<br>
      (x+2)(x+3)
    </p>

    <!-- INPUT -->
    <input type="text" id="equation" placeholder="Write question here">

    <!-- OCR UPLOAD -->
    <input type="file" id="imageInput" accept="image/*">
    <button onclick="readImage()">Upload Image 📷</button>

    <button onclick="solveAlgebra()">Solve</button>

    <div id="result"></div>
    <div id="steps" class="steps-box"></div>
  `;
}

// =====================
// OCR (IMAGE → TEXT)
// =====================
function readImage() {
  const file = document.getElementById("imageInput").files[0];
  if (!file) return alert("Select image first!");

  const reader = new FileReader();

  reader.onload = function () {
    // ⚠️ Dummy OCR (real OCR API later add kar sakte ho)
    alert("OCR feature basic mode: Please type equation manually for now.");
  };

  reader.readAsDataURL(file);
}

// =====================
// MAIN SOLVER
// =====================
function solveAlgebra() {
  let eq = document.getElementById("equation").value.replace(/\s+/g, "");

  if (!eq) {
    alert("Enter equation!");
    return;
  }

  // Detect type
  if (eq.includes("(") && eq.includes(")")) {
    solveFactor(eq);
  } else if (eq.includes("x²") || eq.includes("x^2")) {
    solveQuadratic(eq);
  } else {
    solveLinear(eq);
  }
}

// =====================
// LINEAR EQUATION
// =====================
function solveLinear(eq) {
  if (!eq.includes("=")) {
    alert("Equation must contain =");
    return;
  }

  let [left, right] = eq.split("=");

  let match = left.match(/([0-9]*)x([\+\-][0-9]+)/);

  if (!match) {
    document.getElementById("result").innerText = "Only simple linear supported!";
    return;
  }

  let a = parseInt(match[1]) || 1;
  let b = parseInt(match[2]);
  let c = parseInt(right);

  let steps = [];

  steps.push(`Given equation: ${eq}`);

  steps.push(`Step 1: Move constant to right side`);
  steps.push(`${a}x = ${c} - (${b})`);

  let value = c - b;
  steps.push(`Step 2: ${a}x = ${value}`);

  steps.push(`Step 3: Divide both sides by ${a}`);
  steps.push(`x = ${value} / ${a}`);

  let result = value / a;

  steps.push(`Final Answer: x = ${result}`);

  showResult(result, steps);
  recordUsage("algebra");
}

// =====================
// QUADRATIC EQUATION
// =====================
function solveQuadratic(eq) {
  eq = eq.replace("x²", "x^2");

  let match = eq.match(/([0-9]*)x\^2([\+\-][0-9]*)x([\+\-][0-9]*)=0/);

  if (!match) {
    document.getElementById("result").innerText = "Invalid quadratic format!";
    return;
  }

  let a = parseInt(match[1]) || 1;
  let b = parseInt(match[2]);
  let c = parseInt(match[3]);

  let steps = [];

  steps.push(`Given: ${eq}`);
  steps.push(`a = ${a}, b = ${b}, c = ${c}`);

  let D = b * b - 4 * a * c;

  steps.push(`Step 1: Discriminant D = b² - 4ac`);
  steps.push(`D = ${b}² - 4(${a})(${c}) = ${D}`);

  if (D < 0) {
    steps.push("No real solution");
    showResult("No real roots", steps);
    return;
  }

  let x1 = (-b + Math.sqrt(D)) / (2 * a);
  let x2 = (-b - Math.sqrt(D)) / (2 * a);

  steps.push(`Step 2: x = (-b ± √D) / 2a`);
  steps.push(`x1 = ${x1}`);
  steps.push(`x2 = ${x2}`);

  showResult(`x = ${x1}, ${x2}`, steps);
  recordUsage("algebra");
}

// =====================
// FACTOR FORM
// =====================
function solveFactor(eq) {
  let match = eq.match(/\(x([\+\-][0-9]+)\)\(x([\+\-][0-9]+)\)/);

  if (!match) {
    document.getElementById("result").innerText = "Invalid factor form!";
    return;
  }

  let a = parseInt(match[1]);
  let b = parseInt(match[2]);

  let steps = [];

  steps.push(`Given: ${eq}`);
  steps.push(`Set each bracket = 0`);

  steps.push(`x ${a} = 0 → x = ${-a}`);
  steps.push(`x ${b} = 0 → x = ${-b}`);

  showResult(`x = ${-a}, ${-b}`, steps);
  recordUsage("algebra");
}

// =====================
// SHOW RESULT
// =====================
function showResult(result, steps) {
  document.getElementById("result").innerText = "Answer: " + result;

  document.getElementById("steps").innerHTML =
    "<h4>Step-by-step solution:</h4>" +
    steps.map(s => `<p>${s}</p>`).join("");
}