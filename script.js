const list = document.getElementById("list");

const backup = [
  {
    title: "Food Expiry Management",
    description: "An application for keeping track of food items and their expiry dates.",
  },
  {
    title: "SmartEdu",
    description: "A centralized learning management system.",
  },
  {
    title: "Social Marketplace",
    description: "An eco-friendly products platform for discovering and buying from sellers.",
  },
];

// Save my 3 generated project images 
const images = ["work-1.jpeg", "work-2.jpeg", "work-3.jpeg"];

function show(projects) {
  list.textContent = "";
  projects.forEach((p, i) => {
    const card = document.createElement("article");
    card.className = "work-card";

    const img = document.createElement("img");
    img.src = p.image || images[i] || images[0];
    img.alt = p.title;
    img.onerror = () => {
      img.onerror = null;
      img.src = images[i] || images[0];
    };

    const layer = document.createElement("div");
    layer.className = "work-layer";

    const title = document.createElement("h3");
    title.textContent = p.title;

    const text = document.createElement("p");
    text.textContent = p.description;

    layer.append(title, text);
    card.append(img, layer);
    list.append(card);
  });
}

fetch("/api/projects")
  .then((res) => {
    if (!res.ok) throw new Error();
    return res.json();
  })
  .then(show)
  .catch(() => show(backup));

// Mobile menu
const menu = document.getElementById("menu");
document.getElementById("open").onclick = () => menu.classList.add("show");
menu.onclick = (e) => {
  if (e.target !== menu) menu.classList.remove("show");
};

// About tabs
const tabs = document.querySelectorAll(".tabs button");
tabs.forEach((tab) => {
  tab.onclick = () =>
    tabs.forEach((t) => {
      t.classList.toggle("on", t === tab);
      document.getElementById(t.dataset.tab).hidden = t !== tab;
    });
});

// Contact form
const BACKEND_URL = "https://personal-portfolio-s3a0.onrender.com";
const form = document.getElementById("form");
let statusTimer;

form.onsubmit = async (e) => {
  e.preventDefault();
  const status = document.getElementById("status");
  clearTimeout(statusTimer);
  status.textContent = "Sending...";

  try {
    const res = await fetch(`${BACKEND_URL}/api/messages`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(Object.fromEntries(new FormData(form))),
    });

    if (!res.ok) throw new Error();
    form.reset();
    status.textContent = "Message sent successfully.";
  } catch {
    status.textContent = "Could not reach the backend server. Start your server to send message.";
  }

  statusTimer = setTimeout(() => {
    status.textContent = "";
  }, 50000); //5 seconds
};