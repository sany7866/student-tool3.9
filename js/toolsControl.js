// =====================
// CONFIG
// =====================
const WAIT_TIME = 20000; // 20 seconds

const LIMITS = {
  basic: 5,
  advanced: 2
};

const ADVANCED_TOOLS = ["trigonometry", "calculus", "statistics"];
const BASIC_TOOLS = ["algebra", "arithmetic", "geometry"];

// =====================
// GET USER
// =====================
function getUser() {
  try {
    return JSON.parse(localStorage.getItem("user")) || null;
  } catch {
    return null;
  }
}

// =====================
// SAVE USER
// =====================
function saveUser(user) {
  localStorage.setItem("user", JSON.stringify(user));
}

// =====================
// GUEST STORAGE
// =====================
function getGuestData() {
  let data = JSON.parse(localStorage.getItem("guestUsage") || "{}");
  if (!data.usage) data.usage = {};
  if (!data.lastUsed) data.lastUsed = {};
  return data;
}

function saveGuestData(data) {
  localStorage.setItem("guestUsage", JSON.stringify(data));
}

// =====================
// MAIN ACCESS CONTROL 🔥
// =====================
function canUseTool(toolName) {
  const user = getUser();

  // ✅ ALWAYS FREE
  if (toolName === "percentage") return true;

  const isAdvanced = ADVANCED_TOOLS.includes(toolName);
  const limit = isAdvanced ? LIMITS.advanced : LIMITS.basic;

  // =====================
  // 🔐 LOGGED USER
  // =====================
  if (user) {

    if (user.plan === "pro") return true;

    if (!user.usage) user.usage = {};
    if (!user.lastUsed) user.lastUsed = {};

    let used = user.usage[toolName] || 0;
    let lastTime = user.lastUsed[toolName] || 0;

    // ✅ under free limit
    if (used < limit) {
      return true;
    }

    // ⏳ WAIT SYSTEM
    if (Date.now() - lastTime < WAIT_TIME) {
      let remain = Math.ceil((WAIT_TIME - (Date.now() - lastTime)) / 1000);
      showLimitMessage(`Wait ${remain}s or upgrade to Pro 🚀`);
      return false;
    }

    return true;
  }

  // =====================
  // 👤 GUEST USER
  // =====================
  let guest = getGuestData();

  let used = guest.usage[toolName] || 0;
  let lastTime = guest.lastUsed[toolName] || 0;

  if (used < limit) {
    return true;
  }

  if (Date.now() - lastTime < WAIT_TIME) {
    let remain = Math.ceil((WAIT_TIME - (Date.now() - lastTime)) / 1000);
    showLimitMessage(`Wait ${remain}s or Login for unlimited 🚀`);
    return false;
  }

  return true;
}

// =====================
// RECORD USAGE
// =====================
function recordUsage(toolName) {
  const user = getUser();

  if (toolName === "percentage") return;

  // USER
  if (user) {
    if (!user.usage) user.usage = {};
    if (!user.lastUsed) user.lastUsed = {};

    user.usage[toolName] = (user.usage[toolName] || 0) + 1;
    user.lastUsed[toolName] = Date.now();

    saveUser(user);
    return;
  }

  // GUEST
  let guest = getGuestData();

  guest.usage[toolName] = (guest.usage[toolName] || 0) + 1;
  guest.lastUsed[toolName] = Date.now();

  saveGuestData(guest);
}

// =====================
// UI UPDATE
// =====================
function updateToolUI() {
  const tools = document.querySelectorAll("[data-tool]");

  tools.forEach(btn => {
    const tool = btn.dataset.tool;

    if (canUseTool(tool)) {
      btn.classList.remove("locked");
      btn.disabled = false;
    } else {
      btn.classList.add("locked");
      btn.disabled = true;
    }
  });
}

// =====================
// MESSAGE
// =====================
function showLimitMessage(msg) {
  let el = document.getElementById("limitMsg");
  if (el) {
    el.innerText = msg;
  } else {
    alert(msg);
  }
}