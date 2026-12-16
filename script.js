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
   DOLL STUDIO
================================= */

/* =================================
   DOLL STUDIO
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

const savedDoll = JSON.parse(
  localStorage.getItem("nc_doll") || "null"
);

if (savedDoll) Object.assign(doll, savedDoll);

function saveDoll() {
  localStorage.setItem("nc_doll", JSON.stringify(doll));
}

const dollOptions = {
  skin: [
    { value: "fair", label: "Fair 🤍" },
    { value: "honey", label: "Honey 🍯" },
    { value: "caramel", label: "Caramel 🤎" },
    { value: "deep", label: "Deep 🤎" }
  ],
  hair: [
    { value: "long-wave", label: "Long Waves" },
    { value: "bob", label: "Bob" },
    { value: "curly", label: "Curly" },
    { value: "ponytail", label: "Ponytail" }
  ],
  hairColor: [
    { value: "espresso", label: "Espresso" },
    { value: "chocolate", label: "Chocolate" },
    { value: "blonde", label: "Blonde" },
    { value: "copper", label: "Copper" },
    { value: "pink", label: "Pink" },
    { value: "purple", label: "Purple" }
  ],
  face: [
    { value: "pink-glam", label: "Pink Glam" },
    { value: "soft-glam", label: "Soft Glam" },
    { value: "doll-eyes", label: "Doll Eyes" }
  ],
  outfit: [
    { value: "pink-set", label: "Pink Set" },
    { value: "glam-dress", label: "Glam Dress" },
    { value: "denim", label: "Denim Look" },
    { value: "party", label: "Party Look" }
  ],
  accessory: [
    { value: "bow", label: "Pink Bow 🎀" },
    { value: "crown", label: "Crown 👑" },
    { value: "glasses", label: "Glasses 🕶️" },
    { value: "none", label: "None" }
  ],
  shoes: [
    { value: "platforms", label: "Platforms" },
    { value: "heels", label: "Heels" },
    { value: "sneakers", label: "Sneakers" }
  ]
};

const dollPalette = {
  skin: {
    fair: "#f8dfcc",
    honey: "#d9a477",
    caramel: "#b87950",
    deep: "#75452f"
  },
  hair: {
    espresso: "#291713",
    chocolate: "#573323",
    blonde: "#e8c46b",
    copper: "#b75b35",
    pink: "#f28dbb",
    purple: "#9565b9"
  },
  outfit: {
    "pink-set": "#ff8fbd",
    "glam-dress": "#b77bda",
    denim: "#658ac5",
    party: "#e84d91"
  }
};
  


function dollSvg() {
  const skin = dollPalette.skin[doll.skin] || "#d9a477";
  const hair = dollPalette.hair[doll.hairColor] || "#291713";
  const outfit = dollPalette.outfit[doll.outfit] || "#ff8fbd";

  const hairStyle = doll.hair;
  const accessory = doll.accessory;

  const frontHair = hairStyle === "bob"
    ? `<path d="M83 175 Q55 30 175 15 Q305 -5 320 125 Q340 220 290 275 L275 150 Q220 85 145 135 L125 275 Q85 250 83 175Z" fill="url(#hairGradient)"/>`
    : hairStyle === "curly"
    ? `<path d="M85 175 Q40 65 120 35 Q155 -5 195 25 Q250 -10 285 35 Q355 75 315 180 L290 260 L270 145 Q200 85 130 145 L115 260Z" fill="url(#hairGradient)"/>`
    : `<path d="M85 175 Q55 25 165 12 Q280 -15 315 85 Q350 155 295 260 L275 150 Q220 80 140 130 L120 260Z" fill="url(#hairGradient)"/>`;

  return `
  <svg viewBox="0 0 400 560"
       width="400" height="560"
       xmlns="http://www.w3.org/2000/svg">

  <defs>
    <linearGradient id="skinGradient" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="#f6c9a8"/>
      <stop offset="55%" stop-color="${skin}"/>
      <stop offset="100%" stop-color="#a96d58"/>
    </linearGradient>

    <linearGradient id="hairGradient" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="#70432f"/>
      <stop offset="35%" stop-color="${hair}"/>
      <stop offset="75%" stop-color="#21110f"/>
      <stop offset="100%" stop-color="#100b0b"/>
    </linearGradient>

    <linearGradient id="lipGradient" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#ff9cbd"/>
      <stop offset="100%" stop-color="#bd245e"/>
    </linearGradient>

    <linearGradient id="dressGradient" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="#ffc3e0"/>
      <stop offset="50%" stop-color="${outfit}"/>
      <stop offset="100%" stop-color="#c93681"/>
    </linearGradient>
  </defs>

  <!-- BACKGROUND HAIR -->
  <path d="M105 165 Q35 35 145 12
    Q260 -25 315 65 Q365 135 320 310
    L300 485 Q280 520 255 480
    L270 210 L125 210
    L145 480 Q120 520 95 480
    L65 300Z"
    fill="url(#hairGradient)"/>

  <!-- HAIR HIGHLIGHTS -->
  <path d="M112 65 Q75 180 105 370
    M288 75 Q330 190 295 390"
    stroke="#bd896b" stroke-width="9"
    opacity=".55" fill="none" stroke-linecap="round"/>

  <!-- LONG LEGS -->
  <path d="M150 390 L132 510
    Q130 535 155 535 L180 535
    L195 390Z" fill="url(#skinGradient)"/>

  <path d="M205 390 L220 510
    Q225 535 250 535 L278 535
    L245 390Z" fill="url(#skinGradient)"/>

  <!-- PLATFORM HEELS -->
  <path d="M128 510 Q155 495 184 512
    L198 542 L118 542Z"
    fill="#f8a7d0"/>

  <path d="M217 512 Q248 495 280 510
    L300 542 L215 542Z"
    fill="#f8a7d0"/>

  <path d="M125 540 L195 540
    M220 540 L298 540"
    stroke="#a82f72" stroke-width="7"/>

  
  <!-- BODY: NEW FASHION DOLL SILHOUETTE -->
  <path d="M145 245
    Q120 255 125 310
    Q105 350 120 385
    Q150 420 200 420
    Q250 420 280 385
    Q295 350 275 310
    Q280 255 255 245Z"
    fill="url(#skinGradient)"/>

  <!-- TINY WAIST -->
  <path d="M155 275
    Q200 295 245 275
    L235 350
    Q200 370 165 350Z"
    fill="url(#skinGradient)"/>

  <!-- PINK CROP TOP -->
  <path d="M135 270
    Q165 245 185 265
    Q200 280 215 265
    Q240 245 265 270
    L250 330
    Q200 350 150 330Z"
    fill="url(#dressGradient)"/>

  <!-- CURVY MINI SKIRT -->
  <path d="M150 345
    Q200 365 250 345
    L285 405
    Q200 435 115 405Z"
    fill="url(#dressGradient)"/>

  <path d="M120 405 Q200 430 280 405"
    stroke="#ffe0ef" stroke-width="5" fill="none"/>

  <!-- ARMS -->
  <path d="M140 275 Q105 310 110 365"
    stroke="url(#skinGradient)" stroke-width="23"
    stroke-linecap="round" fill="none"/>

  <path d="M260 275 Q295 310 290 365"
    stroke="url(#skinGradient)" stroke-width="23"
    stroke-linecap="round" fill="none"/>

  <!-- HANDS -->
  <circle cx="110" cy="370" r="13" fill="${skin}"/>
  <circle cx="290" cy="370" r="13" fill="${skin}"/>

 <!-- NECK -->
  <rect x="177" y="220" width="46" height="65"
    rx="18" fill="url(#skinGradient)"/>

  <!-- LARGE HEAD -->
  <path d="M82 125
    Q75 25 200 25
    Q325 25 318 125
    L302 205
    Q285 270 200 275
    Q115 270 98 205Z"
    fill="url(#skinGradient)"/>

  <!-- CHEEK LIGHTING -->
  <ellipse cx="120" cy="200" rx="25" ry="17"
    fill="#ffd0c5" opacity=".3"/>
  <ellipse cx="280" cy="200" rx="25" ry="17"
    fill="#ffd0c5" opacity=".3"/>

  <!-- FRONT HAIR -->
  ${frontHair}

  <!-- HAIR PART -->
  <path d="M198 35 Q190 75 200 110"
    stroke="#bd896b" stroke-width="5"
    opacity=".65" fill="none"/>

  <!-- EYEBROWS -->
  <path d="M112 133 Q145 105 183 130
    M217 130 Q255 105 288 133"
    stroke="#291713" stroke-width="9"
    stroke-linecap="round" fill="none"/>

  <!-- EYESHADOW -->
  <path d="M103 163 Q145 115 192 160
    Q150 195 103 163Z" fill="#d95791"/>

  <path d="M208 160 Q255 115 297 163
    Q250 195 208 160Z" fill="#d95791"/>

  <!-- LARGE ALMOND EYES -->
  <path d="M103 164 Q150 120 192 164
    Q155 215 103 164Z" fill="#fff"/>

  <path d="M208 164 Q250 120 297 164
    Q245 215 208 164Z" fill="#fff"/>

  <!-- IRIS -->
  <ellipse cx="151" cy="166" rx="20" ry="27"
    fill="#76503d"/>
  <ellipse cx="249" cy="166" rx="20" ry="27"
    fill="#76503d"/>

  <!-- PUPILS -->
  <ellipse cx="151" cy="169" rx="12" ry="18" fill="#171018"/>
  <ellipse cx="249" cy="169" rx="12" ry="18" fill="#171018"/>

  <!-- EYE SPARKLES -->
  <circle cx="158" cy="153" r="7" fill="#fff"/>
  <circle cx="256" cy="153" r="7" fill="#fff"/>

  <!-- EYELINER -->
  <path d="M103 164 L83 143
    M103 164 Q150 120 192 164
    M297 164 L317 143
    M208 164 Q250 120 297 164"
    stroke="#211522" stroke-width="7"
    stroke-linecap="round" fill="none"/>

  <!-- DRAMATIC LASHES -->
  <path d="M120 143 L108 116
    M145 132 L140 104
    M173 138 L183 113
    M227 138 L217 113
    M255 132 L260 104
    M280 143 L292 116"
    stroke="#211522" stroke-width="6"
    stroke-linecap="round"/>

  <!-- BLUSH -->
  <ellipse cx="123" cy="207" rx="27" ry="14"
    fill="#fa719e" opacity=".6"/>
  <ellipse cx="277" cy="207" rx="27" ry="14"
    fill="#fa719e" opacity=".6"/>

  <!-- NOSE -->
  <path d="M198 178 Q188 198 200 201"
    stroke="#ad705f" stroke-width="4"
    stroke-linecap="round" fill="none"/>

  <!-- FULL GLOSSY LIPS -->
  <path d="M160 225
    Q180 203 200 215
    Q220 203 240 225
    Q222 253 200 243
    Q178 253 160 225Z"
    fill="url(#lipGradient)"/>

  <path d="M180 218 Q200 212 220 218"
    stroke="#ffd5e5" stroke-width="6"
    stroke-linecap="round" fill="none"/>

  <!-- GOLD EARRINGS -->
  <circle cx="98" cy="215" r="10"
    fill="none" stroke="#f6d16c" stroke-width="5"/>
  <circle cx="302" cy="215" r="10"
    fill="none" stroke="#f6d16c" stroke-width="5"/>

  <!-- NECKLACE -->
  <path d="M160 265 Q200 300 240 265"
    stroke="#f6d16c" stroke-width="5" fill="none"/>
  <path d="M200 280 L210 290 L200 300 L190 290Z"
    fill="#f6d16c"/>

  <!-- HAIR ACCESSORIES -->
  ${accessory === "bow" ? `
    <path d="M120 65 Q75 20 100 85
      Q125 115 160 80
      Q190 115 220 80
      Q225 25 175 65Z"
      fill="#ff70b4" stroke="#fff" stroke-width="4"/>
  ` : ""}

  ${accessory === "crown" ? `
    <path d="M115 90 L135 45 L175 78
      L200 25 L225 78 L265 45 L285 90Z"
      fill="#f4cf55" stroke="#fff1a8" stroke-width="4"/>
  ` : ""}

  ${accessory === "glasses" ? `
    <circle cx="151" cy="165" r="30"
      fill="none" stroke="#29202b" stroke-width="5"/>
    <circle cx="249" cy="165" r="30"
      fill="none" stroke="#29202b" stroke-width="5"/>
    <path d="M181 165 L219 165"
      stroke="#29202b" stroke-width="5"/>
  ` : ""}

  </svg>
  `;
}


function renderDoll() {
  const avatar = document.getElementById("dollAvatar");

  if (!avatar) {
    console.log("Doll container not found!");
    return;
  }

const parsed = new DOMParser().parseFromString(
  dollSvg(),
  "image/svg+xml"
);

const error = parsed.querySelector("parsererror");

if (error) {
  console.log("SVG ERROR:", error.textContent);
  console.log("SVG SOURCE:", dollSvg());
  return;
}

avatar.replaceChildren(parsed.documentElement);

  console.log("Doll rendered:", avatar.querySelector("svg"));
}

function renderDollOptionSelection() {
  Object.keys(dollOptions).forEach(type => {
    let container = document.getElementById(type + "Options");

    if (!container && type === "skin") {
      const controls = document.querySelector(".doll-controls");
      if (controls) {
        const heading = document.createElement("h3");
        heading.textContent = "SKIN TONE";
        container = document.createElement("div");
        container.id = "skinOptions";
        container.className = "options";
        controls.prepend(container);
        controls.prepend(heading);
      }
    }

    if (!container) return;
    container.innerHTML = "";

    dollOptions[type].forEach(option => {
      const button = document.createElement("button");
      button.textContent = option.label;

      if (doll[type] === option.value) {
        button.classList.add("selected");
      }

      button.addEventListener("click", () => {
        doll[type] = option.value;
        saveDoll();
        renderDoll();
        renderDollOptionSelection();
      });

      container.appendChild(button);
    });
  });
}

const dollNameInput = document.getElementById("dollName");

if (dollNameInput) {
  dollNameInput.addEventListener("input", () => {
    const displayName = document.getElementById("dollDisplayName");
    if (displayName) {
      displayName.textContent =
        dollNameInput.value.trim().toUpperCase() || "YOUR DOLL";
    }
    localStorage.setItem("nc_dollName", dollNameInput.value);
  });

  const savedName = localStorage.getItem("nc_dollName") || "";
  dollNameInput.value = savedName;

  const displayName = document.getElementById("dollDisplayName");
  if (displayName) {
    displayName.textContent = savedName.trim().toUpperCase() || "YOUR DOLL";
  }
}

function renderSavedLooks() {
  const container = document.getElementById("savedLooks");
  if (!container) return;

  container.innerHTML = "";

  savedLooks.forEach((look, index) => {
    const card = document.createElement("div");
    card.className = "card";

    const preview = document.createElement("div");
    preview.innerHTML = dollSvgForLook(look);

    const name = document.createElement("h3");
    name.textContent = look.name || "MY DOLL LOOK";

    const wearButton = document.createElement("button");
    wearButton.textContent = "WEAR LOOK 💗";
    wearButton.addEventListener("click", () => {
      Object.assign(doll, look.doll);
      saveDoll();
      renderDoll();
      renderDollOptionSelection();
      toast("LOOK LOADED! 🎀");
    });

    const deleteButton = document.createElement("button");
    deleteButton.textContent = "DELETE 🗑️";
    deleteButton.addEventListener("click", () => {
      savedLooks.splice(index, 1);
      saveGame();
      renderSavedLooks();
    });

    card.append(preview, name, wearButton, deleteButton);
    container.appendChild(card);
  });
}

function dollSvgForLook(look) {
  const current = { ...doll };
  Object.assign(doll, look.doll);
  const svg = dollSvg();
  Object.assign(doll, current);
  return svg;
}

document.getElementById("saveLook")?.addEventListener("click", () => {
  const name = dollNameInput?.value.trim() || "MY DOLL";

  savedLooks.push({
    name,
    doll: { ...doll }
  });

  saveDoll();
  saveGame();
  renderSavedLooks();
  toast("YOUR LOOK HAS BEEN SAVED! 💗");
});

document.getElementById("randomLook")?.addEventListener("click", () => {
  Object.keys(dollOptions).forEach(type => {
    const options = dollOptions[type];
    doll[type] = options[Math.floor(Math.random() * options.length)].value;
  });

  saveDoll();
  renderDoll();
  renderDollOptionSelection();
  toast("NEW LOOK UNLOCKED! ✨");
});

renderDoll();
renderDollOptionSelection();
renderSavedLooks();

/* =================================
   PART 2: BOUTIQUE + PETS + ROOM
================================= */

