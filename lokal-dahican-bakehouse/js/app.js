(() => {
  const $ = (s, r = document) => r.querySelector(s);
  const params = new URLSearchParams(location.search);
  document.documentElement.classList.add("js");
  /* Light and Dark Mode */
const themeButton = document.querySelector(".theme-toggle");

const savedTheme = localStorage.getItem("dahican-theme");

if (savedTheme === "light" || savedTheme === "dark") {
    document.documentElement.setAttribute("data-theme", savedTheme);
}

function updateThemeButton() {
    const currentTheme = document.documentElement.getAttribute("data-theme");

    const isDark = currentTheme
        ? currentTheme === "dark"
        : window.matchMedia("(prefers-color-scheme: dark)").matches;

    if (themeButton) {
        themeButton.textContent = isDark
            ? "☀️ Light mode"
            : "🌙 Dark mode";

        themeButton.setAttribute("aria-pressed", String(isDark));
    }
}

updateThemeButton();

if (themeButton) {
    themeButton.addEventListener("click", function () {

        const currentTheme = document.documentElement.getAttribute("data-theme");

        const isDark = currentTheme
            ? currentTheme === "dark"
            : window.matchMedia("(prefers-color-scheme: dark)").matches;

        const newTheme = isDark ? "light" : "dark";

        document.documentElement.setAttribute("data-theme", newTheme);

        localStorage.setItem("dahican-theme", newTheme);

        updateThemeButton();
    });
}

  /* Mobile menu */
  const toggle = document.querySelector(".nav-toggle");
const nav = document.querySelector("#site-nav");

if (toggle && nav) {
  toggle.addEventListener("click", function () {
    const isOpen = nav.classList.toggle("is-open");

    toggle.setAttribute("aria-expanded", isOpen);

    toggle.textContent = isOpen ? "Close" : "Menu";
  });
}

  /* Open now / Closed badges */
  document.querySelectorAll("[data-open-badge]").forEach((el) => {
    const open = isOpenNow(shopHours);
    el.textContent = open ? "Open now" : "Closed";
    el.classList.toggle("badge--open", open);
  });

  /* Offerings: load JSON, render cards, search + filters */
  const cardHTML = (o) => `
    <article class="card">
      <img src="../${o.image}" alt="${o.alt}" width="320" height="240" loading="lazy">
      <div class="card__body">
        <h3>${o.name}</h3>
        <p class="card__meta">${o.category} · ${formatPrice(o.price)}</p>
        <p>${o.detail}</p>
      </div>
    </article>`;

  const initOfferings = async () => {
    const root = $("#offerings-root");
    if (!root) return;
    const grid = $("#grid"), state = $("#state"), filters = $("#filters"), box = $("#search");
    let all = [], category = "All", term = "";
    const show = (msg, isError = false) => {
      state.textContent = msg;
      state.hidden = !msg;
      state.classList.toggle("state--error", isError);
    };
    const render = () => {
      const list = search(getByCategory(all, category), term);
      grid.innerHTML = list.map(cardHTML).join("");
      if (all.length === 0) show("The menu is empty right now. Please check back soon.");
      else if (list.length === 0) show(`No items match "${term}" in ${category}. Try another word or choose All.`);
      else show("");
    };
    root.addEventListener("click", (e) => {
      const btn = e.target.closest("[data-category]");
      if (!btn) return;
      category = btn.dataset.category;
      filters.querySelectorAll("button").forEach((b) => b.setAttribute("aria-pressed", String(b === btn)));
      render();
    });
    box.addEventListener("input", () => { term = box.value; render(); });

    try {
      /* Test the error state with ?fail and the empty state with ?empty */
      const res = await fetch(params.has("fail") ? "../data/missing.json" : "../data/offerings.json");
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      all = params.has("empty") ? [] : await res.json();
      const cats = ["All", ...Object.keys(countByCategory(all))];
      filters.innerHTML = cats.map((c) => `<button type="button" class="btn btn--ghost" data-category="${c}" aria-pressed="${c === "All"}">${c}</button>`).join("");
      render();
    } catch (err) {
      show("We could not load the menu. Check your connection, then refresh the page.", true);
    }
  };

  /* Weather from Open-Meteo (no API key) for Mati City */
  const weatherText = (c) => (c === 0 ? "Clear" : c <= 3 ? "Partly cloudy" : c <= 48 ? "Foggy" : c <= 67 ? "Rainy" : c <= 82 ? "Showers" : "Thunderstorms");
  const initWeather = async () => {
    const box = $("#weather");
    if (!box) return;
    try {
      const url = params.has("fail")
        ? "https://api.open-meteo.com/v1/missing"
        : "https://api.open-meteo.com/v1/forecast?latitude=6.95&longitude=126.22&current=temperature_2m,weather_code";
      const res = await fetch(url);
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      const data = await res.json();
      if (!data.current) {
        box.textContent = "No weather reading is available for Mati right now.";
        return;
      }
      box.textContent = `Mati today: ${Math.round(data.current.temperature_2m)}°C, ${weatherText(data.current.weather_code)}.`;
    } catch (err) {
      box.textContent = "Weather is not available right now. Try again later.";
      box.classList.add("state--error");
    }
  };

  /* Contact form validation */
  const initForm = () => {
    const form = $("#inquiry");
    if (!form) return;
    const status = $("#form-status");
    const today = () => { const d = new Date(); d.setHours(0, 0, 0, 0); return d; };
    const rules = {
      name: (v) => v.trim().length >= 2 || "Enter your name (at least 2 letters).",
      email: (v) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v) || "Enter a valid email, like name@example.com.",
      phone: (v) => v === "" || /^(09|\+639)\d{9}$/.test(v.replace(/[\s-]/g, "")) || "Use a Philippine mobile number, like 0917 123 4567.",
      date: (v) => v === "" || new Date(v) >= today() || "Choose today or a later date.",
      topic: (v) => v !== "" || "Choose what your inquiry is about.",
      message: (v) => v.trim().length >= 10 || "Write at least 10 characters so we can help.",
    };
    const check = (field) => {
      const result = rules[field.name](field.value);
      const err = $(`#${field.name}-error`);
      err.textContent = result === true ? "" : result;
      field.setAttribute("aria-invalid", String(result !== true));
      return result === true;
    };
    form.addEventListener("focusout", (e) => { if (rules[e.target.name]) check(e.target); });
    form.addEventListener("submit", (e) => {
      e.preventDefault();
      try {
        const fields = [...form.elements].filter((f) => rules[f.name]);
        const results = fields.map(check);
        const firstBad = fields[results.indexOf(false)];
        if (firstBad) {
          status.textContent = "Please fix the highlighted fields and send again.";
          firstBad.focus();
          return;
        }
        status.textContent = `Thanks, ${form.elements.name.value.trim()}. We got your inquiry and will reply to ${form.elements.email.value} within one day.`;
        form.reset();
      } catch (err) {
        status.textContent = "Something went wrong while sending. Please try again or message us on Facebook.";
      }
    });
  };

  initOfferings();
  initWeather();
  initForm();
})();
