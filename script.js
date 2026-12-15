
/* =================================
   NOTHING CLUB ♡
   JAVASCRIPT
================================= */

// PAGE NAVIGATION

function showPage(pageId) {
  document.querySelectorAll(".page").forEach(page => {
    page.classList.remove("active");
  });

  document.querySelectorAll(".navigation button").forEach(button => {
    button.classList.remove("selected");
  });

  const page = document.getElementById(pageId);

  if (page) {
    page.classList.add("active");
  }

  const navButton = document.querySelector(
    `.navigation button[data-page="${pageId}"]`
  );

  if (navButton) {
    navButton.classList.add("selected");
  }

  window.scrollTo({
    top: 0,
    behavior: "smooth"
  });
}

// NAVIGATION BUTTONS

document.querySelectorAll("[data-page]").forEach(button => {
  button.addEventListener("click", () => {
    showPage(button.dataset.page);
  });
});

// HOME PAGE SHORTCUTS

document.querySelectorAll("[data-go]").forEach(button => {
  button.addEventListener("click", () => {
    showPage(button.dataset.go);
  });
});

// DAILY QUOTES

const quotes = [
  "You're the main character, babe. 💗",
  "Pretty girls make their own rules. 🎀",
  "Confidence looks good on you. 💋",
  "A little sparkle never hurt anybody. ✨",
  "Dream big, dress bigger. 👛",
  "Your vibe is your superpower. 💕"
];

const quoteButton = document.getElementById("newQuote");

if (quoteButton) {
  quoteButton.addEventListener("click", () => {
    const quote = quotes[
      Math.floor(Math.random() * quotes.length)
    ];

    document.getElementById("dailyQuote").textContent = quote;
  });
}

// WELCOME

showPage("home");
