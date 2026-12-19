// TTH — Tamil To Hindi
// Add or edit dictionary entries in this file. Search works with Tamil, Hindi and English pronunciation.
const WORDS = [
  { tamil: "வணக்கம்", pronunciation: "Vanakkam", hindi: "नमस्ते", category: "Greetings", popular: 1 },
  { tamil: "இன்று", pronunciation: "Indru", hindi: "आज", category: "Daily words", popular: 2 },
  { tamil: "நாளை", pronunciation: "Naalai", hindi: "कल", category: "Daily words", popular: 3 },
  { tamil: "நன்றி", pronunciation: "Nandri", hindi: "धन्यवाद", category: "Greetings", popular: 4 },
  { tamil: "தண்ணீர்", pronunciation: "Thanneer", hindi: "पानी", category: "Basic words", popular: 5 },
  { tamil: "சாப்பாடு", pronunciation: "Saappaadu", hindi: "खाना", category: "Food", popular: 6 },
  { tamil: "வீடு", pronunciation: "Veedu", hindi: "घर", category: "Basic words", popular: 7 },
  { tamil: "அம்மா", pronunciation: "Amma", hindi: "माँ", category: "Family", popular: 8 },
  { tamil: "அப்பா", pronunciation: "Appa", hindi: "पिताजी", category: "Family", popular: 9 },
  { tamil: "நல்லது", pronunciation: "Nalladhu", hindi: "अच्छा", category: "Daily words", popular: 10 },
  { tamil: "எப்படி இருக்கிறீர்கள்?", pronunciation: "Eppadi irukkireergal?", hindi: "आप कैसे हैं?", category: "Conversation", popular: 11 },
  { tamil: "போகலாம்", pronunciation: "Pogalaam", hindi: "चल सकते हैं", category: "Conversation", popular: 12 }
];

// Add your own Instagram Reel / YouTube Shorts links here.
// Example: { title: "5 useful Tamil words", description: "Learn five everyday words.", tamil: "வணக்கம்", hindi: "नमस्ते", url: "https://www.instagram.com/reel/YOUR_REEL_ID/" }
const REELS = [
  { title: "Start with everyday Tamil", description: "A few useful words to begin your Tamil learning journey.", tamil: "வணக்கம்", hindi: "नमस्ते", url: "" },
  { title: "Words you can use daily", description: "Build your vocabulary with simple everyday words.", tamil: "நன்றி", hindi: "धन्यवाद", url: "" },
  { title: "Learn one word at a time", description: "Small lessons make learning feel easier.", tamil: "இன்று", hindi: "आज", url: "" }
];

const $ = (selector, root = document) => root.querySelector(selector);
const $$ = (selector, root = document) => [...root.querySelectorAll(selector)];
const normalize = value => String(value || "").toLocaleLowerCase("hi").trim();
let currentQuery = "";

function findWords(query) {
  const q = normalize(query);
  if (!q) return WORDS;
  return WORDS.filter(word =>
    normalize(word.tamil).includes(q) ||
    normalize(word.hindi).includes(q) ||
    normalize(word.pronunciation).includes(q) ||
    normalize(word.category).includes(q)
  );
}

function wordCard(word, result = false) {
  const card = document.createElement("article");
  card.className = result ? "result-card" : "word-card";
  if (result) {
    card.innerHTML = `
      <span class="word-type">${escapeHTML(word.category)}</span>
      <div class="tamil-word" lang="ta">${escapeHTML(word.tamil)}</div>
      <div class="pronunciation">${escapeHTML(word.pronunciation)}</div>
      <div class="meaning" lang="hi">${escapeHTML(word.hindi)}</div>
      <div class="result-actions"><span>Tamil → Hindi</span><button type="button" class="copy-word">Copy word</button></div>`;
    $(".copy-word", card).addEventListener("click", async event => {
      const button = event.currentTarget;
      try { await navigator.clipboard.writeText(`${word.tamil} — ${word.hindi}`); button.textContent = "Copied ✓"; }
      catch { button.textContent = "Select to copy"; }
    });
  } else {
    card.innerHTML = `<div class="tamil-word" lang="ta">${escapeHTML(word.tamil)}</div><div class="meaning" lang="hi">${escapeHTML(word.hindi)}</div><div class="meta">${escapeHTML(word.category)}</div><button type="button">Search this word →</button>`;
    $("button", card).addEventListener("click", () => runSearch(word.tamil));
  }
  return card;
}

