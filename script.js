
// TTH — Tamil To Hindi

// 70 Tamil words
const WORDS = [
  // Family
  { tamil: "அம்மா", hindi: "माँ", pronunciation: "amma", category: "Family" },
  { tamil: "அப்பா", hindi: "पिता", pronunciation: "appa", category: "Family" },
  { tamil: "அண்ணன்", hindi: "बड़ा भाई", pronunciation: "annan", category: "Family" },
  { tamil: "அக்கா", hindi: "बड़ी बहन", pronunciation: "akka", category: "Family" },
  { tamil: "தம்பி", hindi: "छोटा भाई", pronunciation: "thambi", category: "Family" },
  { tamil: "தங்கை", hindi: "छोटी बहन", pronunciation: "thangai", category: "Family" },
  { tamil: "தாத்தா", hindi: "दादा", pronunciation: "thatha", category: "Family" },
  { tamil: "பாட்டி", hindi: "दादी", pronunciation: "paati", category: "Family" },
  { tamil: "குடும்பம்", hindi: "परिवार", pronunciation: "kudumbam", category: "Family" },

  // Daily words
  { tamil: "வணக்கம்", hindi: "नमस्ते", pronunciation: "vanakkam", category: "Daily" },
  { tamil: "நன்றி", hindi: "धन्यवाद", pronunciation: "nandri", category: "Daily" },
  { tamil: "ஆம்", hindi: "हाँ", pronunciation: "aam", category: "Daily" },
  { tamil: "இல்லை", hindi: "नहीं", pronunciation: "illai", category: "Daily" },
  { tamil: "சரி", hindi: "ठीक है", pronunciation: "sari", category: "Daily" },
  { tamil: "வேண்டும்", hindi: "चाहिए", pronunciation: "vendum", category: "Daily" },
  { tamil: "வேண்டாம்", hindi: "नहीं चाहिए", pronunciation: "vendam", category: "Daily" },
  { tamil: "இப்போது", hindi: "अभी", pronunciation: "ippothu", category: "Daily" },
  { tamil: "இன்று", hindi: "आज", pronunciation: "indru", category: "Daily" },
  { tamil: "நாளை", hindi: "कल", pronunciation: "naalai", category: "Daily" },
  { tamil: "நேற்று", hindi: "बीता हुआ कल", pronunciation: "netru", category: "Daily" },

  // Questions
  { tamil: "என்ன", hindi: "क्या", pronunciation: "enna", category: "Questions" },
  { tamil: "ஏன்", hindi: "क्यों", pronunciation: "yen", category: "Questions" },
  { tamil: "எங்கே", hindi: "कहाँ", pronunciation: "enge", category: "Questions" },
  { tamil: "எப்போது", hindi: "कब", pronunciation: "eppothu", category: "Questions" },
  { tamil: "யார்", hindi: "कौन", pronunciation: "yaar", category: "Questions" },
  { tamil: "எப்படி", hindi: "कैसे", pronunciation: "eppadi", category: "Questions" },
  { tamil: "எவ்வளவு", hindi: "कितना", pronunciation: "evvalavu", category: "Questions" },
  { tamil: "எது", hindi: "कौन सा", pronunciation: "ethu", category: "Questions" },

  // Food
  { tamil: "தண்ணீர்", hindi: "पानी", pronunciation: "thanneer", category: "Food" },
  { tamil: "சாப்பாடு", hindi: "खाना", pronunciation: "saapadu", category: "Food" },
  { tamil: "பால்", hindi: "दूध", pronunciation: "paal", category: "Food" },
  { tamil: "சோறு", hindi: "चावल", pronunciation: "soru", category: "Food" },
  { tamil: "பழம்", hindi: "फल", pronunciation: "pazham", category: "Food" },
  { tamil: "காய்கறி", hindi: "सब्ज़ी", pronunciation: "kaaykari", category: "Food" },
  { tamil: "தேநீர்", hindi: "चाय", pronunciation: "theneer", category: "Food" },
  { tamil: "காபி", hindi: "कॉफी", pronunciation: "kaapi", category: "Food" },
  { tamil: "சர்க்கரை", hindi: "चीनी", pronunciation: "sarkkarai", category: "Food" },

  // Time
  { tamil: "காலை", hindi: "सुबह", pronunciation: "kaalai", category: "Time" },
  { tamil: "மாலை", hindi: "शाम", pronunciation: "maalai", category: "Time" },
  { tamil: "இரவு", hindi: "रात", pronunciation: "iravu", category: "Time" },
  { tamil: "நேரம்", hindi: "समय", pronunciation: "neram", category: "Time" },
  { tamil: "மணி", hindi: "बजना / घंटा", pronunciation: "mani", category: "Time" },
  { tamil: "இப்போது", hindi: "अभी", pronunciation: "ippothu", category: "Time" },

  // Places
  { tamil: "வீடு", hindi: "घर", pronunciation: "veedu", category: "Places" },
  { tamil: "பள்ளி", hindi: "स्कूल", pronunciation: "palli", category: "Places" },
  { tamil: "கடை", hindi: "दुकान", pronunciation: "kadai", category: "Places" },
  { tamil: "கோவில்", hindi: "मंदिर", pronunciation: "kovil", category: "Places" },
  { tamil: "மருத்துவமனை", hindi: "अस्पताल", pronunciation: "maruthuvamanai", category: "Places" },
  { tamil: "ஊர்", hindi: "गाँव / शहर", pronunciation: "oor", category: "Places" },
  { tamil: "தெரு", hindi: "सड़क / गली", pronunciation: "theru", category: "Places" },

  // Actions
  { tamil: "வா", hindi: "आओ", pronunciation: "vaa", category: "Actions" },
  { tamil: "போ", hindi: "जाओ", pronunciation: "po", category: "Actions" },
  { tamil: "சாப்பிடு", hindi: "खाओ", pronunciation: "saapidu", category: "Actions" },
  { tamil: "குடி", hindi: "पीओ", pronunciation: "kudi", category: "Actions" },
  { tamil: "படி", hindi: "पढ़ो", pronunciation: "padi", category: "Actions" },
  { tamil: "எழுது", hindi: "लिखो", pronunciation: "ezhuthu", category: "Actions" },
  { tamil: "பார்", hindi: "देखो", pronunciation: "paar", category: "Actions" },
  { tamil: "கேள்", hindi: "सुनो / पूछो", pronunciation: "kel", category: "Actions" },
  { tamil: "பேசு", hindi: "बोलो", pronunciation: "pesu", category: "Actions" },
  { tamil: "தூங்கு", hindi: "सो जाओ", pronunciation: "thoongu", category: "Actions" },
  { tamil: "நில்", hindi: "रुको / खड़े रहो", pronunciation: "nil", category: "Actions" },

  // Feelings and descriptions
  { tamil: "நல்ல", hindi: "अच्छा", pronunciation: "nalla", category: "Feelings" },
  { tamil: "கெட்ட", hindi: "बुरा", pronunciation: "ketta", category: "Feelings" },
  { tamil: "மகிழ்ச்சி", hindi: "खुशी", pronunciation: "magizhchi", category: "Feelings" },
  { tamil: "சோகம்", hindi: "दुःख", pronunciation: "sogam", category: "Feelings" },
  { tamil: "கோபம்", hindi: "गुस्सा", pronunciation: "kobam", category: "Feelings" },
  { tamil: "பயம்", hindi: "डर", pronunciation: "bayam", category: "Feelings" },
  { tamil: "அழகு", hindi: "सुंदरता", pronunciation: "azhagu", category: "Feelings" },
  { tamil: "பெரிய", hindi: "बड़ा", pronunciation: "periya", category: "Feelings" },
  { tamil: "சிறிய", hindi: "छोटा", pronunciation: "siriya", category: "Feelings" }
];

