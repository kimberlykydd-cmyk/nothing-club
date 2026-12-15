
/* =================================
   NOTHING CLUB ♡
   JAVASCRIPT
================================= */

// WAIT FOR HTML TO LOAD

document.addEventListener("DOMContentLoaded", () => {

  // PAGE NAVIGATION

  function showPage(pageId) {

    const page = document.getElementById(pageId);

    // Check if page exists
    if (!page) {
      console.error("Page not found:", pageId);
      return;
    }

    // Hide all pages
    document.querySelectorAll(".page").forEach(page => {
      page.classList.remove("active");
    });

    // Remove selected navigation styles
    document.querySelectorAll(".navigation button").forEach(button => {
      button.classList.remove("selected");
    });

    // Show selected page
    page.classList.add("active");

    // Highlight selected navigation button
    const navButton = document.querySelector(
      `.navigation button[data-page="${pageId}"]`
    );

    if (navButton) {
      navButton.classList.add("selected");
    }

    // Scroll to top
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
    "Your vibe is your superpower. 💕",
    "You're literally THAT girl. 💅",
    "Stay classy, sassy and a little bad-assy. 💗",
    "Make yourself proud, princess. 👑",
    "Life is short. Buy the pink bag. 🛍️",
    "You were born to stand out. ⭐",
    "Too glam to give a damn. 💋"
  ];

  const quoteButton = document.getElementById("newQuote");
  const quoteDisplay = document.getElementById("dailyQuote");

  let previousQuote = -1;

  if (quoteButton && quoteDisplay) {

    quoteButton.addEventListener("click", () => {

      let randomQuote;

      // Avoid repeating the previous quote
      do {
        randomQuote = Math.floor(
          Math.random() * quotes.length
        );
      } while (
        randomQuote === previousQuote &&
        quotes.length > 1
      );

      previousQuote = randomQuote;

      quoteDisplay.textContent = quotes[randomQuote];

    });

  }


  // WELCOME PAGE

  showPage("home");


  // CONSOLE MESSAGE

  console.log("♡ NOTHING CLUB LOADED SUCCESSFULLY! ♡");

});