/* BOUTIQUE */

const shopProducts = [
  { name: "Pink Bow", emoji: "🎀", price: 15 },
  { name: "Diamond Crown", emoji: "👑", price: 40 },
  { name: "Luxury Bag", emoji: "👜", price: 30 },
  { name: "Pink Dress", emoji: "👗", price: 25 },
  { name: "High Heels", emoji: "👠", price: 20 },
  { name: "Diamond Ring", emoji: "💍", price: 35 },
  { name: "Cute Glasses", emoji: "🕶️", price: 15 },
  { name: "Flower Clip", emoji: "🌸", price: 10 }
];

function renderShop() {
  const container = document.getElementById("shopItems");
  if (!container) return;

  container.innerHTML = "";

  shopProducts.forEach(product => {
    const card = document.createElement("div");
    card.className = "item";

    const emoji = document.createElement("div");
    emoji.className = "emoji";
    emoji.textContent = product.emoji;

    const name = document.createElement("p");
    name.textContent = product.name;

    const price = document.createElement("p");
    price.textContent = "🪙 " + product.price;

    const button = document.createElement("button");
    const owned = inventory.includes(product.emoji);

    button.textContent = owned ? "OWNED ♡" : "BUY";
    button.disabled = owned;

    button.addEventListener("click", () => {
      if (!spendCoins(product.price)) return;

      inventory.push(product.emoji);
      saveGame();
      renderShop();
      toast("ITEM PURCHASED! 🛍️");
    });

    card.append(emoji, name, price, button);
    container.appendChild(card);
  });
}

