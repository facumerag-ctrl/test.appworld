var apps = [
  {id:"asphalt-nitro", name:"Asphalt Nitro", category:"Carreras", type:"games", icon:"A", color:"#cc4b32", rating:5, version:"1.2.0", size:"1.3 MB", packageType:"jar", packagePath:"Apps/Asphalt Nitro/ASGM_BB_06_EN_IGP_EU_120.jar", description:"Descarga el archivo JAR real alojado en GitHub. El JAD del repositorio apunta a un servidor externo, así que aquí se ofrece el JAR directamente."},
  {id:"filescout", name:"FileScout", category:"Productividad", type:"apps", icon:"F", color:"#557b46", rating:4, version:"0.1", size:"", packageType:"broken", packageFolder:"Apps/FileScout", description:"El repositorio contiene archivos COD, pero su JAD apunta a nombres y tamaños que no coinciden con esos archivos. Revisa el paquete en GitHub; no se inicia una instalación que probablemente fallaría."},
  {id:"nova", name:"N.O.V.A.", category:"Acción", type:"games", icon:"N", color:"#59677f", rating:5, version:"2.1.7", size:"2.0 MB", packageType:"jad", packagePath:"Apps/N.O.V.A. Bold9700&9780/n97.jad", description:"Descarga el instalador JAD y los módulos COD de N.O.V.A. para BlackBerry Bold 9700/9780 desde GitHub."},
  {id:"youtube-player", name:"Player for YouTube", category:"Video", type:"apps", icon:"Y", color:"#bd342e", rating:4, version:"1.3.8", size:"224 KB", packageType:"jad", packagePath:"Apps/PlayerForYoutube/PlayerForYouTube.jad", description:"Instala el paquete JAD/COD alojado en GitHub."},
  {id:"spider-man", name:"Spider-Man: Ultimate Power", category:"Acción", type:"games", icon:"S", color:"#b93432", rating:4, version:"1.0", size:"3.9 MB", packageType:"jad", packagePath:"Apps/Spider Man Ultimate Power/spider.jad", description:"Instala el paquete JAD/COD alojado en GitHub."},
  {id:"tetris", name:"Tetris", category:"Rompecabezas", type:"games", icon:"T", color:"#664d91", rating:5, version:"4.32.91", size:"404 KB", packageType:"jad", packagePath:"Apps/Tetris (Bold90x)/Tetris.jad", description:"Instala el paquete JAD/COD de Tetris para Bold 90x alojado en GitHub."},
  {id:"tower-bloxx", name:"Tower Bloxx", category:"Arcade", type:"games", icon:"TB", color:"#498477", rating:4, version:"1.7.19", size:"249 KB", packageType:"jad", packagePath:"Apps/Tower Bloxx/Tower Bloxx(TM).jad", description:"Instala el paquete JAD/COD alojado en GitHub."},
  {id:"facebook", name:"Facebook", category:"Social", type:"apps", icon:"f", color:"#3b5998", rating:4, version:"3.3.0.11", size:"2.5 MB", packageType:"jad", packagePath:"Apps/Facebook/Facebook.jad", description:"Instala Facebook y sus módulos COD indicados por el JAD del repositorio."},
  {id:"twitter", name:"Twitter", category:"Social", type:"apps", icon:"t", color:"#39a9df", rating:4, version:"4.0.0.17", size:"2.1 MB", packageType:"jad", packagePath:"Apps/Twitter/Twitter.jad", description:"Instala Twitter y sus módulos COD indicados por el JAD del repositorio."},
  {id:"tetris-blockout", name:"Tetris Blockout", category:"Rompecabezas", type:"games", icon:"TB", color:"#4e6394", rating:4, version:"1.0", size:"326 KB", packageType:"jad", packagePath:"Apps/Tetris Blockout (Bold90x)/TetrisBlockout.jad", description:"Instala el paquete JAD y sus módulos COD de Tetris Blockout para Bold 90x."},
  {id:"asphalt-4", name:"Asphalt 4", category:"Carreras", type:"games", icon:"A4", color:"#b84b36", rating:4, version:"1.0.0", size:"809 KB", packageType:"jad", packagePath:"Apps/Asphalt 4/Asphalt4_Bb_Bold.jad", description:"Instala el paquete JAD/COD alojado en GitHub."},
  {id:"asphalt-6", name:"Asphalt 6", category:"Carreras", type:"games", icon:"A6", color:"#353d52", rating:4, version:"1.0.0", size:"3.1 MB", packageType:"jad", packagePath:"Apps/Asphalt 6/Asphalt 6.jad", description:"Instala el paquete JAD/COD alojado en GitHub."},
  {id:"bombsweeper", name:"BombSweeper", category:"Rompecabezas", type:"games", icon:"B", color:"#6d7780", rating:3, version:"1.0.0", size:"20 KB", packageType:"jad", packagePath:"Apps/BombSweeper/BombSweeper.jad", description:"Instala el paquete JAD/COD alojado en GitHub."},
  {id:"pac-man", name:"Pac-Man", category:"Arcade", type:"games", icon:"P", color:"#d0a926", rating:5, version:"1.0.0", size:"945 KB", packageType:"jad", packagePath:"Apps/PacMan/EAPACMAN.jad", description:"Instala el paquete JAD/COD alojado en GitHub."},
  {id:"sims-3-world-adventures", name:"The Sims 3 World Adventures", category:"Simulación", type:"games", icon:"S", color:"#59824a", rating:4, version:"1.0.0", size:"1.2 MB", packageType:"jad", packagePath:"Apps/TheSims3/TheSims3WorldAdventures.jad", description:"Instala el paquete JAD/COD alojado en GitHub."}
];

