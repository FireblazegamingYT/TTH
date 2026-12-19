// TTH — Tamil To Hindi
// Add or edit dictionary entries in this file. Search works with Tamil, Hindi and English pronunciation.

const WORDS = [
  // Family
  { tamil: "அம்மா", hindi: "माँ", pronunciation: "amma", category: "Family" },
  { tamil: "அப்பா", hindi: "पिता", pronunciation: "appa", category: "Family" },
  { tamil: "அண்ணன்", hindi: "बड़ा भाई", pronunciation: "annan", category: "Family" },
  { tamil: "தம்பி", hindi: "छोटा भाई", pronunciation: "thambi", category: "Family" },
  { tamil: "அக்கா", hindi: "बड़ी बहन", pronunciation: "akka", category: "Family" },
  { tamil: "தங்கை", hindi: "छोटी बहन", pronunciation: "thangai", category: "Family" },
  { tamil: "பாட்டி", hindi: "दादी / नानी", pronunciation: "paatti", category: "Family" },
  { tamil: "தாத்தா", hindi: "दादा / नाना", pronunciation: "thaatha", category: "Family" },
  { tamil: "மகன்", hindi: "बेटा", pronunciation: "magan", category: "Family" },
  { tamil: "மகள்", hindi: "बेटी", pronunciation: "magal", category: "Family" },

  // Daily words
  { tamil: "வணக்கம்", hindi: "नमस्ते", pronunciation: "vanakkam", category: "Daily" },
  { tamil: "நன்றி", hindi: "धन्यवाद", pronunciation: "nandri", category: "Daily" },
  { tamil: "ஆம்", hindi: "हाँ", pronunciation: "aam", category: "Daily" },
  { tamil: "இல்லை", hindi: "नहीं", pronunciation: "illai", category: "Daily" },
  { tamil: "சரி", hindi: "ठीक है", pronunciation: "sari", category: "Daily" },
  { tamil: "வேண்டாம்", hindi: "नहीं चाहिए", pronunciation: "vendam", category: "Daily" },
  { tamil: "வேண்டும்", hindi: "चाहिए", pronunciation: "vendum", category: "Daily" },
  { tamil: "மன்னிக்கவும்", hindi: "माफ़ कीजिए", pronunciation: "mannikkavum", category: "Daily" },
  { tamil: "தயவு செய்து", hindi: "कृपया", pronunciation: "dayavu seithu", category: "Daily" },
  { tamil: "பரவாயில்லை", hindi: "कोई बात नहीं", pronunciation: "paravaillai", category: "Daily" },

  // Questions
  { tamil: "என்ன", hindi: "क्या", pronunciation: "enna", category: "Questions" },
  { tamil: "யார்", hindi: "कौन", pronunciation: "yaar", category: "Questions" },
  { tamil: "எங்கே", hindi: "कहाँ", pronunciation: "enge", category: "Questions" },
  { tamil: "எப்போது", hindi: "कब", pronunciation: "eppodhu", category: "Questions" },
  { tamil: "ஏன்", hindi: "क्यों", pronunciation: "yen", category: "Questions" },
  { tamil: "எப்படி", hindi: "कैसे", pronunciation: "eppadi", category: "Questions" },
  { tamil: "எவ்வளவு", hindi: "कितना", pronunciation: "evvalavu", category: "Questions" },
  { tamil: "எது", hindi: "कौन सा", pronunciation: "edhu", category: "Questions" },

  // Food
  { tamil: "தண்ணீர்", hindi: "पानी", pronunciation: "thanneer", category: "Food" },
  { tamil: "சாப்பாடு", hindi: "खाना", pronunciation: "saappaadu", category: "Food" },
  { tamil: "சாதம்", hindi: "चावल", pronunciation: "saadham", category: "Food" },
  { tamil: "பால்", hindi: "दूध", pronunciation: "paal", category: "Food" },
  { tamil: "தயிர்", hindi: "दही", pronunciation: "thayir", category: "Food" },
  { tamil: "சர்க்கரை", hindi: "चीनी", pronunciation: "sarkkarai", category: "Food" },
  { tamil: "உப்பு", hindi: "नमक", pronunciation: "uppu", category: "Food" },
  { tamil: "பழம்", hindi: "फल", pronunciation: "pazham", category: "Food" },
  { tamil: "காய்கறி", hindi: "सब्ज़ी", pronunciation: "kaaykari", category: "Food" },
  { tamil: "தேநீர்", hindi: "चाय", pronunciation: "thenir", category: "Food" },

  // Time
  { tamil: "இன்று", hindi: "आज", pronunciation: "indru", category: "Time" },
  { tamil: "நேற்று", hindi: "कल (बीता हुआ)", pronunciation: "netru", category: "Time" },
  { tamil: "நாளை", hindi: "कल (आने वाला)", pronunciation: "naalai", category: "Time" },
  { tamil: "காலை", hindi: "सुबह", pronunciation: "kaalai", category: "Time" },
  { tamil: "மாலை", hindi: "शाम", pronunciation: "maalai", category: "Time" },
  { tamil: "இரவு", hindi: "रात", pronunciation: "iravu", category: "Time" },
  { tamil: "இப்போது", hindi: "अभी", pronunciation: "ippodhu", category: "Time" },
  { tamil: "நேரம்", hindi: "समय", pronunciation: "neram", category: "Time" },

  // Places
  { tamil: "வீடு", hindi: "घर", pronunciation: "veedu", category: "Places" },
  { tamil: "பள்ளி", hindi: "स्कूल", pronunciation: "palli", category: "Places" },
  { tamil: "கடை", hindi: "दुकान", pronunciation: "kadai", category: "Places" },
  { tamil: "கோவில்", hindi: "मंदिर", pronunciation: "kovil", category: "Places" },
  { tamil: "மருத்துவமனை", hindi: "अस्पताल", pronunciation: "maruthuvamanai", category: "Places" },
  { tamil: "ஊர்", hindi: "गाँव / शहर", pronunciation: "oor", category: "Places" },
  { tamil: "சாலை", hindi: "सड़क", pronunciation: "saalai", category: "Places" },

  // Actions
  { tamil: "வா", hindi: "आओ", pronunciation: "vaa", category: "Actions" },
  { tamil: "போ", hindi: "जाओ", pronunciation: "po", category: "Actions" },
  { tamil: "உட்கார்", hindi: "बैठो", pronunciation: "utkaar", category: "Actions" },
  { tamil: "எழுந்திரு", hindi: "उठो", pronunciation: "ezhundhiru", category: "Actions" },
  { tamil: "சாப்பிடு", hindi: "खाओ", pronunciation: "saappidu", category: "Actions" },
  { tamil: "குடி", hindi: "पीओ", pronunciation: "kudi", category: "Actions" },
  { tamil: "பார்", hindi: "देखो", pronunciation: "paar", category: "Actions" },
  { tamil: "கேள்", hindi: "सुनो", pronunciation: "kel", category: "Actions" },
  { tamil: "பேசு", hindi: "बोलो", pronunciation: "pesu", category: "Actions" },
  { tamil: "ஓடு", hindi: "दौड़ो", pronunciation: "odu", category: "Actions" },

  // Feelings and descriptions
  { tamil: "நல்லது", hindi: "अच्छा", pronunciation: "nalladhu", category: "Feelings" },
  { tamil: "கெட்டது", hindi: "बुरा", pronunciation: "kettadhu", category: "Feelings" },
  { tamil: "அழகு", hindi: "सुंदरता", pronunciation: "azhagu", category: "Feelings" },
  { tamil: "மகிழ்ச்சி", hindi: "खुशी", pronunciation: "magizhchi", category: "Feelings" },
  { tamil: "கோபம்", hindi: "गुस्सा", pronunciation: "kobam", category: "Feelings" },
  { tamil: "பயம்", hindi: "डर", pronunciation: "bayam", category: "Feelings" },
  { tamil: "பசி", hindi: "भूख", pronunciation: "pasi", category: "Feelings" },
  { tamil: "தாகம்", hindi: "प्यास", pronunciation: "thaagam", category: "Feelings" }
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
