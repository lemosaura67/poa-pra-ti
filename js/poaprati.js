const events = [
  {
    id: 1,
    title: "Porto Alegre Encantada",
    cat: "Shows",
    date: "Dia 3 a 23 de Dezembro",
    place: "Parque Harmonia ",
    price: 30,
    desc: "Programação especial de Natal, com cenarios natalinos,feiras e diversas atrações para moradores e visitantes.",
    x: 48,
    y: 46,
    featured: true
  },
  {
    id: 2,
    title: "Feira Cultural",
    cat: "Cultura",
    date: "Data a confirmar",
    place: "Praça da Alfândega",
    price: 0,
    desc: "Conheça trabalhos artísticos, cultura e atrações locais.",
    x: 58,
    y: 55,
    featured: true
  },
  {
    id: 3,
    title: "Cinema ao Ar Livre",
    cat: "Lazer",
    date: "Data a confirmar",
    place: "Parque Marinha do Brasil",
    price: 0,
    desc: "Uma sessão de cinema em um ambiente ao ar livre.",
    x: 77,
    y: 72,
    featured: true
  },
  {
    id: 4,
    title: "Festival de Cultura Pop",
    cat: "Cultura",
    date: "Data a confirmar",
    place: "Centro Histórico",
    price: 25,
    desc: "Um encontro de arte, criatividade e cultura pop.",
    x: 40,
    y: 57
  },
  {
    id: 5,
    title: "Corrida de Rua",
    cat: "Esportes",
    date: "Data a confirmar",
    place: "Orla do Guaíba",
    price: 35,
    desc: "Uma atividade esportiva para movimentar o dia.",
    x: 83,
    y: 40
  },
  {
    id: 6,
    title: "Oficina de Fotografia",
    cat: "Cursos",
    date: "Data a confirmar",
    place: "Usina do Gasômetro",
    price: 0,
    desc: "Aprenda conceitos básicos de fotografia.",
    x: 68,
    y: 64
  },
  {
    id: 7,
    title: "Piquenique no Parcão",
    cat: "Lazer",
    date: "Data a confirmar",
    place: "Parque Moinhos de Vento",
    price: 0,
    desc: "Uma opção tranquila para aproveitar o parque.",
    x: 25,
    y: 28
  },
  {
    id: 8,
    title: "Festival Esportivo",
    cat: "Esportes",
    date: "Data a confirmar",
    place: "Parque da Redenção",
    price: 0,
    desc: "Atividades esportivas e momentos de diversão.",
    x: 35,
    y: 38
  },
  {
    id: 9,
    title: "Encontro de Música",
    cat: "Shows",
    date: "Data a confirmar",
    place: "Centro Histórico",
    price: 50,
    desc: "Um encontro para conhecer diferentes estilos musicais.",
    x: 52,
    y: 48
  }
];

let current = null;
let activeCategory = "Todos";

const $ = selector => document.querySelector(selector);

function price(value) {
  return value === 0
    ? "Gratuito"
    : value.toLocaleString("pt-BR", {
        style: "currency",
        currency: "BRL"
      });
}

function imageFor(event) {
  const images = {
    Shows: "photo-1501386761578-eac5c94b800a",
    Esportes: "photo-1461896836934-ffe607ba8211",
    Cultura: "photo-1513364776144-60967b0f800f",
    Lazer: "photo-1470252649378-9c29740c9fa8",
    Cursos: "photo-1524178232363-1fb2b075b655"
  };

  const image = images[event.cat] || images.Lazer;

  return `https://images.unsplash.com/${image}?auto=format&fit=crop&w=900&q=80`;
}

function card(event) {
  return `
    <article class="event-card">
      <div
        class="event-image"
        style="background-image: url('${imageFor(event)}')"
      >
        <span class="event-badge">${event.cat}</span>
      </div>

      <div class="event-content">
        <h3>${event.title}</h3>

        <p>📅 ${event.date}</p>
        <p>📍 ${event.place}</p>

        <div class="event-bottom">
          <strong>${price(event.price)}</strong>

          <button onclick="openEvent(${event.id})">
            Ver detalhes →
          </button>
        </div>
      </div>
    </article>
  `;
}

function renderFeatured() {
  const featured = events.filter(event => event.featured);

  $("#featuredGrid").innerHTML = featured.map(card).join("");
}

