const cafes = [
  {
    id: "uppetit",
    name: "UPPETIT",
    address: "Аптекарский проспект, 5, стр. 1",
    noise: "moderate",
    noiseText: "Умеренно",
    light: "medium",
    lightText: "Умеренно ярко",
    crowd: "few",
    crowdText: "Свободно",
    people: "9 из 22",
    outlets: "4 розетки",
    scene: "scene-coffee",
    sceneLabel: "КОФЕ",
    mapUrl: "https://yandex.com/maps/org/uppetit/73778546600/",
    description: "Небольшое кафе рядом с университетом. В прототипе отмечено как место с умеренным уровнем шума и свободной посадкой.",
    tag: "КОФЕ И ПАУЗА"
  },
  {
    id: "volchek",
    name: "Булочная Ф. Вольчека",
    address: "Каменноостровский проспект, 50",
    noise: "moderate",
    noiseText: "Умеренно",
    light: "medium",
    lightText: "Умеренно ярко",
    crowd: "medium",
    crowdText: "Умеренно людно",
    people: "14 из 24",
    outlets: "2 розетки",
    scene: "scene-bread",
    sceneLabel: "БУЛОЧНАЯ",
    mapUrl: "https://yandex.com/maps/org/bulochnaya_f_volcheka/244451750070/",
    description: "Подойдёт для короткой остановки и перекуса. Загруженность и сенсорные характеристики здесь пока только примерные.",
    tag: "ВЫПЕЧКА"
  },
  {
    id: "khlebnik",
    name: "Хлебник",
    address: "Проспект Медиков, 9Б",
    noise: "quiet",
    noiseText: "Тихо",
    light: "dim",
    lightText: "Приглушённо",
    crowd: "few",
    crowdText: "Свободно",
    people: "7 из 18",
    outlets: "3 розетки",
    scene: "scene-cake",
    sceneLabel: "ПЕРЕКУС",
    mapUrl: "https://yandex.com/maps/org/khlebnik/177758661969/",
    description: "В демонстрационной разметке это более спокойное место с приглушённым светом.",
    tag: "СПОКОЙНАЯ ПАУЗА"
  },
  {
    id: "coffeebon",
    name: "CoffeeBon",
    address: "Аптекарский проспект, 2",
    noise: "quiet",
    noiseText: "Тихо",
    light: "dim",
    lightText: "Приглушённо",
    crowd: "few",
    crowdText: "Свободно",
    people: "5 из 14",
    outlets: "3 розетки",
    scene: "scene-iced",
    sceneLabel: "КОФЕ",
    mapUrl: "https://yandex.com/maps/org/kofebon/194888534761/",
    description: "Ещё одна точка рядом с ЛЭТИ. Значения атмосферы и свободных мест необходимо проверить на месте.",
    tag: "КОФЕ"
  }
];

const workspaces = [
  { id:"uchis", name:"Читальный зал «Учись!»", address:"Корпус 1 · помещение 1113", noise:"unknown", noiseText:"Нет данных", light:"unknown", lightText:"Нет данных", crowd:"unknown", crowdText:"Нет данных", people:"—", outlets:"—", scene:"scene-green", sceneLabel:"ЧИТАЛЬНЫЙ ЗАЛ", description:"Открытый читальный зал для бакалавров и младших курсов специалитета. Есть компьютерная зона.", tag:"ЧИТАЛЬНЫЙ ЗАЛ", availability:"Пн–пт · 10:00–19:00" },
  { id:"masters", name:"Читальный зал магистратуры", address:"Корпус 1 · помещение 1247", noise:"unknown", noiseText:"Нет данных", light:"unknown", lightText:"Нет данных", crowd:"unknown", crowdText:"Нет данных", people:"—", outlets:"—", scene:"scene-blue", sceneLabel:"ЧИТАЛЬНЫЙ ЗАЛ", description:"Читальный зал для магистрантов и аспирантов. Есть компьютерная зона и Wi-Fi.", tag:"ЧИТАЛЬНЫЙ ЗАЛ", availability:"Пн–пт · 10:00–19:00" },
  { id:"znai", name:"Библиоковоркинг «Знай!»", address:"Корпус 5 · помещение 5512", noise:"unknown", noiseText:"Нет данных", light:"unknown", lightText:"Нет данных", crowd:"unknown", crowdText:"Нет данных", people:"—", outlets:"—", scene:"scene-green", sceneLabel:"КОВОРКИНГ", description:"Пространство для индивидуальной работы, встреч и совместных занятий. Есть компьютеры, Wi-Fi и оборудование для мероприятий.", tag:"КОВОРКИНГ", availability:"Пн–пт · 10:00–19:00" },
  { id:"busy", name:"Общая зона", address:"Корпус 5", noise:"loud", noiseText:"Шумно", light:"unknown", lightText:"Нет данных", crowd:"busy", crowdText:"Многолюдно", people:"—", outlets:"—", scene:"scene-yellow", sceneLabel:"ОБЩАЯ ЗОНА", description:"Место, где можно посидеть. По наблюдению организаторов, обычно здесь много людей.", tag:"ОБЩАЯ ЗОНА", availability:"—" }
];