function escapeHTML(value) {
  return String(value).replace(/[&<>"']/g, char => ({ "&":"&amp;", "<":"&lt;", ">":"&gt;", '"':"&quot;", "'":"&#39;" }[char]));
}

function renderHome() {
  const basic = WORDS.slice(0, 8);
  $("#basicWords").replaceChildren(...basic.map(word => wordCard(word)));
  const popular = [...WORDS].sort((a,b) => a.popular - b.popular).slice(0, 6);
  $("#popularWords").replaceChildren(...popular.map((word, index) => {
    const button = document.createElement("button");
    button.className = "popular-item";
    button.type = "button";
    button.innerHTML = `<span class="popular-number">${String(index + 1).padStart(2,"0")}</span><span><strong lang="ta">${escapeHTML(word.tamil)}</strong><small lang="hi">${escapeHTML(word.hindi)}</small></span>`;
    button.addEventListener("click", () => runSearch(word.tamil));
    return button;
  }));
}

function renderResults(query = "") {
  const results = findWords(query);
  $("#resultsHeading").textContent = query ? `Search results for “${query}”` : "Popular words";
  $("#resultsSubheading").textContent = query ? `${results.length} matching ${results.length === 1 ? "word" : "words"} found in the TTH dictionary.` : "Choose a suggestion or type in the search bar.";
  $("#searchResults").replaceChildren(...results.map(word => wordCard(word, true)));
  $("#emptyState").classList.toggle("hidden", results.length !== 0);
}

function showPage(page) {
  const valid = ["home", "search", "reels"].includes(page) ? page : "home";
  $$(".page").forEach(section => section.classList.toggle("active", section.dataset.view === valid));
  $$(".nav-link").forEach(link => link.classList.toggle("active", link.dataset.page === valid));
  $(".main-nav").classList.remove("open");
  $("#menuToggle").setAttribute("aria-expanded", "false");
  if (valid === "search") renderResults(currentQuery);
  window.scrollTo({ top: 0, behavior: "smooth" });
}

function runSearch(query) {
  currentQuery = String(query || "").trim();
  history.replaceState(null, "", "#search");
  showPage("search");
  renderResults(currentQuery);
  const searchInput = $('.main-search .search-input');
  if (searchInput) searchInput.value = currentQuery;
}

function renderSuggestions(input, box) {
  const query = input.value.trim();
  if (!query) { box.classList.remove("show"); box.replaceChildren(); return; }
  const matches = findWords(query).slice(0, 6);
  box.replaceChildren();
  matches.forEach(word => {
    const item = document.createElement("button");
    item.type = "button";
    item.className = "suggestion-item";
    item.innerHTML = `<strong lang="ta">${escapeHTML(word.tamil)}</strong><small>${escapeHTML(word.hindi)} · ${escapeHTML(word.pronunciation)}</small>`;
    item.addEventListener("click", () => { box.classList.remove("show"); runSearch(word.tamil); });
    box.append(item);
  });
  if (!matches.length) {
    const note = document.createElement("div");
    note.className = "suggestion-item";
    note.textContent = "No suggestions yet — press Search to check.";
    box.append(note);
  }
  box.classList.add("show");
}

function setupSearchForms() {
  $$("[data-search-form]").forEach(form => {
    const input = $(".search-input", form);
    const suggestions = $(".suggestions", form);
    input.addEventListener("input", () => renderSuggestions(input, suggestions));
    input.addEventListener("focus", () => { if (input.value.trim()) renderSuggestions(input, suggestions); });
    form.addEventListener("submit", event => {
      event.preventDefault();
      suggestions.classList.remove("show");
      runSearch(input.value);
    });
    document.addEventListener("click", event => {
      if (!form.contains(event.target)) suggestions.classList.remove("show");
    });
  });
}

function renderReels() {
  $("#reelsGrid").replaceChildren(...REELS.map(reel => {
    const article = document.createElement("article");
    article.className = "reel-card";
    article.innerHTML = `<div class="reel-cover"><div class="cover-text"><small>TAMIL TO HINDI</small><strong lang="ta">${escapeHTML(reel.tamil)}</strong><span lang="hi">${escapeHTML(reel.hindi)}</span></div><div class="play-button">▶</div></div><div class="reel-info"><strong>${escapeHTML(reel.title)}</strong><p>${escapeHTML(reel.description)}</p>${reel.url ? `<a class="reel-link" href="${escapeHTML(reel.url)}" target="_blank" rel="noopener noreferrer">Watch reel ↗</a>` : `<span class="reel-link">Video link coming soon</span>`}</div>`;
    return article;
  }));
}

function init() {
  $("#year").textContent = new Date().getFullYear();
  renderHome();
  renderReels();
  setupSearchForms();
  $$(".nav-link").forEach(link => link.addEventListener("click", () => showPage(link.dataset.page)));
  $("#menuToggle").addEventListener("click", () => {
    const nav = $(".main-nav");
    const open = nav.classList.toggle("open");
    $("#menuToggle").setAttribute("aria-expanded", String(open));
  });
  $$("[data-query]").forEach(button => button.addEventListener("click", () => runSearch(button.dataset.query)));
  window.addEventListener("hashchange", () => showPage(location.hash.slice(1)));
  showPage(location.hash.slice(1) || "home");
}
document.addEventListener("DOMContentLoaded", init);
