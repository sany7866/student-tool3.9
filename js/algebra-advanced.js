// =====================
// LOAD ADVANCED ALGEBRA TOOL UI
// =====================
function loadAdvancedAlgebraTool() {
  const area = document.getElementById("tool-area");

  area.innerHTML = `
    <h3>Advanced Algebra Solver</h3>

    <p class="info-text">
      Example:<br>
      2x + y = 5<br>
      x - y = 1
    </p>

    <!-- INPUTS -->
    <input type="text" id="eq1" placeholder="Enter first equation">
    <input type="text" id="eq2" placeholder="Enter second equation">

    <!-- OCR -->
    <input type="file" id="advImageInput" accept="image/*">
    <button onclick="readAdvancedImage()">Upload Image 📷</button>

    <button onclick="solveSimultaneous()">Solve</button>

    <div id="result"></div>
    <div id="steps" class="steps-box"></div>
  `;
}// =====================
// OCR (IMAGE → TEXT)
// =====================
function readAdvancedImage() {
  const file = document.getElementById("advImageInput").files[0];
  if (!file) return alert("Select image first!");

  const reader = new FileReader();

  reader.onload = function () {
    alert("OCR coming soon! Please type equations manually.");
  };

  reader.readAsDataURL(file);
}// =====================
// SOLVE SIMULTANEOUS EQUATIONS
// =====================
function solveSimultaneous() {
  let eq1 = document.getElementById("eq1").value.replace(/\s+/g, "");
  let eq2 = document.getElementById("eq2").value.replace(/\s+/g, "");

  if (!eq1 || !eq2) {
    alert("Enter both equations!");
    return;
  }

  let steps = [];

  // =====================
  // PARSE EQUATIONS
  // =====================
  let m1 = eq1.match(/([\-0-9]*)x([\+\-][0-9]*)y=([\-0-9]+)/);
  let m2 = eq2.match(/([\-0-9]*)x([\+\-][0-9]*)y=([\-0-9]+)/);

  if (!m1 || !m2) {
    document.getElementById("result").innerText = "Invalid format!";
    return;
  }

  let a1 = parseInt(m1[1]) || 1;
  let b1 = parseInt(m1[2]);
  let c1 = parseInt(m1[3]);

  let a2 = parseInt(m2[1]) || 1;
  let b2 = parseInt(m2[2]);
  let c2 = parseInt(m2[3]);

  steps.push(`Equation 1: ${a1}x + ${b1}y = ${c1}`);
  steps.push(`Equation 2: ${a2}x + ${b2}y = ${c2}`);

  // =====================
  // ELIMINATION METHOD
  // =====================
  steps.push(`Step 1: Eliminate one variable (multiply equations)`);

  let mult1 = a2;
  let mult2 = a1;

  let eq1_new = {
    a: a1 * mult1,
    b: b1 * mult1,
    c: c1 * mult1
  };

  let eq2_new = {
    a: a2 * mult2,
    b: b2 * mult2,
    c: c2 * mult2
  };

  steps.push(`Multiply Eq1 by ${mult1}: ${eq1_new.a}x + ${eq1_new.b}y = ${eq1_new.c}`);
  steps.push(`Multiply Eq2 by ${mult2}: ${eq2_new.a}x + ${eq2_new.b}y = ${eq2_new.c}`);

  // Subtract equations
  let y_coeff = eq1_new.b - eq2_new.b;
  let constant = eq1_new.c - eq2_new.c;

  steps.push(`Step 2: Subtract equations`);
  steps.push(`${y_coeff}y = ${constant}`);

  let y = constant / y_coeff;

  steps.push(`Step 3: Solve for y`);
  steps.push(`y = ${y}`);

  // =====================
  // SUBSTITUTE BACK
  // =====================
  steps.push(`Step 4: Substitute y into Equation 1`);

  let x = (c1 - b1 * y) / a1;

  steps.push(`x = (${c1} - ${b1}×${y}) / ${a1}`);
  steps.push(`x = ${x}`);

  // =====================
  // FINAL RESULT
  // =====================
  document.getElementById("result").innerText = `Answer: x = ${x}, y = ${y}`;

  document.getElementById("steps").innerHTML =
    "<h4>Step-by-step solution:</h4>" +
    steps.map(s => `<p>${s}</p>`).join("");

  recordUsage("advanced-algebra");
}// =====================
// LOAD FACTORIZATION TOOL UI
// =====================
function loadFactorizationTool() {
  const area = document.getElementById("tool-area");

  area.innerHTML = `
    <h3>Factorization Tool</h3>

    <p class="info-text">
      Example:<br>
      x² + 5x + 6<br>
      x² + 7x + 10
    </p>

    <!-- INPUT -->
    <input type="text" id="factorInput" placeholder="Enter expression">

    <!-- OCR -->
    <input type="file" id="factorImageInput" accept="image/*">
    <button onclick="readFactorImage()">Upload Image 📷</button>

    <button onclick="solveFactorization()">Factorize</button>

    <div id="result"></div>
    <div id="steps" class="steps-box"></div>
  `;
}// =====================
// OCR (IMAGE → TEXT)
// =====================
function readFactorImage() {
  const file = document.getElementById("factorImageInput").files[0];
  if (!file) return alert("Select image first!");

  const reader = new FileReader();

  reader.onload = function () {
    alert("OCR coming soon! Please type expression manually.");
  };

  reader.readAsDataURL(file);
}// =====================
// =====================
// =====================
// FACTORIZATION PRO ENGINE
// =====================
function solveFactorization() {
  let expr = document.getElementById("factorInput").value.replace(/\s+/g, "");

  if (!expr) {
    alert("Enter expression!");
    return;
  }

  let steps = [];

  // Normalize
  expr = expr.replace("x²", "x^2");

  let match = expr.match(/([\-0-9]*)x\^2([\+\-][0-9]*)x([\+\-][0-9]*)/);

  if (!match) {
    document.getElementById("result").innerText = "Invalid format!";
    return;
  }

  let a = parseInt(match[1]) || 1;
  let b = parseInt(match[2]);
  let c = parseInt(match[3]);

  steps.push(`Given: ${expr}`);
  steps.push(`a = ${a}, b = ${b}, c = ${c}`);

  let ac = a * c;

  steps.push(`Step 1: Multiply a × c = ${ac}`);

  let found = false;

  for (let i = -Math.abs(ac); i <= Math.abs(ac); i++) {
    if (i === 0) continue;

    if (ac % i === 0) {
      let j = ac / i;

      if (i + j === b) {

        steps.push(`Step 2: Numbers → ${i} and ${j}`);

        // Split middle term
        steps.push(`Step 3: Split middle term`);
        steps.push(`${a}x² + ${i}x + ${j}x + ${c}`);

        // Grouping
        steps.push(`Step 4: Group terms`);
        steps.push(`(${a}x² + ${i}x) + (${j}x + ${c})`);

        // Factor each group
        let g1 = gcd(a, i);
        let g2 = gcd(j, c);

        let part1 = `${g1}x(${(a/g1)}x + ${(i/g1)})`;
        let part2 = `${g2}(${(j/g2)}x + ${(c/g2)})`;

        steps.push(`Factor groups:`);
        steps.push(`${part1} + ${part2}`);

        // Common binomial
        let common = `(${(a/g1)}x + ${(i/g1)})`;

        let factorA = `${g1}x`;
        let factorB = `${g2}`;

        // FINAL FACTORS
        let finalAnswer = `(${factorA} + ${factorB})${common}`;

        steps.push(`Step 5: Take common factor`);
        steps.push(`Final Answer: ${finalAnswer}`);

        document.getElementById("result").innerText = "Answer: " + finalAnswer;

        document.getElementById("steps").innerHTML =
          "<h4>Step-by-step solution:</h4>" +
          steps.map(s => `<p>${s}</p>`).join("");

        recordUsage("advanced-algebra");
        found = true;
        break;
      }
    }
  }

  if (!found) {
    document.getElementById("result").innerText = "Cannot factorize!";
  }
}