const mapNames = { uchis:"Читальный зал «Учись!»", masters:"Читальный зал магистратуры", znai:"Библиоковоркинг «Знай!»", busy:"Общая зона" };nst cafes = [
  {
    id: "uppetit",
    name: "UPPETIT",
    address: "Аптекарский проспект, 5, стр. 1",
    noise: "moderate",
    noiseText: "Умеренно",
    light: "medium",
    lightText: "Умеренно ярко",
    crowd: "few",
    crowdText: "Свободно",
    people: "9 из 22",
    outlets: "4 розетки",
    scene: "scene-coffee",
    sceneLabel: "КОФЕ",
    mapUrl: "https://yandex.com/maps/org/uppetit/73778546600/",
    description: "Небольшое кафе рядом с университетом. В прототипе отмечено как место с умеренным уровнем шума и свободной посадкой.",
    tag: "КОФЕ И ПАУЗА"
  },
  {
    id: "volchek",
    name: "Булочная Ф. Вольчека",
    address: "Каменноостровский проспект, 50",
    noise: "moderate",
    noiseText: "Умеренно",
    light: "medium",
    lightText: "Умеренно ярко",
    crowd: "medium",
    crowdText: "Умеренно людно",
    people: "14 из 24",
    outlets: "2 розетки",
    scene: "scene-bread",
    sceneLabel: "БУЛОЧНАЯ",
    mapUrl: "https://yandex.com/maps/org/bulochnaya_f_volcheka/244451750070/",
    description: "Подойдёт для короткой остановки и перекуса. Загруженность и сенсорные характеристики здесь пока только примерные.",
    tag: "ВЫПЕЧКА"
  },
  {
    id: "khlebnik",
    name: "Хлебник",
    address: "Проспект Медиков, 9Б",
    noise: "quiet",
    noiseText: "Тихо",
    light: "dim",
    lightText: "Приглушённо",
    crowd: "few",
    crowdText: "Свободно",
    people: "7 из 18",
    outlets: "3 розетки",
    scene: "scene-cake",
    sceneLabel: "ПЕРЕКУС",
    mapUrl: "https://yandex.com/maps/org/khlebnik/177758661969/",
    description: "В демонстрационной разметке это более спокойное место с приглушённым светом.",
    tag: "СПОКОЙНАЯ ПАУЗА"
  },
  {
    id: "coffeebon",
    name: "CoffeeBon",
    address: "Аптекарский проспект, 2",
    noise: "quiet",
    noiseText: "Тихо",
    light: "dim",
    lightText: "Приглушённо",
    crowd: "few",
    crowdText: "Свободно",
    people: "5 из 14",
    outlets: "3 розетки",
    scene: "scene-iced",
    sceneLabel: "КОФЕ",
    mapUrl: "https://yandex.com/maps/org/kofebon/194888534761/",
    description: "Ещё одна точка рядом с ЛЭТИ. Значения атмосферы и свободных мест необходимо проверить на месте.",
    tag: "КОФЕ"
  }
];