renderShop();

/* PET CLUB */

const pets = [
  { name: "MOCHI", emoji: "🐱" },
  { name: "BUNNY", emoji: "🐰" },
  { name: "CUPCAKE", emoji: "🐶" },
  { name: "PEACH", emoji: "🐻" },
  { name: "ANGEL", emoji: "🦄" },
  { name: "COOKIE", emoji: "🐹" }
];

let currentPet = JSON.parse(
  localStorage.getItem("nc_pet") ||
  '{"name":"MOCHI","emoji":"🐱","happiness":70}'
);

function updatePet() {
  document.getElementById("petEmoji").textContent = currentPet.emoji;
  document.getElementById("petName").textContent = currentPet.name;
  document.getElementById("happinessText").textContent =
    currentPet.happiness + "%";

  document.getElementById("petHappiness").style.width =
    currentPet.happiness + "%";

  document.getElementById("petMood").textContent =
    currentPet.happiness > 70 ? "Feeling fabulous! 💗" :
    currentPet.happiness > 30 ? "Could use some love! 🥺" :
    "Needs attention! 💔";

  localStorage.setItem("nc_pet", JSON.stringify(currentPet));
}

function changeHappiness(amount) {
  currentPet.happiness = Math.max(
    0,
    Math.min(100, currentPet.happiness + amount)
  );

  updatePet();
}

