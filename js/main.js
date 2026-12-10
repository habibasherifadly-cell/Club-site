// 1. Mobile menu: show/hide the list when the button is clicked
const btn = document.getElementById("menuBtn");
btn.addEventListener("click", () => document.getElementById("menu").classList.toggle("open"));

// 2. Find which page we are on (set in <body data-page="...">)
const page = document.body.dataset.page;

// 3. Helper: put HTML text inside an element
const put = (id, html) => { const el = document.getElementById(id); if (el) el.innerHTML = html; };

// 4. Build HTML cards from data
const eventCard = e => `<div class="card"><h3>${e.title}</h3><p>📅 ${e.date}</p><p>📍 ${e.place}</p>
  <a class="btn" href="event-details.html?id=${e.id}">Details</a></div>`;
const newsCard = n => `<div class="card"><h3>${n.title}</h3><small>${n.date}</small><p>${n.text}</p></div>`;

if (page === "home") {
  put("latestNews", news.map(newsCard).join(""));
  put("homeEvents", events.slice(0, 2).map(eventCard).join(""));
}
if (page === "news") put("newsList", news.map(newsCard).join(""));
if (page === "members") {
  put("memberList", members.map(m => `<div class="card"><div class="avatar">${m.name[0]}</div>
    <h3>${m.name}</h3><p>${m.role}</p></div>`).join(""));
}
if (page === "events") {
  const show = text => put("eventList", events
    .filter(e => e.title.toLowerCase().includes(text.toLowerCase()))
    .map(eventCard).join("") || "<p>No events found.</p>");
  show("");
  document.getElementById("search").addEventListener("input", ev => show(ev.target.value));
}
if (page === "details") {
  const id = Number(new URLSearchParams(location.search).get("id")) || 1;
  const e = events.find(x => x.id === id);
  put("detail", e ? `<div class="card"><h3>${e.title}</h3><p>📅 ${e.date}</p><p>📍 ${e.place}</p><p>${e.desc}</p>
    <a class="btn" href="register.html?id=${e.id}">Register now</a></div>` : "<p>Event not found.</p>");
}
if (page === "register") {
  const sel = document.getElementById("event");
  sel.innerHTML = events.map(e => `<option value="${e.id}">${e.title}</option>`).join("");
  sel.value = new URLSearchParams(location.search).get("id") || 1;
}

// 5. Form validation + success message (register and contact pages)
const form = document.querySelector("form");
if (form) {
  form.addEventListener("submit", ev => {
    ev.preventDefault();                       // stop the page from reloading
    let ok = true;
    form.querySelectorAll("[required]").forEach(f => {
      const msg = f.parentElement.querySelector(".error");
      let bad = !f.value.trim();
      if (f.type === "email" && !/^\S+@\S+\.\S+$/.test(f.value)) bad = true;
      msg.textContent = bad ? "This field is required / invalid." : "";
      if (bad) ok = false;
    });
    if (ok) { document.getElementById("ok").style.display = "block"; form.reset(); }
  });
}