const workspaces = [
  { id:"uchis", name:"Читальный зал «Учись!»", address:"Корпус 1 · помещение 1113", noise:"unknown", noiseText:"Нет данных", light:"unknown", lightText:"Нет данных", crowd:"unknown", crowdText:"Нет данных", people:"—", outlets:"—", scene:"scene-green", sceneLabel:"ЧИТАЛЬНЫЙ ЗАЛ", description:"Открытый читальный зал для бакалавров и младших курсов специалитета. Есть компьютерная зона.", tag:"ЧИТАЛЬНЫЙ ЗАЛ", availability:"Пн–пт · 10:00–19:00" },
  { id:"masters", name:"Читальный зал магистратуры", address:"Корпус 1 · помещение 1247", noise:"unknown", noiseText:"Нет данных", light:"unknown", lightText:"Нет данных", crowd:"unknown", crowdText:"Нет данных", people:"—", outlets:"—", scene:"scene-blue", sceneLabel:"ЧИТАЛЬНЫЙ ЗАЛ", description:"Читальный зал для магистрантов и аспирантов. Есть компьютерная зона и Wi-Fi.", tag:"ЧИТАЛЬНЫЙ ЗАЛ", availability:"Пн–пт · 10:00–19:00" },
  { id:"znai", name:"Библиоковоркинг «Знай!»", address:"Корпус 5 · помещение 5512", noise:"unknown", noiseText:"Нет данных", light:"unknown", lightText:"Нет данных", crowd:"unknown", crowdText:"Нет данных", people:"—", outlets:"—", scene:"scene-green", sceneLabel:"КОВОРКИНГ", description:"Пространство для индивидуальной работы, встреч и совместных занятий. Есть компьютеры, Wi-Fi и оборудование для мероприятий.", tag:"КОВОРКИНГ", availability:"Пн–пт · 10:00–19:00" },
  { id:"busy", name:"Общая зона", address:"Корпус 5", noise:"loud", noiseText:"Шумно", light:"unknown", lightText:"Нет данных", crowd:"busy", crowdText:"Многолюдно", people:"—", outlets:"—", scene:"scene-yellow", sceneLabel:"ОБЩАЯ ЗОНА", description:"Место, где можно посидеть. По наблюдению организаторов, обычно здесь много людей.", tag:"ОБЩАЯ ЗОНА", availability:"—" }
];

const mapNames = { coworking:"Коворкинг", busy:"Шумная зона" };

const pageNames = ["main", "cafes", "coworkings", "map", "chat", "about"];
let selectedCafe = "uppetit";
let selectedWorkspace = "znai";
let selectedMapPlace = "uchis";

const $ = (id) => document.getElementById(id);

function escapeHTML(value) {
  return String(value ?? "").replace(/[&<>"']/g, (char) => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#39;"
  })[char]);
}

function filterMatches(place, prefix) {
  const light = $(prefix + "Light").value;
  const noise = $(prefix + "Noise").value;
  const crowd = $(prefix + "Crowd").value;

  return (light === "all" || light === place.light)
    && (noise === "all" || noise === place.noise)
    && (crowd === "all" || crowd === place.crowd);
}

function factMarkup(label, value, type) {
  return `<span class="fact fact-${type}"><i class="fact-dot"></i><span>${escapeHTML(label)}: ${escapeHTML(value)}</span></span>`;
}

function cardMarkup(place, selected) {
  return `
    <button class="place-card ${selected ? "is-selected" : ""}" type="button" data-place-card="${escapeHTML(place.id)}" aria-pressed="${selected}">
      <span class="place-scene ${escapeHTML(place.scene)}">
        <span class="scene-note">${escapeHTML(place.sceneLabel)}</span>
      </span>
      <span class="place-card-head">
        <span><span class="place-card-title">${escapeHTML(place.name)}</span></span>
        <span class="place-open" aria-hidden="true">↗</span>
      </span>
      <span class="place-location">${escapeHTML(place.address)}</span>
      <span class="fact-row">
        ${factMarkup("Свет", place.lightText, "light")}
        ${factMarkup("Шум", place.noiseText, "noise")}
        ${factMarkup("Люди", place.crowdText, "crowd")}
      </span>
    </button>
  `;
}

