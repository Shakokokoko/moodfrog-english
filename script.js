const $ = (selector) => document.querySelector(selector);
const $$ = (selector) => [...document.querySelectorAll(selector)];

const emotionData = {
  Happy: [
    {word:"Elated",ipa:"/ɪˈleɪ.tɪd/",definition:"Extremely happy and excited, often because something wonderful has happened.",example:"I was elated when I found out I passed my hardest exam.",frog:"🐸"},
    {word:"Content",ipa:"/kənˈtent/",definition:"Quietly happy and satisfied with the way things are.",example:"After a slow evening with a book, I felt completely content.",frog:"😌"},
    {word:"Thrilled",ipa:"/θrɪld/",definition:"Very excited and pleased about something.",example:"I'm thrilled that our team project finally came together.",frog:"🤩"},
    {word:"Hopeful",ipa:"/ˈhəʊp.fəl/",definition:"Feeling positive about what may happen in the future.",example:"Even though exams are close, I feel hopeful about the semester.",frog:"🌱"},
    {word:"Grateful",ipa:"/ˈɡreɪt.fəl/",definition:"Feeling thankful for something or someone.",example:"I'm grateful for friends who make stressful days easier.",frog:"💚"}
  ],
  Sad: [
    {word:"Bittersweet",ipa:"/ˌbɪt.əˈswiːt/",definition:"A mix of happiness and sadness, often connected with memories or change.",example:"Finishing university feels bittersweet because I'll miss everyone.",frog:"🥹"},
    {word:"Gloomy",ipa:"/ˈɡluː.mi/",definition:"Feeling low, unhappy, or without much hope.",example:"I felt gloomy when the rain cancelled our plans.",frog:"🌧️"},
    {word:"Melancholy",ipa:"/ˈmel.ən.kɒl.i/",definition:"A quiet, thoughtful kind of sadness.",example:"That old song made me feel a little melancholy.",frog:"🌙"},
    {word:"Heartbroken",ipa:"/ˈhɑːtˌbrəʊ.kən/",definition:"Extremely sad because of a loss or disappointment.",example:"I was heartbroken when my favourite café closed.",frog:"💔"},
    {word:"Downhearted",ipa:"/ˌdaʊnˈhɑː.tɪd/",definition:"Feeling discouraged or less cheerful than usual.",example:"I felt downhearted after getting a lower mark than I expected.",frog:"🐸"}
  ],
  Angry: [
    {word:"Frustrated",ipa:"/frʌˈstreɪ.tɪd/",definition:"Annoyed because something is difficult or not going as planned.",example:"I'm frustrated because the website code keeps breaking.",frog:"😤"},
    {word:"Irritated",ipa:"/ˈɪr.ɪ.teɪ.tɪd/",definition:"Slightly angry or impatient about something.",example:"I get irritated when people interrupt my study time.",frog:"😠"},
    {word:"Resentful",ipa:"/rɪˈzent.fəl/",definition:"Feeling bitter because you think you have been treated unfairly.",example:"She felt resentful about doing all the group work alone.",frog:"🙄"},
    {word:"Furious",ipa:"/ˈfjʊə.ri.əs/",definition:"Extremely angry.",example:"He was furious when the deadline changed without warning.",frog:"🤬"},
    {word:"Agitated",ipa:"/ˈædʒ.ɪ.teɪ.tɪd/",definition:"Unable to relax because you feel upset or nervous.",example:"I felt agitated while waiting for the exam results.",frog:"💢"}
  ],
  Anxious: [
    {word:"On edge",ipa:"/ɒn edʒ/",definition:"Nervous, tense, and easily worried or annoyed.",example:"I've been on edge all week because of deadlines.",frog:"🫨"},
    {word:"Uneasy",ipa:"/ʌnˈiː.zi/",definition:"Slightly worried because something does not feel right.",example:"I felt uneasy before giving my presentation.",frog:"😟"},
    {word:"Apprehensive",ipa:"/ˌæp.rɪˈhen.sɪv/",definition:"Worried about something that may happen.",example:"I'm apprehensive about starting my new course.",frog:"🫣"},
    {word:"Restless",ipa:"/ˈrest.ləs/",definition:"Unable to relax or stay still, often because you are worried.",example:"I felt restless and kept checking my phone before the interview.",frog:"🌀"},
    {word:"Overwhelmed",ipa:"/ˌəʊ.vəˈwelmd/",definition:"Feeling buried under too many tasks or emotions at once.",example:"I feel overwhelmed with all these lab reports and deadlines.",frog:"🥴"}
  ],
  Tired: [
    {word:"Drained",ipa:"/dreɪnd/",definition:"Having no mental or physical energy left.",example:"After three lectures and a shift at work, I'm completely drained.",frog:"😮‍💨"},
    {word:"Burned out",ipa:"/ˌbɜːnd ˈaʊt/",definition:"Exhausted after dealing with too much stress for too long.",example:"I need a break; I've been feeling burned out lately.",frog:"🫠"},
    {word:"Sluggish",ipa:"/ˈslʌɡ.ɪʃ/",definition:"Moving or thinking slowly and lacking energy.",example:"I'm feeling sluggish after staying up too late.",frog:"😴"},
    {word:"Drowsy",ipa:"/ˈdraʊ.zi/",definition:"Sleepy and finding it difficult to stay awake.",example:"I get drowsy during early morning lectures.",frog:"🥱"},
    {word:"Weary",ipa:"/ˈwɪə.ri/",definition:"Very tired, especially after a long or difficult experience.",example:"By Friday evening, I was weary of studying.",frog:"🐸"}
  ],
  Calm: [
    {word:"Peaceful",ipa:"/ˈpiːs.fəl/",definition:"Quiet, relaxed, and free from worry.",example:"The library was peaceful, so I finally focused on my essay.",frog:"🍃"},
    {word:"Serene",ipa:"/səˈriːn/",definition:"Calm, clear, and undisturbed.",example:"I felt serene walking beside the river after class.",frog:"🧘"},
    {word:"At ease",ipa:"/ət iːz/",definition:"Relaxed and comfortable in a situation.",example:"My classmates made me feel at ease on the first day.",frog:"☺️"},
    {word:"Grounded",ipa:"/ˈɡraʊn.dɪd/",definition:"Emotionally steady and connected to the present moment.",example:"A short walk helps me feel grounded before a busy day.",frog:"🌿"},
    {word:"Composed",ipa:"/kəmˈpəʊzd/",definition:"Calm and in control of your feelings.",example:"She stayed composed during the difficult group discussion.",frog:"😌"}
  ]
 };

