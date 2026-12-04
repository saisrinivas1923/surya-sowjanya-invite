document.addEventListener("DOMContentLoaded", () => {
  const door = document.getElementById("door");
  const openInviteBtn = document.getElementById("open-invite");
  const intro = document.getElementById("intro");
  const introVideo = document.getElementById("intro-video");
  const introLoader = document.getElementById("intro-loader");
  const burst = document.getElementById("burst");
  const petals = document.getElementById("petals");
  const scrollProgress = document.getElementById("scroll-progress");

  const bgMusic = document.getElementById("bg-music");
  const musicToggle = document.getElementById("music-toggle");
  let isPlaying = false;

  // Reading Progress Bar
  window.addEventListener(
    "scroll",
    () => {
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      const pct = docHeight > 0 ? (window.scrollY / docHeight) * 100 : 0;
      if (scrollProgress) scrollProgress.style.width = `${Math.min(100, Math.max(0, pct))}%`;
    },
    { passive: true }
  );

  // Populate Floating SVG Hearts
  document.querySelectorAll("[data-hearts]").forEach((container) => {
    const count = parseInt(container.dataset.hearts, 10) || 20;
    for (let i = 0; i < count; i++) {
      const span = document.createElement("span");
      span.className = "heart-particle";
      span.textContent = "♥";
      span.style.left = `${Math.random() * 100}%`;
      span.style.fontSize = `${10 + Math.random() * 14}px`;
      span.style.setProperty("--dur", `${7 + Math.random() * 6}s`);
      span.style.setProperty("--delay", `${Math.random() * 5}s`);
      container.appendChild(span);
    }
  });

  function spawnLoveBurst(count = 44) {
    const symbols = ["♥", "💖", "💕", "💘", "❤"];
    for (let i = 0; i < count; i++) {
      const h = document.createElement("span");
      h.className = "burst-heart";
      h.textContent = symbols[i % symbols.length];
      h.style.left = `${5 + Math.random() * 90}%`;
      h.style.bottom = `${Math.random() * 25}%`;
      h.style.fontSize = `${16 + Math.random() * 22}px`;
      h.style.setProperty("--dx", `${(Math.random() - 0.5) * 280}px`);
      h.style.setProperty("--dur", `${1.6 + Math.random() * 1.4}s`);
      burst.appendChild(h);
      setTimeout(() => h.remove(), 3100);
    }
  }

  function spawnPetals(count = 20) {
    const colors = ["#d9534f", "#e8998d", "#c89b3c", "#f3d58d"];
    for (let i = 0; i < count; i++) {
      const p = document.createElement("span");
      p.className = "petal";
      p.style.left = `${Math.random() * 100}%`;
      p.style.background = colors[i % colors.length];
      p.style.setProperty("--dx", `${(Math.random() - 0.5) * 140}px`);
      p.style.setProperty("--dur", `${3.5 + Math.random() * 2.5}s`);
      petals.appendChild(p);
      setTimeout(() => p.remove(), 6200);
    }
  }

  function fadeInMusic() {
    if (!bgMusic) return;
    bgMusic.volume = 0;
    const playPromise = bgMusic.play();
    if (playPromise !== undefined) {
      playPromise
        .then(() => {
          isPlaying = true;
          musicToggle.classList.add("is-playing");
          let vol = 0;
          const timer = setInterval(() => {
            vol = Math.min(0.55, vol + 0.05);
            bgMusic.volume = vol;
            if (vol >= 0.55) clearInterval(timer);
          }, 200);
        })
        .catch(() => {
          isPlaying = false;
          musicToggle.classList.remove("is-playing");
        });
    }
  }

  let introFinished = false;

  function finishIntro() {
    if (introFinished) return;
    introFinished = true;
    intro.classList.add("is-fading");
    document.documentElement.classList.remove("is-sealed");
    document.body.classList.add("is-revealed");
    setTimeout(() => {
      intro.style.display = "none";
      introVideo.pause();
    }, 1150);
  }

  function openInvitation() {
    if (door.classList.contains("is-opening")) return;
    spawnLoveBurst(36);
    door.classList.add("is-opening");
    intro.classList.add("is-active");
    fadeInMusic();

    if (introVideo) {
      let videoStarted = false;
      const markStarted = () => {
        videoStarted = true;
        introLoader.classList.add("is-hidden");
      };
      const p = introVideo.play();
      if (p !== undefined) {
        p.then(markStarted).catch(() => finishIntro());
      }
      introVideo.addEventListener("playing", markStarted);
      introVideo.addEventListener("timeupdate", () => {
        if (introVideo.currentTime > 0.1) markStarted();
        if (introVideo.duration && introVideo.duration - introVideo.currentTime <= 0.28) {
          finishIntro();
        }
      });
      introVideo.addEventListener("ended", finishIntro);
      introVideo.addEventListener("error", finishIntro);
      setTimeout(() => {
        if (!videoStarted) finishIntro();
      }, 3500);
      setTimeout(finishIntro, 18000);
    } else {
      finishIntro();
    }

    setTimeout(() => {
      door.style.display = "none";
    }, 950);
  }

  door.addEventListener("click", openInvitation);
  openInviteBtn.addEventListener("click", (e) => {
    e.stopPropagation();
    openInvitation();
  });
  door.addEventListener("keydown", (e) => {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      openInvitation();
    }
  });

  musicToggle.addEventListener("click", () => {
    if (isPlaying) {
      bgMusic.pause();
      isPlaying = false;
      musicToggle.classList.remove("is-playing");
    } else {
      fadeInMusic();
    }
  });

  // Live Countdown to 17 Dec 2026 4:42 AM IST
  const targetTime = new Date("2026-12-17T04:42:00+05:30").getTime();
  const cdDays = document.getElementById("cd-days");
  const cdHours = document.getElementById("cd-hours");
  const cdMins = document.getElementById("cd-mins");
  const cdSecs = document.getElementById("cd-secs");

  function updateCountdown() {
    const diff = Math.max(0, targetTime - Date.now());
    const d = Math.floor(diff / (1000 * 60 * 60 * 24));
    const h = Math.floor((diff / (1000 * 60 * 60)) % 24);
    const m = Math.floor((diff / (1000 * 60)) % 60);
    const s = Math.floor((diff / 1000) % 60);
    cdDays.textContent = String(d).padStart(2, "0");
    cdHours.textContent = String(h).padStart(2, "0");
    cdMins.textContent = String(m).padStart(2, "0");
    cdSecs.textContent = String(s).padStart(2, "0");
  }
  updateCountdown();
  setInterval(updateCountdown, 1000);

  // Interactive Golden Foil Scratch Card
  const canvas = document.getElementById("scratch");
  const ctx = canvas.getContext("2d");
  const scratchHand = document.getElementById("scratch-hand");
  const scratchHint = document.getElementById("scratch-hint");
  let isDrawing = false;
  let startedScratch = false;
  let cleared = false;

  function initScratchFoil() {
    const rect = canvas.getBoundingClientRect();
    canvas.width = rect.width || 400;
    canvas.height = rect.height || 224;
    const grad = ctx.createLinearGradient(0, 0, canvas.width, canvas.height);
    grad.addColorStop(0, "#c9972f");
    grad.addColorStop(0.35, "#f6e2a0");
    grad.addColorStop(0.55, "#d9ab3c");
    grad.addColorStop(0.8, "#f9edc0");
    grad.addColorStop(1, "#b9862a");
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    ctx.fillStyle = "rgba(255,255,255,0.35)";
    for (let i = 0; i < 65; i++) {
      ctx.beginPath();
      ctx.arc(Math.random() * canvas.width, Math.random() * canvas.height, 1.4, 0, Math.PI * 2);
      ctx.fill();
    }

    ctx.fillStyle = "rgba(90,60,10,0.78)";
    ctx.font = '600 18px "Playfair Display", serif';
    ctx.textAlign = "center";
    ctx.fillText("Scratch here", canvas.width / 2, canvas.height / 2 + 6);
  }
  initScratchFoil();

  const scratchObs = new IntersectionObserver(
    (entries) => {
      entries.forEach((e) => {
        if (e.isIntersecting && !startedScratch && !cleared) {
          scratchHand.classList.add("is-animating");
        }
      });
    },
    { threshold: 0.4 }
  );
  scratchObs.observe(canvas);

  function getPos(e) {
    const rect = canvas.getBoundingClientRect();
    const clientX = e.touches ? e.touches[0].clientX : e.clientX;
    const clientY = e.touches ? e.touches[0].clientY : e.clientY;
    return { x: clientX - rect.left, y: clientY - rect.top };
  }

  function scratchAt(pos) {
    if (cleared) return;
    if (!startedScratch) {
      startedScratch = true;
      scratchHand.classList.remove("is-animating");
      spawnPetals(12);
    }
    ctx.globalCompositeOperation = "destination-out";
    ctx.beginPath();
    ctx.arc(pos.x, pos.y, 26, 0, Math.PI * 2);
    ctx.fill();
    checkCleared();
  }

  function checkCleared() {
    const data = ctx.getImageData(0, 0, canvas.width, canvas.height).data;
    let transparent = 0;
    const step = 16;
    for (let i = 3; i < data.length; i += 4 * step) {
      if (data[i] === 0) transparent++;
    }
    const ratio = transparent / (data.length / (4 * step));
    if (ratio > 0.22 && !cleared) {
      cleared = true;
      canvas.classList.add("is-cleared");
      scratchHint.textContent = "See you there!";
      spawnPetals(24);
      spawnLoveBurst(48);
    }
  }

  canvas.addEventListener("mousedown", (e) => { isDrawing = true; scratchAt(getPos(e)); });
  canvas.addEventListener("mousemove", (e) => { if (isDrawing) scratchAt(getPos(e)); });
  window.addEventListener("mouseup", () => { isDrawing = false; });
  canvas.addEventListener("touchstart", (e) => { isDrawing = true; scratchAt(getPos(e)); }, { passive: true });
  canvas.addEventListener("touchmove", (e) => { if (isDrawing) scratchAt(getPos(e)); }, { passive: true });
  window.addEventListener("touchend", () => { isDrawing = false; });

  // Memories 3D Coverflow + 4 Indicator Dots
  const track = document.getElementById("memories-track");
  const cards = Array.from(track.children);
  const dotsWrap = document.getElementById("memories-dots");
  const memoryDots = cards.map((card, idx) => {
    const dot = document.createElement("button");
    dot.type = "button";
    dot.className = "memory-dot" + (idx === 2 ? " is-active" : "");
    dot.setAttribute("aria-label", `View photo ${idx + 1}`);
    dot.addEventListener("click", () => {
      card.scrollIntoView({ behavior: "smooth", inline: "center", block: "nearest" });
    });
    if (dotsWrap) dotsWrap.appendChild(dot);
    return dot;
  });

  function updateCoverflow() {
    const center = track.scrollLeft + track.clientWidth / 2;
    let closestIdx = 0;
    let closestDist = Infinity;
    cards.forEach((card, idx) => {
      const cardCenter = card.offsetLeft + card.clientWidth / 2;
      const dist = Math.abs(cardCenter - center);
      if (dist < closestDist) {
        closestDist = dist;
        closestIdx = idx;
      }
      const offset = (cardCenter - center) / card.clientWidth;
      const abs = Math.min(1.5, Math.abs(offset));
      card.style.transform = `scale(${1 - 0.24 * abs}) rotate(${offset * 5}deg)`;
      card.style.opacity = String(1 - 0.4 * abs);
      card.style.zIndex = String(Math.round(100 - 40 * abs));
    });
    memoryDots.forEach((dot, idx) => dot.classList.toggle("is-active", idx === closestIdx));
  }

  track.addEventListener("scroll", updateCoverflow, { passive: true });
  cards.forEach((card) => {
    card.addEventListener("click", () => {
      card.scrollIntoView({ behavior: "smooth", inline: "center", block: "nearest" });
    });
  });
  setTimeout(() => {
    if (cards[2]) {
      track.scrollLeft = cards[2].offsetLeft - track.clientWidth / 2 + cards[2].clientWidth / 2;
      updateCoverflow();
    }
  }, 100);

  // Interactive Venue Switcher (Marriage Yanam vs Reception Rajahmundry)
  const venues = {
    marriage: {
      name: "Agnikula Kshatriya Kalyana Mandapam",
      address: "Bezawada Gardens, Yanam · 17th Dec 2026, 4:42 AM",
      link: "https://maps.app.goo.gl/Uq37NNLgUuMPgELq5?g_st=aw",
    },
    reception: {
      name: "Narasimha Raju Function Hall",
      address: "Balajipet, Bommuru Road, Rajahmundry · 19th Dec 2026, 12:00 PM onwards",
      link: "https://maps.app.goo.gl/j5Rpysx5XqXjVWZE7?g_st=aw",
    },
  };

  let activeVenueKey = "marriage";
  const venueTabs = document.querySelectorAll(".venue-tab");
  const venueNameEl = document.getElementById("venue-name");
  const venueAddressEl = document.getElementById("venue-address");
  const mapMarriage = document.getElementById("map-marriage");
  const mapReception = document.getElementById("map-reception");
  const mapTransition = document.getElementById("map-transition");
  const mapTransitionText = document.getElementById("map-transition-text");
  let mapTimer = null;

  venueTabs.forEach((tab) => {
    tab.addEventListener("click", () => {
      const key = tab.dataset.venue;
      if (!venues[key] || key === activeVenueKey) return;
      activeVenueKey = key;
      venueTabs.forEach((t) => {
        const active = t.dataset.venue === key;
        t.classList.toggle("is-active", active);
        t.setAttribute("aria-selected", String(active));
      });
      venueNameEl.textContent = venues[key].name;
      venueAddressEl.textContent = venues[key].address;

      if (mapTimer) clearTimeout(mapTimer);
      mapTransitionText.textContent =
        key === "reception" ? "Traveling to Rajahmundry…" : "Traveling to Yanam…";
      mapTransition.classList.add("is-active");
      mapMarriage.classList.toggle("is-hidden", key !== "marriage");
      mapReception.classList.toggle("is-hidden", key !== "reception");
      mapTimer = setTimeout(() => {
        mapTransition.classList.remove("is-active");
      }, 950);
    });
  });

  // Launching Rocket Animation on Get Directions
  const directionsBtn = document.getElementById("directions");
  const flyingRocket = document.getElementById("flying-rocket");
  directionsBtn.addEventListener("click", () => {
    flyingRocket.classList.remove("is-flying");
    void flyingRocket.offsetWidth;
    flyingRocket.classList.add("is-flying");
    const targetUrl = venues[activeVenueKey].link;
    setTimeout(() => {
      window.open(targetUrl, "_blank", "noopener,noreferrer");
    }, 1250);
  });
});