document.getElementById("feedPet")?.addEventListener("click", () => {
  if (!spendCoins(5)) return;

  changeHappiness(15);
  toast("YUMMY! 🍓");
});

document.getElementById("playPet")?.addEventListener("click", () => {
  changeHappiness(10);
  toast("YOUR PET LOVES PLAYTIME! 🧶");
});

document.getElementById("cuddlePet")?.addEventListener("click", () => {
  changeHappiness(12);
  toast("BIG CUDDLES! 💗");
});

const petContainer = document.getElementById("petChoices");

if (petContainer) {
  pets.forEach(pet => {
    const button = document.createElement("button");
    button.textContent = pet.emoji + " " + pet.name;

    button.addEventListener("click", () => {
      if (!spendCoins(30)) return;

      currentPet = {
        ...pet,
        happiness: 70
      };

      updatePet();
      toast("WELCOME HOME, " + pet.name + "! 🐾");
    });

    petContainer.appendChild(button);
  });
}

updatePet();
/* DREAM ROOM */

const roomSettings = {
  wall: "🌸 ✨ 🦋",
  furniture: "🪞 🧸 🌷",
  decor: "💗 💗 💗"
};

const roomOptions = {
  wall: ["🌸 ✨ 🦋", "💗 💗 💗", "⭐ 🌙 ⭐", "🦋 🌷 🦋"],
  furniture: ["🪞 🧸 🌷", "🛏️ 🪑 🪞", "🛋️ 🧸 💐", "🎀 🪑 🕯️"],
  decor: ["💗 💗 💗", "🌷 🌷 🌷", "🦋 ✨ 🦋", "⭐ 💎 ⭐"]
};

