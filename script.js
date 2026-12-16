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
  const skin = dollPalette.skin[doll.skin] || dollPalette.skin.honey;
  const hair = dollPalette.hair[doll.hairColor] || dollPalette.hair.espresso;
  const outfit = dollPalette.outfit[doll.outfit] || dollPalette.outfit["pink-set"];
  const accessory = doll.accessory;

  return `
  <svg viewBox="0 0 300 430" width="300" height="430"
       xmlns="http://www.w3.org/2000/svg">

    <defs>
      <linearGradient id="dSkin" x2="1" y2="1">
        <stop offset="0" stop-color="#fff0dc"/>
        <stop offset=".35" stop-color="${skin}"/>
        <stop offset="1" stop-color="#784333"/>
      </linearGradient>

      <linearGradient id="dHair" x2=".9" y2="1">
        <stop offset="0" stop-color="#ffffff" stop-opacity=".6"/>
        <stop offset=".2" stop-color="${hair}"/>
        <stop offset=".75" stop-color="${hair}"/>
        <stop offset="1" stop-color="#241326"/>
      </linearGradient>

      <linearGradient id="dOutfit" x2="1" y2="1">
        <stop offset="0" stop-color="#ffffff" stop-opacity=".55"/>
        <stop offset=".3" stop-color="${outfit}"/>
        <stop offset="1" stop-color="#56213e" stop-opacity=".3"/>
      </linearGradient>

      <linearGradient id="dLip" x2="0" y2="1">
        <stop offset="0" stop-color="#ff9bc5"/>
        <stop offset="1" stop-color="#bd165d"/>
      </linearGradient>

      <radialGradient id="dEye">
        <stop offset="0" stop-color="#a77a9c"/>
        <stop offset=".7" stop-color="#54304f"/>
        <stop offset="1" stop-color="#211523"/>
      </radialGradient>

      <filter id="dShadow" x="-50%" y="-50%" width="200%" height="200%">
        <feGaussianBlur stdDeviation="5"/>
      </filter>
    </defs>

    <!-- SHADOW -->
    <ellipse cx="150" cy="414" rx="65" ry="7"
      fill="#7d315b" opacity=".2" filter="url(#dShadow)"/>

    <!-- LONG LAYERED HAIR -->
    <path d="M83 145
      Q45 90 60 42
      Q73 -8 145 10
      Q226 -1 243 66
      Q263 123 235 192
      Q254 244 225 311
      Q204 290 205 223
      L191 158 L99 158 L91 232
      Q80 289 57 305
      Q38 251 67 195Z"
      fill="url(#dHair)"/>

    <!-- HAIR STRANDS -->
    <path d="M77 61 Q53 143 77 224
      M91 28 Q73 112 91 184
      M218 47 Q240 137 216 218
      M235 105 Q254 193 224 272"
      stroke="#ffffff" stroke-opacity=".23"
      stroke-width="5" fill="none" stroke-linecap="round"/>

    <!-- LEGS -->
    <path d="M119 304 Q113 355 101 395"
      stroke="url(#dSkin)" stroke-width="25"
      stroke-linecap="round" fill="none"/>
    <path d="M175 304 Q182 355 194 395"
      stroke="url(#dSkin)" stroke-width="25"
      stroke-linecap="round" fill="none"/>

    <!-- HEELS -->
    <path d="M82 395 L112 394 L122 408
      Q104 417 75 409Z" fill="#e83c91"/>
    <path d="M183 394 L212 395 L223 409
      Q194 417 176 408Z" fill="#e83c91"/>
    <path d="M86 398 Q101 394 112 399
      M187 399 Q201 394 214 399"
      stroke="#ffd2e7" stroke-width="3" fill="none"/>

    <!-- NECK -->
    <path d="M130 177 L130 224
      Q150 240 170 224 L170 177Z"
      fill="url(#dSkin)"/>

    <!-- TORSO / FITTED FASHION OUTFIT -->
    <path d="M112 218
      Q126 204 146 207
      Q163 202 181 218
      L202 308
      Q150 325 97 308Z"
      fill="url(#dOutfit)" stroke="#ffffff" stroke-opacity=".7" stroke-width="2"/>

    <!-- NECKLINE -->
    <path d="M116 218 Q146 252 178 218"
      stroke="#fff0f7" stroke-width="5" fill="none"/>

    <!-- WAIST DETAIL -->
    <path d="M101 278 Q150 287 198 278"
      stroke="#ffffff" stroke-opacity=".65" stroke-width="3" fill="none"/>
    <circle cx="150" cy="281" r="5" fill="#ffe6a3"/>

    <!-- ARMS -->
    <path d="M112 224 Q89 245 77 296"
      stroke="url(#dSkin)" stroke-width="17"
      stroke-linecap="round" fill="none"/>
    <path d="M181 224 Q205 245 217 296"
      stroke="url(#dSkin)" stroke-width="17"
      stroke-linecap="round" fill="none"/>

    <!-- HANDS -->
    <path d="M70 291 Q76 286 83 296 L79 312 Q70 315 67 305Z"
      fill="${skin}"/>
    <path d="M211 296 Q219 286 225 291 L228 305 Q225 315 216 312Z"
      fill="${skin}"/>

    <!-- FACE SHAPE -->
    <path d="M78 103
      Q76 34 150 31
      Q224 34 222 103
      Q224 183 186 207
      Q150 229 114 207
      Q76 183 78 103Z"
      fill="url(#dSkin)"/>

    <!-- EARS -->
    <ellipse cx="78" cy="132" rx="11" ry="19" fill="${skin}"/>
    <ellipse cx="222" cy="132" rx="11" ry="19" fill="${skin}"/>

    <!-- FACE SHADING -->
    <path d="M91 148 Q97 187 126 199"
      stroke="#7d3f3a" stroke-opacity=".13"
      stroke-width="9" fill="none"/>
    <path d="M209 148 Q203 187 174 199"
      stroke="#7d3f3a" stroke-opacity=".13"
      stroke-width="9" fill="none"/>

    <!-- FRONT HAIR / SIDE PART -->
    <path d="M78 112
      Q61 25 136 14
      Q211 5 225 83
      Q215 69 193 76
      Q170 55 144 71
      Q113 52 91 88
      Q84 99 78 112Z"
      fill="url(#dHair)"/>

    <!-- SIDE SWEEP -->
    <path d="M81 95
      Q93 38 153 26
      Q118 64 114 103
      Q99 88 81 112Z"
      fill="${hair}"/>

    <!-- EYEBROWS -->
    <path d="M91 111 Q112 93 135 108"
      stroke="#38202f" stroke-width="7"
      stroke-linecap="round" fill="none"/>
    <path d="M165 108 Q188 92 209 111"
      stroke="#38202f" stroke-width="7"
      stroke-linecap="round" fill="none"/>

    <!-- EYESHADOW -->
    <path d="M88 143 Q111 107 143 137"
      stroke="#bd6796" stroke-width="13"
      opacity=".65" fill="none"/>
    <path d="M157 137 Q188 107 212 143"
      stroke="#bd6796" stroke-width="13"
      opacity=".65" fill="none"/>

    <!-- LARGE ALMOND EYES -->
    <path d="M88 145 Q113 109 144 143
      Q119 177 88 145Z" fill="#fffafc"/>
    <path d="M156 143 Q187 109 212 145
      Q181 177 156 143Z" fill="#fffafc"/>

    <!-- IRIS -->
    <ellipse cx="119" cy="145" rx="13" ry="19" fill="url(#dEye)"/>
    <ellipse cx="181" cy="145" rx="13" ry="19" fill="url(#dEye)"/>

    <!-- PUPILS -->
    <ellipse cx="119" cy="146" rx="7" ry="12" fill="#160e1a"/>
    <ellipse cx="181" cy="146" rx="7" ry="12" fill="#160e1a"/>

    <!-- EYE REFLECTIONS -->
    <circle cx="124" cy="137" r="5" fill="white"/>
    <circle cx="186" cy="137" r="5" fill="white"/>
    <circle cx="114" cy="151" r="2" fill="white"/>
    <circle cx="176" cy="151" r="2" fill="white"/>

    <!-- WINGED EYELINER -->
    <path d="M88 145 Q113 109 144 143
      M156 143 Q187 109 212 145"
      stroke="#211323" stroke-width="4"
      fill="none" stroke-linecap="round"/>
    <path d="M88 145 L76 132 L91 137
      M212 145 L224 132 L209 137"
      fill="#211323"/>

    <!-- LONG LASHES -->
    <g stroke="#211323" stroke-width="3.5" stroke-linecap="round">
      <path d="M97 126 L89 112 M108 119 L105 103 M122 119 L123 103 M136 130 L143 118"/>
      <path d="M164 130 L157 118 M178 119 L177 103 M192 119 L195 103 M203 126 L211 112"/>
    </g>

    <!-- LOWER LASHES -->
    <g stroke="#38202f" stroke-width="2">
      <path d="M101 162 L97 168 M112 168 L110 174 M190 168 L193 174 M201 162 L205 168"/>
    </g>

    <!-- BLUSH -->
    <ellipse cx="99" cy="177" rx="19" ry="9"
      fill="#f05e91" opacity=".38"/>
    <ellipse cx="201" cy="177" rx="19" ry="9"
      fill="#f05e91" opacity=".38"/>

    <!-- NOSE -->
    <path d="M148 153 Q141 168 148 170"
      stroke="#a96057" stroke-width="2.5"
      stroke-linecap="round" opacity=".65" fill="none"/>
    <ellipse cx="145" cy="171" rx="3" ry="1.5"
      fill="#a96057" opacity=".45"/>

    <!-- FULL GLOSSY LIPS -->
    <path d="M126 187
      Q139 175 150 182
      Q161 175 174 187
      Q166 205 150 203
      Q134 205 126 187Z"
      fill="url(#dLip)"/>
    <path d="M135 185 Q150 180 165 185"
      stroke="#ffd4e6" stroke-width="3"
      stroke-linecap="round" fill="none"/>
    <path d="M143 198 Q151 201 159 198"
      stroke="#ffb6d3" stroke-width="2" fill="none"/>

    <!-- BOW -->
    ${accessory === "bow" ? `
      <path d="M102 53 Q65 22 72 64 Q84 82 119 58
        Q146 82 165 60 Q174 21 137 49Z"
        fill="#ff70b4" stroke="#fff0f7" stroke-width="2"/>
      <circle cx="119" cy="57" r="7" fill="#ffe5a1"/>
    ` : ""}

    <!-- CROWN -->
    ${accessory === "crown" ? `
      <path d="M91 66 L101 27 L125 49
        L150 14 L174 49 L198 27 L208 66Z"
        fill="#f4cf55" stroke="#fff1b5" stroke-width="3"/>
      <circle cx="150" cy="39" r="6" fill="#ff70b4"/>
    ` : ""}

    <!-- GLASSES -->
    ${accessory === "glasses" ? `
      <path d="M87 143 Q111 128 145 143
        M155 143 Q189 128 213 143"
        stroke="#302039" stroke-width="4" fill="none"/>
      <circle cx="118" cy="145" r="23"
        fill="#ffffff22" stroke="#302039" stroke-width="4"/>
      <circle cx="182" cy="145" r="23"
        fill="#ffffff22" stroke="#302039" stroke-width="4"/>
      <path d="M141 143 L159 143"
        stroke="#302039" stroke-width="4"/>
    ` : ""}

    <!-- HAIR ACCESSORY SHINE -->
    <path d="M100 39 Q130 14 167 28"
      stroke="white" stroke-opacity=".4"
      stroke-width="4" fill="none" stroke-linecap="round"/>

  </svg>
  `;
}



  return `
  <svg viewBox="0 0 260 390" width="260" height="390"
       xmlns="http://www.w3.org/2000/svg">

    <!-- BACK HAIR -->
    ${backHair}

    <!-- LEGS -->
    <path d="M91 275 Q84 320 77 355"
      stroke="${skin}" stroke-width="22" stroke-linecap="round" fill="none"/>
    <path d="M157 275 Q164 320 171 355"
      stroke="${skin}" stroke-width="22" stroke-linecap="round" fill="none"/>

    <!-- SHOES -->
    <path d="M64 354 Q78 348 91 356 L101 369
      Q83 378 58 368Z" fill="#ed5799"/>
    <path d="M157 356 Q172 348 185 354 L194 368
      Q172 378 151 369Z" fill="#ed5799"/>

    <!-- NECK -->
    <rect x="107" y="175" width="46" height="48"
      rx="18" fill="${skin}"/>

    <!-- BODY / OUTFIT -->
    <path d="M84 215 Q130 195 176 215
      L191 293 Q130 310 69 293Z" fill="${outfit}"/>

    <!-- OUTFIT DETAIL -->
    <path d="M108 214 Q130 235 152 214"
      stroke="#fff0f7" stroke-width="5" fill="none"/>
    <path d="M130 240 L130 286"
      stroke="#ffffff88" stroke-width="3"/>

    <!-- ARMS -->
    <path d="M83 220 Q55 242 49 280"
      stroke="${skin}" stroke-width="19"
      stroke-linecap="round" fill="none"/>
    <path d="M177 220 Q205 242 211 280"
      stroke="${skin}" stroke-width="19"
      stroke-linecap="round" fill="none"/>

    <!-- HANDS -->
    <circle cx="48" cy="286" r="10" fill="${skin}"/>
    <circle cx="212" cy="286" r="10" fill="${skin}"/>

    <!-- FACE -->
    <ellipse cx="130" cy="112" rx="75" ry="89" fill="${skin}"/>

    <!-- EARS -->
    <ellipse cx="55" cy="125" rx="12" ry="20" fill="${skin}"/>
    <ellipse cx="205" cy="125" rx="12" ry="20" fill="${skin}"/>

    <!-- FRONT HAIR -->
    <path d="M55 104 Q45 15 130 20
      Q215 15 205 104
      Q185 76 165 81
      Q130 57 95 81
      Q75 76 55 104Z" fill="${hair}"/>

    <!-- EYEBROWS -->
    <path d="M75 94 Q96 78 113 94"
      stroke="${hair}" stroke-width="7" stroke-linecap="round" fill="none"/>
    <path d="M147 94 Q164 78 185 94"
      stroke="${hair}" stroke-width="7" stroke-linecap="round" fill="none"/>

    <!-- EYES -->
    <path d="M72 119 Q94 91 119 119 Q95 150 72 119Z"
      fill="white"/>
    <path d="M141 119 Q166 91 188 119 Q165 150 141 119Z"
      fill="white"/>

    <!-- IRIS -->
    <ellipse cx="97" cy="119" rx="11" ry="15" fill="#49304b"/>
    <ellipse cx="164" cy="119" rx="11" ry="15" fill="#49304b"/>

    <!-- PUPILS -->
    <circle cx="97" cy="119" r="6" fill="#17121d"/>
    <circle cx="164" cy="119" r="6" fill="#17121d"/>

    <!-- EYE SPARKLES -->
    <circle cx="101" cy="113" r="4" fill="white"/>
    <circle cx="168" cy="113" r="4" fill="white"/>

    <!-- EYELINER -->
    <path d="M72 119 L65 108 M72 119 Q94 91 119 119"
      stroke="#211522" stroke-width="4" fill="none"/>
    <path d="M188 119 L195 108 M141 119 Q166 91 188 119"
      stroke="#211522" stroke-width="4" fill="none"/>

    <!-- LASHES -->
    <path d="M78 106 L70 96 M89 99 L85 88
      M105 99 L107 88 M153 99 L151 88
      M170 99 L175 88 M182 106 L190 96"
      stroke="#211522" stroke-width="3" stroke-linecap="round"/>

    <!-- BLUSH -->
    <ellipse cx="78" cy="155" rx="17" ry="9"
      fill="#fa779f" opacity=".55"/>
    <ellipse cx="182" cy="155" rx="17" ry="9"
      fill="#fa779f" opacity=".55"/>

    <!-- NOSE -->
    <path d="M126 135 Q120 147 130 148"
      stroke="#d18b83" stroke-width="2" fill="none"/>

    <!-- GLOSSY LIPS -->
    <path d="M108 163 Q119 151 130 160
      Q141 151 152 163
      Q140 183 130 177
      Q120 183 108 163Z" fill="#e83e83"/>
    <path d="M118 161 Q130 156 140 161"
      stroke="#ffb4d3" stroke-width="3" fill="none"/>

    <!-- ACCESSORIES -->
    ${doll.accessory === "bow" ?
      `<path d="M91 45 Q54 18 66 60 Q77 76 105 55
      Q125 76 145 57 Q157 18 120 45Z"
      fill="#ff70b4" stroke="white" stroke-width="2"/>` : ""}

    ${doll.accessory === "crown" ?
      `<path d="M75 62 L85 28 L110 49 L130 18
      L150 49 L175 28 L185 62Z"
      fill="#f4cf55" stroke="#fff1a8" stroke-width="3"/>` : ""}

    ${doll.accessory === "glasses" ?
      `<circle cx="97" cy="119" r="20" fill="none"
      stroke="#29202b" stroke-width="4"/>
      <circle cx="164" cy="119" r="20" fill="none"
      stroke="#29202b" stroke-width="4"/>
      <path d="M117 119 L144 119"
      stroke="#29202b" stroke-width="4"/>` : ""}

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
