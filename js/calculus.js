// =====================
// LOAD CALCULUS TOOL UI
// =====================
function loadCalculusTool() {
  const area = document.getElementById("tool-area");

  area.innerHTML = `
    <h3>AI Calculus Solver (Smart 🤖)</h3>

    <p class="info-text">
      Try anything:<br>
      3x^2 + 2x<br>
      sin(3x)<br>
      x*sin(x)<br>
      x^2 from 0 to 2<br>
      limit sin(x)/x
    </p>

    <input type="text" id="calcInput" placeholder="Type any math problem...">

    <input type="file" id="calcImageInput" accept="image/*">
    <button onclick="readCalculusImage()">Upload Image 📷</button>

    <button onclick="solveCalculus()">Solve</button>

    <div id="result"></div>
    <div id="steps" class="steps-box"></div>
  `;
}

// =====================
// OCR
// =====================
async function readCalculusImage() {
  const file = document.getElementById("calcImageInput").files[0];
  if (!file) return alert("Select image first!");

  const resultBox = document.getElementById("result");
  resultBox.innerText = "Reading image... ⏳";

  try {
    const { data: { text } } = await Tesseract.recognize(file, "eng");

    let cleaned = text
      .replace(/\n/g, " ")
      .replace(/[^a-zA-Z0-9+\-*/^(). ]/g, "")
      .trim();

    document.getElementById("calcInput").value = cleaned;
    resultBox.innerText = "OCR Completed ✅";
  } catch {
    resultBox.innerText = "OCR failed ❌";
  }
}

// =====================
// AI SMART DETECTOR
// =====================
function detectType(input) {

  input = input.toLowerCase();

  if (input.includes("limit") || input.includes("lim")) return "limit";

  if (input.includes("second derivative")) return "second-derivative";

  if (input.includes("from") && input.includes("to")) return "definite-integral";

  if (input.includes("d/dx") || input.includes("'")) return "derivative";

  if (input.includes("∫") || input.includes("integral")) return "integral";

  // Smart guess
  if (input.includes("x") || input.includes("sin") || input.includes("cos")) {
    return "derivative";
  }

  return "unknown";
}

// =====================
// MAIN AI SOLVER
// =====================
function solveCalculus() {
  const inputRaw = document.getElementById("calcInput").value.trim();

  if (!inputRaw) {
    alert("Enter a question!");
    return;
  }

  const input = inputRaw.toLowerCase();
  const steps = [];
  let result = "";

  const type = detectType(input);

  steps.push(`🧠 Detected: ${type.toUpperCase()}`);

  // =====================
  // LIMIT
  // =====================
  if (type === "limit") {

    if (input.includes("sin(x)/x")) {
      result = "1";
      steps.push("lim x→0 sin(x)/x = 1");
    }
    else if (input.includes("1/x")) {
      result = "0";
      steps.push("As x → ∞, 1/x → 0");
    }
    else {
      result = "Limit not supported yet";
    }
  }

  // =====================
  // SECOND DERIVATIVE
  // =====================
  else if (type === "second-derivative") {

    let expr = input.replace("second derivative of", "").trim();

    let first = derivativeSimple(expr);
    let second = derivativeSimple(first);

    steps.push(`First derivative: ${first}`);
    steps.push(`Second derivative: ${second}`);

    result = second;
  }

  // =====================
  // DEFINITE INTEGRAL
  // =====================
  else if (type === "definite-integral") {

    let match = input.match(/(.+) from (.+) to (.+)/);

    if (match) {
      let expr = match[1].replace("integral of", "").trim();
      let lower = parseFloat(match[2]);
      let upper = parseFloat(match[3]);

      let powerMatch = expr.match(/x\^(\d+)/);

      if (powerMatch) {
        let n = parseFloat(powerMatch[1]);

        let upperVal = Math.pow(upper, n+1)/(n+1);
        let lowerVal = Math.pow(lower, n+1)/(n+1);

        result = upperVal - lowerVal;

        steps.push(`Upper = ${upperVal}`);
        steps.push(`Lower = ${lowerVal}`);
      }
    }
  }

  // =====================
  // DERIVATIVE
  // =====================
  else if (type === "derivative") {

    let expr = input
      .replace("derivative of", "")
      .replace("d/dx", "")
      .trim();

    steps.push(`Working on: ${expr}`);

    result = smartDerivative(expr, steps);
  }

  // =====================
  // INTEGRAL
  // =====================
  else if (type === "integral") {

    let expr = input.replace("integral of", "").replace("∫", "").trim();

    result = integralSimple(expr, steps);
  }

  else {
    result = "❌ Could not detect problem type";
  }

  // =====================
  // OUTPUT
  // =====================
  document.getElementById("result").innerText = "Answer: " + result;

  document.getElementById("steps").innerHTML =
    "<h4>Smart Solution:</h4>" +
    steps.map(s => `<p>${s}</p>`).join("");

  recordUsage("calculus");
}

