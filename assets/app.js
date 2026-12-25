"use strict";

const mailbox = "mygaragefin@gmail.com";
const languageKey = "garagefin-language";
const selector = document.querySelector("[data-language]");
const feedback = document.querySelector("[data-localization-form]");
const request = document.querySelector("[data-request]");

function preferredLanguage() {
  try {
    const saved = localStorage.getItem(languageKey);
    if (Object.hasOwn(languages, saved)) return saved;
  } catch {
    // Private browsing can block storage. Language switching still works.
  }
  const preferences = navigator.languages || [navigator.language];
  for (const locale of preferences) {
    const code = locale.toLowerCase().split("-")[0];
    if (Object.hasOwn(languages, code)) return code;
  }
  return "en";
}

function draft(subject, body) {
  return `mailto:${mailbox}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}

function applyLanguage(code) {
  const copy = translations[code];
  document.documentElement.lang = code;
  document.documentElement.dir = code === "ar" ? "rtl" : "ltr";
  selector.value = code;

  for (const node of document.querySelectorAll("[data-i18n]")) {
    node.textContent = copy[node.dataset.i18n];
  }
  for (const node of document.querySelectorAll("[data-i18n-placeholder]")) {
    node.placeholder = copy[node.dataset.i18nPlaceholder];
  }
  if (request) request.href = draft(copy.requestSubject, copy.requestMessage);
  if (feedback) feedback.querySelector("[data-report-status]").textContent = "";
  const titles = {
    home: "GarageFin",
    privacy: copy.privacyTitle + " — GarageFin",
    support: copy.supportEyebrow,
    deletion: copy.deleteTitle,
    localization: copy.localizationLabel + " — GarageFin"
  };
  document.title = titles[document.body.dataset.page];
}

for (const [code, label] of Object.entries(languages)) {
  const option = new Option(label, code);
  option.lang = code;
  option.dir = "auto";
  selector.add(option);
}
selector.addEventListener("change", () => {
  applyLanguage(selector.value);
  try {
    localStorage.setItem(languageKey, selector.value);
  } catch {
    // Only the current page will remember this choice.
  }
});
selector.closest("label").hidden = false;
document.querySelector("[data-year]").textContent = new Date().getFullYear();
applyLanguage(preferredLanguage());

const releaseToggle = document.querySelector(".release-toggle");
if (releaseToggle) {
  const topics = Array.from(document.querySelectorAll("#release-topics details"));
  const allOpen = () => topics.every(topic => topic.open);
  function updateLabel() {
    const key = allOpen() ? "newCollapse" : "newExpand";
    releaseToggle.dataset.i18n = key;
    releaseToggle.textContent = translations[document.documentElement.lang][key];
  }
  releaseToggle.addEventListener("click", () => {
    const expand = !allOpen();
    for (const topic of topics) topic.open = expand;
    updateLabel();
  });
  for (const topic of topics) topic.addEventListener("toggle", updateLabel);
  updateLabel();
  releaseToggle.hidden = false;
}

if (feedback) {
  feedback.addEventListener("submit", async event => {
    event.preventDefault();
    const data = new FormData(feedback);
    const copy = translations[document.documentElement.lang];
    const screenshot = data.get("screenshot");
    const body = [
      copy.reportEmailIntro, "",
      `${copy.reportLanguageEmail}: ${data.get("language")}`,
      `${copy.wrongTextEmail}: ${data.get("wrongText")}`,
      `${copy.correctTextEmail}: ${data.get("correctText")}`,
      `${copy.whereFoundEmail}: ${data.get("location").trim() || "—"}`
    ].join("\n");
    const status = feedback.querySelector("[data-report-status]");
    status.textContent = "";
    if (screenshot && screenshot.size > 0) {
      const report = {
        title: copy.reportSubject,
        text: `${body}\n\n${copy.screenshotIncluded}\n${mailbox}`,
        files: [screenshot]
      };
      try {
        if (navigator.share && navigator.canShare?.(report)) {
          await navigator.share(report);
          return;
        }
      } catch (error) {
        if (error.name !== "AbortError") status.textContent = copy.shareCancelled;
        return;
      }
      status.textContent = copy.attachScreenshot;
    }
    window.location.href = draft(copy.reportSubject, body);
  });
  feedback.querySelector("button").disabled = false;
}

const contents = document.querySelector(".policy nav");
if (contents) {
  const links = [...contents.querySelectorAll("a")];
  const sections = links.map(link => document.getElementById(link.hash.slice(1)));
  const highlightSection = () => {
    let index = 0;
    for (let i = 0; i < sections.length; i++) {
      if (sections[i].getBoundingClientRect().top <= 105) index = i;
    }
    if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 2) {
      index = links.length - 1;
    }
    links.forEach((link, i) => {
      if (i === index) link.setAttribute("aria-current", "location");
      else link.removeAttribute("aria-current");
    });
  };
  window.addEventListener("scroll", highlightSection, { passive: true });
  window.addEventListener("resize", highlightSection);
  selector.addEventListener("change", highlightSection);
  highlightSection();
}
