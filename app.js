var apps = [
  {id:"asphalt-nitro", name:"Asphalt Nitro", category:"Carreras", type:"games", icon:"A", color:"#cc4b32", rating:5, price:"Gratis", version:"1.2.0", size:"1.3 MB", description:"Corre en carreras de alta velocidad con Asphalt Nitro para BlackBerry."},
  {id:"filescout", name:"FileScout", category:"Productividad", type:"apps", icon:"F", color:"#557b46", rating:4, price:"Gratis", version:"0.1", size:"602 KB", description:"Explora y administra archivos en tu BlackBerry con este gestor de archivos."},
  {id:"nova", name:"N.O.V.A.", category:"Acción", type:"games", icon:"N", color:"#59677f", rating:5, price:"Gratis", version:"2.1.7", size:"4.0 MB", description:"Lucha por la supervivencia de la humanidad frente a una amenaza alienígena."},
  {id:"youtube-player", name:"Player for YouTube", category:"Video", type:"apps", icon:"Y", color:"#bd342e", rating:4, price:"Gratis", version:"1.3.8", size:"224 KB", description:"Busca y reproduce videos de YouTube desde una interfaz diseñada para BlackBerry."},
  {id:"spider-man", name:"Spider-Man: Ultimate Power", category:"Acción", type:"games", icon:"S", color:"#b93432", rating:4, price:"Gratis", version:"1.0", size:"3.9 MB", description:"Juego de acción de Spider-Man para BlackBerry."},
  {id:"tetris", name:"Tetris", category:"Rompecabezas", type:"games", icon:"T", color:"#664d91", rating:5, price:"Gratis", version:"4.32.91", size:"404 KB", description:"Acomoda las piezas que caen y completa líneas en esta versión de Tetris para Bold 90x."},
  {id:"tower-bloxx", name:"Tower Bloxx", category:"Arcade", type:"games", icon:"TB", color:"#498477", rating:4, price:"Gratis", version:"1.7.19", size:"249 KB", description:"Construye una torre colocando cada piso con precisión en este juego arcade."},
  {id:"bbm", name:"BlackBerry Messenger", category:"Social", type:"apps", icon:"BB", color:"#315e8a", rating:5, price:"Gratis", description:"Mantente en contacto con tus amigos con mensajes instantáneos, estados y conversaciones de grupo. Una experiencia clásica de mensajería BlackBerry."},
  {id:"facebook", name:"Facebook", category:"Social", type:"apps", icon:"f", color:"#3b5998", rating:4, price:"Gratis", version:"3.3.0.11", size:"2.5 MB", description:"Comparte actualizaciones, fotos y noticias con tus amigos. Consulta tu sección de noticias y mantente al día desde tu BlackBerry."},
  {id:"twitter", name:"Twitter", category:"Social", type:"apps", icon:"t", color:"#39a9df", rating:4, price:"Gratis", version:"4.0.0.17", size:"2.1 MB", description:"Sigue las conversaciones que te interesan, publica mensajes y descubre qué está pasando en el mundo."},
  {id:"weather", name:"Weather Now", category:"Clima", type:"apps", icon:"☀", color:"#e4a626", rating:4, price:"Gratis", description:"Consulta el tiempo actual y el pronóstico de los próximos días con una vista sencilla para tu teléfono."},
  {id:"maps", name:"City Maps", category:"Mapas y navegación", type:"apps", icon:"M", color:"#579454", rating:4, price:"Gratis", description:"Explora mapas de la ciudad y encuentra lugares cercanos. Requiere conexión de datos para actualizar la información."},
  {id:"notes", name:"Quick Notes", category:"Productividad", type:"apps", icon:"N", color:"#b88734", rating:4, price:"Gratis", description:"Guarda recordatorios y notas rápidas en una lista simple, lista para consultar cuando la necesites."},
  {id:"brick", name:"Brick Breaker", category:"Arcade", type:"games", icon:"◆", color:"#9b4b42", rating:5, price:"Gratis", description:"Un clásico juego arcade: controla la plataforma, rebota la pelota y rompe todos los bloques."},
  {id:"sudoku", name:"Sudoku", category:"Rompecabezas", type:"games", icon:"9", color:"#665f98", rating:4, price:"Gratis", description:"Resuelve tableros de Sudoku con varios niveles de dificultad, pensado para partidas rápidas."},
  {id:"solitaire", name:"Klondike Solitaire", category:"Cartas", type:"games", icon:"A", color:"#3b806e", rating:4, price:"Gratis", description:"Disfruta del solitario clásico con controles sencillos y una partida siempre a mano."},
  {id:"racing", name:"Street Racer", category:"Carreras", type:"games", icon:"★", color:"#c35a34", rating:3, price:"Gratis", description:"Compite en carreras rápidas y trata de llegar primero a la meta."},
  {id:"tetris-blockout", name:"Tetris Blockout", category:"Rompecabezas", type:"games", icon:"TB", color:"#4e6394", rating:4, price:"Gratis", version:"1.0", size:"326 KB", description:"Una variante de Tetris para BlackBerry Bold 90x. Organiza los bloques y completa líneas."},
  {id:"asphalt-4", name:"Asphalt 4", category:"Carreras", type:"games", icon:"A4", color:"#b84b36", rating:4, price:"Gratis", version:"1.0.0", size:"809 KB", description:"Corre por las calles en Asphalt 4, una entrega de la serie de carreras de Gameloft."},
  {id:"asphalt-6", name:"Asphalt 6", category:"Carreras", type:"games", icon:"A6", color:"#353d52", rating:4, price:"Gratis", version:"1.0.0", size:"3.1 MB", description:"Compite en carreras de alta velocidad en Asphalt 6 para BlackBerry."},
  {id:"bombsweeper", name:"BombSweeper", category:"Rompecabezas", type:"games", icon:"B", color:"#6d7780", rating:3, price:"Gratis", version:"1.0.0", size:"20 KB", description:"Encuentra las casillas seguras y evita las bombas en este clásico juego de lógica."},
  {id:"pac-man", name:"Pac-Man", category:"Arcade", type:"games", icon:"P", color:"#d0a926", rating:5, price:"Gratis", version:"1.0.0", size:"945 KB", description:"Guía a Pac-Man por el laberinto, recoge los puntos y evita a los fantasmas."},
  {id:"sims-3-world-adventures", name:"The Sims 3 World Adventures", category:"Simulación", type:"games", icon:"S", color:"#59824a", rating:4, price:"Gratis", version:"1.0.0", size:"1.2 MB", description:"Acompaña a tus Sims en nuevas aventuras y explora destinos diferentes."}
];