// =====================
// GCD FUNCTION
// =====================
function gcd(a, b) {
  return b === 0 ? Math.abs(a) : gcd(b, a % b);
}// =====================
// LOAD EXPANSION TOOL UI
// =====================
function loadExpansionTool() {
  const area = document.getElementById("tool-area");

  area.innerHTML = `
    <h3>Polynomial Expansion Tool</h3>

    <p class="info-text">
      Example:<br>
      (x+2)(x+3)<br>
      (x+5)(x-2)
    </p>

    <!-- INPUT -->
    <input type="text" id="expandInput" placeholder="Enter expression">

    <!-- OCR -->
    <input type="file" id="expandImageInput" accept="image/*">
    <button onclick="readExpandImage()">Upload Image 📷</button>

    <button onclick="solveExpansion()">Expand</button>

    <div id="result"></div>
    <div id="steps" class="steps-box"></div>
  `;
}// =====================
// OCR (IMAGE → TEXT)
// =====================
function readExpandImage() {
  const file = document.getElementById("expandImageInput").files[0];
  if (!file) return alert("Select image first!");

  const reader = new FileReader();

  reader.onload = function () {
    alert("OCR coming soon! Please type manually.");
  };

  reader.readAsDataURL(file);
}// =====================
// EXPANSION SOLVER
// =====================
function solveExpansion() {
  let expr = document.getElementById("expandInput").value.replace(/\s+/g, "");

  if (!expr) {
    alert("Enter expression!");
    return;
  }

  let steps = [];

  // Match (x+a)(x+b)
  let match = expr.match(/\(x([\+\-][0-9]+)\)\(x([\+\-][0-9]+)\)/);

  if (!match) {
    document.getElementById("result").innerText = "Invalid format! Use (x+2)(x+3)";
    return;
  }

  let a = parseInt(match[1]);
  let b = parseInt(match[2]);

  steps.push(`Given: ${expr}`);

  // FOIL METHOD
  steps.push(`Step 1: Use FOIL method`);
  steps.push(`(x + ${a})(x + ${b})`);

  // First
  steps.push(`First: x × x = x²`);

  // Outer
  steps.push(`Outer: x × ${b} = ${b}x`);

  // Inner
  steps.push(`Inner: ${a} × x = ${a}x`);

  // Last
  steps.push(`Last: ${a} × ${b} = ${a * b}`);

  // Combine
  let middle = a + b;

  steps.push(`Step 2: Combine like terms`);
  steps.push(`x² + ${b}x + ${a}x + ${a * b}`);
  steps.push(`x² + ${middle}x + ${a * b}`);

  let result = `x² + ${middle}x + ${a * b}`;

  steps.push(`Final Answer: ${result}`);

  document.getElementById("result").innerText = "Answer: " + result;

  document.getElementById("steps").innerHTML =
    "<h4>Step-by-step solution:</h4>" +
    steps.map(s => `<p>${s}</p>`).join("");

  recordUsage("advanced-algebra");
}