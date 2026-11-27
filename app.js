(function () {
  "use strict";
  var COURSES = window.COURSES, TYPES = window.TYPES, RES = window.RESOURCES, COLS = window.COLLECTIONS;
  var app = document.getElementById("app");
  var byCourse = function (id) { return RES.filter(function (r) { return r.course === id && r.type !== "teacher"; }); };
  var ICONS = {
    game: "M7 6h10a5 5 0 0 1 0 10h-1l-2-2h-4l-2 2H7A5 5 0 0 1 7 6zm0 3v1.5H5.5v1H7V13h1v-1.5h1.5v-1H8V9H7zm8.5.5a1 1 0 1 0 0 2 1 1 0 0 0 0-2zm2 2a1 1 0 1 0 0 2 1 1 0 0 0 0-2z",
    grammar: "M4 4h11l5 5v11H4V4zm10 1.5V10h4.5L14 5.5zM7 13h10v1.5H7V13zm0 3h7v1.5H7V16z",
    vocab: "M4 5a2 2 0 0 1 2-2h12v16H6a2 2 0 0 0-2 2V5zm2 15h12v1H6a.5.5 0 0 1 0-1zM8 7v1.5h7V7H8zm0 3v1.5h5V10H8z",
    skills: "M12 3a8 8 0 0 0-8 8v6a3 3 0 0 0 3 3h2v-8H6v-1a6 6 0 0 1 12 0v1h-3v8h2a3 3 0 0 0 3-3v-6a8 8 0 0 0-8-8z",
    speaking: "M4 5h16v11H9l-5 4V5zm4 4v1.5h8V9H8zm0 3v1.5h5V12H8z",
    project: "M12 2l2.6 6.2 6.4.5-4.9 4.2 1.5 6.5L12 16l-5.6 3.4 1.5-6.5L3 8.7l6.4-.5L12 2z",
    slides: "M3 4h18v12H13v2.5l3 1.5h-8l3-1.5V16H3V4zm6 3.5v5l4.5-2.5L9 7.5z",
    teacher: "M12 3L1 8l11 5 9-4.1V15h2V8L12 3zM6 12.5V16c0 1.7 2.7 3 6 3s6-1.3 6-3v-3.5l-6 2.7-6-2.7z"
  };
  var norm = function (s) { return String(s || "").toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, ""); };
  var esc = function (s) { return String(s).replace(/[&<>"']/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]; }); };
  var courseOf = function (id) { return COURSES.find(function (c) { return c.id === id; }); };

  function card(r, showCourse) {
    var c = courseOf(r.course);
    return '<a class="card" href="' + esc(r.href) + '" target="_blank" rel="noopener">' +
      '<div class="card-top"><span class="type t-' + r.type + '"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="' + ICONS[r.type] + '"/></svg>' + esc(TYPES[r.type]) + '</span>' +
      (r.external ? '<span class="ext" title="Se abre en claude.ai">Claude ↗</span>' : r.pdf ? '<span class="ext">PDF</span>' : '') + '</div>' +
      '<h3>' + esc(r.title) + '</h3><p>' + esc(r.desc || "") + '</p>' +
      '<div class="card-foot"><span>' + esc(showCourse && c ? c.name + " · " + r.unit : r.unit) + '</span><span class="open">Abrir <span aria-hidden="true">→</span></span></div></a>';
  }

  function grouped(list, showCourse) {
    if (!list.length) return '<div class="empty">No hay recursos con ese filtro. Prueba con otro.</div>';
    var units = [];
    list.forEach(function (r) { if (units.indexOf(r.unit) < 0) units.push(r.unit); });
    return units.map(function (u) {
      return '<section class="unit"><h2>' + esc(u) + '</h2><div class="cards">' +
        list.filter(function (r) { return r.unit === u; }).map(function (r) { return card(r, showCourse); }).join("") + '</div></section>';
    }).join("");
  }

  function filterBar(list, active) {
    var types = Object.keys(TYPES).filter(function (t) { return list.some(function (r) { return r.type === t; }); });
    if (types.length < 2) return "";
    return '<div class="filters" role="group" aria-label="Filtrar por tipo">' +
      '<button class="chip" data-t="all" aria-pressed="' + (active === "all") + '">Todo<span class="n">' + list.length + '</span></button>' +
      types.map(function (t) {
        return '<button class="chip" data-t="' + t + '" aria-pressed="' + (active === t) + '">' + esc(TYPES[t]) + '<span class="n">' + list.filter(function (r) { return r.type === t; }).length + '</span></button>';
      }).join("") + '</div>';
  }

  function listPage(opts) {
    var active = "all";
    function draw() {
      var shown = active === "all" ? opts.list : opts.list.filter(function (r) { return r.type === active; });
      app.innerHTML =
        '<section class="course-hero c-' + opts.color + '"><div class="wrap">' +
        '<a class="back" href="#">← Todos los cursos</a>' +
        '<h1>' + esc(opts.title) + '</h1><p>' + esc(opts.blurb) + '</p></div></section>' +
        '<div class="wrap section">' + filterBar(opts.list, active) + grouped(shown, opts.showCourse) + (opts.note || "") + '</div>';
      app.querySelectorAll(".chip").forEach(function (b) { b.onclick = function () { active = b.dataset.t; draw(); }; });
    }
    draw();
  }

  function home() {
    var students = RES.filter(function (r) { return r.type !== "teacher"; });
    var games = students.filter(function (r) { return r.type === "game"; }).length;
    app.innerHTML =
      '<section class="hero"><div class="wrap hero-grid"><div>' +
      '<span class="kicker">English · ESO · Bachillerato · FP</span>' +
      '<h1>Play it. Learn it. <span class="hl">Say it!</span></h1>' +
      '<p class="lede">Todos los juegos, fichas, listenings y proyectos de clase en un solo sitio. Elige tu curso y a jugar.</p>' +
      '<label class="search" for="q"><svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="11" cy="11" r="7"/><path d="m20 20-4-4"/></svg>' +
      '<input id="q" type="search" placeholder="Busca: present perfect, Halloween, jobs…" autocomplete="off" aria-label="Buscar recursos"></label>' +
      '<div class="stats"><span><b>' + students.length + '</b>recursos</span><span><b>' + games + '</b>juegos</span><span><b>' + (COURSES.length - 1) + '</b>cursos</span></div>' +
      '</div><div class="stickers" aria-hidden="true">' +
      '<div class="sticker s1">Hello!<small>LEVEL UP</small></div><div class="sticker s2">Have you ever…?</div>' +
      '<div class="sticker s3">There is / There are</div><div class="sticker s4">A+</div></div></div></section>' +
      '<div id="results"></div>' +
      '<div id="homebody"><section class="section" id="cursos-sec"><div class="wrap">' +
      '<div class="section-head"><h2>Elige tu curso</h2><p>Dentro de cada curso, los recursos van por unidad.</p></div>' +
      '<div class="courses">' + COURSES.map(function (c) {
        return '<a class="tile c-' + c.color + '" href="#' + c.id + '"><span class="count">' + byCourse(c.id).length + '</span>' +
          '<span class="num">' + esc(c.short) + '<small>' + esc(c.sub) + '</small></span><h3>' + esc(c.name) + '</h3><p>' + esc(c.blurb) + '</p><span class="blob"></span></a>';
      }).join("") + '</div></div></section>' +
      '<section class="section"><div class="wrap"><div class="section-head"><h2>Colecciones</h2></div><div class="collections">' +
      COLS.map(function (k) {
        return '<a class="banner c-' + k.color + '" href="#coleccion-' + k.tag + '"><div><h3>' + esc(k.name) + '</h3><p>' + esc(k.blurb) + '</p></div><span class="go" aria-hidden="true">→</span></a>';
      }).join("") +
      '<a class="banner c-teal" href="#profe"><div><h3>Zona profe</h3><p>Programaciones, rúbricas y soluciones.</p></div><span class="go" aria-hidden="true">→</span></a>' +
      '</div></div></section></div>';

    var q = document.getElementById("q"), results = document.getElementById("results"), body = document.getElementById("homebody");
    q.addEventListener("input", function () {
      var v = norm(q.value.trim());
      if (!v) { results.innerHTML = ""; body.hidden = false; return; }
      var hits = RES.filter(function (r) {
        var c = courseOf(r.course);
        return norm([r.title, r.desc, r.unit, r.tags, TYPES[r.type], c && c.name].join(" ")).indexOf(v) >= 0;
      });
      body.hidden = true;
      results.innerHTML = '<section class="section"><div class="wrap"><div class="section-head"><h2>' + hits.length + ' resultado' + (hits.length === 1 ? "" : "s") + '</h2></div>' +
        (hits.length ? '<div class="cards">' + hits.map(function (r) { return card(r, true); }).join("") + '</div>' : '<div class="empty">Nada por aquí. Prueba con otra palabra.</div>') + '</div></section>';
    });
  }

  function route() {
    var h = decodeURIComponent(location.hash.slice(1));
    document.querySelectorAll(".topnav a").forEach(function (a) { a.removeAttribute("aria-current"); });
    var nav = document.querySelector('.topnav a[href="#' + h + '"]'); if (nav) nav.setAttribute("aria-current", "page");
    var c = courseOf(h);
    if (c) {
      listPage({ title: c.name, blurb: c.blurb, color: c.color, list: byCourse(c.id) });
    } else if (h.indexOf("coleccion-") === 0) {
      var k = COLS.find(function (x) { return "coleccion-" + x.tag === h; });
      if (!k) return home();
      listPage({ title: k.name, blurb: k.blurb, color: k.color, showCourse: true,
        list: RES.filter(function (r) { return r.type !== "teacher" && (" " + (r.tags || "") + " ").indexOf(" " + k.tag + " ") >= 0; }) });
    } else if (h === "profe") {
      listPage({ title: "Zona profe", blurb: "Programaciones, propuestas, rúbricas y soluciones.", color: "teal", showCourse: true,
        list: RES.filter(function (r) { return r.type === "teacher"; }) });
    } else {
      home();
      if (h === "cursos") { var s = document.getElementById("cursos-sec"); if (s) s.scrollIntoView(); return; }
    }
    window.scrollTo(0, 0);
  }
  window.addEventListener("hashchange", route);
  route();
})();