var currentSection = "featured";
var currentQuery = "";
var selectedApp = null;
var installedApps = {};

function getElement(id) {
  return document.getElementById(id);
}

function cleanText(text) {
  return String(text).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
}

function getVisibleApps() {
  var results = [];
  var query = currentQuery.toLowerCase();
  var i;
  var app;
  for (i = 0; i < apps.length; i++) {
    app = apps[i];
    if (currentSection === "apps" && app.type !== "apps") continue;
    if (currentSection === "games" && app.type !== "games") continue;
    if (currentSection === "mine" && !installedApps[app.id]) continue;
    if (currentSection === "featured" && i > 5) continue;
    if (query && app.name.toLowerCase().indexOf(query) === -1 && app.category.toLowerCase().indexOf(query) === -1) continue;
    results.push(app);
  }
  return results;
}

function drawApps() {
  var list = getElement("appList");
  var items = getVisibleApps();
  var html = "";
  var i;
  var app;
  var title = "Aplicaciones destacadas";
  if (currentSection === "apps") title = "Aplicaciones";
  if (currentSection === "games") title = "Juegos";
  if (currentSection === "mine") title = "Mis aplicaciones";
  if (currentQuery) title = "Resultados de búsqueda";
  getElement("sectionTitle").innerHTML = title;
  getElement("resultCount").innerHTML = items.length + (items.length === 1 ? " elemento" : " elementos");
  getElement("emptyMessage").style.display = items.length ? "none" : "block";
  for (i = 0; i < items.length; i++) {
    app = items[i];
    html += '<div class="app-card" onclick="openDetails(\'' + app.id + '\')">';
    html += '<div class="app-icon" style="background:' + app.color + '">' + cleanText(app.icon) + '</div>';
    html += '<div class="app-copy"><span class="app-title">' + cleanText(app.name) + '</span>';
    html += '<span class="app-category">' + cleanText(app.category) + '</span>';
    html += '<span class="rating">' + ratingStars(app.rating) + '</span>';
    html += '<span class="app-price">' + (installedApps[app.id] ? "Instalada" : app.price) + '</span></div></div>';
  }
  list.innerHTML = html;
}