function renderRoom() {
  document.getElementById("roomWall").textContent = roomSettings.wall;
  document.getElementById("roomFurniture").textContent = roomSettings.furniture;
  document.getElementById("roomDecor").textContent = roomSettings.decor;

  const title = document.getElementById("roomTitle");
  title.textContent =
    document.getElementById("roomName").value || "MY PINK PALACE";
}

function createRoomOptions(type) {
  const container = document.getElementById(type + "Options");
  if (!container) return;

  roomOptions[type].forEach(option => {
    const button = document.createElement("button");
    button.textContent = option;

    button.addEventListener("click", () => {
      roomSettings[type] = option;
      renderRoom();
    });

    container.appendChild(button);
  });
}

["wall", "furniture", "decor"].forEach(createRoomOptions);

document.getElementById("roomName")?.addEventListener("input", renderRoom);

document.getElementById("saveRoom")?.addEventListener("click", () => {
  localStorage.setItem("nc_room", JSON.stringify({
    ...roomSettings,
    name: document.getElementById("roomName").value
  }));

  toast("ROOM SAVED! 🏠");
});

const savedRoom = JSON.parse(localStorage.getItem("nc_room") || "null");

if (savedRoom) {
  Object.assign(roomSettings, savedRoom);
  document.getElementById("roomName").value = savedRoom.name || "";
}

