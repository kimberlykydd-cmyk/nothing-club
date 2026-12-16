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

  return `
  <svg viewBox="0 0 400 560"
       width="400" height="560"
       xmlns="http://www.w3.org/2000/svg">

  <!-- BACK HAIR -->
  <path d="M95 180
    Q45 45 145 25
    Q290 -15 320 100
    Q370 180 330 370
    L310 490 L85 490
    L55 300Z"
    fill="${hair}"/>

  <!-- LONG LEGS -->
  <path d="M155 365 L135 510
    Q130 535 155 535 L180 535
    L195 365Z" fill="${skin}"/>

  <path d="M215 365 L235 510
    Q240 535 265 535 L285 535
    L255 365Z" fill="${skin}"/>

  <!-- PLATFORM SHOES -->
  <path d="M132 510 Q160 500 184 515
    L195 545 L125 545Z"
    fill="#f4b4d0"/>

  <path d="M235 515 Q260 500 285 510
    L300 545 L230 545Z"
    fill="#f4b4d0"/>

  <!-- BODY -->
  <path d="M135 230
    Q105 245 115 365
    Q200 390 285 365
    Q295 245 265 230Z"
    fill="${outfit}"/>  
    
  <!-- WAIST DETAIL -->
  <path d="M120 330 Q200 350 280 330"
    stroke="#fff0f7" stroke-width="5" fill="none"/>

  <!-- NECK -->
  <rect x="175" y="195" width="50" height="65"
    rx="18" fill="${skin}"/>

  <!-- ARMS -->
  <path d="M130 245 Q85 290 95 350"
    stroke="${skin}" stroke-width="22"
    stroke-linecap="round" fill="none"/>

  <path d="M270 245 Q315 290 305 350"
    stroke="${skin}" stroke-width="22"
    stroke-linecap="round" fill="none"/>

  <!-- HANDS -->
  <circle cx="95" cy="355" r="13" fill="${skin}"/>
  <circle cx="305" cy="355" r="13" fill="${skin}"/>

  <!-- FACE -->
  <path d="M105 115
    Q105 45 200 45
    Q295 45 295 115
    L280 190
    Q260 245 200 250
    Q140 245 120 190Z"
    fill="${skin}"/>

  <!-- FRONT HAIR -->
  <path d="M100 135
    Q65 15 190 15
    Q330 0 300 140
    Q275 100 245 100
    Q215 70 185 105
    Q140 75 100 135Z"
    fill="${hair}"/>
  <!-- EYEBROWS -->
  <path d="M125 125 Q155 100 180 122"
    stroke="${hair}" stroke-width="9"
    stroke-linecap="round" fill="none"/>

  <path d="M220 122 Q250 100 275 125"
    stroke="${hair}" stroke-width="9"
    stroke-linecap="round" fill="none"/>

  <!-- PINK EYESHADOW -->
  <path d="M115 155 Q150 110 190 155
    Q155 180 115 155Z"
    fill="#e879ad"/>

  <path d="M210 155 Q250 110 285 155
    Q245 180 210 155Z"
    fill="#e879ad"/>

  <!-- LARGE DOLL EYES -->
  <path d="M116 158 Q152 120 190 158
    Q155 202 116 158Z"
    fill="white"/>

  <path d="M210 158 Q248 120 284 158
    Q245 202 210 158Z"
    fill="white"/>

  <!-- IRIS -->
  <ellipse cx="153" cy="161" rx="16" ry="23"
    fill="#765078"/>

  <ellipse cx="247" cy="161" rx="16" ry="23"
    fill="#765078"/>

  <!-- PUPILS -->
  <circle cx="153" cy="163" r="10" fill="#17121d"/>
  <circle cx="247" cy="163" r="10" fill="#17121d"/>

  <!-- EYE SPARKLES -->
  <circle cx="159" cy="151" r="5" fill="white"/>
  <circle cx="253" cy="151" r="5" fill="white"/>

  <!-- WINGED EYELINER -->
  <path d="M116 158 L99 143
    M116 158 Q152 120 190 158"
    stroke="#211522" stroke-width="6"
    stroke-linecap="round" fill="none"/>

  <path d="M284 158 L301 143
    M210 158 Q248 120 284 158"
    stroke="#211522" stroke-width="6"
    stroke-linecap="round" fill="none"/>

  <!-- LONG LASHES -->
  <path d="M130 133 L120 116
    M148 125 L145 105
    M170 130 L176 112
    M230 130 L224 112
    M252 125 L255 105
    M270 133 L280 116"
    stroke="#211522" stroke-width="5"
    stroke-linecap="round"/>
         <!-- EYEBROWS -->
  <path d="M125 125 Q155 100 180 122"
    stroke="${hair}" stroke-width="9"
    stroke-linecap="round" fill="none"/>

  <path d="M220 122 Q250 100 275 125"
    stroke="${hair}" stroke-width="9"
    stroke-linecap="round" fill="none"/>

  <!-- PINK EYESHADOW -->
  <path d="M115 155 Q150 110 190 155
    Q155 180 115 155Z"
    fill="#e879ad"/>

  <path d="M210 155 Q250 110 285 155
    Q245 180 210 155Z"
    fill="#e879ad"/>

  <!-- LARGE DOLL EYES -->
  <path d="M116 158 Q152 120 190 158
    Q155 202 116 158Z"
    fill="white"/>

  <path d="M210 158 Q248 120 284 158
    Q245 202 210 158Z"
    fill="white"/>

  <!-- IRIS -->
  <ellipse cx="153" cy="161" rx="16" ry="23"
    fill="#765078"/>

  <ellipse cx="247" cy="161" rx="16" ry="23"
    fill="#765078"/>

  <!-- PUPILS -->
  <circle cx="153" cy="163" r="10" fill="#17121d"/>
  <circle cx="247" cy="163" r="10" fill="#17121d"/>

  <!-- EYE SPARKLES -->
  <circle cx="159" cy="151" r="5" fill="white"/>
  <circle cx="253" cy="151" r="5" fill="white"/>

  <!-- WINGED EYELINER -->
  <path d="M116 158 L99 143
    M116 158 Q152 120 190 158"
    stroke="#211522" stroke-width="6"
    stroke-linecap="round" fill="none"/>

  <path d="M284 158 L301 143
    M210 158 Q248 120 284 158"
    stroke="#211522" stroke-width="6"
    stroke-linecap="round" fill="none"/>

  <!-- LONG LASHES -->
  <path d="M130 133 L120 116
    M148 125 L145 105
    M170 130 L176 112
    M230 130 L224 112
    M252 125 L255 105
    M270 133 L280 116"
    stroke="#211522" stroke-width="5"
    stroke-linecap="round"/>
         <!-- BLUSH -->
  <ellipse cx="130" cy="195" rx="22" ry="12"
    fill="#fa719e" opacity=".55"/>

  <ellipse cx="270" cy="195" rx="22" ry="12"
    fill="#fa719e" opacity=".55"/>

  <!-- NOSE -->
  <path d="M197 174 Q188 193 200 195"
    stroke="#bd806e" stroke-width="3"
    fill="none"/>

  <!-- FULL GLOSSY LIPS -->
  <path d="M165 215
    Q183 197 200 207
    Q217 197 235 215
    Q220 241 200 232
    Q180 241 165 215Z"
    fill="#e83e83"/>

  <path d="M180 212 Q200 205 220 212"
    stroke="#ffb4d3" stroke-width="5"
    fill="none"/>

  <!-- EARRINGS -->
  <circle cx="112" cy="205" r="7" fill="#f4cf55"/>
  <circle cx="288" cy="205" r="7" fill="#f4cf55"/>

  <!-- NECKLACE -->
  <path d="M165 250 Q200 280 235 250"
    stroke="#f4cf55" stroke-width="4"
    fill="none"/>

  <circle cx="200" cy="270" r="7" fill="#f4cf55"/>
         <!-- HAIR ACCESSORIES -->
  ${doll.accessory === "bow" ? `
    <path d="M135 75 Q95 35 105 85
      Q120 110 155 85
      Q185 115 205 80
      Q205 35 165 75Z"
      fill="#ff70b4" stroke="white" stroke-width="4"/>
  ` : ""}

  ${doll.accessory === "crown" ? `
    <path d="M125 85 L140 45 L175 75
      L200 30 L225 75 L260 45 L275 85Z"
      fill="#f4cf55" stroke="#fff1a8" stroke-width="4"/>
  ` : ""}

  ${doll.accessory === "glasses" ? `
    <circle cx="153" cy="160" r="28"
      fill="none" stroke="#29202b" stroke-width="5"/>
    <circle cx="247" cy="160" r="28"
      fill="none" stroke="#29202b" stroke-width="5"/>
    <path d="M181 160 L219 160"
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

avatar.replaceChildren(
  new DOMParser().parseFromString(dollSvg(), "image/svg+xml").documentElement
);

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
