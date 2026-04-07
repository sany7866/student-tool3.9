// =====================
// LOAD STATISTICS TOOL UI
// =====================
function loadStatisticsTool() {
  const area = document.getElementById("tool-area");

  area.innerHTML = `
    <h3>Statistics Solver</h3>

    <p class="info-text">
      Examples:<br>
      Numbers: 2,5,7,3,5<br>
      Probability: P(A) = 3/5<br>
      Dataset: 10, 15, 20, 25
    </p>

    <!-- INPUT -->
    <input type="text" id="statInput" placeholder="Enter numbers separated by comma">

    <!-- OCR UPLOAD -->
    <input type="file" id="statImageInput" accept="image/*">
    <button onclick="readStatisticsImage()">Upload Image 📷</button>

    <button onclick="solveStatistics()">Solve</button>

    <div id="result"></div>
    <div id="steps" class="steps-box"></div>
  `;
}

// =====================
// OCR (IMAGE → TEXT) PLACEHOLDER
// =====================
function readStatisticsImage() {
  const file = document.getElementById("statImageInput").files[0];
  if (!file) return alert("Select image first!");

  const reader = new FileReader();
  reader.onload = function () {
    // ⚠️ Placeholder for future OCR integration
    alert("OCR feature: Please type your numbers manually for now.");
  };
  reader.readAsDataURL(file);
}

// =====================
// MAIN STATISTICS SOLVER
// =====================
function solveStatistics() {
  let input = document.getElementById("statInput").value.trim();
  if (!input) {
    alert("Enter numbers or dataset!");
    return;
  }

  let numbers = input.split(",").map(n => parseFloat(n.trim())).filter(n => !isNaN(n));

  if (numbers.length === 0) {
    alert("Provide valid numeric values!");
    return;
  }

  let steps = [];
  let resultObj = {};

  steps.push(`Given numbers: ${numbers.join(", ")}`);

  // =====================
  // STEP 1: Mean
  // =====================
  let sum = numbers.reduce((a, b) => a + b, 0);
  let mean = sum / numbers.length;
  steps.push(`Step 1: Mean = Sum of numbers / Count = ${sum} / ${numbers.length} = ${mean.toFixed(2)}`);
  resultObj.mean = mean.toFixed(2);

  // =====================
  // STEP 2: Median
  // =====================
  let sorted = [...numbers].sort((a, b) => a - b);
  let median;
  let mid = Math.floor(sorted.length / 2);
  if (sorted.length % 2 === 0) {
    median = (sorted[mid - 1] + sorted[mid]) / 2;
  } else {
    median = sorted[mid];
  }
  steps.push(`Step 2: Median = middle value(s) of sorted list ${sorted.join(", ")} = ${median}`);
  resultObj.median = median;

  // =====================
  // STEP 3: Mode
  // =====================
  let freq = {};
  numbers.forEach(n => freq[n] = (freq[n] || 0) + 1);
  let maxFreq = Math.max(...Object.values(freq));
  let mode = Object.keys(freq).filter(n => freq[n] === maxFreq).map(Number);
  steps.push(`Step 3: Mode = number(s) appearing most frequently = ${mode.join(", ")}`);
  resultObj.mode = mode.join(", ");

  // =====================
  // STEP 4: Range
  // =====================
  let range = Math.max(...numbers) - Math.min(...numbers);
  steps.push(`Step 4: Range = Max - Min = ${Math.max(...numbers)} - ${Math.min(...numbers)} = ${range}`);
  resultObj.range = range;

  // =====================
  // STEP 5: Variance & Standard Deviation
  // =====================
  let variance = numbers.reduce((a, b) => a + Math.pow(b - mean, 2), 0) / numbers.length;
  let stdDev = Math.sqrt(variance);
  steps.push(`Step 5: Variance = Σ(xi - mean)² / n = ${variance.toFixed(2)}`);
  steps.push(`Step 6: Standard Deviation = √Variance = ${stdDev.toFixed(2)}`);
  resultObj.variance = variance.toFixed(2);
  resultObj.stdDev = stdDev.toFixed(2);

  // =====================
  // STEP 6: Quartiles (IQR)
  // =====================
  function quartile(arr, q) {
    let pos = (arr.length + 1) * q;
    let base = Math.floor(pos) - 1;
    let rest = pos - Math.floor(pos);
    if (base + 1 < arr.length) return arr[base] + rest * (arr[base + 1] - arr[base]);
    return arr[base];
  }
  let Q1 = quartile(sorted, 0.25);
  let Q3 = quartile(sorted, 0.75);
  let IQR = Q3 - Q1;
  steps.push(`Step 7: Q1 = ${Q1}, Q3 = ${Q3}, Interquartile Range (IQR) = Q3 - Q1 = ${IQR}`);
  resultObj.Q1 = Q1;
  resultObj.Q3 = Q3;
  resultObj.IQR = IQR;

  // =====================
  // SHOW RESULT
  // =====================
  document.getElementById("result").innerText = "Answer: See steps below";
  document.getElementById("steps").innerHTML =
    "<h4>Step-by-step solution:</h4>" +
    steps.map(s => `<p>${s}</p>`).join("");

  recordUsage("statistics");
}