renderRoom();

/* CAFE */

const drinks = [
  { name: "Strawberry Milk", emoji: "🍓", price: 10 },
  { name: "Pink Bubble Tea", emoji: "🧋", price: 15 },
  { name: "Iced Coffee", emoji: "🧋", price: 12 },
  { name: "Sweet Cupcake", emoji: "🧁", price: 10 },
  { name: "Pink Lemonade", emoji: "🍹", price: 12 },
  { name: "Heart Cookie", emoji: "🍪", price: 8 }
];

let selectedDrink = null;

const cafeMenu = document.getElementById("cafeMenu");

if (cafeMenu) {
  drinks.forEach(drink => {
    const button = document.createElement("button");
    button.textContent = drink.emoji + " " + drink.name;

    button.addEventListener("click", () => {
      selectedDrink = drink;

      document.getElementById("drinkEmoji").textContent = drink.emoji;
      document.getElementById("drinkName").textContent = drink.name;
      document.getElementById("drinkMessage").textContent =
        "Your order is ready to serve! 💗";
    });

    cafeMenu.appendChild(button);
  });
}

document.getElementById("serveDrink")?.addEventListener("click", () => {
  if (!selectedDrink) {
    toast("CHOOSE A DRINK FIRST! ☕");
    return;
  }

  addCoins(selectedDrink.price);

  document.getElementById("drinkMessage").textContent =
    "Order served! Thank you, doll! 💕";

  selectedDrink = null;
});

/* ARCADE: GUESS THE NUMBER */

