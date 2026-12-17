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
function renderDollOptionSelection() {
  const sections = {
    hair: "hairOptions",
    hairColor: "hairColorOptions",
    face: "faceOptions",
    outfit: "outfitOptions",
    accessory: "accessoryOptions",
    shoes: "shoesOptions"
  };
document.getElementById("dollName")?.addEventListener("input", () => {
  const name = document.getElementById("dollName").value.trim();

  document.getElementById("dollDisplayName").textContent =
    name ? name.toUpperCase() : "YOUR DOLL";
});
 function renderSavedLooks() {
  const container = document.getElementById("savedLooks");
  if (!container) return;

  container.innerHTML = "";

  savedLooks.forEach(look => {
    const button = document.createElement("button");
    button.textContent = look.name + " ♡";

    button.addEventListener("click", () => {
      Object.assign(doll, look.doll);
      saveDoll();
      renderDollOptionSelection();
      renderDoll();
      document.getElementById("dollDisplayName").textContent =
        look.name.toUpperCase();
    });

    container.appendChild(button);
  });
}

function renderDollOptionSelection() {
  const sections = {
    hair: "hairOptions",
    hairColor: "hairColorOptions",
    face: "faceOptions",
    outfit: "outfitOptions",
    accessory: "accessoryOptions",
    shoes: "shoesOptions"
  };

  Object.entries(sections).forEach(([type, containerId]) => {
    const container = document.getElementById(containerId);
    if (!container) return;

    container.innerHTML = "";

    dollOptions[type].forEach(option => {
      const button = document.createElement("button");
      button.textContent = option.label;
      button.classList.toggle("selected", doll[type] === option.value);

      button.addEventListener("click", () => {
        doll[type] = option.value;
        saveDoll();
        renderDollOptionSelection();
        renderDoll();
      });

      container.appendChild(button);
    });
  });
}

document.getElementById("dollName")?.addEventListener("input", () => {
  const name = document.getElementById("dollName").value.trim();
  document.getElementById("dollDisplayName").textContent =
    name ? name.toUpperCase() : "YOUR DOLL";
});

document.getElementById("saveLook")?.addEventListener("click", () => {
  const name = document.getElementById("dollName").value.trim() || "MY DOLL";
  savedLooks.push({
    name,
    doll: { ...doll }
  });
  saveGame();
  renderSavedLooks();
  toast("LOOK SAVED! 💗");
});

document.getElementById("randomLook")?.addEventListener("click", () => {
  Object.keys(dollOptions).forEach(type => {
    const choices = dollOptions[type];
    doll[type] = choices[Math.floor(Math.random() * choices.length)].value;
  });
  saveDoll();
  renderDollOptionSelection();
  renderDoll();
  toast("NEW DOLL LOOK! 💋");
});

  Object.entries(sections).forEach(([type, containerId]) => {
    const container = document.getElementById(containerId);
    if (!container) return;

    container.innerHTML = "";

    dollOptions[type].forEach(option => {
      const button = document.createElement("button");
      button.textContent = option.label;

      button.classList.toggle(
        "selected",
        doll[type] === option.value
      );

      button.addEventListener("click", () => {
        doll[type] = option.value;
        saveDoll();
        renderDollOptionSelection();
        renderDoll();
      });

      container.appendChild(button);
    });
  });
}

function dollSvg() {
  return `
    <img
      src="./doll-base.png"
      alt="Bratz Doll"
      style="width:100%; max-width:340px; height:auto; display:block; margin:auto;"
    />
  `;
}

function renderDoll() {
  const avatar = document.getElementById("dollAvatar");
  if (!avatar) return;
  avatar.innerHTML = dollSvg();
}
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
renderDoll();
renderDollOptionSelection();
renderSavedLooks();

console.log("NOTHING CLUB ♡ IS READY!");