function detailMarkup(place, type) {
  if (!place) {
    return '<h2>Нет совпадений</h2><p>Измени фильтры.</p>';
  }

  const mapLink = type === "cafe" ? `<a class="detail-link" href="${escapeHTML(place.mapUrl)}" target="_blank" rel="noopener noreferrer">На карте ↗</a>` : '<a class="detail-link" href="#map">На карте ↗</a>';

  return `
    
    <h2>${escapeHTML(place.name)}</h2>
    <p class="detail-address">${escapeHTML(place.address)}</p>
    <div class="detail-facts">
      <div class="detail-fact"><small>Свет</small><b>${escapeHTML(place.lightText)}</b></div>
      <div class="detail-fact"><small>Шум</small><b>${escapeHTML(place.noiseText)}</b></div>
      <div class="detail-fact"><small>Люди</small><b>${escapeHTML(place.crowdText)}</b></div>
      <div class="detail-fact"><small>Посетители</small><b>${escapeHTML(place.people)}</b></div>
      <div class="detail-fact"><small>Розетки</small><b>${escapeHTML(place.outlets)}</b></div>
      ${place.availability && place.availability !== "—" ? `<div class="detail-fact"><small>Работа</small><b>${escapeHTML(place.availability)}</b></div>` : ""}
    </div>
    ${mapLink}
  `;
}

function renderCatalog(type) {
  const isCafe = type === "cafe";
  const prefix = isCafe ? "cafe" : "work";
  const grid = $(isCafe ? "cafeGrid" : "workGrid");
  const count = $(isCafe ? "cafeCount" : "workCount");
  const detail = $(isCafe ? "cafeDetail" : "workDetail");
  const data = isCafe ? cafes : workspaces;
  let selected = isCafe ? selectedCafe : selectedWorkspace;
  const filtered = data.filter((place) => filterMatches(place, prefix));

  count.textContent = isCafe
    ? `${filtered.length} кафе`
    : `${filtered.length} пространств`;

  if (!filtered.some((place) => place.id === selected)) {
    selected = filtered[0]?.id || null;
    if (isCafe) selectedCafe = selected;
    else selectedWorkspace = selected;
  }

  grid.innerHTML = filtered.length
    ? filtered.map((place) => cardMarkup(place, place.id === selected)).join("")
    : '<div class="empty-state">Подходящих мест не найдено. Попробуй изменить фильтры.</div>';

  const selectedPlace = filtered.find((place) => place.id === selected);
  detail.innerHTML = detailMarkup(selectedPlace, type);
}

function renderMapSelection(id) {
  const place = workspaces.find((item) => item.id === id);
  if (!place) return;

  selectedMapPlace = id;
  document.querySelectorAll("[data-map-item]").forEach((element) => {
    const active = element.dataset.mapItem === id;
    element.classList.toggle("is-selected", active);
    if (element.matches("button")) element.setAttribute("aria-pressed", String(active));
  });

  $("mapSelected").innerHTML = `
    <h3>${escapeHTML(place.name)}</h3>
    <p>${escapeHTML(place.address)}</p>
    <p>${escapeHTML(place.description)}</p>
    ${place.availability && place.availability !== "—" ? `<p><b>${escapeHTML(place.availability)}</b></p>` : ""}
    <div class="fact-row">
      ${factMarkup("Свет", place.lightText, "light")}
      ${factMarkup("Шум", place.noiseText, "noise")}
      ${factMarkup("Люди", place.crowdText, "crowd")}
    </div>
  `;
}

function setPage() {
  const requested = window.location.hash.replace("#", "") || "main";
  const page = pageNames.includes(requested) ? requested : "main";

  document.querySelectorAll(".page").forEach((section) => {
    const active = section.dataset.page === page;
    section.classList.toggle("is-active", active);
    section.setAttribute("aria-hidden", String(!active));
  });

  document.querySelectorAll("[data-nav]").forEach((link) => {
    const active = link.dataset.nav === page;
    link.classList.toggle("is-active", active);
    if (active) link.setAttribute("aria-current", "page");
    else link.removeAttribute("aria-current");
  });

  if (page === "cafes") renderCatalog("cafe");
  if (page === "coworkings") renderCatalog("work");
  if (page === "map") renderMapSelection(selectedMapPlace);
  if (page === "chat") renderMessages();
}