let secretNumber = Math.floor(Math.random() * 10) + 1;

document.getElementById("guessButton")?.addEventListener("click", () => {
  const guess = Number(document.getElementById("guessInput").value);
  const result = document.getElementById("guessResult");

  if (!Number.isInteger(guess) || guess < 1 || guess > 10) {
    result.textContent = "ENTER A NUMBER FROM 1 TO 10!";
    return;
  }

  if (guess === secretNumber) {
    result.textContent = "YOU GOT IT! +10 COINS 🎉";
    addCoins(10);
    secretNumber = Math.floor(Math.random() * 10) + 1;
  } else {
    result.textContent = guess < secretNumber ?
      "TOO LOW! TRY AGAIN 💗" :
      "TOO HIGH! TRY AGAIN 💗";
  }
});

/* STAR TAP */

document.getElementById("tapCount").textContent = totalTaps;

document.getElementById("tapStar")?.addEventListener("click", () => {
  totalTaps++;

  document.getElementById("tapCount").textContent = totalTaps;

  if (totalTaps % 10 === 0) {
    addCoins(5);
    toast("10 TAPS! +5 COINS ⭐");
  }

  localStorage.setItem("nc_taps", totalTaps);
  updateWallet();
});
/* RANDOM MISSIONS */

const missions = [
  "Create a brand-new doll look! 🎀",
  "Give your pet a cuddle! 🐱",
  "Buy something cute from the boutique! 🛍️",
  "Serve a drink at the café! ☕",
  "Tap the star 10 times! ⭐",
  "Decorate your dream room! 🏠"
];

document.getElementById("newMission")?.addEventListener("click", () => {
  document.getElementById("missionText").textContent =
    missions[Math.floor(Math.random() * missions.length)];
});

/* PROFILE */

const profileFields = ["username", "aboutMe", "myStatus"];

function loadProfile() {
  profileFields.forEach(id => {
    const saved = localStorage.getItem("nc_" + id);
    const field = document.getElementById(id);

    if (field && saved !== null) field.value = saved;
  });

  updateProfileName();
}

function updateProfileName() {
  const username =
    document.getElementById("username").value || "YOUR PROFILE";

  document.getElementById("profileDisplayName").textContent =
    username.toUpperCase();
}

document.getElementById("username")?.addEventListener(
  "input",
  updateProfileName
);

document.getElementById("saveProfile")?.addEventListener("click", () => {
  profileFields.forEach(id => {
    localStorage.setItem(
      "nc_" + id,
      document.getElementById(id).value
    );
  });

  updateProfileName();

  document.getElementById("profileMessage").textContent =
    "PROFILE SAVED SUCCESSFULLY! 💗";

  toast("PROFILE SAVED! 🎀");
});

loadProfile();

/* GUESTBOOK */

let guestMessages = JSON.parse(
  localStorage.getItem("nc_guestbook") || "[]"
);

function renderGuestbook() {
  const container = document.getElementById("guestMessages");
  if (!container) return;

  container.innerHTML = "";

  guestMessages.forEach(message => {
    const card = document.createElement("div");
    card.className = "card";

    const name = document.createElement("h2");
    name.textContent = message.name;

    const text = document.createElement("p");
    text.textContent = message.text;

    card.append(name, text);
    container.appendChild(card);
  });
}

document.getElementById("signGuestbook")?.addEventListener("click", () => {
  const name = document.getElementById("guestName").value.trim();
  const message = document.getElementById("guestMessage").value.trim();

  if (!name || !message) {
    toast("FILL IN BOTH BOXES! 💌");
    return;
  }

  guestMessages.unshift({ name, text: message });
  guestMessages = guestMessages.slice(0, 100);

  localStorage.setItem("nc_guestbook", JSON.stringify(guestMessages));

  document.getElementById("guestName").value = "";
  document.getElementById("guestMessage").value = "";

  renderGuestbook();
  toast("MESSAGE POSTED! 💌");
});

renderGuestbook();

/* INITIALIZE GAME */

updateWallet();
showPage("home");

console.log("NOTHING CLUB ♡ IS READY!");