function filtered() {
  const search = $("#search").value.toLowerCase();
  const category = $("#categoryFilter").value;
  const priceType = $("#priceFilter").value;
  const sort = $("#sortFilter").value;

  let result = events.filter(event => {
    const matchesSearch =
      event.title.toLowerCase().includes(search) ||
      event.place.toLowerCase().includes(search) ||
      event.cat.toLowerCase().includes(search);

    const matchesCategory =
      category === "Todos" || event.cat === category;

    const matchesPrice =
      priceType === "Todos" ||
      (priceType === "Gratis" && event.price === 0) ||
      (priceType === "Pago" && event.price > 0);

    const matchesHomeCategory =
      activeCategory === "Todos" ||
      (activeCategory === "Gratuitos"
        ? event.price === 0
        : event.cat === activeCategory);

    return matchesSearch &&
      matchesCategory &&
      matchesPrice &&
      matchesHomeCategory;
  });

  if (sort === "cheap") {
    result.sort((a, b) => a.price - b.price);
  }

  if (sort === "expensive") {
    result.sort((a, b) => b.price - a.price);
  }

  return result;
}

function renderAll() {
  const result = filtered();

  $("#allEventsGrid").innerHTML = result.length
    ? result.map(card).join("")
    : `<div class="empty">😕 Nenhum evento encontrado.</div>`;

  $("#resultCount").textContent =
    `${result.length} evento(s) encontrado(s)`;
}

function page(name) {
  document.querySelectorAll(".page").forEach(section => {
    section.classList.remove("active");
  });

  const target = document.getElementById(name);

  if (target) {
    target.classList.add("active");
  }

  document.querySelectorAll(".nav-link").forEach(button => {
    button.classList.toggle(
      "active",
      button.dataset.page === name
    );
  });

  window.scrollTo({ top: 0, behavior: "smooth" });

  if (name === "eventos") {
    renderAll();
  }

  if (name === "mapa") {
    mapPins();
  }
}

function filterCategory(category) {
  activeCategory = category;

  $("#search").value = "";
  $("#categoryFilter").value =
    ["Shows", "Esportes", "Cultura", "Lazer", "Cursos"].includes(category)
      ? category
      : "Todos";

  $("#priceFilter").value =
    category === "Gratuitos" ? "Gratis" : "Todos";

  page("eventos");
  renderAll();
}

function openEvent(id) {
  current = events.find(event => event.id === id);

  if (!current) return;

  $("#mcat").textContent = current.cat;
  $("#mtitle").textContent = current.title;
  $("#mdate").textContent = "📅 " + current.date;
  $("#mplace").textContent = "📍 " + current.place;
  $("#mdesc").textContent = current.desc;
  $("#mprice").textContent = price(current.price);

  $(".modalPic").style.backgroundImage =
    `url('${imageFor(current)}')`;

  $("#modal").hidden = false;
}

function closeModal() {
  $("#modal").hidden = true;
}

function showToast(message) {
  const toast = $("#toast");

  toast.textContent = message;
  toast.classList.add("show");

  setTimeout(() => {
    toast.classList.remove("show");
  }, 2500);
}

function getAgenda() {
  try {
    return JSON.parse(localStorage.getItem("poaAgenda")) || [];
  } catch {
    return [];
  }
}

function addAgenda() {
  if (!current) return;

  const agenda = getAgenda();

  if (agenda.includes(current.id)) {
    showToast("Este evento já está na sua agenda!");
    return;
  }

  agenda.push(current.id);

  localStorage.setItem("poaAgenda", JSON.stringify(agenda));

  showToast("Evento adicionado à sua agenda! ⭐");
}

function mapPins() {
  const pins = $("#mapPins");
  const list = $("#mapList");

  pins.innerHTML = events.map(event => `
    <button
      class="map-pin"
      style="left:${event.x}%; top:${event.y}%"
      onclick="openEvent(${event.id})"
      title="${event.place}"
    >
      <span>•</span>
    </button>
  `).join("");

  list.innerHTML = events.map(event => `
    <div class="map-place" onclick="openEvent(${event.id})">
      📍 ${event.place}
    </div>
  `).join("");
}

// Navegação
document.querySelectorAll(".nav-link").forEach(button => {
  button.addEventListener("click", () => {
    page(button.dataset.page);
  });
});

// Filtros
$("#search").addEventListener("input", renderAll);
$("#categoryFilter").addEventListener("change", () => {
  activeCategory = "Todos";
  renderAll();
});
$("#priceFilter").addEventListener("change", renderAll);
$("#sortFilter").addEventListener("change", renderAll);

// Modal
$("#close").addEventListener("click", closeModal);

$("#modal").addEventListener("click", event => {
  if (event.target === $("#modal")) {
    closeModal();
  }
});

// Agenda
$("#agenda").addEventListener("click", addAgenda);

// Inicialização
renderFeatured();
renderAll();
mapPins();
