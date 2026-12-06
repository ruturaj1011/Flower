/* ============================================================
   Siddhi's Birthday Page — script.js
   Petals, scroll reveals, cake interaction, song, and modal.
   ============================================================ */

   (function () {
    "use strict";
  
    const reduceMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
  
    /* ----------------------------------------------------------
       1. Falling petals
       ---------------------------------------------------------- */
    const petalLayer = document.getElementById("petals");
  
    function createPetals() {
      if (!petalLayer || reduceMotion) return;
  
      const count = window.innerWidth < 600 ? 14 : 24;
  
      for (let i = 0; i < count; i++) {
        const petal = document.createElement("span");
        petal.className = "petal";
  
        const size = random(9, 18);
        const left = random(0, 100);
        const duration = random(10, 22);
        const delay = random(0, 18);
        const drift = random(-80, 80);
  
        petal.style.setProperty("--size", `${size}px`);
        petal.style.setProperty("--x", `${left}%`);
        petal.style.setProperty("--dur", `${duration}s`);
        petal.style.setProperty("--delay", `-${delay}s`);
        petal.style.setProperty("--drift", `${drift}px`);
  
        petalLayer.appendChild(petal);
      }
    }
  
    function random(min, max) {
      return Math.random() * (max - min) + min;
    }
  
    createPetals();
  
    /* ----------------------------------------------------------
       2. Reveal sections on scroll
       ---------------------------------------------------------- */
    const revealElements = document.querySelectorAll(".reveal");
  
    if ("IntersectionObserver" in window && !reduceMotion) {
      const observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              entry.target.classList.add("visible");
              observer.unobserve(entry.target);
            }
          });
        },
        { threshold: 0.14, rootMargin: "0px 0px -40px 0px" }
      );
  
      revealElements.forEach((el) => observer.observe(el));
    } else {
      revealElements.forEach((el) => el.classList.add("visible"));
    }
  
    /* ----------------------------------------------------------
       3. Birthday cake, Song, and Modal Interaction
       ---------------------------------------------------------- */
    const cake = document.getElementById("cake");
    const wishMsg = document.getElementById("wishMsg");
    const audio = document.getElementById("birthdaySong");
    const modal = document.getElementById("giftModal");
    const closeBtns = [
      document.getElementById("closeGiftBtn"),
      document.getElementById("closeGiftModalBtn")
    ];
  
    if (cake && modal) {
      let blown = false;
  
      const blowOut = () => {
        if (blown) return;
        blown = true;
  
        // Blow out candles
        cake.classList.add("blown");
        cake.setAttribute("aria-pressed", "true");
  
        // Show message
        if (wishMsg) {
          wishMsg.classList.add("show");
        }
  
        // Play the birthday song
        if (audio) {
          audio.volume = 0.5;
          audio.play().catch(e => console.log("Audio play blocked by browser:", e));
        }
  
        // Spawn confetti
        spawnConfetti();
  
        // Open the modal after a short delay so she sees the flames go out first
        setTimeout(() => {
          modal.classList.add("show");
        }, 800);
      };
  
      cake.addEventListener("click", blowOut);
  
      cake.addEventListener("keydown", (event) => {
        if (event.key === "Enter" || event.key === " " || event.key === "Spacebar") {
          event.preventDefault();
          blowOut();
        }
      });
  
      // Close modal logic
      closeBtns.forEach(btn => {
        if (btn) {
          btn.addEventListener("click", () => {
            modal.classList.remove("show");
          });
        }
      });
  
      // Close when clicking outside the modal box
      modal.addEventListener("click", (e) => {
        if (e.target === modal) {
          modal.classList.remove("show");
        }
      });
  
      // Close on Escape key
      document.addEventListener("keydown", (e) => {
        if (e.key === "Escape" && modal.classList.contains("show")) {
          modal.classList.remove("show");
        }
      });
    }
  
    function spawnConfetti() {
      if (reduceMotion) return;
  
      const stage = document.querySelector(".cake-stage");
      if (!stage) return;
  
      const colors = ["#e8a9a9", "#f3cfcf", "#d8b98a", "#b9c9b4", "#c97b7b"];
  
      for (let i = 0; i < 26; i++) {
        const piece = document.createElement("span");
        piece.className = "confetti-petal";
  
        const angle = random(0, Math.PI * 2);
        const distance = random(60, 150);
  
        piece.style.left = "50%";
        piece.style.top = "42%";
        piece.style.background =
          colors[Math.floor(Math.random() * colors.length)];
        piece.style.setProperty("--cx", `${Math.cos(angle) * distance}px`);
        piece.style.setProperty("--cy", `${Math.sin(angle) * distance - 40}px`);
        piece.style.setProperty("--cr", `${random(-360, 360)}deg`);
        piece.style.animationDelay = `${random(0, 0.2)}s`;
  
        stage.appendChild(piece);
  
        window.setTimeout(() => piece.remove(), 1800);
      }
    }
  })();