function ratingStars(rating) {
  var stars = "";
  var i;
  for (i = 0; i < 5; i++) stars += i < rating ? "★" : "☆";
  return stars;
}

function setSelectedTab(tab) {
  var tabs = ["featured", "apps", "games", "mine"];
  var i;
  for (i = 0; i < tabs.length; i++) {
    getElement("tab-" + tabs[i]).className = tabs[i] === tab ? "selected" : "";
  }
}

function showSection(section) {
  currentSection = section;
  currentQuery = "";
  getElement("searchBox").value = "";
  setSelectedTab(section);
  getElement("promo").style.display = section === "featured" ? "block" : "none";
  getElement("homeView").style.display = "block";
  getElement("detailView").style.display = "none";
  drawApps();
}

function searchApps() {
  currentQuery = getElement("searchBox").value.replace(/^\s+|\s+$/g, "");
  currentSection = "featured";
  setSelectedTab("featured");
  getElement("promo").style.display = "none";
  drawApps();
}

function openDetails(id) {
  var i;
  for (i = 0; i < apps.length; i++) {
    if (apps[i].id === id) {
      selectedApp = apps[i];
      break;
    }
  }
  if (!selectedApp) return;
  getElement("homeView").style.display = "none";
  getElement("detailView").style.display = "block";
  renderDetails();
  window.scrollTo(0, 0);
}

function renderDetails() {
  var app = selectedApp;
  var buttonText = installedApps[app.id] ? "Abrir aplicación" : "Instalar";
  var buttonClass = installedApps[app.id] ? "install installed" : "install";
  var html = '<div class="detail-top"><div class="app-icon" style="background:' + app.color + '">' + cleanText(app.icon) + '</div>';
  html += '<h1 class="detail-title">' + cleanText(app.name) + '</h1>';
  html += '<div class="detail-meta">' + cleanText(app.category) + '<br><span class="rating">' + ratingStars(app.rating) + '</span> &nbsp; ' + app.price + '</div></div>';
  html += '<a class="' + buttonClass + '" href="#" onclick="installApp(); return false;">' + buttonText + '</a>';
  html += '<h2>Descripción</h2><div class="description">' + cleanText(app.description) + '</div>';
  html += '<h2>Información</h2><div class="detail-meta">Versión: ' + (app.version || "1.0") + '<br>Compatible con BlackBerry OS<br>Tamaño: ' + (app.size || "1.2 MB") + '</div>';
  getElement("detailContent").innerHTML = html;
}

function installApp() {
  if (!selectedApp) return;
  if (installedApps[selectedApp.id]) {
    showNotice(selectedApp.name + " está lista para abrirse. (Demostración)");
    return;
  }
  installedApps[selectedApp.id] = true;
  renderDetails();
  showNotice(selectedApp.name + " se añadió a Mis apps. Esta es una demostración; no se descargó ningún archivo.");
}

function closeDetails() {
  getElement("detailView").style.display = "none";
  getElement("homeView").style.display = "block";
  getElement("notice").style.display = "none";
  drawApps();
}

function showNotice(message) {
  var notice = getElement("notice");
  notice.innerHTML = cleanText(message);
  notice.style.display = "block";
}

drawApps();