const demoMessages = [
  { author: "Аня", text: "Кто-нибудь хочет вместе позаниматься матанализом после пар?", time: "12:14", demo: true },
  { author: "Илья", text: "Я бы присоединился. Можно найти тихое место в корпусе 7.", time: "12:18", demo: true },
  { author: "Миша", text: "А есть желающие сыграть в UNO на большой перемене?", time: "12:26", demo: true }
];

const chatStorageKey = "leti-local-chat-v1";

function readMessages() {
  try {
    const saved = localStorage.getItem(chatStorageKey);
    if (saved) {
      const parsed = JSON.parse(saved);
      if (Array.isArray(parsed)) return parsed;
    }
  } catch (error) {
    console.warn("Не удалось прочитать локальные сообщения:", error);
  }
  return demoMessages.slice();
}

let messages = readMessages();

function saveMessages() {
  try {
    localStorage.setItem(chatStorageKey, JSON.stringify(messages.slice(-100)));
  } catch (error) {
    console.warn("Не удалось сохранить сообщения в этом браузере:", error);
  }
}

function renderMessages() {
  const list = $("messageList");
  if (!list) return;

  list.innerHTML = messages.map((message) => `
    <article class="message ${message.own ? "is-own" : ""}">
      <span class="message-author">
        ${escapeHTML(message.author)}
        ${message.demo ? '' : ""}
        ${message.own ? '' : ""}
      </span>
      <p class="message-text">${escapeHTML(message.text)}</p>
      <span class="message-time">${escapeHTML(message.time)}</span>
    </article>
  `).join("");

  list.scrollTop = list.scrollHeight;
}

function sendMessage(text) {
  const value = text.trim();
  if (!value) return;

  messages.push({
    author: "Вы",
    text: value,
    time: new Date().toLocaleTimeString("ru-RU", { hour: "2-digit", minute: "2-digit" }),
    own: true,
    demo: false
  });

  messages = messages.slice(-100);
  saveMessages();
  renderMessages();
}

function setupFilters() {
  ["cafe", "work"].forEach((prefix) => {
    ["Light", "Noise", "Crowd"].forEach((part) => {
      const select = $(prefix + part);
      select.addEventListener("change", () => renderCatalog(prefix === "cafe" ? "cafe" : "work"));
    });
  });

  $("resetCafeFilters").addEventListener("click", () => {
    ["cafeLight", "cafeNoise", "cafeCrowd"].forEach((id) => { $(id).value = "all"; });
    renderCatalog("cafe");
  });

  $("resetWorkFilters").addEventListener("click", () => {
    ["workLight", "workNoise", "workCrowd"].forEach((id) => { $(id).value = "all"; });
    renderCatalog("work");
  });
}

function setupInteractions() {
  document.addEventListener("click", (event) => {
    const card = event.target.closest("[data-place-card]");
    if (card) {
      const id = card.dataset.placeCard;
      if (cafes.some((place) => place.id === id)) {
        selectedCafe = id;
        renderCatalog("cafe");
      } else {
        selectedWorkspace = id;
        renderCatalog("work");
      }
      return;
    }

    const mapItem = event.target.closest("[data-map-item]");
    if (mapItem) {
      renderMapSelection(mapItem.dataset.mapItem);
      return;
    }

    const suggestion = event.target.closest("[data-suggestion]");
    if (suggestion) {
      $("chatInput").value = suggestion.dataset.suggestion;
      $("chatInput").focus();
    }
  });

  document.addEventListener("keydown", (event) => {
    if ((event.key === "Enter" || event.key === " ") && event.target.matches(".map-point")) {
      event.preventDefault();
      renderMapSelection(event.target.dataset.mapItem);
    }
  });

  $("chatForm").addEventListener("submit", (event) => {
    event.preventDefault();
    const input = $("chatInput");
    sendMessage(input.value);
    input.value = "";
    input.focus();
  });
}

function startApp() {
  setupFilters();
  setupInteractions();
  renderCatalog("cafe");
  renderCatalog("work");
  renderMapSelection(selectedMapPlace);
  renderMessages();
  setPage();
  window.addEventListener("hashchange", setPage);
}

document.addEventListener("DOMContentLoaded", startApp);
