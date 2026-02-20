document.addEventListener("DOMContentLoaded", () => {
  const page = document.body.dataset.page;
  const go = (url) => (window.location.href = url);

  // Helper: safe get element
  const $ = (id) => document.getElementById(id);

  /* =========================
     HOME
  ========================= */
  if (page === "home") {
    const startBtn = $("startBtn");
    if (startBtn) startBtn.addEventListener("click", () => go("vent.html"));
  }

  /* =========================
     VENT
  ========================= */
  if (page === "vent") {
    const releaseBtn = $("releaseBtn");
    const ventBox = $("ventBox");

    // optional: keep draft text while user types
    if (ventBox) ventBox.value = sessionStorage.getItem("ventTextDraft") || "";
    if (ventBox) {
      ventBox.addEventListener("input", () => {
        sessionStorage.setItem("ventTextDraft", ventBox.value);
      });
    }

    if (releaseBtn) {
      releaseBtn.addEventListener("click", () => {
        const text = (ventBox?.value || "").trim();

        if (text.length < 3) {
          alert("Please write at least a few words.");
          return;
        }

        sessionStorage.setItem("ventText", text);
        sessionStorage.removeItem("ventTextDraft"); // clear draft after submit
        go("tip.html");
      });
    }
  }

  /* =========================
     TIP
  ========================= */
  if (page === "tip") {
    const ventText = sessionStorage.getItem("ventText");
    if (!ventText) {
      go("index.html");
      return;
    }

    const tipTitle = $("tipTitle");
    const tipText = $("tipText");

    const lower = ventText.toLowerCase();

    if (lower.includes("miss") || lower.includes("airball") || lower.includes("brick")) {
      tipTitle.textContent = "Mistakes Are Data";
      tipText.textContent = "Every shooter misses. Focus on your next play, not your last one.";
    } else if (lower.includes("coach") || lower.includes("bench") || lower.includes("yell")) {
      tipTitle.textContent = "Coach Pressure Reset";
      tipText.textContent = "Inhale 4s, hold 2s, exhale 6s (x3). Then choose one small improvement for next practice.";
    } else {
      tipTitle.textContent = "Take 3 Slow Breaths";
      tipText.textContent = "Breathe in 4 seconds, hold 2, out 6. Repeat 3 times.";
    }

    const nextBtn = $("nextBtn");
    if (nextBtn) nextBtn.addEventListener("click", () => go("reflect.html"));
  }

  /* =========================
     REFLECT
  ========================= */
  if (page === "reflect") {
    const ventText = sessionStorage.getItem("ventText");
    if (!ventText) {
      go("index.html");
      return;
    }

    // 1) Feeling strength pills (1–5)
    const pills = document.querySelectorAll(".pill[data-value]");
    const savedStrength = sessionStorage.getItem("feelingStrength");

    // restore selection if user comes back
    if (savedStrength) {
      pills.forEach((p) => {
        if (p.dataset.value === savedStrength) p.classList.add("selected");
      });
    }

    pills.forEach((pill) => {
      pill.addEventListener("click", () => {
        pills.forEach((p) => p.classList.remove("selected"));
        pill.classList.add("selected");
        sessionStorage.setItem("feelingStrength", pill.dataset.value);
      });
    });

    // 2) Hurt most radios
    const savedHurt = sessionStorage.getItem("hurtMost");
    if (savedHurt) {
      const r = document.querySelector(`input[name="hurtMost"][value="${savedHurt}"]`);
      if (r) r.checked = true;
    }

    document.querySelectorAll('input[name="hurtMost"]').forEach((radio) => {
      radio.addEventListener("change", () => {
        sessionStorage.setItem("hurtMost", radio.value);
      });
    });

    // 3) Positive one input
    const positiveOne = $("positiveOne");
    if (positiveOne) {
      positiveOne.value = sessionStorage.getItem("positiveOne") || "";
      positiveOne.addEventListener("input", () => {
        sessionStorage.setItem("positiveOne", positiveOne.value);
      });
    }

    // Finish button with validation
    const finishBtn = $("finishBtn");
    if (finishBtn) {
      finishBtn.addEventListener("click", () => {
        const strength = sessionStorage.getItem("feelingStrength");
        const hurt = sessionStorage.getItem("hurtMost");
        const pos = (sessionStorage.getItem("positiveOne") || "").trim();

        if (!strength) {
          alert("Please select your feeling strength (1–5).");
          return;
        }
        if (!hurt) {
          alert("Please choose what hurt the most.");
          return;
        }
        if (pos.length < 3) {
          alert("Please write one positive thing (at least 3 characters).");
          return;
        }

        go("track.html");
      });
    }
  }

  /* =========================
     TRACK
  ========================= */
  if (page === "track") {
    const ventText = sessionStorage.getItem("ventText");
    if (!ventText) {
      go("index.html");
      return;
    }

    const saveAfterBtn = $("saveAfterBtn");
    const moodAfter = $("moodAfter");
    const resultLine = $("resultLine");

    // restore saved mood if exists
    const savedMood = sessionStorage.getItem("moodAfter");
    if (savedMood && moodAfter) moodAfter.value = savedMood;

    if (saveAfterBtn) {
      saveAfterBtn.addEventListener("click", () => {
        const mood = Number(moodAfter?.value);

        if (!mood || mood < 1 || mood > 10) {
          alert("Enter a number 1–10.");
          return;
        }

        sessionStorage.setItem("moodAfter", String(mood));
        if (resultLine) resultLine.textContent = "Session complete. You reflected and reset your mindset.";
        saveAfterBtn.disabled = true;
        saveAfterBtn.textContent = "Saved ✓";
      });
    }

    const newSessionBtn = $("newSessionBtn");
    if (newSessionBtn) {
      newSessionBtn.addEventListener("click", () => {
        sessionStorage.clear();
        go("index.html");
      });
    }

    const homeBtn = $("homeBtn");
    if (homeBtn) homeBtn.addEventListener("click", () => go("index.html"));
  }
});