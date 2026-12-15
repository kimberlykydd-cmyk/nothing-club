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
function dollSvg(look = doll) {
  const skin = dollPalette.skin[look.skin] || dollPalette.skin.honey;
  const hair = dollPalette.hair[look.hairColor] || dollPalette.hair.espresso;
  const outfit = dollPalette.outfit[look.outfit] || dollPalette.outfit["pink-set"];
  const eye = look.face === "smokey" ? "#65405c" : "#38202d";
  const shadow = look.face === "glitter" ? "#d34f9c" : "#ef8ab9";
  const lips = look.face === "soft-glam" ? "#d66c83" : "#e84c83";

  const hairBack = {
    "long-wave": `<path d="M60 112 C38 62 66 17 120 19 C177 17 202 65 180 130 L188 268 Q165 292 158 228 L157 135 Q120 160 83 134 L80 256 Q52 285 47 231 Z"/>`,
    "high-ponytail": `<path d="M64 106 C35 51 73 17 120 20 C169 16 199 57 178 126 L176 231 Q148 257 151 154 L86 145 L78 238 Q48 263 48 207 Z"/><path d="M164 49 C210 5 229 44 205 93 C195 113 180 116 170 105Z"/>`,
    curly: `<path d="M59 119 C26 91 44 35 78 39 C83 4 130 9 139 31 C176 4 211 47 187 81 C207 115 182 147 174 170 L174 242 Q151 271 149 190 L83 151 L79 243 Q50 270 48 221Z"/>`,
    bob: `<path d="M58 113 C36 47 75 16 120 20 C173 15 200 60 181 119 L178 176 Q145 204 120 169 Q91 204 62 174Z"/>`,
    pigtails: `<path d="M60 111 C37 50 73 17 120 20 C170 16 201 54 180 119 L176 211 L83 150 L78 212Z"/><path d="M57 78 C12 55 12 119 48 144 Q67 133 66 104Z"/><path d="M181 78 C225 55 228 119 190 145 Q173 132 174 103Z"/>`,
    straight: `<path d="M59 111 C39 48 76 17 120 20 C171 16 201 56 181 119 L185 267 Q159 283 156 206 L84 145 L78 266 Q49 283 47 230Z"/>`
  }[look.hair] || "";

  const fringe = look.hair === "bob"
    ? `<path d="M63 93 Q85 38 121 52 Q158 37 179 96 Q147 79 120 83 Q89 76 63 93Z"/>`
    : `<path d="M66 83 Q87 31 121 43 Q158 31 176 88 Q151 72 131 78 Q97 70 66 91Z"/>`;

  const outfitShape = {
    "pink-set": `<path d="M82 204 Q91 190 103 193 L120 205 L137 193 Q151 190 160 204 L174 294 Q120 309 66 294Z"/><path d="M79 257 Q120 266 161 257 L169 306 Q120 320 71 306Z" fill="${outfit[1]}"/>`,
    denim: `<path d="M82 204 Q95 190 120 208 Q145 190 158 204 L174 295 L66 295Z"/><path d="M75 256 L165 256 L176 310 L64 310Z" fill="${outfit[1]}"/>`,
    party: `<path d="M82 204 Q96 190 120 208 Q144 190 158 204 L180 311 Q120 328 60 311Z"/>`,
    street: `<path d="M79 202 Q94 188 120 207 Q146 188 161 202 L174 304 L66 304Z"/><path d="M91 210 L149 210 L157 280 L83 280Z" fill="${outfit[1]}"/>`,
    fur: `<path d="M79 202 Q96 185 120 207 Q144 185 161 202 L178 306 L62 306Z"/><path d="M87 199 Q120 226 153 199 L143 250 L97 250Z" fill="${outfit[1]}"/>`,
    black: `<path d="M82 204 Q96 190 120 208 Q144 190 158 204 L178 310 L62 310Z"/>`
  }[look.outfit] || "";

  const accessory = {
    bow: `<path d="M83 48 Q53 18 57 61 Q62 83 94 65 Q120 86 127 61 Q130 27 97 48Z" fill="#ff4ca4" stroke="#fff" stroke-width="3"/><circle cx="94" cy="57" r="8" fill="#ffd7eb"/>`,
    tiara: `<path d="M78 47 L88 22 L104 42 L120 13 L136 42 L152 22 L162 49Z" fill="#f5d36f" stroke="#fff" stroke-width="3"/>`,
    hoops: `<circle cx="65" cy="119" r="11" fill="none" stroke="#f4cf72" stroke-width="5"/><circle cx="175" cy="119" r="11" fill="none" stroke="#f4cf72" stroke-width="5"/>`,
    sunnies: `<rect x="72" y="91" width="42" height="22" rx="8" fill="#241b2a" stroke="#fff" stroke-width="3"/><rect x="126" y="91" width="42" height="22" rx="8" fill="#241b2a" stroke="#fff" stroke-width="3"/><path d="M114 99 L126 99" stroke="#241b2a" stroke-width="5"/>`,
    bag: `<path d="M161 236 Q183 225 194 249 L198 285 L158 285Z" fill="#ff8bc7" stroke="#fff" stroke-width="4"/><path d="M168 239 Q174 212 187 239" fill="none" stroke="#d59a40" stroke-width="4"/>`,
    sparkle: `<path d="M185 49 L191 66 L208 72 L191 78 L185 96 L179 78 L162 72 L179 66Z" fill="#ffe17c"/><path d="M48 173 L52 185 L64 189 L52 193 L48 205 L44 193 L32 189 L44 185Z" fill="#fff"/>`
  }[look.accessory] || "";

  const shoes = {
    platforms: `<path d="M82 326 L108 326 L105 358 L72 358 Q67 346 82 326Z M132 326 L158 326 L168 358 L135 358Z" fill="#ff4ca4" stroke="#fff" stroke-width="3"/><path d="M70 358 L108 358 L110 367 L68 367Z M132 358 L171 358 L173 367 L132 367Z" fill="#e8c3d9"/>`,
    boots: `<path d="M80 315 L110 315 L107 362 L70 362 L76 345Z M130 315 L160 315 L169 362 L132 362Z" fill="#28212d" stroke="#fff" stroke-width="3"/>`,
    sneakers: `<path d="M79 335 L110 335 L116 357 L69 357 Q65 344 79 335Z M130 335 L161 335 L174 357 L127 357Z" fill="#fff" stroke="#e85b9d" stroke-width="4"/>`,
    stilettos: `<path d="M82 329 L108 329 L104 353 L75 353 L83 342Z M132 329 L158 329 L166 353 L137 353Z" fill="#e94b9b" stroke="#fff" stroke-width="3"/><path d="M105 349 L110 370 M159 349 L164 370" stroke="#d5a3bb" stroke-width="4"/>`
  }[look.shoes] || "";

  const eyes = look.face === "smokey"
    ? `<ellipse cx="96" cy="111" rx="17" ry="12" fill="#8c5c83"/><ellipse cx="144" cy="111" rx="17" ry="12" fill="#8c5c83"/>`
    : "";

  const makeup = look.face === "glitter"
    ? `<g fill="#fff1a8"><circle cx="91" cy="91" r="3"/><circle cx="150" cy="91" r="3"/><circle cx="120" cy="82" r="3"/></g>`
    : "";

  return `<svg class="fashion-doll-svg" viewBox="0 0 240 380" role="img" aria-label="Custom fashion doll">
    <defs>
      <linearGradient id="skinGrad" x2="1" y2="1"><stop stop-color="${skin[0]}"/><stop offset="1" stop-color="${skin[1]}"/></linearGradient>
      <linearGradient id="hairGrad" x2="1" y2="1"><stop stop-color="${hair}"/><stop offset="1" stop-color="#170e19"/></linearGradient>
      <linearGradient id="dressGrad" x2="1" y2="1"><stop stop-color="${outfit[0]}"/><stop offset="1" stop-color="${outfit[1]}"/></linearGradient>
    </defs>
    <g fill="url(#hairGrad)">${hairBack}</g>
    <path d="M102 174 L138 174 L141 205 L99 205Z" fill="url(#skinGrad)"/>
    <path d="M91 198 Q120 187 149 198 L164 216 L176 310 L64 310 L76 216Z" fill="url(#dressGrad)" stroke="#fff" stroke-width="3"/>
    ${outfitShape}
    <path d="M80 211 Q63 220 57 267 M160 211 Q177 220 183 267" fill="none" stroke="url(#skinGrad)" stroke-width="17" stroke-linecap="round"/>
    <path d="M95 305 L92 337 M145 305 L148 337" stroke="url(#skinGrad)" stroke-width="19" stroke-linecap="round"/>
    ${shoes}
    <ellipse cx="120" cy="111" rx="61" ry="69" fill="url(#skinGrad)" stroke="#fff" stroke-width="3"/>
    <path d="M61 103 Q57 36 120 34 Q184 33 180 104 Q162 70 141 69 Q108 53 79 84Z" fill="url(#hairGrad)"/>
    ${eyes}
    <ellipse cx="96" cy="111" rx="15" ry="18" fill="#fff"/>
    <ellipse cx="144" cy="111" rx="15" ry="18" fill="#fff"/>
    <ellipse cx="98" cy="113" rx="8" ry="12" fill="${eye}"/>
    <ellipse cx="142" cy="113" rx="8" ry="12" fill="${eye}"/>
    <circle cx="101" cy="108" r="3.5" fill="#fff"/><circle cx="145" cy="108" r="3.5" fill="#fff"/>
    <path d="M80 91 Q96 80 111 91 M129 91 Q145 80 160 91" fill="none" stroke="${eye}" stroke-width="5" stroke-linecap="round"/>
    <path d="M111 143 Q120 151 129 143 Q120 158 111 143Z" fill="${lips}"/>
    <path d="M110 142 Q120 137 130 142" fill="none" stroke="#a83263" stroke-width="2"/>
    <ellipse cx="81" cy="133" rx="11" ry="6" fill="${shadow}" opacity=".45"/>
    <ellipse cx="159" cy="133" rx="11" ry="6" fill="${shadow}" opacity=".45"/>
    ${makeup}
    <g fill="url(#hairGrad)">${fringe}</g>
    ${accessory}
    <path d="M104 218 Q120 231 136 218" fill="none" stroke="#fff" stroke-width="3" opacity=".8"/>
  </svg>`;
}/* DOLL DISPLAY */