// Keep the journal selector in sync with all 30 vocabulary words from the mood wheel.
const journalMoodSelect = $("#journalMood");
journalMoodSelect.innerHTML = Object.values(emotionData).flat().map(item =>
  `<option value="${escapeHTML(item.word)}">${escapeHTML(item.word)}</option>`
).join("");

let currentMood = "Happy";
let currentWord = emotionData.Happy[0];
let selectedReasons = new Set();
let toastTimer;

function showToast(message) {
  const toast = $("#toast");
  toast.textContent = message;
  toast.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove("show"), 2400);
}

function renderWord(index = 0) {
  const words = emotionData[currentMood];
  currentWord = words[index];
  $("#wordMood").textContent = `${currentMood.toUpperCase()} SHADE`;
  $("#wordTitle").textContent = currentWord.word;
  $("#wordPronunciation").textContent = currentWord.ipa;
  $("#wordDefinition").textContent = currentWord.definition;
  $("#wordExample").textContent = `“${currentWord.example}”`;
  $("#wordFrog").textContent = currentWord.frog;
  $("#wordIndex").textContent = `${String(index + 1).padStart(2,"0")} / 05`;
  $("#shadeRow").innerHTML = words.map((item, i) =>
    `<button class="shade-chip ${i === index ? "active" : ""}" type="button" data-index="${i}">${item.word}</button>`
  ).join("");
  $$("#shadeRow .shade-chip").forEach(button => button.addEventListener("click", () => renderWord(Number(button.dataset.index))));
}

