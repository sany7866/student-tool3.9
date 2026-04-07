// =====================
// LOAD TRIGONOMETRY TOOL UI
// =====================
function loadTrigonometryTool() {
  const area = document.getElementById("tool-area");

  area.innerHTML = `
    <h3>Trigonometry Solver (Advanced)</h3>

    <p class="info-text">
      Examples:<br>
      sin(30°)<br>
      cos(π/4)<br>
      tan(45°)<br>
      arcsin(0.5)<br>
      Law of Sines: a=5, A=30°, B=45°<br>
      Law of Cosines: a=3, b=4, c=5
    </p>

    <!-- INPUT -->
    <input type="text" id="trigInput" placeholder="Write your trigonometry question here">

    <!-- OCR UPLOAD -->
    <input type="file" id="trigImageInput" accept="image/*">
    <button onclick="readTrigonometryImage()">Upload Image 📷</button>

    <button onclick="solveTrigonometry()">Solve</button>

    <div id="result"></div>
    <div id="steps" class="steps-box"></div>
  `;
}

// =====================
// OCR PLACEHOLDER
// =====================
function readTrigonometryImage() {
  const file = document.getElementById("trigImageInput").files[0];
  if (!file) return alert("Select image first!");

  const reader = new FileReader();

  reader.onload = function () {
    alert("OCR feature: Please type your trigonometry question manually for now.");
  };

  reader.readAsDataURL(file);
}

// =====================
// MAIN TRIGONOMETRY SOLVER
// =====================
function solveTrigonometry() {
  let question = document.getElementById("trigInput").value.trim();

  if (!question) {
    alert("Enter a trigonometry question!");
    return;
  }

  let steps = [];
  let result;

  // Convert degrees to radians if input ends with ° 
  function parseAngle(input) {
    input = input.replace(/\s+/g, "");
    let isDegree = input.includes("°");
    let num = parseFloat(input.replace("°",""));
    return isDegree ? (num * Math.PI / 180) : num;
  }

  // =====================
  // BASIC FUNCTIONS: sin, cos, tan
  // =====================
  if (/^sin\((.+)\)$/i.test(question)) {
    let match = question.match(/^sin\((.+)\)$/i);
    let x = parseAngle(match[1]);
    steps.push(`Given: sin(${match[1]})`);
    steps.push(`Step 1: Convert to radians if needed → x = ${x} rad`);
    result = Math.sin(x);
    steps.push(`Step 2: sin(${x}) = ${result.toFixed(4)}`);
  }

  else if (/^cos\((.+)\)$/i.test(question)) {
    let match = question.match(/^cos\((.+)\)$/i);
    let x = parseAngle(match[1]);
    steps.push(`Given: cos(${match[1]})`);
    steps.push(`Step 1: Convert to radians if needed → x = ${x} rad`);
    result = Math.cos(x);
    steps.push(`Step 2: cos(${x}) = ${result.toFixed(4)}`);
  }

  else if (/^tan\((.+)\)$/i.test(question)) {
    let match = question.match(/^tan\((.+)\)$/i);
    let x = parseAngle(match[1]);
    steps.push(`Given: tan(${match[1]})`);
    steps.push(`Step 1: Convert to radians if needed → x = ${x} rad`);
    result = Math.tan(x);
    steps.push(`Step 2: tan(${x}) = ${result.toFixed(4)}`);
  }

  // =====================
  // INVERSE FUNCTIONS
  // =====================
  else if (/^arcsin\((.+)\)$/i.test(question)) {
    let match = question.match(/^arcsin\((.+)\)$/i);
    let val = parseFloat(match[1]);
    steps.push(`Given: arcsin(${val})`);
    result = Math.asin(val);
    steps.push(`Step 1: arcsin(${val}) in radians = ${result}`);
    steps.push(`Step 2: Convert to degrees → ${ (result * 180/Math.PI).toFixed(2)}°`);
    result = (result * 180/Math.PI).toFixed(2) + "°";
  }

  else if (/^arccos\((.+)\)$/i.test(question)) {
    let match = question.match(/^arccos\((.+)\)$/i);
    let val = parseFloat(match[1]);
    steps.push(`Given: arccos(${val})`);
    result = Math.acos(val);
    steps.push(`Step 1: arccos(${val}) in radians = ${result}`);
    steps.push(`Step 2: Convert to degrees → ${ (result * 180/Math.PI).toFixed(2)}°`);
    result = (result * 180/Math.PI).toFixed(2) + "°";
  }

  else if (/^arctan\((.+)\)$/i.test(question)) {
    let match = question.match(/^arctan\((.+)\)$/i);
    let val = parseFloat(match[1]);
    steps.push(`Given: arctan(${val})`);
    result = Math.atan(val);
    steps.push(`Step 1: arctan(${val}) in radians = ${result}`);
    steps.push(`Step 2: Convert to degrees → ${ (result * 180/Math.PI).toFixed(2)}°`);
    result = (result * 180/Math.PI).toFixed(2) + "°";
  }

  // =====================
  // LAW OF SINES
  // Example input: "a=5, A=30°, B=45°"
  // =====================
  else if (/law of sines/i.test(question)) {
    let match = question.match(/a\s*=\s*([0-9.]+).*A\s*=\s*([0-9.]+).*B\s*=\s*([0-9.]+)/i);
    if (!match) return alert("Provide sides and angles, e.g., a=5, A=30°, B=45°");
    let a = parseFloat(match[1]);
    let A = parseAngle(match[2]+"°");
    let B = parseAngle(match[3]+"°");
    steps.push(`Given: a=${a}, A=${match[2]}°, B=${match[3]}°`);
    let b = (a * Math.sin(B)/Math.sin(A)).toFixed(4);
    steps.push(`Step 1: Law of Sines → b/sin(B) = a/sin(A)`);
    steps.push(`Step 2: b = a * sin(B)/sin(A) = ${b}`);
    result = `b = ${b}`;
  }

  // =====================
  // LAW OF COSINES
  // Example input: "a=3, b=4, c=5"
  // =====================
  else if (/law of cosines/i.test(question)) {
    let match = question.match(/a\s*=\s*([0-9.]+).*b\s*=\s*([0-9.]+).*c\s*=\s*([0-9.]+)/i);
    if (!match) return alert("Provide sides a, b, c, e.g., a=3, b=4, c=5");
    let a = parseFloat(match[1]);
    let b = parseFloat(match[2]);
    let c = parseFloat(match[3]);
    steps.push(`Given: a=${a}, b=${b}, c=${c}`);
    let C = Math.acos((a*a + b*b - c*c)/(2*a*b));
    steps.push(`Step 1: Law of Cosines → cos(C) = (a² + b² - c²)/(2ab)`);
    steps.push(`Step 2: C = acos(${(a*a + b*b - c*c)/(2*a*b)}) = ${C.toFixed(4)} rad`);
    steps.push(`Step 3: Convert to degrees → ${(C*180/Math.PI).toFixed(2)}°`);
    result = (C*180/Math.PI).toFixed(2) + "°";
  }

  // =====================
  // UNKNOWN
  // =====================
  else {
    alert("Supported: sin, cos, tan, arcsin, arccos, arctan, Law of Sines, Law of Cosines.");
    return;
  }

  // =====================
  // SHOW RESULT
  // =====================
  document.getElementById("result").innerText = "Answer: " + result;
  document.getElementById("steps").innerHTML =
    "<h4>Step-by-step solution:</h4>" +
    steps.map(s => `<p>${s}</p>`).join("");

  recordUsage("trigonometry");
}