function renderDoll() {
  const avatar = document.getElementById("dollAvatar");
  if (!avatar) return;

  avatar.innerHTML = dollSvg(doll);

  const name = document.getElementById("dollName");
  const displayName = document.getElementById("dollDisplayName");

  if (name && displayName) {
    displayName.textContent = name.value || "YOUR DOLL";
  }
}

/* DOLL CUSTOMIZATION OPTIONS */

function renderDollOptionSelection() {
  Object.keys(dollOptions).forEach(type => {
    const container = document.getElementById(type + "Options");
    if (!container) return;

    container.innerHTML = "";

    dollOptions[type].forEach(option => {
      const button = document.createElement("button");

      button.className =
        "doll-option" +
        (doll[type] === option.value ? " selected" : "");

      button.textContent = option.label;

      button.addEventListener("click", () => {
        doll[type] = option.value;
        renderDollOptionSelection();
        renderDoll();
      });

      container.appendChild(button);
    });
  });
}

function createDollOptions(type) {
  const container = document.getElementById(type + "Options");
  if (!container) return;

  container.innerHTML = "";

  dollOptions[type].forEach(option => {
    const button = document.createElement("button");

    button.className = "doll-option";
    button.textContent = option.label;

    button.addEventListener("click", () => {
      doll[type] = option.value;
      renderDollOptionSelection();
      renderDoll();
    });

    container.appendChild(button);
  });
}

