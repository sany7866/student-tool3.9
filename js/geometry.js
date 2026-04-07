// =====================
// LOAD GEOMETRY TOOL UI
// =====================
function loadGeometryTool() {
  const area = document.getElementById("tool-area");

  area.innerHTML = `
    <h3>Geometry Solver</h3>

    <p class="info-text">
      Examples:<br>
      Area of rectangle: length=5, width=3<br>
      Perimeter of triangle: a=3, b=4, c=5<br>
      Area of circle: radius=7
    </p>

    <!-- INPUT -->
    <input type="text" id="geoInput" placeholder="Write your geometry question here">

    <!-- OCR UPLOAD -->
    <input type="file" id="geoImageInput" accept="image/*">
    <button onclick="readGeometryImage()">Upload Image 📷</button>

    <button onclick="solveGeometry()">Solve</button>

    <div id="result"></div>
    <div id="steps" class="steps-box"></div>
  `;
}

// =====================
// OCR (IMAGE → TEXT) FOR GEOMETRY
// =====================
function readGeometryImage() {
  const file = document.getElementById("geoImageInput").files[0];
  if (!file) return alert("Select image first!");

  const reader = new FileReader();

  reader.onload = function () {
    // ⚠️ Placeholder for real OCR
    alert("OCR feature: Please type your geometry question manually for now.");
  };

  reader.readAsDataURL(file);
}

// =====================
// MAIN GEOMETRY SOLVER
// =====================
function solveGeometry() {
  let question = document.getElementById("geoInput").value.trim();

  if (!question) {
    alert("Enter a geometry question!");
    return;
  }

  let steps = [];
  let result;

  // =====================
  // RECTANGLE AREA / PERIMETER
  // =====================
  if (/area of rectangle/i.test(question)) {
    let match = question.match(/length\s*=\s*([0-9.]+).*width\s*=\s*([0-9.]+)/i);
    if (!match) return alert("Provide length and width, e.g., length=5, width=3");

    let length = parseFloat(match[1]);
    let width = parseFloat(match[2]);

    steps.push(`Given: length = ${length}, width = ${width}`);
    steps.push(`Step 1: Area formula → Area = length × width`);

    result = length * width;

    steps.push(`Step 2: Area = ${length} × ${width} = ${result}`);
  }

  else if (/perimeter of rectangle/i.test(question)) {
    let match = question.match(/length\s*=\s*([0-9.]+).*width\s*=\s*([0-9.]+)/i);
    if (!match) return alert("Provide length and width, e.g., length=5, width=3");

    let length = parseFloat(match[1]);
    let width = parseFloat(match[2]);

    steps.push(`Given: length = ${length}, width = ${width}`);
    steps.push(`Step 1: Perimeter formula → Perimeter = 2 × (length + width)`);

    result = 2 * (length + width);

    steps.push(`Step 2: Perimeter = 2 × (${length} + ${width}) = ${result}`);
  }

  // =====================
  // TRIANGLE PERIMETER
  // =====================
  else if (/perimeter of triangle/i.test(question)) {
    let match = question.match(/a\s*=\s*([0-9.]+).*b\s*=\s*([0-9.]+).*c\s*=\s*([0-9.]+)/i);
    if (!match) return alert("Provide sides a, b, c, e.g., a=3, b=4, c=5");

    let a = parseFloat(match[1]);
    let b = parseFloat(match[2]);
    let c = parseFloat(match[3]);

    steps.push(`Given: a = ${a}, b = ${b}, c = ${c}`);
    steps.push(`Step 1: Perimeter formula → Perimeter = a + b + c`);

    result = a + b + c;

    steps.push(`Step 2: Perimeter = ${a} + ${b} + ${c} = ${result}`);
  }

  // =====================
  // CIRCLE AREA / CIRCUMFERENCE
  // =====================
  else if (/area of circle/i.test(question)) {
    let match = question.match(/radius\s*=\s*([0-9.]+)/i);
    if (!match) return alert("Provide radius, e.g., radius=7");

    let r = parseFloat(match[1]);

    steps.push(`Given: radius = ${r}`);
    steps.push(`Step 1: Area formula → Area = π × radius²`);

    result = Math.PI * r * r;

    steps.push(`Step 2: Area = π × ${r}² = ${result.toFixed(2)}`);
  }

  else if (/circumference of circle/i.test(question)) {
    let match = question.match(/radius\s*=\s*([0-9.]+)/i);
    if (!match) return alert("Provide radius, e.g., radius=7");

    let r = parseFloat(match[1]);

    steps.push(`Given: radius = ${r}`);
    steps.push(`Step 1: Circumference formula → Circumference = 2 × π × radius`);

    result = 2 * Math.PI * r;

    steps.push(`Step 2: Circumference = 2 × π × ${r} = ${result.toFixed(2)}`);
  }

  // =====================
  // UNKNOWN QUESTION
  // =====================
  else {
    alert("Currently supported: rectangle area/perimeter, triangle perimeter, circle area/circumference.");
    return;
  }

  // =====================
  // SHOW RESULT
  // =====================
  document.getElementById("result").innerText = "Answer: " + result;
  document.getElementById("steps").innerHTML =
    "<h4>Step-by-step solution:</h4>" +
    steps.map(s => `<p>${s}</p>`).join("");

  recordUsage("geometry");
}