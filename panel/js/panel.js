(function () {
"use strict";
/* ---------- Опис сіток: назва, параметри, спрощені параметри для іконки ---------- */
var MARGIN = ["margin", "Поле, pt|Margin, pt", 0, 0, 2000];
function M(v) { var m = MARGIN.slice(); m[2] = v; return m; }
var ORIG = [["c","Центр|Center"],["tl","↖ Кут|↖ Corner"],["t","↑ Верх|↑ Top"],["tr","↗ Кут|↗ Corner"],["l","← Ліво|← Left"],["r","→ Право|→ Right"],["bl","↙ Кут|↙ Corner"],["b","↓ Низ|↓ Bottom"],["br","↘ Кут|↘ Corner"]];
var BENTO0 = [[0,0,5,4],[0,4,5,2],[0,6,5,6],[5,0,7,6],[5,6,7,3],[5,9,7,3]];
var GRIDS = [
  ["columns","Колонки|Columns",[["cols","Колонки|Columns",6,1,60],["gutter","Проміжок, pt|Gutter, pt",25,0,1000],M(0)],{cols:4,gutter:2}],
  ["modular","Модульна|Modular",[["cols","Колонки|Columns",10,1,60],["rows","Рядки|Rows",6,1,60],M(50),["gutter","Проміжок, pt|Gutter, pt",23,0,1000],["style","Стиль|Grid style","lines",[["lines","Лінії|Lines"],["cells","Модулі|Modules"]]]],{cols:4,rows:3,gutter:2,margin:0,style:"cells"}],
  ["square","Квадратна|Square Grid",[["step","Крок|Step",10,1,1000,.5],["unit","Одиниці|Units","mm",[["mm","мм|mm"],["pt","pt"]]],["fit","Клітинки|Cells","whole",[["whole","Лише цілі|Whole only"],["cut","До краю|To the edge"]]],M(0)],{step:6,unit:"pt"}],
  ["concentric","Концентрична|Concentric",[["rings","Кола|Circles",8,1,100],M(0),["origin","Центр|Origin","c",ORIG]],{rings:6}],
  ["radial","Радіальна|Radial",[["rays","Промені|Rays",10,2,180],M(0),["origin","Центр|Origin","c",ORIG]],{rays:12}],
  ["polar","Полярна|Polar & Mandala",[["rings","Кола|Rings",5,1,60],["rays","Сектори|Sectors",24,0,360],["inner","Центр, %|Inner, %",20,0,90],["petals","Пелюстки|Petals",0,0,72],M(0)],{rings:3,rays:12,inner:25}],
  ["armature","Арматура|Rectangle Armature",[M(0)],{}],
  ["goldenFrames","Золоті рамки|Golden Frames",[["frames","Рамки|Frames",6,1,16],M(0)],{frames:4}],
  ["bento","Бенто|Bento",[["count","Комірки|Cells",6,2,14],["gutter","Проміжок, pt|Gutter, pt",24,0,300],M(60)],{gutter:2,margin:0}],
  ["web","Веб-макет|Web Layout",[["gutter","Проміжок, pt|Gutter, pt",24,0,300],M(0),["side","Сайдбар|Sidebar","in",[["in","Під шапкою|Below header"],["full","На всю висоту|Full height"]]]],{gutter:2}],
  ["hierarchical","Ієрархічна|Hierarchical",[["a","Верх, част.|Top, parts",1,1,100],["b","Центр, част.|Middle, parts",5,1,100],["c","Низ, част.|Bottom, parts",3,1,100],["gutter","Проміжок, pt|Gutter, pt",24,0,1000],M(0)],{gutter:2}],
  ["asym","Асиметричні колонки|Asymmetrical Columns",[["a","Ліва, част.|Left, parts",1,1,100],["b","Центр, част.|Middle, parts",2,1,100],["c","Права, част.|Right, parts",1,1,100],["gutter","Проміжок, pt|Gutter, pt",24,0,1000],M(0)],{gutter:2}],
  ["compound","Складені колонки|Compound Columns",[["a","Сітка A|Grid A",4,1,40],["b","Сітка B|Grid B",3,1,40],["gutter","Проміжок, pt|Gutter, pt",24,0,1000],M(0)],{gutter:1}],
  ["headerFooter","Шапка і підвал|Header & Footer",[["head","Шапка, %|Header, %",15,1,80],["foot","Підвал, %|Footer, %",12,1,80],["cols","Колонки|Columns",4,1,40],["gutter","Проміжок, pt|Gutter, pt",24,0,1000],M(0)],{gutter:2}],
  ["calendar","Календар|Calendar",[["per","Період|Period","month",[["month","Місяць|Month"],["year","Рік|Year"]]],["year","Рік|Year",2027,1900,2200],["month","Місяць|Month","0",[["0","Січень|January"],["1","Лютий|February"],["2","Березень|March"],["3","Квітень|April"],["4","Травень|May"],["5","Червень|June"],["6","Липень|July"],["7","Серпень|August"],["8","Вересень|September"],["9","Жовтень|October"],["10","Листопад|November"],["11","Грудень|December"]]],["start","Тиждень з|Week starts","mon",[["mon","Понеділка|Monday"],["sun","Неділі|Sunday"]]],["head","Заголовок, %|Title, %",14,0,60],["gutter","Проміжок, pt|Gutter, pt",8,0,200],M(50)],{gutter:1}],
  ["manuscript","Рукопис|Manuscript",[["top","Зверху, pt|Top, pt",120,0,3000],["bottom","Знизу, pt|Bottom, pt",180,0,3000],["inner","Ліворуч, pt|Left, pt",100,0,3000],["outer","Праворуч, pt|Right, pt",140,0,3000]],{top:4,bottom:7,inner:4,outer:6}],
  ["baseline","Базові лінії|Baseline",[["step","Крок, pt|Step, pt",24,2,1000],["offset","Зсув, pt|Offset, pt",0,0,1000],M(0)],{step:4}],
  ["lettering","Леттеринг|Lettering",[["x","Рядкові, pt|x-height, pt",60,4,1000],["asc","Верхні, %|Ascender, %",70,0,300],["desc","Нижні, %|Descender, %",60,0,300],["gap","Між рядками, pt|Row gap, pt",30,0,1000],["slant","Нахил, °|Slant, °",60,20,160],["sstep","Крок нахилу, pt|Slant step, pt",50,0,1000],M(50)],{x:8,asc:60,desc:60,gap:4,sstep:10}],
  ["modbase","Модулі + базова лінія|Modular Baseline",[["lead","Інтерліньяж, pt|Leading, pt",24,4,500,.5],["cols","Колонки|Columns",4,1,40],["rows","Рядки|Rows",6,1,60],["gl","Проміжок, рядків|Gutter, lines",1,0,20],M(60),["lines","Базові лінії|Baselines","y",[["y","Так|Yes"],["n","Ні|No"]]]],{lead:3.3,cols:3,rows:3,gl:1}],
  ["editorial","Журнальний розворот|Editorial Spread",[["cols","Кол. на стор.|Cols / page",2,1,20],["gutter","Проміжок, pt|Gutter, pt",20,0,1000],["spine","Корінець, pt|Spine, pt",40,0,1000],M(50)],{gutter:2,spine:2,margin:0}],
  ["print","Друк і фальц|Print & Fold",[["bleed","Виліт, мм|Bleed, mm",3,0,50,.5],["safe","Безпечна зона, мм|Safe zone, mm",5,0,100,.5],["fold","Фальц|Fold","c",[["none","Без згину|None"],["half","Навпіл (2)|Half (2)"],["c","Євро, C (3)|Letter, C (3)"],["z","Зигзаг, Z (3)|Accordion, Z (3)"],["gate","Ворота (4)|Closed gate (4)"]]],["dir","Згини|Folds","v",[["v","Вертикальні|Vertical"],["h","Горизонтальні|Horizontal"]]],["comp","Звуження, мм|Shorten, mm",2,0,20,.5],["flap","Клапан|Flap side","end",[["end","Справа / знизу|Right / bottom"],["start","Зліва / зверху|Left / top"]]]],{bleed:0,safe:1,comp:0}],
  ["cover","Обкладинка книги|Book Cover",[["w","Сторінка, мм|Page width, mm",148,20,1000,.5],["h","Висота, мм|Height, mm",210,20,1000,.5],["pages","Сторінок|Pages",120,2,3000],["paper","Папір, мкм|Paper, µm",100,20,1000],["flap","Клапани, мм|Flaps, mm",0,0,300,.5],["bleed","Виліт, мм|Bleed, mm",3,0,50,.5],["safe","Безпечна, мм|Safe, mm",5,0,100,.5]],{w:8,h:13,pages:36,bleed:0,safe:1}],
  ["box","Коробка|Tuck Box",[["w","Ширина, мм|Width, mm",60,10,1000,.5],["d","Глибина, мм|Depth, mm",30,5,1000,.5],["h","Висота, мм|Height, mm",100,10,1000,.5],["glue","Клей, мм|Glue flap, mm",12,3,60,.5],["tuck","Клапан, мм|Tuck, mm",15,3,100,.5]],{w:4,d:2,h:6,glue:1,tuck:1}],
  ["impose","Розкладка на аркуш|Sheet Imposition",[["w","Ширина, мм|Width, mm",90,5,2000,.5],["h","Висота, мм|Height, mm",50,5,2000,.5],["bleed","Виліт, мм|Bleed, mm",2,0,20,.5],["gap","Зазор, мм|Gap, mm",0,0,100,.5],["edge","Поле аркуша, мм|Sheet edge, mm",10,0,200,.5],["marks","Мітки різу, мм|Crop marks, mm",4,0,20,.5],["rot","Поворот|Rotation","auto",[["auto","Авто|Auto"],["0","0°"],["90","90°"]]]],{w:5,h:3,bleed:0,gap:.4,edge:0,marks:0}],
  ["social","Безпечні зони|Social Safe Zones",[["net","Майданчик|Platform","stories",[["stories","Stories"],["reels","Reels"],["tiktok","TikTok"],["shorts","YouTube Shorts"],["banner","Банер YouTube|YouTube banner"]]],["crop","Обрізка|Crop","n",[["n","Ні|None"],["34","3:4"],["45","4:5"],["11","1:1"]]]],{}],
  ["logo","Конструктор логотипа|Logo Construction",[["n","Модулів|Modules",12,2,60],["clear","Охор. поле, мод.|Clear space, mod.",2,0,20],["circles","Кола|Circles","base",[["base","Базові|Basic"],["phi","Золоті φ|Golden φ"],["n","Ні|None"]]],["diag","Діагоналі|Diagonals","y",[["y","Так|Yes"],["n","Ні|No"]]]],{n:4,clear:1,box:[16,6,28,28],diag:"n"}],
  ["icon","Сітка іконки|Icon Keylines",[["n","Одиниць|Units",24,8,128],["pad","Відступ, од.|Padding, units",2,0,40],["px","Клітинки|Pixel grid","y",[["y","Так|Yes"],["n","Ні|No"]]],["keys","Ключові форми|Keylines","y",[["y","Так|Yes"],["n","Ні|No"]]],["axes","Осі|Axes","y",[["y","Так|Yes"],["n","Ні|No"]]],M(60)],{n:8,pad:1,px:"n"}],
  ["perspective","Перспектива|Perspective",[["pts","Точки сходу|Vanishing points","2",[["1","1"],["2","2"],["3","3"]]],["rays","Промені|Rays",24,4,200],["hor","Горизонт, %|Horizon, %",40,0,100],["vx","Центр, %|Centre, %",50,0,100],["dist","Винос точок, %|Distance, %",40,2,500],["depth","Глибина|Depth",6,0,30],["third","Третя точка|Third point","down",[["down","Знизу|Below"],["up","Зверху|Above"]]],M(0)],{rays:14,dist:15}],
  ["thirds","Правило третин|Rule of Thirds",[M(0)],{}],
  ["goldenSection","Золотий перетин|Golden Section",[M(0)],{}],
  ["spiral","Золота спіраль|Golden Spiral",[["fit","Вписати|Fit mode","fit",[["fit","Вмістити|Fit"],["stretch","Розтягнути|Stretch"]]],["flip","Віддзеркалити|Flip","n",[["n","Ні|None"],["h","↔"],["v","↕"],["hv","↔ ↕"]]],M(0)],{}],
  ["fibonacci","Фібоначчі|Fibonacci",[["n","Поділи|Divisions",6,2,14],["dir","Напрямок|Direction","cols",[["cols","Колонки|Columns"],["rows","Рядки|Rows"]]],M(0)],{}],
  ["fifths","Правило п'ятих|Rule of Fifths",[M(0)],{}],
  ["ratio","Рамка пропорцій|Ratio Frame",[["prop","Пропорція|Proportion","r2",[["r2","√2"],["r3","√3"],["r5","√5"],["phi","φ 1.618"],["s","1:1"],["43","4:3"],["32","3:2"],["169","16:9"]]],["orient","Орієнтація|Orientation","l",[["l","Альбомна|Landscape"],["p","Книжкова|Portrait"]]],M(0)],{}],
  ["villard","Діаграма Віллара|Villard's Diagram",[M(0)],{}],
  ["dots","Крапкова|Dot Grid",[["cols","Колонки|Columns",19,1,200],["rows","Рядки|Rows",21,1,200],["size","Діаметр, pt|Size, pt",9,1,200],M(0)],{cols:9,rows:6,size:1}],
  ["isometric","Ізометрична|Isometric",[["step","Крок, pt|Spacing, pt",24,6,1000],M(0)],{step:8}],
  ["triangular","Трикутна|Triangular",[["step","Крок, pt|Spacing, pt",48,6,1000],M(0)],{step:8}],
  ["hex","Шестикутна|Hexagonal",[["size","Сторона, pt|Hexagon size, pt",60,12,1000],M(0)],{size:6}],
  ["diagonal","Діагональна|Diagonal",[["cols","Колонки|Columns",7,1,60],["rows","Рядки|Rows",10,1,60],["gutter","Проміжок, pt|Gutter, pt",25,0,500],M(0)],{cols:6,rows:5,gutter:2}]
].map(function (g) { return { id: g[0], name: g[1], params: g[2], icon: g[3] }; });
var WEB = [
  ["Базовий|Basic","in",[["header",8],["left",22],["sec",1,1],["footer",10]]],
  ["Лендинг|Landing","in",[["header",7],["sec",3,1],["sec",2,3],["sec",2,2],["footer",10]]],
  ["Блог|Blog","in",[["header",8],["sec",1,1],["sec",3,1],["right",28],["footer",10]]],
  ["Магазин|Shop","in",[["header",8],["left",22],["sec",1,1],["sec",2,3],["sec",2,3],["footer",10]]],
  ["Дашборд|Dashboard","full",[["left",18],["header",7],["sec",1,4],["sec",3,2]]],
  ["Три колонки|Holy Grail","in",[["header",10],["left",20],["sec",1,1],["right",20],["footer",10]]]
];
var BLOCK = { header: "Шапка|Header", left: "Сайдбар ліворуч|Left sidebar", right: "Сайдбар праворуч|Right sidebar", sec: "Секція|Section", footer: "Футер|Footer" };
var BLOCK_SIZE = { header: 8, footer: 10, left: 22, right: 22 }, MAX_SEC = 8, webSel = -1;
function webBlocks(i) { return WEB[i][2].map(function (b) { return b[0] === "sec" ? { k: "sec", s: b[1], n: b[2] } : { k: b[0], s: b[1] }; }); }
var BY = {}; GRIDS.forEach(function (g) { BY[g.id] = g; });

var FORMATS = [["Instagram 4:5",381,476.25],["Instagram 1:1",381,381],["Stories 9:16",381,677.33],["HD 16:9",677.33,381],["A5",148,210],["A4",210,297],["A3",297,420],["SRA3",320,450],["US Letter",215.9,279.4],["US Tabloid",279.4,431.8],["Візитка|Business card",90,50],["Візитка США|US business card",88.9,50.8]];
var PT = 72 / 25.4;
// Параметри, які не діють за поточних налаштувань, не показуємо.
function hiddenParam(id, p, k) {
  if (id === "calendar") return k === "month" && p.per === "year";
  if (id !== "perspective") return false;
  return k === "depth" ? p.pts !== "1" : k === "dist" ? p.pts === "1" : k === "third" ? p.pts !== "3" : false;
}

function clone(o) { return JSON.parse(JSON.stringify(o)); }
function defaults(id) {
  var p = {}; BY[id].params.forEach(function (d) { p[d[0]] = d[2]; });
  if (id === "bento") { p.cells = clone(BENTO0); p.locked = []; }
  if (id === "web") p.blocks = webBlocks(0);
  return p;
}

/* ---------- Стан ---------- */
var KEY = "gridgen.v1";
var S = { lang: "uk", tab: "grids", filter: "all", grid: "columns", p: {}, w: 381, h: 476.25, live: true, visible: true,
          strokes: false, color: "#000000", v: 2, sw: 1, second: false, secondId: "thirds", custom: [] };
// Збережене могла записати інша версія панелі: кожне значення перевіряємо.
function num(v, min, max, def) { return typeof v === "number" && isFinite(v) ? Math.min(max, Math.max(min, v)) : def; }
function oneOf(v, list, def) { return list.indexOf(v) >= 0 ? v : def; }
function clean(id, raw) {
  var p = defaults(id); raw = raw && typeof raw === "object" ? raw : {};
  BY[id].params.forEach(function (d) {
    p[d[0]] = Array.isArray(d[3]) ? oneOf(raw[d[0]], d[3].map(function (o) { return o[0]; }), d[2]) : num(raw[d[0]], d[3], d[4], d[2]);
  });
  function nums(a, n) { return Array.isArray(a) && a.length === n && a.every(function (v) { return typeof v === "number" && isFinite(v); }); }
  if (id === "bento" && Array.isArray(raw.cells) && raw.cells.length && raw.cells.every(function (c) { return nums(c, 4) && c[0] >= 0 && c[1] >= 0 && c[2] > 0 && c[3] > 0 && c[0] + c[2] <= 12 && c[1] + c[3] <= 12; })) {
    p.cells = clone(raw.cells);
    p.locked = (Array.isArray(raw.locked) ? raw.locked : []).filter(function (i) { return i >= 0 && i < p.cells.length && i % 1 === 0; });
  }
  if (id === "web" && Array.isArray(raw.blocks)) {
    p.blocks = raw.blocks.filter(function (b) { return b && BLOCK.hasOwnProperty(b.k); }).map(function (b) {
      return b.k === "sec" ? { k: "sec", s: num(b.s, 1, 20, 1), n: num(b.n, 1, 12, 1) } : { k: b.k, s: num(b.s, 1, 45, BLOCK_SIZE[b.k]) };
    });
  }
  if (id === "logo") p.box = nums(raw.box, 4) && raw.box[2] > 0 && raw.box[3] > 0 ? raw.box.slice() : null;
  return p;
}
function pen(raw, to) {
  to.strokes = raw.strokes === true; to.second = raw.second === true;
  to.color = /^#[0-9a-f]{6}$/i.test(raw.color) ? raw.color : "#000000"; to.sw = num(raw.sw, .1, 100, 1);
  to.secondId = BY.hasOwnProperty(raw.secondId) ? raw.secondId : "thirds";
  return to;
}
var saved = null;
try { saved = JSON.parse(localStorage.getItem(KEY)); } catch (e) {}
if (!saved || typeof saved !== "object") saved = {};
S.lang = oneOf(saved.lang, ["uk", "en"], /^uk/i.test(CEP.locale()) ? "uk" : "en");
S.tab = oneOf(saved.tab, ["grids", "artboards"], "grids");
S.filter = oneOf(saved.filter, ["all", "custom"], "all");
S.grid = saved.grid; S.w = num(saved.w, 1, 1e5, S.w); S.h = num(saved.h, 1, 1e5, S.h);
S.live = saved.live !== false; S.visible = true;
pen(saved, S);
if (!saved.v && S.color === "#FFFFFF") S.color = "#000000";
S.custom = (Array.isArray(saved.custom) ? saved.custom : []).filter(function (c) { return c && c.s && BY.hasOwnProperty(c.s.grid); }).map(function (c) {
  var s = pen(c.s, { grid: c.s.grid, p: clean(c.s.grid, c.s.p) }); s.p2 = clean(s.secondId, c.s.p2);
  return { name: String(c.name || "").slice(0, 40), s: s };
});
GRIDS.forEach(function (g) { S.p[g.id] = clean(g.id, saved.p && saved.p[g.id]); });
if (!BY.hasOwnProperty(S.grid)) S.grid = "columns";
var applied = null, clip = null, activeCustom = -1;
var HOST = CEP.available;                          // false: демо у звичайному браузері
var doc = { ok: !HOST, key: "", grid: false };     // стан документа Illustrator
var busy = false, pending = false, timer = null, wantStroke = false, since = 0, sized = 0;
var kept = [];                                     // демо: сітки, вже перетворені на лінії
function persist() { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) {} }

var $ = function (id) { return document.getElementById(id); };
function T(s) { var a = s.split("|"); return S.lang === "en" && a[1] ? a[1] : a[0]; }
function el(tag, attrs, text) {
  var e = document.createElement(tag);
  for (var a in attrs || {}) { if (a.slice(0, 2) === "on") e.addEventListener(a.slice(2), attrs[a]); else e.setAttribute(a, attrs[a]); }
  if (text != null) e.textContent = text;
  return e;
}
function status(msg, cls) { $("status").textContent = msg; $("status").className = cls || ""; }

/* ---------- Малювання ---------- */
function n(v) { return +v.toFixed(3); }
function toSVG(items) {
  return items.map(function (i) {
    if (i.t === "rect") return '<rect x="' + n(i.x) + '" y="' + n(i.y) + '" width="' + n(i.w) + '" height="' + n(i.h) + '"/>';
    if (i.t === "line") return '<line x1="' + n(i.x1) + '" y1="' + n(i.y1) + '" x2="' + n(i.x2) + '" y2="' + n(i.y2) + (i.f ? '" stroke-dasharray="6 4' : "") + '"/>';
    if (i.t === "poly") return '<polyline points="' + i.p.map(n).join(" ") + '"/>';
    if (i.t === "circle") return '<circle cx="' + n(i.x) + '" cy="' + n(i.y) + '" r="' + n(i.r) + '"/>';
    var d = "M" + n(i.p[0]) + " " + n(i.p[1]);
    for (var k = 2; k < i.p.length; k += 6) d += "C" + i.p.slice(k, k + 6).map(n).join(" ");
    return '<path d="' + d + '"/>';
  }).join("");
}
function icon(id, params) {
  var out = "";
  try { out = toSVG(GridEngine.build(id, 60, 40, Object.assign(defaults(id), { margin: 0 }, params || BY[id].icon))); } catch (e) {}
  return '<svg viewBox="0 0 60 40" aria-hidden="true">' + out + "</svg>";
}
var ERR = {
  margin: "Поля більші за монтажну область. Зменште поле.|The margins exceed the artboard. Reduce the margin.",
  gutter: "Проміжки не вміщаються. Зменште проміжок або кількість.|The gutters do not fit. Reduce the gutter or the count.",
  dots: "Забагато крапок: максимум 1000.|Too many dots: the maximum is 1,000.",
  lead: "Рядки не вміщаються. Зменште інтерліньяж, рядки або проміжок.|The rows do not fit. Reduce the leading, rows or gutter.",
  fit: "Виріб не вміщається на аркуш.|The item does not fit on the sheet.",
  small: "Не вміщається в монтажну область. Зменште розміри.|Does not fit on the artboard. Reduce the sizes.",
  board: "Виріб більший за монтажну область. Натисніть «Підігнати монтажну область».|The item is larger than the artboard. Press “Fit artboard”.",
  many: "Понад 6000 контурів. Збільште крок.|More than 6,000 paths. Increase the spacing."
};
function groups(a) {
  var W = S.w * PT, H = S.h * PT, out = [{ id: a.grid, items: GridEngine.build(a.grid, W, H, a.p) }];
  if (a.second) out.push({ id: a.secondId, items: GridEngine.build(a.secondId, W, H, a.p2) });
  if (out.reduce(function (s, g) { return s + g.items.length; }, 0) > 6000) throw "many";
  return out;
}
function snapshot() {
  return clone({ grid: S.grid, p: S.p[S.grid], strokes: S.strokes, color: S.color, sw: S.sw, second: S.second, secondId: S.secondId, p2: S.p[S.secondId] });
}
function style(a, idx, dots) {
  var c = a.strokes ? a.color : (idx ? "#FFB3DA" : "#4FE3FF");
  if (dots && a.strokes) return 'fill="' + c + '" stroke="none"';
  return a.strokes ? 'fill="none" stroke="' + c + '" stroke-width="' + a.sw + '"' : 'fill="none" stroke="' + c + '" stroke-width="1.25" vector-effect="non-scaling-stroke"';
}
function draw() {
  if (HOST) return;
  var W = S.w * PT, H = S.h * PT, body = "", err = null, count = 0;
  kept.forEach(function (a) { try { groups(a).forEach(function (g, i) { body += "<g " + style(a, i, g.id === "dots") + ">" + toSVG(g.items) + "</g>"; }); } catch (e) { if (!ERR[e]) throw e; } });
  var base = body;
  if (applied) try {
    groups(applied).forEach(function (g, i) {
      count += g.items.length;
      var st = style(applied, i, g.id === "dots");
      var svg = toSVG(g.items);
      if (!applied.strokes) svg = svg.replace(/\/>/g, ' vector-effect="non-scaling-stroke"/>');
      body += "<g " + st + ">" + svg + "</g>";
    });
  } catch (e) { if (!ERR[e]) throw e; err = e; body = base; }
  $("stage").innerHTML = '<svg viewBox="0 0 ' + n(W) + " " + n(H) + '" preserveAspectRatio="xMidYMid meet" role="img"><rect width="' + n(W) + '" height="' + n(H) + '" fill="#0A35C9"/>' + (S.visible ? body : base) + "</svg>";
  dims();
  if (err) status(T(ERR[err]), "error");
  else if (!applied) status(T("Сітки немає.|No grid."), "idle");
  else status(T("Сітку оновлено, контурів: |Updated grid, paths: ") + count + " · " + (applied.strokes ? T("обводки|strokes") : T("напрямні|guides")) + (S.visible ? "" : T(" · приховано| · hidden")));
}
function apply() {
  clearTimeout(timer); timer = null;
  applied = snapshot(); S.visible = true; syncEye();
  if (HOST) hostDraw(); else draw();
}
function changed() {
  persist(); info();
  if (S.live && HOST) { clearTimeout(timer); timer = setTimeout(apply, 150); }
  else if (S.live) apply();
  else status(T("Є незастосовані зміни.|There are unapplied changes."), "idle");
}

function dims() {
  $("dims").textContent = doc.ok ? S.w.toFixed(1) + " × " + S.h.toFixed(1) + " " + T("мм|mm") : T("Немає документа|No document");
}

/* ---------- Міст до Illustrator ---------- */
var NODOC = "Відкрийте або створіть документ.|Open or create a document.";
function hostFail(r) {
  if (/1346458189|MRAP|PARM/.test(r)) { status(T("Illustrator тимчасово не дає доступу до об’єктів. Клацніть у документі й повторіть; якщо не допоможе, збережіть і знову відкрийте його.|Illustrator is temporarily refusing access to objects. Click in the document and try again; if that fails, save and reopen it."), "error"); return; }
  if (r === "EvalScript error.") { status(T("Скрипт панелі не відповів. Закрийте діалогові вікна Illustrator і повторіть, або перевстановіть панель.|The panel script did not respond. Close any Illustrator dialogs and retry, or reinstall the panel."), "error"); return; }
  if (r === "nodoc") { doc.ok = false; dims(); status(T(NODOC), "error"); }
  else status(T("Illustrator не виконав дію: |Illustrator could not do this: ") + String(r).replace(/^error:/, ""), "error");
}
function pack(items) {                             // компактний запис контурів для host.jsx
  return items.map(function (i) {
    if (i.t === "rect") return [0, n(i.x), n(i.y), n(i.w), n(i.h)];
    if (i.t === "line") return [i.f ? 11 : 1, n(i.x1), n(i.y1), n(i.x2), n(i.y2)];
    if (i.t === "circle") return [2, n(i.x), n(i.y), n(i.r)];
    return [i.t === "poly" ? 4 : 3].concat(i.p.map(n));
  });
}
function hostDraw() {
  if (busy) { pending = true; return; }
  if (!doc.ok) { refresh().then(function () { if (doc.ok) hostDraw(); else { wantStroke = false; status(T(NODOC), "error"); } }); return; }
  var a = applied, g, c = a.color;
  try { g = groups(a); } catch (e) { wantStroke = false; if (!ERR[e]) throw e; status(T(ERR[e]), "error"); return; }
  var job = { w: S.w * PT, h: S.h * PT, strokes: a.strokes, sw: a.sw,
    rgb: rgb(c),
    sets: g.map(function (x) { return { dots: x.id === "dots", items: pack(x.items) }; }) };
  busy = true; since = Date.now(); status(T("Будую сітку…|Building the grid…"), "busy");
  CEP.evalScript("ggDraw(" + JSON.stringify(job) + ")").then(function (r) {
    busy = false;
    var m = /^ok:(\d+)$/.exec(r);
    if (m) {
      doc.grid = true; a.key = doc.key;
      status(T("Сітку оновлено, контурів: |Updated grid, paths: ") + m[1] + " · " + (a.strokes ? T("обводки|strokes") : T("напрямні|guides")));
      sized = 0;
    } else if (r === "size" && sized++ < 3) { pending = false; refresh().then(function () { if (doc.ok) hostDraw(); }); return; }
    else { sized = 0; wantStroke = false; hostFail(r); }
    if (pending) { pending = false; hostDraw(); }
    else if (wantStroke) { wantStroke = false; toStroke(); }
  });
}
// Розмір активної монтажної області та наявність сітки на ній.
function refresh() {
  if (!HOST) return Promise.resolve();
  return CEP.evalScript("ggState()").then(function (r) {
    var a = String(r).split("|");
    if (a[0] !== "ok") { doc = { ok: false, key: "", grid: false }; dims(); return; }
    var w = a[1] / PT, h = a[2] / PT, resized = Math.abs(w - S.w) > .01 || Math.abs(h - S.h) > .01;
    doc = { ok: true, grid: a[4] === "1", key: a[3] + "|" + a.slice(6).join("|") };
    S.w = w; S.h = h; S.visible = a[5] !== "1"; dims(); syncEye();
    if (resized && !$("settings").contains(document.activeElement)) { gallery(true); settings(); }
  });
}
// Готову сітку перетворює на звичайні лінії: наступна сітка їх уже не замінить.
function rgb(c) { return [1, 3, 5].map(function (k) { return parseInt(c.substr(k, 2), 16); }); }
function toStroke() {
  var name = applied ? T(BY[applied.grid].name) : "Grid";
  function done(k) { applied = null; doc.grid = false; status(T("Готово. Ліній: |Done. Strokes: ") + k + T(". Це звичайні контури.|. They are regular paths now.")); }
  if (!HOST) {
    if (!applied) { status(T("Спершу побудуйте сітку.|Build a grid first."), "idle"); return; }
    var a = clone(applied), k; a.strokes = true; a.color = S.color; a.sw = S.sw;
    try { k = groups(a).reduce(function (s, g) { return s + g.items.length; }, 0); } catch (e) { if (!ERR[e]) throw e; status(T(ERR[e]), "error"); return; }
    kept.push(a); applied = null; draw(); done(k); return;
  }
  if (timer) { wantStroke = true; apply(); return; }
  if (busy) { wantStroke = true; return; }
  busy = true;
  CEP.evalScript("ggStroke(" + JSON.stringify({ rgb: rgb(S.color), sw: S.sw, name: name }) + ")").then(function (r) {
    busy = false;
    var m = /^ok:(\d+)$/.exec(r);
    if (m) done(m[1]);
    else if (r === "none") status(T("Спершу побудуйте сітку.|Build a grid first."), "idle");
    else hostFail(r);
    if (pending) { pending = false; hostDraw(); }
  });
}
function hostResize(then) {
  if (busy) { setTimeout(function () { hostResize(then); }, 100); return; }
  var w = S.w * PT, h = S.h * PT, redraw = !!then || doc.grid && !!applied && applied.key === doc.key;
  busy = true; since = Date.now();
  CEP.evalScript("ggResize(" + w + "," + h + "," + redraw + ")").then(function (r) {
    busy = false;
    if (r !== "ok") { hostFail(r); return refresh(); }
    return refresh().then(function () {
      if (then) then();
      else if (redraw) hostDraw();
      else status(T("Розмір монтажної області змінено.|Artboard resized."));
    });
  });
}
function theme() {
  var k = CEP.hostSkin(), c = k && k.panelBackgroundColor && k.panelBackgroundColor.color; if (!c) return;
  var v = [c.red, c.green, c.blue].map(Math.round), st = document.documentElement.style;
  var light = .299 * v[0] + .587 * v[1] + .114 * v[2] > 140;
  document.body.classList.toggle("light", light);
  st.setProperty("--bg", "rgb(" + v + ")");
  [["--ctrl", 12], ["--ctrl-hover", 22], ["--border", -18], ["--line", -12], ["--tile", -9], ["--tile-hover", -3]].forEach(function (x) {
    if (light) st.removeProperty(x[0]);
    else st.setProperty(x[0], "rgb(" + v.map(function (q) { return Math.max(0, Math.min(255, q + x[1])); }) + ")");
  });
}

/* ---------- Галерея ---------- */
function tile(name, svg, active, onclick) {
  var d = el("div", { class: "tile" + (active ? " active" : "") }), b = el("button", { onclick: onclick, title: name, "aria-pressed": active });
  b.innerHTML = svg; b.appendChild(el("span", {}, name)); d.appendChild(b); return d;
}
function gallery(keep) {
  var G = $("gallery"), top = G.scrollTop, box = el("div", { class: "tiles" }); G.innerHTML = "";
  if (S.tab === "artboards") {
    FORMATS.forEach(function (f) {
      var k = 36 / Math.max(f[1], f[2]), w = f[1] * k, h = f[2] * k, on = Math.abs(f[1] - S.w) < .1 && Math.abs(f[2] - S.h) < .1;
      box.appendChild(tile(T(f[0]), '<svg viewBox="0 0 60 40"><rect x="' + n(30 - w / 2) + '" y="' + n(20 - h / 2) + '" width="' + n(w) + '" height="' + n(h) + '"/></svg>', on, function () { S.w = f[1]; S.h = f[2]; boardChanged(); }));
    });
  } else if (S.filter === "custom") {
    if (!S.custom.length) { G.appendChild(el("div", { class: "empty" }, T("Збережених сіток ще немає. Налаштуйте будь-яку сітку і натисніть «Зберегти власну сітку» нижче.|No saved grids yet. Set up any grid and use “Save custom grid” below."))); return; }
    S.custom.forEach(function (c, i) {
      var d = tile(c.name, icon(c.s.grid, c.s.grid === "bento" ? { cells: c.s.p.cells, gutter: 2 } : c.s.grid === "web" ? { blocks: c.s.p.blocks, side: c.s.p.side, gutter: 2 } : null), activeCustom === i, function () {
        activeCustom = i; S.grid = c.s.grid; S.p[c.s.grid] = clone(c.s.p); S.p[c.s.secondId] = c.s.secondId === c.s.grid ? S.p[c.s.grid] : clone(c.s.p2);
        ["strokes", "color", "sw", "second", "secondId"].forEach(function (k) { S[k] = c.s[k]; }); penRow();
        gallery(true); settings(); changed();
      });
      d.appendChild(el("button", { class: "del", "aria-label": T("Видалити|Delete") + " " + c.name, title: T("Видалити|Delete"), onclick: function () { S.custom.splice(i, 1); activeCustom = -1; persist(); gallery(true); } }, "✕"));
      box.appendChild(d);
    });
  } else GRIDS.forEach(function (g) {
    box.appendChild(tile(T(g.name), icon(g.id), g.id === S.grid, function () { activeCustom = -1; S.grid = g.id; gallery(true); settings(); changed(); }));
  });
  G.appendChild(box);
  if (keep) G.scrollTop = top;
}

/* ---------- Налаштування ---------- */
function field(label, input) { var l = el("label"); l.appendChild(el("span", { title: label }, label)); l.appendChild(input); return l; }
function select(opts, val, on) {
  var s = el("select", { onchange: function () { on(s.value); } });
  opts.forEach(function (o) { s.appendChild(el("option", { value: o[0] }, T(o[1]))); });
  s.value = val; return s;
}
function number(val, min, max, on, step, lazy) {
  var i = el("input", { type: "number", min: min, max: max, step: step || 1 }); i.value = val;
  function read(commit) {
    var v = parseFloat(i.value);
    if (isNaN(v)) { if (commit) i.value = val; return; }
    var c = Math.min(max, Math.max(min, v)); if (!step) c = Math.round(c);
    if (commit) i.value = c; else if (c !== v) return;
    if (c !== val) { val = c; on(c); }
  }
  if (!lazy) i.addEventListener("input", function () { read(false); }); i.addEventListener("change", function () { read(true); });
  return i;
}
function check(label, val, on) {
  var l = el("label", { class: "check" }), i = el("input", { type: "checkbox" }); i.checked = val;
  i.addEventListener("change", function () { on(i.checked); });
  l.appendChild(i); l.appendChild(el("span", {}, label)); return l;
}
function syncEye() { var e = document.querySelector(".eye"); if (e) e.setAttribute("aria-pressed", S.visible); }
function info() {
  var h = $("note"); if (!h) return;
  try { h.textContent = NOTE[S.grid](S.p[S.grid], S.w * PT, S.h * PT); } catch (e) { if (!ERR[e]) throw e; h.textContent = ""; }
}
function mm(v) { return +v.toFixed(1); }
// Розмір монтажної області, потрібний виробу, мм.
var FIT = {
  cover: function (p) { var z = GridEngine.coverSize(p); return [z.w, z.h]; },
  box: function (p) { var z = GridEngine.boxSize(p); return [z.w + 10, z.h + 10]; }
};
var NOTE = {
  square: function (p) { return T("Клітинка |Cell ") + (p.unit === "mm" ? p.step + T(" мм| mm") + " = " + +(p.step * PT).toFixed(2) + " pt" : p.step + " pt = " + +(p.step / PT).toFixed(2) + T(" мм| mm")); },
  lettering: function (p, W, H) { var r = GridEngine.letterRows(H, p); return T("Рядків: |Rows: ") + r.n + T(", висота рядка |, row height ") + +r.h.toFixed(1) + " pt"; },
  icon: function (p, W, H) { return T("Одиниця |Unit ") + +((Math.min(W, H) - 2 * p.margin) / p.n).toFixed(2) + T(" pt, жива зона | pt, live area ") + (p.n - 2 * p.pad) + " × " + (p.n - 2 * p.pad); },
  cover: function (p) { var z = GridEngine.coverSize(p); return T("Корінець |Spine ") + +z.spine.toFixed(2) + T(" мм, розгорт | mm, spread ") + mm(z.w) + " × " + mm(z.h) + T(" мм| mm"); },
  box: function (p) { var z = GridEngine.boxSize(p); return T("Розгортка |Dieline ") + mm(z.w) + " × " + mm(z.h) + T(" мм, пунктир — згини| mm, dashed lines are folds"); },
  dots: function (p) { return p.cols * p.rows + T(" крапок, максимум 1000| dots, maximum 1,000"); },
  modbase: function (p, W, H) { var k = GridEngine.modLines(H, p); return T("У модулі рядків: |Lines per module: ") + k + ", " + +(k * p.lead).toFixed(2) + " pt"; },
  impose: function (p, W, H) { var t = GridEngine.sheet(W, H, p); return T("На аркуші: |Per sheet: ") + t.cols * t.rows + " (" + t.cols + " × " + t.rows + ")" + (t.turned ? T(", повернуто на 90°|, turned 90°") : ""); },
  social: function (p, W, H) {
    var f = GridEngine.NET[p.net], fits = Math.abs(W / H - f[0] / f[1]) < .01;
    return T("Чиста зона |Clear area ") + Math.round(f[0] - f[3] - f[5]) + " × " + Math.round(f[1] - f[2] - f[4]) + T(" з | of ") + f[0] + " × " + f[1] + " px" +
      (fits ? "" : T(". Монтажна область має інші пропорції, формат вписано по центру.|. The artboard has other proportions, so the format is centred."));
  },
  logo: function (p, W, H) {
    var b = p.box, s = b ? Math.max(b[2], b[3]) : Math.min(W, H) / 2;
    return (b ? T("Знак |Mark ") + Math.round(b[2]) + " × " + Math.round(b[3]) + " pt" : T("Виділіть знак у документі й натисніть кнопку.|Select the mark in the document and press the button.")) + " " + T("Модуль |Module ") + +(s / p.n).toFixed(2) + " pt";
  }
};
function logoBox(p) {
  var two = el("div", { class: "two" });
  var take = el("button", { id: "take", onclick: function () {
    CEP.evalScript("ggSelection()").then(function (r) {
      var m = /^ok:(.+)$/.exec(r);
      if (m) { p.box = m[1].split(",").map(Number); settings(); changed(); }
      else if (r === "none") status(T("Нічого не виділено.|Nothing is selected."), "error");
      else if (r === "out") status(T("Виділений знак поза активною монтажною областю.|The selected mark is outside the active artboard."), "error");
      else hostFail(r);
    });
  } }, T("Взяти виділене|Use selection"));
  take.disabled = !HOST; if (!HOST) take.title = T("Працює в Illustrator|Works in Illustrator");
  var reset = el("button", { onclick: function () { p.box = null; settings(); changed(); } }, T("Скинути|Reset")); reset.disabled = !p.box;
  two.appendChild(take); two.appendChild(reset); return two;
}
function randomize() {
  var p = S.p.bento, L = p.locked.map(function (i) { return p.cells[i]; }), r = GridEngine.randomBento(p.count, L, Math.random);
  if (!r) return;
  p.cells = r; p.locked = L.map(function (l) { return r.findIndex(function (c) { return c.join() === l.join(); }); });
  settings(); changed();
}
function bentoBox(p) {
  var wrap = el("div"), box = el("div", { class: "bento" }), H = Math.round(600 * S.h / S.w);
  var items = GridEngine.build("bento", 600, H, { cells: p.cells, gutter: 10, margin: 8 });
  box.innerHTML = '<svg viewBox="0 0 600 ' + H + '">' + items.map(function (r, i) {
    var on = p.locked.indexOf(i) >= 0, cx = r.x + r.w / 2, cy = r.y + r.h / 2;
    return '<g tabindex="0" role="button" aria-pressed="' + on + '" aria-label="' + T("Комірка|Cell") + " " + (i + 1) + '" data-i="' + i + '" class="' + (on ? "locked" : "") + '">' + toSVG([r]) +
      (on ? '<path d="M' + (cx - 22) + " " + cy + "h44v32h-44zM" + (cx - 13) + " " + cy + 'v-14a13 13 0 0 1 26 0v14"/>' : "") + "</g>";
  }).join("") + "</svg>";
  function toggle(e) {
    var g = e.target.closest("g"); if (!g) return;
    if (e.type === "keydown") { if (e.key !== "Enter" && e.key !== " ") return; e.preventDefault(); }
    var i = +g.dataset.i, k = p.locked.indexOf(i);
    if (k < 0) p.locked.push(i); else p.locked.splice(k, 1);
    persist(); settings(); var f = document.querySelector('.bento g[data-i="' + i + '"]'); if (f) f.focus({ preventScroll: true });
  }
  box.addEventListener("click", toggle); box.addEventListener("keydown", toggle);
  wrap.appendChild(box);
  wrap.appendChild(el("p", { class: "hint" }, T("Клік по комірці закріплює її.|Click a cell to lock it.")));
  var two = el("div", { class: "two" });
  two.appendChild(el("button", { id: "rnd", onclick: function () { randomize(); $("rnd").focus({ preventScroll: true }); } }, T("Перемішати|Randomize")));
  var un = el("button", { onclick: function () { p.locked = []; persist(); settings(); } }, T("Відкріпити всі|Unlock all"));
  un.disabled = !p.locked.length; two.appendChild(un); wrap.appendChild(two);
  return wrap;
}
// Редактор веб-макета: схема з блоками, додавання, прибирання, розмір і порядок.
function webBox(p) {
  var L = p.blocks, wrap = el("div"), box = el("div", { class: "bento web" }), hint = el("p", { class: "hint", role: "status" });
  if (webSel >= L.length) webSel = -1;
  function label(i) {
    if (L[i].k !== "sec") return T(BLOCK[L[i].k]);
    return T(BLOCK.sec) + " " + (L.slice(0, i + 1).filter(function (b) { return b.k === "sec"; }).length);
  }
  function redo(focus) {
    settings(); changed();
    var f = focus && document.querySelector(focus); if (f && !f.disabled) f.focus({ preventScroll: true });
  }
  function remove(i) { L.splice(i, 1); webSel = -1; redo(".web-add button:not(:disabled)"); }
  function paint() {
    var H = Math.round(600 * Math.min(.85, Math.max(.55, S.h / S.w))), items = [], real = null;
    try {
      items = GridEngine.build("web", 600, H, { blocks: L, side: p.side, gutter: 10, margin: 8 });
      real = GridEngine.build("web", S.w * PT, S.h * PT, p).filter(function (r) { return r.b === webSel; })[0];
    } catch (e) { if (!ERR[e]) throw e; }
    box.innerHTML = '<svg viewBox="0 0 600 ' + H + '">' + L.map(function (b, i) {
      var rs = items.filter(function (r) { return r.b === i; }); if (!rs.length) return "";
      var side = b.k === "left" || b.k === "right", f = rs[0], z = rs[rs.length - 1], cx = (f.x + z.x + z.w) / 2, cy = f.y + f.h / 2;
      return '<g tabindex="0" role="button" data-i="' + i + '" aria-pressed="' + (i === webSel) + '" aria-label="' + label(i) + '" class="' + (i === webSel ? "locked" : "") + '">' + toSVG(rs) +
        '<text x="' + n(cx) + '" y="' + n(cy) + '"' + (side ? ' transform="rotate(-90 ' + n(cx) + " " + n(cy) + ')"' : "") + ">" + (side ? T("Сайдбар|Sidebar") : label(i)) + "</text></g>";
    }).join("") + "</svg>";
    hint.textContent = !L.length ? T("Додайте перший блок.|Add the first block.") : webSel < 0 ? T("Клік по блоку вибирає його.|Click a block to select it.") :
      label(webSel) + (real ? ": " + Math.round(real.w) + " × " + Math.round(real.h) + " pt" : "");
  }
  function pick(e) {
    var g = e.target.closest("g"); if (!g) return; var i = +g.dataset.i;
    if (e.type === "keydown") {
      if (e.key !== "Enter" && e.key !== " ") return; e.preventDefault();
    }
    webSel = webSel === i ? -1 : i; settings();
    var f = document.querySelector('.web g[data-i="' + i + '"]'); if (f) f.focus({ preventScroll: true });
  }
  box.addEventListener("click", pick); box.addEventListener("keydown", pick);

  var ready = select([["", "Вибрати…|Choose…"]].concat(WEB.map(function (w, i) { return [i, w[0]]; })), "", function (i) {
    if (i === "") return; p.blocks = webBlocks(i); p.side = WEB[i][1]; webSel = -1; redo();
  });
  var top = field(T("Готовий макет|Ready layout"), ready); top.className = "ready";
  wrap.appendChild(top); wrap.appendChild(box); wrap.appendChild(hint);

  if (webSel >= 0) {
    var b = L[webSel], sec = b.k === "sec", row = el("div", { class: "web-edit" }), i = webSel;
    row.appendChild(field(sec ? T("Висота, част.|Height, parts") : b.k === "left" || b.k === "right" ? T("Ширина, %|Width, %") : T("Висота, %|Height, %"),
      number(b.s, 1, sec ? 20 : 45, function (v) { b.s = v; paint(); changed(); })));
    if (sec) {
      row.appendChild(field(T("Колонки|Columns"), number(b.n, 1, 12, function (v) { b.n = v; paint(); changed(); })));
      var at = L.map(function (x, k) { return x.k === "sec" ? k : -1; }).filter(function (k) { return k >= 0; }), pos = at.indexOf(i);
      [[-1, "↑", "Вище|Move up"], [1, "↓", "Нижче|Move down"]].forEach(function (m) {
        var to = at[pos + m[0]], bt = el("button", { class: "mv", "data-m": m[0], title: T(m[2]), "aria-label": T(m[2]), onclick: function () { L[i] = L[to]; L[to] = b; webSel = to; redo('.mv[data-m="' + m[0] + '"]'); } }, m[1]);
        bt.disabled = to === undefined; row.appendChild(bt);
      });
    }
    row.appendChild(el("button", { class: "rm", onclick: function () { remove(i); } }, T("Прибрати|Remove")));
    wrap.appendChild(row);
  }

  var add = el("div", { class: "web-add" });
  ["header", "sec", "left", "right", "footer"].forEach(function (k) {
    var count = L.filter(function (x) { return x.k === k; }).length, bt = el("button", { "data-k": k, onclick: function () {
      L.push(k === "sec" ? { k: "sec", s: 1, n: 1 } : { k: k, s: BLOCK_SIZE[k] }); webSel = L.length - 1; redo('.web-add [data-k="' + k + '"]');
    } }, "＋ " + T(BLOCK[k]));
    bt.disabled = count >= (k === "sec" ? MAX_SEC : 1); add.appendChild(bt);
  });
  wrap.appendChild(add);
  paint();
  return wrap;
}
function settings() {
  var B = $("settings"), top = B.scrollTop; B.innerHTML = "";
  if (S.tab === "artboards") {
    B.classList.remove("tall");
    var h = el("div", { class: "head" }); h.appendChild(el("h2", {}, T("Розмір монтажної області|Artboard size"))); B.appendChild(h);
    var f = el("div", { class: "abform" });
    f.appendChild(field(T("Ширина, мм|Width, mm"), number(+S.w.toFixed(1), 10, 5000, function (v) { S.w = v; boardChanged(true); }, .1, HOST)));
    f.appendChild(field(T("Висота, мм|Height, mm"), number(+S.h.toFixed(1), 10, 5000, function (v) { S.h = v; boardChanged(true); }, .1, HOST)));
    f.appendChild(el("button", { style: "height:24px", title: T("Поміняти ширину й висоту|Swap width and height"), "aria-label": T("Поміняти ширину й висоту|Swap width and height"), onclick: function () { var w = S.w; S.w = S.h; S.h = w; boardChanged(); } }, "⇄"));
    B.appendChild(f); return;
  }
  B.classList.toggle("tall", S.grid === "web" && S.tab === "grids");
  var g = BY[S.grid], p = S.p[S.grid], head = el("div", { class: "head" });
  head.appendChild(el("h2", {}, T(g.name)));
  head.appendChild(el("button", { onclick: function () { clip = clone(p); paste.disabled = false; status(T("Налаштування скопійовано.|Settings copied.")); } }, T("Копіювати|Copy")));
  var paste = el("button", { title: T("Вставити спільні параметри|Paste matching settings"), onclick: function () {
    g.params.forEach(function (d) {
      if (!(d[0] in clip)) return; var v = clip[d[0]];
      if (Array.isArray(d[3]) ? d[3].some(function (o) { return o[0] === v; }) : typeof v === "number") p[d[0]] = Array.isArray(d[3]) ? v : Math.min(d[4], Math.max(d[3], v));
    });
    if (S.grid === "bento" && clip.cells) { p.cells = clone(clip.cells); p.locked = clone(clip.locked); }
    if (S.grid === "web" && clip.blocks) { p.blocks = clone(clip.blocks); webSel = -1; }
    settings(); changed();
  } }, T("Вставити|Paste"));
  paste.disabled = !clip; head.appendChild(paste);
  var eye = el("button", { class: "eye", "aria-pressed": S.visible, "aria-label": T("Показувати сітку|Show grid"), title: T("Показати або сховати сітку|Show or hide the grid"), onclick: function () { 
    if (HOST) {
      CEP.evalScript("ggShow(" + !S.visible + ")").then(function (r) {
        if (r === "ok") { S.visible = !S.visible; syncEye(); status(S.visible ? T("Сітку показано.|Grid shown.") : T("Сітку приховано.|Grid hidden.")); }
        else if (r === "none") status(T("На цій монтажній області сітки немає.|There is no grid on this artboard."), "idle");
        else hostFail(r);
      });
      return;
    }
    S.visible = !S.visible; persist(); syncEye(); draw(); } });
  eye.innerHTML = '<svg viewBox="0 0 16 16"><path d="M1 8s2.5-4.5 7-4.5S15 8 15 8s-2.5 4.5-7 4.5S1 8 1 8z"/><circle cx="8" cy="8" r="2"/><path class="slash" d="M2 14 14 2"/></svg>';
  head.appendChild(eye); B.appendChild(head);

  var box = el("div", { class: "params" });
  g.params.forEach(function (d) {
    if (hiddenParam(S.grid, p, d[0])) return;
    var on = function (v) { p[d[0]] = v; if (d[0] === "pts" || d[0] === "per") settings(); if (S.grid === "bento" && d[0] === "count") { randomize(); return; } changed(); };
    box.appendChild(field(T(d[1]), Array.isArray(d[3]) ? select(d[3], p[d[0]], on) : number(p[d[0]], d[3], d[4], on, d[5])));
  });
  B.appendChild(box);
  if (NOTE[S.grid]) { B.appendChild(el("p", { class: "hint", id: "note" })); info(); }
  if (S.grid === "logo") B.appendChild(logoBox(p));
  if (FIT[S.grid]) {
    var fitRow = el("div", { class: "fit" });
    fitRow.appendChild(el("button", { id: "fit", onclick: function () {
      var z = FIT[S.grid](p); S.w = z[0]; S.h = z[1]; persist(); gallery(true);
      if (HOST) hostResize(apply); else apply();
    } }, T("Підігнати монтажну область|Fit artboard")));
    B.appendChild(fitRow);
  }
  if (S.grid === "bento") B.appendChild(bentoBox(p));
  if (S.grid === "web") B.appendChild(webBox(p));

  var c = el("div", { class: "checks" });
  c.appendChild(check(S.grid === "dots" ? T("Створити залитими крапками|Create as filled dots") : T("Створити як обводки|Create as strokes"), S.strokes, function (v) { S.strokes = v; settings(); changed(); }));
  c.appendChild(check(T("Додати другу сітку|Add second grid"), S.second, function (v) { S.second = v; settings(); changed(); }));
  if (S.second) {
    var r2 = el("div", { class: "inline" }), s2 = select(GRIDS.map(function (x) { return [x.id, x.name]; }), S.secondId, function (v) { S.secondId = v; changed(); });
    s2.setAttribute("aria-label", T("Друга сітка|Second grid")); r2.appendChild(s2); c.appendChild(r2);
  }
  B.appendChild(c);

  var det = el("details"), form = el("form", { class: "save" }), name = el("input", { type: "text", maxlength: 40, "aria-label": T("Назва сітки|Grid name"), placeholder: T("Назва сітки|Grid name") });
  det.appendChild(el("summary", {}, T("Зберегти власну сітку|Save custom grid")));
  form.appendChild(name); form.appendChild(el("button", {}, T("Зберегти|Save")));
  form.addEventListener("submit", function (e) {
    e.preventDefault();
    S.custom.push({ name: name.value.trim() || T(g.name) + " " + (S.custom.length + 1), s: snapshot() });
    activeCustom = S.custom.length - 1; S.filter = "custom"; name.value = ""; persist(); chrome(); gallery(); status(T("Сітку збережено у «Мої».|Grid saved to Custom."));
  });
  det.appendChild(form); B.appendChild(det);
  B.scrollTop = top;
}
function boardChanged(typing) { persist(); gallery(true); if (!typing) settings(); if (HOST) hostResize(); else draw(); }

/* ---------- Оболонка ---------- */
function penRow() {                                // колір і товщина ліній: для кнопки та для «Створити як обводки»
  var r = $("pen"), col = el("input", { type: "color", "aria-label": T("Колір ліній|Stroke color"), title: T("Колір ліній|Stroke color") });
  function upd() { if (S.strokes) changed(); else persist(); }
  var hex = el("input", { type: "text", maxlength: 7, spellcheck: "false", "aria-label": "HEX", title: "HEX" });
  col.value = hex.value = S.color; col.addEventListener("input", function () { S.color = hex.value = col.value.toUpperCase(); upd(); });
  hex.addEventListener("change", function () {
    var m = /^#?([0-9a-f]{6})$/i.exec(hex.value.trim()); if (m) { S.color = "#" + m[1].toUpperCase(); col.value = S.color; upd(); } hex.value = S.color;
  });
  var sw = number(S.sw, .1, 100, function (v) { S.sw = v; upd(); }, .1);
  sw.setAttribute("aria-label", T("Товщина, pt|Weight, pt")); sw.title = T("Товщина, pt|Weight, pt");
  r.innerHTML = ""; r.appendChild(col); r.appendChild(hex); r.appendChild(sw); r.appendChild(el("span", {}, "pt"));
  r.appendChild(el("button", { id: "toStroke", onclick: toStroke, title: T("Перетворити сітку в документі на звичайні лінії. Нова сітка їх не замінить|Turn the grid into regular paths. The next grid will not replace them") }, T("Зробити лініями|Convert to strokes")));
}
function chrome() {
  penRow();
  document.documentElement.lang = S.lang;
  document.querySelectorAll("[data-t]").forEach(function (e) { e.textContent = T(e.dataset.t); });
  document.querySelectorAll("[data-title]").forEach(function (e) { e.title = T(e.dataset.title); });
  [["tabs", S.tab], ["filter", S.filter], ["lang", S.lang]].forEach(function (x) {
    $(x[0]).querySelectorAll("button").forEach(function (b) { var on = b.dataset.v === x[1]; b.classList.toggle("active", on); b.setAttribute("aria-pressed", on); });
  });
  $("filter").style.visibility = S.tab === "grids" ? "" : "hidden";
  $("live").checked = S.live;
}
function bar(id, key) { $(id).addEventListener("click", function (e) { var v = e.target.dataset.v; if (!v) return; S[key] = v; persist(); chrome(); gallery(); settings(); if (key === "lang") { dims(); if (HOST) status(T("Готово до роботи.|Ready."), "idle"); else draw(); } }); }
bar("tabs", "tab"); bar("filter", "filter"); bar("lang", "lang");
$("live").addEventListener("change", function () { S.live = this.checked; persist(); if (S.live) apply(); });
$("apply").addEventListener("click", function () { if (busy && Date.now() - since > 15000) busy = false; apply(); persist(); });
$("clear").addEventListener("click", function () {
  clearTimeout(timer); timer = null; applied = null; pending = wantStroke = false;
  if (!HOST) { draw(); return; }
  CEP.evalScript("ggClear()").then(function (r) {
    if (r === "ok") { doc.grid = false; status(T("Сітку видалено.|Grid removed."), "idle"); }
    else if (r === "none") status(T("На цій монтажній області сітки немає.|There is no grid on this artboard."), "idle");
    else hostFail(r);
  });
});
$("svg").addEventListener("click", function () {
  var applied = snapshot();
  try { groups(applied); } catch (e) { if (!ERR[e]) throw e; status(T(ERR[e]), "error"); return; }
  var W = n(S.w * PT), H = n(S.h * PT);
  var out = '<svg xmlns="http://www.w3.org/2000/svg" width="' + W + 'pt" height="' + H + 'pt" viewBox="0 0 ' + W + " " + H + '">' +
    groups(applied).map(function (g, i) { return '<g id="' + g.id + (i ? "-2" : "") + '" ' + style(applied, i, g.id === "dots").replace(' vector-effect="non-scaling-stroke"', "") + ">" + toSVG(g.items) + "</g>"; }).join("") + "</svg>";
  if (HOST) {
    CEP.call("ggSave", "grid-" + applied.grid + ".svg", out).then(function (r) {
      if (r === "ok") status(T("SVG збережено.|SVG saved.")); else if (r !== "cancel") hostFail(r);
    });
    return;
  }
  var a = el("a", { href: URL.createObjectURL(new Blob([out], { type: "image/svg+xml" })), download: "grid-" + applied.grid + ".svg" });
  a.click(); setTimeout(function () { URL.revokeObjectURL(a.href); }, 1000);
});

$("author").addEventListener("click", function (e) { if (HOST) { e.preventDefault(); CEP.openURL(this.href); } });
chrome(); gallery(); settings();
if (HOST) {                                        // нічого не малюємо, доки користувач не вибере сітку
  document.body.classList.add("cep"); theme();
  status(T("Виберіть сітку.|Choose a grid."), "idle"); refresh();
  window.addEventListener("focus", refresh);
  document.body.addEventListener("mouseenter", function () { if (!busy) refresh(); });
  CEP.on("documentAfterActivate", refresh); CEP.on("documentAfterDeactivate", refresh);
  CEP.on("com.adobe.csxs.events.ThemeColorChanged", theme);
} else apply();
var act = document.querySelector(".tile.active"); if (act) act.scrollIntoView({ block: "nearest" });
})();