/* ADD SKIN TONE SELECTOR */

const fashionCard = document.querySelector("#fashion .card");

if (fashionCard && !document.getElementById("skinOptions")) {
  const skinSection = document.createElement("div");

  skinSection.className = "doll-control-group";
  skinSection.innerHTML = `
    <h3>SKIN TONE ♡</h3>
    <div id="skinOptions" class="doll-options"></div>
  `;

  const firstControl = fashionCard.querySelector(".doll-controls");

  if (firstControl) {
    firstControl.prepend(skinSection);
  } else {
    fashionCard.appendChild(skinSection);
  }
}

/* DOLL NAME */

document.getElementById("dollName")?.addEventListener("input", renderDoll);

/* RANDOM LOOK */

document.getElementById("randomLook")?.addEventListener("click", () => {
  Object.keys(dollOptions).forEach(type => {
    const options = dollOptions[type];
    doll[type] = options[Math.floor(Math.random() * options.length)].value;
  });

  const hairColors = Object.keys(dollPalette.hair);
  doll.hairColor = hairColors[Math.floor(Math.random() * hairColors.length)];

  renderDollOptionSelection();
  renderDoll();
  toast("NEW LOOK UNLOCKED! 💗");
});

/* SAVED LOOKS */

function renderSavedLooks() {
  const container = document.getElementById("savedLooks");
  if (!container) return;

  container.innerHTML = "";

  if (savedLooks.length === 0) {
    container.innerHTML = "<p>No saved looks yet. Create your first look! 🎀</p>";
    return;
  }

  savedLooks.forEach((look, index) => {
    const card = document.createElement("div");
    card.className = "saved-look-card";

    card.innerHTML = `
      <div class="saved-look-preview">
        ${dollSvg(look.doll)}
      </div>
      <h4>${look.name}</h4>
      <button class="wear-look">WEAR LOOK</button>
      <button class="delete-look">DELETE</button>
    `;

    card.querySelector(".wear-look").addEventListener("click", () => {
      Object.assign(doll, look.doll);
      renderDollOptionSelection();
      renderDoll();
      toast("LOOK APPLIED! 💋");
    });

    card.querySelector(".delete-look").addEventListener("click", () => {
      savedLooks.splice(index, 1);
      saveGame();
      renderSavedLooks();
    });

    container.appendChild(card);
  });
}

/* SAVE CURRENT LOOK */

document.getElementById("saveLook")?.addEventListener("click", () => {
  const nameInput = document.getElementById("dollName");

  const name = nameInput?.value.trim() || "My Fashion Doll";

  savedLooks.push({
    name,
    doll: { ...doll }
  });

  saveGame();
  renderSavedLooks();
  toast("LOOK SAVED! 🎀");
});

/* INITIAL DOLL RENDER */

renderDollOptionSelection();
renderDoll();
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