// Sample latest reels
const REELS = [
  {
    title: "Tamil To Hindi — Daily Words",
    description: "Learn useful Tamil words with Hindi meanings.",
    link: "#"
  },
  {
    title: "Learn Tamil — Day 2",
    description: "Improve your Tamil vocabulary every day.",
    link: "#"
  },
  {
    title: "Tamil Daily Sentences",
    description: "Simple Tamil sentences explained in Hindi.",
    link: "#"
  }
];

// Helpers
const $ = (selector) => document.querySelector(selector);
const $$ = (selector) => document.querySelectorAll(selector);

const normalize = (value) =>
  String(value || "").trim().toLowerCase();

// Safe HTML
function escapeHTML(value) {
  return String(value ?? "").replace(/[&<>"']/g, (char) => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#39;"
  })[char]);
}

// Search words
function findWords(query) {
  const search = normalize(query);
  if (!search) return [];

  return WORDS.filter(word =>
    normalize(word.tamil).includes(search) ||
    normalize(word.hindi).includes(search) ||
    normalize(word.pronunciation).includes(search) ||
    normalize(word.category).includes(search)
  );
}

// Word card
function wordCard(word) {
  return `
    <article class="word-card">
      <div class="word-content">
        <h3 class="tamil-word">${escapeHTML(word.tamil)}</h3>
        <p class="pronunciation">${escapeHTML(word.pronunciation)}</p>
        <p class="hindi-meaning">${escapeHTML(word.hindi)}</p>
        <span class="word-type">${escapeHTML(word.category)}</span>
      </div>
    </article>
  `;
}

// Render home
function renderHome() {
  const latestContainer = $("#latestWords");
  const popularContainer = $("#popularWords");

  if (latestContainer) {
    latestContainer.innerHTML = WORDS
      .slice(-6)
      .reverse()
      .map(wordCard)
      .join("");
  }

  if (popularContainer) {
    popularContainer.innerHTML = WORDS
      .slice(0, 6)
      .map(wordCard)
      .join("");
  }
}