$("#moodGrid").addEventListener("click", event => {
  const tile = event.target.closest(".mood-tile");
  if (!tile) return;
  currentMood = tile.dataset.mood;
  $$(".mood-tile").forEach(item => item.classList.toggle("selected", item === tile));
  renderWord(0);
  $("#heroFrog").textContent = emotionData[currentMood][0].frog;
  $("#frogBubble").textContent = `Let's explore feeling ${currentMood.toLowerCase()}!`;
});
$("#speakButton").addEventListener("click", () => {
  if (!("speechSynthesis" in window)) return showToast("Audio is not supported in this browser.");
  speechSynthesis.cancel();
  const utterance = new SpeechSynthesisUtterance(currentWord.word);
  utterance.lang = "en-GB";
  utterance.rate = 0.88;
  speechSynthesis.speak(utterance);
});

function setTheme(theme) {
  document.body.classList.toggle("light", theme === "light");
  $("#themeIcon").textContent = theme === "light" ? "☾" : "☀";
  localStorage.setItem("moodfrog-theme", theme);
}
setTheme(localStorage.getItem("moodfrog-theme") || "dark");
$("#themeToggle").addEventListener("click", () => setTheme(document.body.classList.contains("light") ? "dark" : "light"));

$("#menuToggle").addEventListener("click", () => {
  const open = $("#mobileNav").classList.toggle("open");
  $("#menuToggle").setAttribute("aria-expanded", String(open));
  $("#menuToggle").textContent = open ? "×" : "☰";
});
$$(".mobile-nav a").forEach(link => link.addEventListener("click", () => {
  $("#mobileNav").classList.remove("open");
  $("#menuToggle").setAttribute("aria-expanded", "false");
  $("#menuToggle").textContent = "☰";
}));

// A small mascot reaction when the visitor interacts with the main actions.
$$(".button, .theme-toggle, .mood-tile").forEach(control => {
  control.addEventListener("mouseenter", () => {
    $("#frogBubble").textContent = "Ooh, let's do this! ✨";
  });
  control.addEventListener("mouseleave", () => {
    $("#frogBubble").textContent = "Hey there! How are you really?";
  });
});
$("#heroFrog").addEventListener("click", () => {
  $("#heroFrog").textContent = ["🐸","😌","🤩","🥹"][Math.floor(Math.random()*4)];
  $("#frogBubble").textContent = "A little mood check? 💚";
});

