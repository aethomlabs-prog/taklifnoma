(() => {
  const envelopeStage = document.getElementById("envelope-stage");
  const envelopeBtn = document.getElementById("envelope-btn");
  const cardStage = document.getElementById("card-stage");
  const cardFlipper = document.getElementById("card-flipper");
  const petalsLayer = document.getElementById("petals-layer");

  const cdDays = document.getElementById("cd-days");
  const cdHours = document.getElementById("cd-hours");
  const cdMins = document.getElementById("cd-mins");
  const cdSecs = document.getElementById("cd-secs");

  let isAnimating = false;
  let lastValues = { days: "", hours: "", mins: "", secs: "" };

  function createPetals(count = 16) {
    if (!petalsLayer) return;
    petalsLayer.innerHTML = "";

    for (let i = 0; i < count; i += 1) {
      const petal = document.createElement("span");
      const isCream = i % 2 === 0;
      petal.className = isCream ? "petal cream" : "petal";

      const left = Math.random() * 100;
      const duration = 9 + Math.random() * 8;
      const delay = Math.random() * -14;
      const drift = (Math.random() - 0.5) * 90;
      const scale = 0.6 + Math.random() * 0.55;

      petal.style.left = `${left}%`;
      petal.style.animationDuration = `${duration}s`;
      petal.style.animationDelay = `${delay}s`;
      petal.style.setProperty("--drift", `${drift}px`);
      petal.style.transform = `scale(${scale})`;

      petalsLayer.appendChild(petal);
    }
  }

  function emitSparkles(originEl, count = 16) {
    if (!originEl) return;
    const rect = originEl.getBoundingClientRect();
    const cx = rect.left + rect.width / 2;
    const cy = rect.top + rect.height / 2;

    for (let i = 0; i < count; i += 1) {
      const spark = document.createElement("span");
      spark.className = "sparkle";
      const angle = (Math.PI * 2 * i) / count + (Math.random() - 0.5) * 0.35;
      const dist = 55 + Math.random() * 95;

      spark.style.left = `${cx}px`;
      spark.style.top = `${cy}px`;
      spark.style.setProperty("--tx", `${Math.cos(angle) * dist}px`);
      spark.style.setProperty("--ty", `${Math.sin(angle) * dist - 18}px`);
      spark.style.animationDelay = `${Math.random() * 0.14}s`;

      document.body.appendChild(spark);
      window.setTimeout(() => spark.remove(), 1100);
    }
  }

  function getNextWeddingTarget() {
    const now = new Date();
    let target = new Date(now.getFullYear(), 0, 6, 13, 0, 0);
    if (now.getTime() >= target.getTime()) {
      target = new Date(now.getFullYear() + 1, 0, 6, 13, 0, 0);
    }
    return target;
  }

  function setDigit(el, value, key) {
    if (!el) return;
    const formatted = String(value).padStart(2, "0");
    if (lastValues[key] !== formatted) {
      lastValues[key] = formatted;
      el.textContent = formatted;
      el.classList.remove("tick");
      void el.offsetWidth;
      el.classList.add("tick");
    }
  }

  function updateCountdown() {
    const target = getNextWeddingTarget();
    const diff = Math.max(0, target.getTime() - Date.now());

    const totalSeconds = Math.floor(diff / 1000);
    const days = Math.floor(totalSeconds / 86400);
    const hours = Math.floor((totalSeconds % 86400) / 3600);
    const mins = Math.floor((totalSeconds % 3600) / 60);
    const secs = totalSeconds % 60;

    setDigit(cdDays, days, "days");
    setDigit(cdHours, hours, "hours");
    setDigit(cdMins, mins, "mins");
    setDigit(cdSecs, secs, "secs");
  }

  function openInvitation() {
    if (isAnimating) return;
    isAnimating = true;

    envelopeStage.classList.add("is-opening-stage");
    envelopeBtn.classList.add("is-opening");
    envelopeBtn.setAttribute("aria-expanded", "true");

    window.setTimeout(() => {
      emitSparkles(envelopeBtn, 18);
    }, 260);

    window.setTimeout(() => {
      envelopeStage.classList.add("is-leaving");
    }, 820);

    window.setTimeout(() => {
      envelopeStage.hidden = true;
      cardStage.hidden = false;

      void cardStage.offsetWidth;
      cardStage.classList.add("is-visible");
      isAnimating = false;
    }, 1220);
  }

  function toggleCardFlip() {
    if (!cardStage.classList.contains("is-visible")) return;
    const flipped = cardFlipper.classList.toggle("is-flipped");
    cardFlipper.setAttribute("aria-pressed", String(flipped));
    emitSparkles(cardFlipper, 10);
  }

  envelopeBtn.addEventListener("click", openInvitation);

  cardFlipper.addEventListener("click", toggleCardFlip);
  cardFlipper.addEventListener("keydown", (event) => {
    if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      toggleCardFlip();
    }
  });

  createPetals(16);
  updateCountdown();
  window.setInterval(updateCountdown, 1000);
})();
