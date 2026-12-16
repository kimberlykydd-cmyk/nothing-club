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
  const skin = dollPalette.skin[doll.skin] || "#c98968";
  const hair = dollPalette.hair[doll.hairColor] || "#382019";
  const outfit = dollPalette.outfit[doll.outfit] || "#ff70b4";

  return `
  <svg viewBox="0 0 300 460"
       width="300" height="460"
       xmlns="http://www.w3.org/2000/svg">

    <!-- BACK HAIR -->
    <path d="M65 145 Q30 45 105 25
      Q220 -5 239 95
      Q270 180 245 300
      L225 390 L75 390
      L50 280Z"
      fill="${hair}"/>

    <!-- LONG LEGS -->
    <path d="M112 305 L94 414 Q93 430 110 430
      L128 430 L143 310Z"
      fill="${skin}"/>

    <path d="M160 310 L177 414 Q178 430 193 430
      L210 430 L189 305Z"
      fill="${skin}"/>

    <!-- PLATFORM HEELS -->
    <path d="M91 414 Q110 408 127 416
      L136 435 L87 435Z" fill="#f4b4d0"/>

    <path d="M177 416 Q195 408 211 414
      L221 435 L181 435Z" fill="#f4b4d0"/>

    <!-- BODY -->
    <path d="M105 190 Q80 215 91 310
      Q150 330 209 310
      Q220 215 195 190Z"
      fill="${outfit}"/>

    <!-- WAIST DETAIL -->
    <path d="M94 282 Q150 294 206 282"
      stroke="#fff0f7" stroke-width="4" fill="none"/>

    <!-- NECK -->
    <rect x="130" y="164" width="40" height="48"
      rx="15" fill="${skin}"/>

    <!-- ARMS -->
    <path d="M101 210 Q65 245 73 290"
      stroke="${skin}" stroke-width="17"
      stroke-linecap="round" fill="none"/>

    <path d="M199 210 Q235 245 227 290"
      stroke="${skin}" stroke-width="17"
      stroke-linecap="round" fill="none"/>

    <!-- HANDS -->
    <circle cx="73" cy="294" r="10" fill="${skin}"/>
    <circle cx="227" cy="294" r="10" fill="${skin}"/>

    <!-- FACE -->
    <path d="M76 105 Q75 45 150 45
      Q225 45 224 105
      L211 155 Q198 198 150 205
      Q102 198 89 155Z"
      fill="${skin}"/>
        <!-- FRONT HAIR -->
    <path d="M76 112 Q55 18 150 18
      Q245 18 224 112
      Q205 76 180 83
      Q150 55 120 83
      Q95 76 76 112Z"
      fill="${hair}"/>

    <!-- SIDE HAIR -->
    <path d="M76 95 Q53 160 69 255
      Q84 290 91 300
      L96 175Z"
      fill="${hair}"/>

    <path d="M224 95 Q247 160 231 255
      Q216 290 209 300
      L204 175Z"
      fill="${hair}"/>

    <!-- EYEBROWS -->
    <path d="M91 112 Q112 94 132 108"
      stroke="${hair}" stroke-width="7"
      stroke-linecap="round" fill="none"/>

    <path d="M168 108 Q188 94 209 112"
      stroke="${hair}" stroke-width="7"
      stroke-linecap="round" fill="none"/>

    <!-- EYESHADOW -->
    <path d="M88 135 Q111 101 137 132
      Q115 151 88 135Z" fill="#d65b96"/>

    <path d="M163 132 Q190 101 212 135
      Q185 151 163 132Z" fill="#d65b96"/>

    <!-- LARGE ALMOND EYES -->
    <path d="M88 137 Q111 111 137 137
      Q113 165 88 137Z" fill="white"/>

    <path d="M163 137 Q189 111 212 137
      Q187 165 163 137Z" fill="white"/>

    <!-- IRIS -->
    <ellipse cx="113" cy="138" rx="12" ry="17"
      fill="#65405b"/>
    <ellipse cx="187" cy="138" rx="12" ry="17"
      fill="#65405b"/>

    <!-- PUPILS -->
    <circle cx="113" cy="139" r="7" fill="#17121d"/>
    <circle cx="187" cy="139" r="7" fill="#17121d"/>

    <!-- EYE HIGHLIGHTS -->
    <circle cx="117" cy="131" r="4" fill="white"/>
    <circle cx="191" cy="131" r="4" fill="white"/>

    <!-- WINGED EYELINER -->
    <path d="M88 137 L76 126
      M88 137 Q111 111 137 137"
      stroke="#211522" stroke-width="5"
      stroke-linecap="round" fill="none"/>

    <path d="M212 137 L224 126
      M163 137 Q189 111 212 137"
      stroke="#211522" stroke-width="5"
      stroke-linecap="round" fill="none"/>

    <!-- LASHES -->
    <path d="M94 119 L88 108
      M106 114 L104 101
      M122 116 L126 105
      M178 116 L174 105
      M194 114 L196 101
      M206 119 L212 108"
      stroke="#211522" stroke-width="4"
      stroke-linecap="round"/>

    <!-- BLUSH -->
    <ellipse cx="99" cy="166" rx="17" ry="9"
      fill="#fa719e" opacity=".5"/>
    <ellipse cx="201" cy="166" rx="17" ry="9"
      fill="#fa719e" opacity=".5"/>

    <!-- NOSE -->
    <path d="M147 148 Q141 162 150 163"
      stroke="#bd806e" stroke-width="2"
      fill="none"/>

    <!-- FULL LIPS -->
    <path d="M124 179 Q137 165 150 174
      Q163 165 176 179
      Q165 198 150 192
      Q135 198 124 179Z"
      fill="#e83e83"/>

    <path d="M136 176 Q150 171 164 176"
      stroke="#ffb4d3" stroke-width="3"
      fill="none"/>
    <!-- HAIR ACCESSORIES -->
    ${doll.accessory === "bow" ? `
      <path d="M100 65 Q65 30 68 70 Q78 91 108 72
        Q130 94 151 70 Q155 30 120 65Z"
        fill="#ff70b4" stroke="white" stroke-width="3"/>
    ` : ""}

    ${doll.accessory === "crown" ? `
      <path d="M91 70 L101 38 L127 60
        L150 25 L173 60 L199 38 L209 70Z"
        fill="#f4cf55" stroke="#fff1a8" stroke-width="3"/>
    ` : ""}

    ${doll.accessory === "glasses" ? `
      <circle cx="113" cy="138" r="21"
        fill="none" stroke="#29202b" stroke-width="4"/>
      <circle cx="187" cy="138" r="21"
        fill="none" stroke="#29202b" stroke-width="4"/>
      <path d="M134 138 L166 138"
        stroke="#29202b" stroke-width="4"/>
    ` : ""}

    <!-- EARRINGS -->
    <circle cx="79" cy="174" r="5" fill="#f4cf55"/>
    <circle cx="221" cy="174" r="5" fill="#f4cf55"/>

    <!-- NECKLACE -->
    <path d="M126 207 Q150 230 174 207"
      stroke="#f4cf55" stroke-width="3" fill="none"/>
    <circle cx="150" cy="222" r="5" fill="#f4cf55"/>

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