function addReasonTag(label, selected = false) {
  const button = document.createElement("button");
  button.type = "button";
  button.className = "reason-tag";
  button.textContent = label;
  button.classList.toggle("selected", selected);
  button.addEventListener("click", () => {
    if (selectedReasons.has(label)) selectedReasons.delete(label);
    else selectedReasons.add(label);
    button.classList.toggle("selected", selectedReasons.has(label));
    updatePreview();
  });
  $("#reasonTags").append(button);
}
$$(".reason-tag").forEach(button => {
  const label = button.textContent.replace(/^[^\w]+/u, "").trim();
  button.addEventListener("click", () => {
    if (selectedReasons.has(label)) selectedReasons.delete(label);
    else selectedReasons.add(label);
    button.classList.toggle("selected", selectedReasons.has(label));
    updatePreview();
  });
});
$("#addReason").addEventListener("click", () => {
  const input = $("#customReason");
  const value = input.value.trim();
  if (!value) return showToast("Write a reason first.");
  const label = `✦ ${value}`;
  if ([...$("#reasonTags").children].some(button => button.textContent.trim().toLowerCase() === label.toLowerCase())) {
    return showToast("This reason is already on your list.");
  }
  addReasonTag(label, true);
  selectedReasons.add(label);
  input.value = "";
  updatePreview();
});
$("#customReason").addEventListener("keydown", event => {
  if (event.key === "Enter") { event.preventDefault(); $("#addReason").click(); }
});
$("#journalMood").addEventListener("change", updatePreview);
$("#journalDetail").addEventListener("input", () => {
  $("#charCount").textContent = `${$("#journalDetail").value.length} / 180`;
  updatePreview();
});
function updatePreview() {
  const mood = $("#journalMood").value;
  const reason = [...selectedReasons].join(", ") || "a little moment";
  $("#memoryMood").textContent = mood;
  $("#memoryReason").textContent = `because of ${reason}`;
  $("#memoryDetail").textContent = $("#journalDetail").value.trim() ? `“${$("#journalDetail").value.trim()}”` : "“Your words go here...”";
  const moodFrogs = {Elated:"🤩",Bittersweet:"🥹",Drained:"😮‍💨",Overwhelmed:"🥴","On edge":"🫨",Content:"😌",Gloomy:"🌧️",Hopeful:"🌱",Sluggish:"😴",Peaceful:"🍃",Restless:"🌀",Grateful:"💚"};
  $("#memoryFrog").textContent = moodFrogs[mood] || "🐸";
}
function dateKey(date = new Date()) {
  const d = new Date(date);
  return `${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,"0")}-${String(d.getDate()).padStart(2,"0")}`;
}
function formatDate(key) {
  const [year, month, day] = key.split("-").map(Number);
  return new Date(year, month - 1, day).toLocaleDateString("en-US", {day:"numeric", month:"short", year:"numeric"});
}
function journalEntry() {
  return {
    id: (window.crypto && crypto.randomUUID) ? crypto.randomUUID() : `${Date.now()}-${Math.random().toString(16).slice(2)}`,
    mood: $("#journalMood").value,
    reasons: [...selectedReasons],
    detail: $("#journalDetail").value.trim(),
    dateKey: dateKey(),
    date: formatDate(dateKey())
  };
}
$("#journalForm").addEventListener("submit", event => {
  event.preventDefault();
  updatePreview();
  showToast("Your mood card is ready. Save it if you'd like! ✨");
  $("#moodMemoryCard").scrollIntoView({behavior:"smooth",block:"center"});
});
function getHistory() {
  try {
    const entries = JSON.parse(localStorage.getItem("moodfrog-history") || "[]");
    return entries.map((entry, index) => {
      // Migrate entries saved by the first version, which stored a localized date string.
      if (!entry.dateKey) {
        const parsed = new Date(entry.date);
        if (!isNaN(parsed)) entry.dateKey = dateKey(parsed);
        else {
          const match = String(entry.date || "").match(/(\d{1,2})\s+([а-яё]+)\.?\s+(\d{4})/i);
          const ruMonths = {янв:0,фев:1,мар:2,апр:3,май:4,июн:5,июл:6,авг:7,сен:8,сент:8,окт:9,ноя:10,дек:11};
          const monthName = match && match[2].toLowerCase().slice(0,3);
          entry.dateKey = match && ruMonths[monthName] !== undefined
            ? dateKey(new Date(Number(match[3]), ruMonths[monthName], Number(match[1])))
            : dateKey();
        }
      }
      if (!entry.id) entry.id = `legacy-${index}-${entry.dateKey}`;
      if (!Array.isArray(entry.reasons)) entry.reasons = [];
      entry.date = formatDate(entry.dateKey);
      return entry;
    });
  } catch { return []; }
}
function storeHistory(entries) { localStorage.setItem("moodfrog-history", JSON.stringify(entries)); }
let calendarCursor = new Date();
let selectedHistoryDate = dateKey();
let editingEntryId = null;
function renderHistory() {
  const entries = getHistory();
  storeHistory(entries);
  $("#historyCount").textContent = `${entries.length} SAVED MOMENT${entries.length === 1 ? "" : "S"}`;
  const year = calendarCursor.getFullYear(), month = calendarCursor.getMonth();
  $("#calendarMonth").textContent = calendarCursor.toLocaleDateString("en-US", {month:"long", year:"numeric"});
  const firstDay = new Date(year, month, 1).getDay();
  const days = new Date(year, month + 1, 0).getDate();
  const counts = entries.reduce((acc, entry) => { acc[entry.dateKey] = (acc[entry.dateKey] || 0) + 1; return acc; }, {});
  const cells = ["Sun","Mon","Tue","Wed","Thu","Fri","Sat"].map(day => `<span class="calendar-weekday">${day}</span>`);
  for (let i=0; i<firstDay; i++) cells.push('<span class="calendar-blank"></span>');
  for (let day=1; day<=days; day++) {
    const key = `${year}-${String(month+1).padStart(2,"0")}-${String(day).padStart(2,"0")}`;
    cells.push(`<button type="button" class="calendar-day ${key===selectedHistoryDate?'active':''} ${counts[key]?'has-entry':''}" data-date="${key}" aria-label="${formatDate(key)}${counts[key]?`, ${counts[key]} entries`:''}">${day}${counts[key]?'<i></i>':''}</button>`);
  }
  $("#calendarGrid").innerHTML = cells.join("");
  $$(".calendar-day").forEach(button => button.addEventListener("click", () => {
    selectedHistoryDate = button.dataset.date;
    renderHistory();
  }));
  $("#historyDayHeading").textContent = formatDate(selectedHistoryDate);
  const dayEntries = entries.filter(entry => entry.dateKey === selectedHistoryDate);
  $("#historyList").innerHTML = dayEntries.length ? dayEntries.map(entry => `
    <article class="history-item" data-entry="${escapeHTML(entry.id)}">
      <small>${escapeHTML(entry.date)}</small><b>${escapeHTML(entry.mood)}</b>
      <small>${escapeHTML(entry.reasons.join(", ") || "A little moment")}</small>
      ${entry.detail ? `<p>${escapeHTML(entry.detail)}</p>` : ""}
      <div class="history-item-actions"><button type="button" data-edit="${escapeHTML(entry.id)}">Edit</button><button type="button" data-delete="${escapeHTML(entry.id)}">Delete</button></div>
    </article>`).join("") : '<p class="empty-history">No saved moments on this date. Choose another day or create a new entry. 🌱</p>';
  $$("[data-edit]").forEach(button => button.addEventListener("click", () => openEditor(button.dataset.edit)));
  $$("[data-delete]").forEach(button => button.addEventListener("click", () => deleteEntry(button.dataset.delete)));
}
function openEditor(id) {
  const entry = getHistory().find(item => item.id === id);
  if (!entry) return;
  editingEntryId = id;
  $("#editMood").value = entry.mood;
  $("#editReasons").value = entry.reasons.join(", ");
  $("#editDetail").value = entry.detail || "";
  $("#historyEditor").hidden = false;
  $("#historyEditor").scrollIntoView({behavior:"smooth",block:"nearest"});
}
function deleteEntry(id) {
  if (!window.confirm("Delete this mood journal entry? This cannot be undone.")) return;
  storeHistory(getHistory().filter(entry => entry.id !== id));
  $("#historyEditor").hidden = true;
  renderHistory();
  showToast("Entry deleted.");
}
$("#saveEdit").addEventListener("click", () => {
  const mood = $("#editMood").value.trim();
  if (!mood) return showToast("Please add a mood word.");
  const entries = getHistory();
  const entry = entries.find(item => item.id === editingEntryId);
  if (!entry) return;
  entry.mood = mood;
  entry.reasons = $("#editReasons").value.split(",").map(item => item.trim()).filter(Boolean);
  entry.detail = $("#editDetail").value.trim();
  storeHistory(entries);
  $("#historyEditor").hidden = true;
  renderHistory();
  showToast("Your entry has been updated.");
});
$("#cancelEdit").addEventListener("click", () => { $("#historyEditor").hidden = true; editingEntryId = null; });
$("#prevMonth").addEventListener("click", () => { calendarCursor.setMonth(calendarCursor.getMonth()-1); renderHistory(); });
$("#nextMonth").addEventListener("click", () => { calendarCursor.setMonth(calendarCursor.getMonth()+1); renderHistory(); });
$("#saveEntry").addEventListener("click", () => {
  const entry = journalEntry();
  const history = getHistory();
  history.push(entry);
  try {
    storeHistory(history);
    selectedHistoryDate = entry.dateKey;
    calendarCursor = new Date(`${entry.dateKey}T12:00:00`);
    renderHistory();
    showToast("Saved to your mood shelf! 🌱");
  } catch { showToast("Storage is full. Try removing some old entries."); }
});