var githubCdnBase = "https://cdn.jsdelivr.net/gh/facumerag-ctrl/test.appworld@main/";
var githubRawBase = "https://raw.githubusercontent.com/facumerag-ctrl/test.appworld/main/";
var githubTreeBase = "https://github.com/facumerag-ctrl/test.appworld/tree/main/";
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

function encodeRepoPath(path) {
  var parts = path.split("/");
  var i;
  for (i = 0; i < parts.length; i++) parts[i] = encodeURIComponent(parts[i]);
  return parts.join("/");
}

function getPackageUrl(app) {
  var base = app.packageType === "jad" ? githubCdnBase : githubRawBase;
  return base + encodeRepoPath(app.packagePath);
}

function getPackageFolderUrl(app) {
  return githubTreeBase + encodeRepoPath(app.packageFolder);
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
    html += '<span class="app-price">' + (installedApps[app.id] ? "En Mis apps" : app.packageType === "jad" ? "JAD disponible" : app.packageType === "jar" ? "JAR disponible" : "Revisar paquete") + '</span></div></div>';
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
  var html = '<div class="detail-top"><div class="app-icon" style="background:' + app.color + '">' + cleanText(app.icon) + '</div>';
  html += '<h1 class="detail-title">' + cleanText(app.name) + '</h1>';
  html += '<div class="detail-meta">' + cleanText(app.category) + '<br><span class="rating">' + ratingStars(app.rating) + '</span></div></div>';
  if (app.packageType === "jad") {
    html += '<a class="install" href="' + cleanText(getPackageUrl(app)) + '">Descargar instalador JAD</a>';
    html += '<div class="description">El JAD se entrega con el tipo MIME de instalador BlackBerry; sus archivos se sirven desde el repositorio mediante jsDelivr.</div>';
  } else if (app.packageType === "jar") {
    html += '<a class="install" href="' + cleanText(getPackageUrl(app)) + '">Descargar archivo JAR</a>';
    html += '<div class="description">El JAD del repositorio apunta a un servidor externo; este enlace descarga el JAR de GitHub directamente. La tienda no puede confirmar la instalación.</div>';
  } else {
    html += '<a class="install" href="' + cleanText(getPackageFolderUrl(app)) + '">Revisar archivos en GitHub</a>';
    html += '<div class="description">No hay un instalador válido: el JAD incluido no coincide con los nombres y tamaños de los COD disponibles.</div>';
  }
  html += '<a class="install installed" href="#" onclick="toggleInstalled(); return false;">' + (installedApps[app.id] ? "Quitar de Mis apps" : "Ya la instalé: añadir a Mis apps") + '</a>';
  html += '<div class="description">“Mis apps” es una lista manual: el navegador no puede detectar si la aplicación quedó instalada en el teléfono.</div>';
  html += '<h2>Descripción</h2><div class="description">' + cleanText(app.description) + '</div>';
  html += '<h2>Información</h2><div class="detail-meta">Versión: ' + (app.version || "1.0") + '<br>Formato: ' + (app.packageType === "jad" ? "JAD/COD" : app.packageType === "jar" ? "JAR" : "Paquete incompleto") + (app.size ? '<br>Tamaño aproximado: ' + cleanText(app.size) : '') + '<br>Origen: GitHub</div>';
  getElement("detailContent").innerHTML = html;
}

function toggleInstalled() {
  if (!selectedApp) return;
  if (installedApps[selectedApp.id]) delete installedApps[selectedApp.id];
  else installedApps[selectedApp.id] = true;
  renderDetails();
  drawApps();
}

function closeDetails() {
  getElement("detailView").style.display = "none";
  getElement("homeView").style.display = "block";
  drawApps();
}

drawApps();