// Render search results
function renderResults(query) {
  const resultsContainer =
    $("#searchResults") ||
    $("#resultsGrid") ||
    $("#results");

  if (!resultsContainer) return;

  const results = findWords(query);

  if (!results.length) {
    resultsContainer.innerHTML = `
      <div class="no-results">
        <h3>No words found</h3>
        <p>Try searching in Tamil, Hindi or English pronunciation.</p>
      </div>
    `;
    return;
  }

  resultsContainer.innerHTML = results.map(wordCard).join("");
}

// Page navigation
function showPage(pageName) {
  $$(".page").forEach(page => {
    page.classList.remove("active");
  });

  const target = $("#" + pageName + "Page");

  if (target) target.classList.add("active");

  $$(".main-nav a, [data-page]").forEach(link => {
    link.classList.toggle(
      "active",
      link.dataset.page === pageName ||
      link.getAttribute("href") === "#" + pageName
    );
  });

  window.scrollTo({ top: 0, behavior: "smooth" });
}

// Run search
function runSearch(query) {
  const value = String(query || "").trim();
  if (!value) return;

  const searchInputs = [
    $("#searchInput"),
    $("#mainSearchInput"),
    $("#searchPageInput")
  ];

  searchInputs.forEach(input => {
    if (input) input.value = value;
  });

  showPage("search");
  renderResults(value);
  renderSuggestions("");
}

// Suggestions
function renderSuggestions(query) {
  const container = $("#suggestions");
  if (!container) return;

  const value = normalize(query);

  if (!value) {
    container.innerHTML = "";
    container.style.display = "none";
    return;
  }

  const matches = findWords(value).slice(0, 5);

  if (!matches.length) {
    container.innerHTML = "";
    container.style.display = "none";
    return;
  }

  container.innerHTML = matches.map(word => `
    <button class="suggestion-item" type="button"
      data-search="${escapeHTML(word.tamil)}">
      <span>${escapeHTML(word.tamil)}</span>
      <span>${escapeHTML(word.hindi)}</span>
    </button>
  `).join("");

  container.style.display = "block";

  container.querySelectorAll("[data-search]").forEach(button => {
    button.addEventListener("click", () => {
      runSearch(button.dataset.search);
    });
  });
}

// Search form setup
function setupSearchForms() {
  const forms = $$(".search-form, #searchForm, #mainSearchForm");

  forms.forEach(form => {
    form.addEventListener("submit", event => {
      event.preventDefault();

      const input = form.querySelector("input");
      if (input) runSearch(input.value);
    });
  });

  const searchInputs = [
    $("#searchInput"),
    $("#mainSearchInput"),
    $("#searchPageInput")
  ];

  searchInputs.forEach(input => {
    if (!input) return;

    input.addEventListener("input", () => {
      renderSuggestions(input.value);
    });

    input.addEventListener("keydown", event => {
      if (event.key === "Enter") {
        event.preventDefault();
        runSearch(input.value);
      }
    });
  });
}

// Render latest reels
function renderReels() {
  const container = $("#reelsGrid");
  if (!container) return;

  container.innerHTML = REELS.map(reel => `
    <article class="reel-card">
      <div class="reel-cover">
        <span>TTH</span>
      </div>
      <div class="reel-info">
        <h3>${escapeHTML(reel.title)}</h3>
        <p>${escapeHTML(reel.description)}</p>
        <a class="reel-link"
           href="${escapeHTML(reel.link)}"
           target="_blank"
           rel="noopener noreferrer">
          Watch Reel
        </a>
      </div>
    </article>
  `).join("");
}

// Navigation setup
function setupNavigation() {
  $$("[data-page]").forEach(link => {
    link.addEventListener("click", event => {
      event.preventDefault();
      showPage(link.dataset.page);
    });
  });

  $$(".main-nav a[href^='#']").forEach(link => {
    link.addEventListener("click", event => {
      const page = link.getAttribute("href").substring(1);

      if (!page) return;

      event.preventDefault();
      showPage(page.replace("Page", ""));
    });
  });
}

// Mobile menu
function setupMobileMenu() {
  const menuButton = $("#menuToggle");
  const navigation = $(".main-nav");

  if (!menuButton || !navigation) return;

  menuButton.addEventListener("click", () => {
    navigation.classList.toggle("open");
    menuButton.classList.toggle("active");
  });
}

// Initialize website
function init() {
  const year = $("#year");

  if (year) {
    year.textContent = new Date().getFullYear();
  }

  renderHome();
  renderReels();
  setupSearchForms();
  setupNavigation();
  setupMobileMenu();

  // Search buttons
  $$("[data-search-query]").forEach(button => {
    button.addEventListener("click", () => {
      runSearch(button.dataset.searchQuery);
    });
  });

  // Default page
  if ($(".page.active")) return;

  showPage("home");
}

// Start
document.addEventListener("DOMContentLoaded", init);