// Personal vocabulary collection (stored locally on this device).
function getDictionary() {
  try { return JSON.parse(localStorage.getItem("moodfrog-dictionary") || "[]"); }
  catch { return []; }
}
function renderDictionary() {
  const words = getDictionary();
  $("#dictionaryList").innerHTML = words.length ? words.slice().reverse().map(item => `
    <article class="dictionary-card"><div><h3>${escapeHTML(item.word)}</h3><p>${escapeHTML(item.meaning)}</p>${item.example?`<small>“${escapeHTML(item.example)}”</small>`:""}</div>
    <button type="button" class="dictionary-delete" data-dictionary-delete="${escapeHTML(item.id)}" aria-label="Delete ${escapeHTML(item.word)}">Delete</button></article>`).join("") : '<p class="empty-history">Your collected words will appear here. 🌱</p>';
  $$("[data-dictionary-delete]").forEach(button => button.addEventListener("click", () => {
    storeDictionary(getDictionary().filter(item => item.id !== button.dataset.dictionaryDelete));
    renderDictionary();
    showToast("Word removed from your dictionary.");
  }));
}
function storeDictionary(words) { localStorage.setItem("moodfrog-dictionary", JSON.stringify(words)); }
$("#dictionaryForm").addEventListener("submit", event => {
  event.preventDefault();
  const word = $("#dictionaryWord").value.trim();
  const meaning = $("#dictionaryMeaning").value.trim();
  if (!word || !meaning) return;
  const words = getDictionary();
  words.push({id:(window.crypto&&crypto.randomUUID)?crypto.randomUUID():String(Date.now()), word, meaning, example:$("#dictionaryExample").value.trim()});
  try {
    storeDictionary(words);
    event.target.reset();
    renderDictionary();
    showToast("A new word has joined your dictionary! ✨");
  } catch { showToast("Couldn't save this word. Browser storage may be full."); }
});

