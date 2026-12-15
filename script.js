/* =================================
   NOTHING CLUB ♡
   PART 1: CORE + DOLL STUDIO
================================= */

let coins = Number(localStorage.getItem("nc_coins")) || 100;
let totalTaps = Number(localStorage.getItem("nc_taps")) || 0;
let savedLooks = JSON.parse(localStorage.getItem("nc_looks") || "[]");
let inventory = JSON.parse(localStorage.getItem("nc_inventory") || '["🎀"]');

function saveGame() {
  localStorage.setItem("nc_coins", coins);
  localStorage.setItem("nc_taps", totalTaps);
  localStorage.setItem("nc_looks", JSON.stringify(savedLooks));
  localStorage.setItem("nc_inventory", JSON.stringify(inventory));
  updateWallet();
}

function updateWallet() {
  ["coins", "shopCoins", "statCoins"].forEach(id => {
    const el = document.getElementById(id);
    if (el) el.textContent = coins;
  });

  const taps = document.getElementById("statTaps");
  if (taps) taps.textContent = totalTaps;

  const looks = document.getElementById("statLooks");
  if (looks) looks.textContent = savedLooks.length;

  const items = document.getElementById("statItems");
  if (items) items.textContent = inventory.length;
}

function addCoins(amount) {
  coins += amount;
  saveGame();
  toast("+" + amount + " COINS! 🪙");
}

function spendCoins(amount) {
  if (coins < amount) {
    toast("NOT ENOUGH COINS! 💔");
    return false;
  }

  coins -= amount;
  saveGame();
  return true;
}

function toast(message) {
  const box = document.getElementById("toast");
  if (!box) return;

  box.textContent = message;
  box.classList.add("show");

  clearTimeout(window.toastTimer);
  window.toastTimer = setTimeout(() => {
    box.classList.remove("show");
  }, 2200);
}

/* NAVIGATION */

function showPage(pageId) {
  document.querySelectorAll(".page").forEach(page => {
    page.classList.remove("active");
  });

  document.querySelectorAll(".navigation button").forEach(button => {
    button.classList.remove("selected");
  });

  const page = document.getElementById(pageId);

  if (page) page.classList.add("active");

  const nav = document.querySelector(
    `.navigation button[data-page="${pageId}"]`
  );

  if (nav) nav.classList.add("selected");

  window.scrollTo({ top: 0, behavior: "smooth" });
}

document.querySelectorAll("[data-page]").forEach(button => {
  button.addEventListener("click", () => {
    showPage(button.dataset.page);
  });
});

document.querySelectorAll("[data-go]").forEach(button => {
  button.addEventListener("click", () => {
    showPage(button.dataset.go);
  });
});

/* DAILY QUOTES */

const quotes = [
  "You're the main character, babe. 💗",
  "Pretty girls make their own rules. 🎀",
  "Confidence looks good on you. 💋",
  "A little sparkle never hurt anybody. ✨",
  "Dream big, dress bigger. 👛",
  "Your vibe is your superpower. 💕"
];

document.getElementById("newQuote")?.addEventListener("click", () => {
  document.getElementById("dailyQuote").textContent =
    quotes[Math.floor(Math.random() * quotes.length)];
});

/* DAILY GIFT */

document.getElementById("dailyGift")?.addEventListener("click", () => {
  const today = new Date().toDateString();

  if (localStorage.getItem("nc_gift") === today) {
    toast("YOU ALREADY COLLECTED YOUR GIFT! 🎁");
    return;
  }

  localStorage.setItem("nc_gift", today);
  addCoins(25);
});

/* =================================
   NOTHING CLUB ♡
   BRATZ-INSPIRED FASHION DOLL STUDIO
================================= */

const doll = {
  skin: "honey",
  hair: "long-wave",
  hairColor: "espresso",
  face: "pink-glam",
  outfit: "pink-set",
  accessory: "bow",
  shoes: "platforms"
};

const dollOptions = {
  skin: [
    { value: "porcelain", label: "Porcelain" },
    { value: "peach", label: "Peach" },
    { value: "honey", label: "Honey" },
    { value: "caramel", label: "Caramel" },
    { value: "deep", label: "Deep" }
  ],
  hair: [
    { value: "long-wave", label: "Long waves" },
    { value: "high-ponytail", label: "High pony" },
    { value: "curly", label: "Big curls" },
    { value: "bob", label: "Sleek bob" },
    { value: "pigtails", label: "Pigtails" },
    { value: "straight", label: "Silky straight" }
  ],
  face: [
    { value: "pink-glam", label: "Pink glam" },
    { value: "soft-glam", label: "Soft glam" },
    { value: "smokey", label: "Smokey eye" },
    { value: "glitter", label: "Glitter" }
  ],
  outfit: [
    { value: "pink-set", label: "Pink co-ord" },
    { value: "denim", label: "Denim babe" },
    { value: "party", label: "Party dress" },
    { value: "street", label: "Street chic" },
    { value: "fur", label: "Fur glam" },
    { value: "black", label: "Little black fit" }
  ],
  accessory: [
    { value: "bow", label: "Big bow" },
    { value: "tiara", label: "Tiara" },
    { value: "hoops", label: "Hoop earrings" },
    { value: "sunnies", label: "Sunglasses" },
    { value: "bag", label: "Mini handbag" },
    { value: "sparkle", label: "Sparkles" }
  ],
  shoes: [
    { value: "platforms", label: "Platform heels" },
    { value: "boots", label: "Knee boots" },
    { value: "sneakers", label: "Chunky sneakers" },
    { value: "stilettos", label: "Stilettos" }
  ]
};

const dollPalette = {
  skin: {
    porcelain: ["#ffe5d7", "#e9b9a5"],
    peach: ["#f8cdb5", "#d99b83"],
    honey: ["#d99a68", "#ad6948"],
    caramel: ["#b97850", "#875038"],
    deep: ["#75432f", "#4c2b22"]
  },
  hair: {
    espresso: "#2b1720",
    chocolate: "#573022",
    blonde: "#e9bd55",
    copper: "#a94e32",
    pink: "#e85b9d",
    purple: "#8152a8"
  },
  outfit: {
    "pink-set": ["#ff4ca4", "#ffb4d9"],
    denim: ["#527eaf", "#9fc6e8"],
    party: ["#a64bd0", "#e9a8ff"],
    street: ["#25202a", "#77717f"],
    fur: ["#f1d6e5", "#d99abf"],
    black: ["#17131c", "#514253"]
  }
};