// =====================
// SMART DERIVATIVE ENGINE
// =====================
function smartDerivative(expr, steps) {

  if (expr === "e^x") {
    steps.push("d/dx e^x = e^x");
    return "e^x";
  }

  if (expr === "ln(x)") {
    steps.push("d/dx ln(x) = 1/x");
    return "1/x";
  }

  if (expr === "sin(x)") return "cos(x)";
  if (expr === "cos(x)") return "-sin(x)";
  if (expr === "tan(x)") return "sec^2(x)";

  if (expr.includes("*")) {
    let [f, g] = expr.split("*");
    steps.push("Using Product Rule");
    return `(${derivativeSimple(f)})*${g} + ${f}*(${derivativeSimple(g)})`;
  }

  if (expr.includes("/")) {
    let [f, g] = expr.split("/");
    steps.push("Using Quotient Rule");
    return `((${derivativeSimple(f)})*${g} - ${f}*(${derivativeSimple(g)})) / (${g}^2)`;
  }

  if (expr.match(/(sin|cos|tan)\(.+\)/)) {
    steps.push("Using Chain Rule");
    return "Chain rule applied (basic)";
  }

  return derivativeSimple(expr);
}

// =====================
// HELPER: DERIVATIVE
// =====================
function derivativeSimple(expr) {
  let terms = expr.match(/[+-]?\d*x?\^?\d*/g);
  let results = [];

  terms.forEach(term => {
    term = term.trim();
    if (!term) return;

    if (!term.includes("x")) {
      results.push("0");
    }
    else if (term.includes("^")) {
      let m = term.match(/([+-]?\d*)x\^(\d+)/);
      let a = parseFloat(m[1]) || 1;
      let n = parseFloat(m[2]);
      results.push(`${a*n}x^${n-1}`);
    }
    else {
      results.push("1");
    }
  });

  return results.join(" + ").replace(/\+\s-\s/g, "- ");
}

// =====================
// HELPER: INTEGRAL
// =====================
function integralSimple(expr) {
  let terms = expr.match(/[+-]?\d*x?\^?\d*|e\^x|ln\(x\)/g);
  let results = [];

  terms.forEach(term => {
    term = term.trim();
    if (!term) return;

    if (term === "e^x") {
      results.push("e^x");
    }
    else if (term === "ln(x)") {
      results.push("xln(x) - x");
    }
    else if (!term.includes("x")) {
      results.push(`${term}x`);
    }
    else if (term.includes("^")) {
      let m = term.match(/([+-]?\d*)x\^(\d+)/);
      let a = parseFloat(m[1]) || 1;
      let n = parseFloat(m[2]);
      results.push(`${a/(n+1)}x^${n+1}`);
    }
    else {
      results.push(`0.5x^2`);
    }
  });

  return results.join(" + ").replace(/\+\s-\s/g, "- ") + " + C";
}