function escapeHTML(value) {
  return String(value).replace(/[&<>"']/g, char => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#039;"}[char]));
}
$("#downloadCard").addEventListener("click", async () => {
  if (!window.html2canvas) return showToast("Card export library could not load. Check your connection.");
  try {
    const canvas = await html2canvas($("#moodMemoryCard"), {scale:2,backgroundColor:"#e9e5d9"});
    const link = document.createElement("a");
    link.download = "my-moodfrog-card.png";
    link.href = canvas.toDataURL("image/png");
    link.click();
  } catch { showToast("Couldn't create the image. Please try again."); }
});

$$(".flip-card").forEach(card => card.addEventListener("click", () => {
  const flipped = card.classList.toggle("flipped");
  card.setAttribute("aria-pressed", String(flipped));
}));

// Highlight the current section in the desktop navigation.
const sections = ["home","wheel","journal","translator","idioms","dictionary"].map(id => document.getElementById(id));
if ("IntersectionObserver" in window) {
  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        $$(".nav-link").forEach(link => link.classList.toggle("active", link.getAttribute("href") === `#${entry.target.id}`));
      }
    });
  }, {rootMargin:"-35% 0px -55% 0px"});
  sections.forEach(section => observer.observe(section));
}
$("#memoryDate").textContent = new Date().toLocaleDateString("en-US",{day:"numeric",month:"short",year:"numeric"}).toUpperCase();
renderWord();
updatePreview();
renderHistory();
renderDictionary();


// The header frog plays the creator's own croak and makes a tiny jump.
const headerFrog = document.querySelector(".site-header .brand-frog");
if (headerFrog) {
  const frogCroak = new Audio("./frog_sound_denoised.wav");
  frogCroak.preload = "auto";

  function playFrogCroak(event) {
    event.preventDefault();
    event.stopPropagation();

    frogCroak.pause();
    frogCroak.currentTime = 0;
    frogCroak.play().catch(() => showToast("Tap the frog again to play its sound."));

    headerFrog.classList.remove("croaking");
    void headerFrog.offsetWidth;
    headerFrog.classList.add("croaking");
  }

  headerFrog.addEventListener("click", playFrogCroak);
  headerFrog.addEventListener("keydown", event => {
    if (event.key === "Enter" || event.key === " ") {
      playFrogCroak(event);
    }
  });
  headerFrog.addEventListener("animationend", () => {
    headerFrog.classList.remove("croaking");
  });
}
