/*
  РУШІЙ. Чиста геометрія без DOM, синтаксис ES3: панель рахує контури тут, а jsx/host.jsx лише малює їх.
  build(id, W, H, params) повертає масив контурів у pt, початок координат угорі ліворуч:
    {t:"rect",x,y,w,h} {t:"line",x1,y1,x2,y2} {t:"circle",x,y,r}
    {t:"poly",p:[x,y, x,y, ...]}  f:true позначає лінію згину (пунктир)
    {t:"curve",p:[x0,y0, c1x,c1y,c2x,c2y,x,y, ...]}   кубічні криві Безьє
*/
var GridEngine = (function () {
  var PHI = (1 + Math.sqrt(5)) / 2, K = 0.5522847498, EPS = 1e-6;

  function rect(x, y, w, h) { return { t: "rect", x: x, y: y, w: w, h: h }; }
  function line(a, b, c, d) { return { t: "line", x1: a, y1: b, x2: c, y2: d }; }
  function fold(a, b, c, d) { var l = line(a, b, c, d); l.f = true; return l; }
  function poly(p) { return { t: "poly", p: p }; }
  function area(W, H, m) {
    m = m || 0;
    if (m * 2 >= Math.min(W, H)) throw "margin";
    return { x: m, y: m, w: W - 2 * m, h: H - 2 * m };
  }
  function split(start, len, n, gap) {            // n рівних частин із проміжком gap
    var s = (len - gap * (n - 1)) / n, out = [], i;
    if (s <= 0) throw "gutter";
    for (i = 0; i < n; i++) out.push([start + i * (s + gap), s]);
    return out;
  }
  function weighted(start, len, w, gap) {         // частини з різною вагою
    var sum = 0, out = [], i, free = len - gap * (w.length - 1), p = start;
    if (free <= 0) throw "gutter";
    for (i = 0; i < w.length; i++) sum += w[i];
    for (i = 0; i < w.length; i++) { out.push([p, free * w[i] / sum]); p += free * w[i] / sum + gap; }
    return out;
  }
  function clip(A, x1, y1, x2, y2) {              // відсікання Ліанга–Барскі
    var dx = x2 - x1, dy = y2 - y1, t0 = 0, t1 = 1, i, r;
    var p = [-dx, dx, -dy, dy], q = [x1 - A.x, A.x + A.w - x1, y1 - A.y, A.y + A.h - y1];
    for (i = 0; i < 4; i++) {
      if (Math.abs(p[i]) < 1e-9) { if (q[i] < -EPS) return null; continue; }
      r = q[i] / p[i];
      if (p[i] < 0) { if (r > t0) t0 = r; } else if (r < t1) t1 = r;
    }
    if ((t1 - t0) * Math.sqrt(dx * dx + dy * dy) < 0.01) return null;
    return line(x1 + t0 * dx, y1 + t0 * dy, x1 + t1 * dx, y1 + t1 * dy);
  }
  function family(A, deg, step) {                 // паралельні лінії через центр
    var a = deg * Math.PI / 180, dx = Math.cos(a), dy = Math.sin(a), cx = A.x + A.w / 2, cy = A.y + A.h / 2;
    var L = A.w + A.h, half = (Math.abs(A.w * dy) + Math.abs(A.h * dx)) / 2, n = Math.floor(half / step), out = [], k, s, px, py;
    for (k = -n; k <= n; k++) {
      px = cx - dy * k * step; py = cy + dx * k * step;
      s = clip(A, px - dx * L, py - dy * L, px + dx * L, py + dy * L);
      if (s) out.push(s);
    }
    return out;
  }
  function crossLines(A, f) {
    var o = [], i;
    for (i = 0; i < f.length; i++) o.push(line(A.x + A.w * f[i], A.y, A.x + A.w * f[i], A.y + A.h));
    for (i = 0; i < f.length; i++) o.push(line(A.x, A.y + A.h * f[i], A.x + A.w, A.y + A.h * f[i]));
    return o;
  }
  function cells(cols, y, h) {
    var o = [], i;
    for (i = 0; i < cols.length; i++) o.push(rect(cols[i][0], y, cols[i][1], h));
    return o;
  }
  var ORIGIN = { c: [.5, .5], tl: [0, 0], t: [.5, 0], tr: [1, 0], l: [0, .5], r: [1, .5], bl: [0, 1], b: [.5, 1], br: [1, 1] };
  function quadrants(o) {                         // чверті, у які дивиться точка відліку
    var q = [];
    if (o[0] < 1 && o[1] < 1) q.push(0);
    if (o[0] > 0 && o[1] < 1) q.push(1);
    if (o[0] > 0 && o[1] > 0) q.push(2);
    if (o[0] < 1 && o[1] > 0) q.push(3);
    if (q.length === 2 && q[0] === 0 && q[1] === 3) q = [3, 0];
    return q;
  }

  var B = {};
  B.columns = function (W, H, p) { var A = area(W, H, p.margin); return cells(split(A.x, A.w, p.cols, p.gutter), A.y, A.h); };
  B.modular = function (W, H, p) {
    var A = area(W, H, p.margin), c = split(A.x, A.w, p.cols, p.gutter), r = split(A.y, A.h, p.rows, p.gutter), o = [], i, j;
    if (p.style === "cells") { for (j = 0; j < r.length; j++) o = o.concat(cells(c, r[j][0], r[j][1])); return o; }
    for (i = 0; i < c.length; i++) for (j = 0; j < 2; j++) o.push(line(c[i][0] + j * c[i][1], A.y, c[i][0] + j * c[i][1], A.y + A.h));
    for (i = 0; i < r.length; i++) for (j = 0; j < 2; j++) o.push(line(A.x, r[i][0] + j * r[i][1], A.x + A.w, r[i][0] + j * r[i][1]));
    return o;
  };
  B.concentric = function (W, H, p) {
    var A = area(W, H, p.margin), o = ORIGIN[p.origin], cx = A.x + A.w * o[0], cy = A.y + A.h * o[1], out = [], i, k;
    var R = Math.min(o[0] === .5 ? A.w / 2 : A.w, o[1] === .5 ? A.h / 2 : A.h), q = quadrants(o);
    for (i = 1; i <= p.rings; i++) {
      var r = R * i / p.rings;
      if (q.length === 4) { out.push({ t: "circle", x: cx, y: cy, r: r }); continue; }
      var a = q[0] * Math.PI / 2, pts = [cx + r * Math.cos(a), cy + r * Math.sin(a)];
      for (k = 0; k < q.length; k++) {
        a = q[k] * Math.PI / 2; var b = a + Math.PI / 2, ca = Math.cos(a), sa = Math.sin(a), cb = Math.cos(b), sb = Math.sin(b);
        pts.push(cx + r * (ca - K * sa), cy + r * (sa + K * ca), cx + r * (cb + K * sb), cy + r * (sb - K * cb), cx + r * cb, cy + r * sb);
      }
      out.push({ t: "curve", p: pts });
    }
    return out;
  };
  B.radial = function (W, H, p) {
    var A = area(W, H, p.margin), o = ORIGIN[p.origin], cx = A.x + A.w * o[0], cy = A.y + A.h * o[1], q = quadrants(o), out = [], i, L = W + H;
    for (i = 0; i < p.rays; i++) {
      var a = q.length === 4 ? 2 * Math.PI * i / p.rays : q[0] * Math.PI / 2 + q.length * Math.PI / 2 * i / Math.max(1, p.rays - 1);
      var s = clip(A, cx, cy, cx + L * Math.cos(a), cy + L * Math.sin(a));
      if (s) out.push(s);
    }
    return out;
  };
  B.armature = function (W, H, p) {
    var A = area(W, H, p.margin), l = A.x, t = A.y, r = l + A.w, b = t + A.h, mx = l + A.w / 2, my = t + A.h / 2;
    return [line(l, t, r, b), line(r, t, l, b), line(l, t, mx, b), line(l, t, r, my), line(r, t, mx, b), line(r, t, l, my),
            line(l, b, mx, t), line(l, b, r, my), line(r, b, mx, t), line(r, b, l, my)];
  };
  B.goldenFrames = function (W, H, p) {
    var A = area(W, H, p.margin), o = [], i, k = 1;
    for (i = 0; i < p.frames; i++, k /= PHI) o.push(rect(A.x + A.w * (1 - k) / 2, A.y + A.h * (1 - k) / 2, A.w * k, A.h * k));
    return o;
  };
  B.bento = function (W, H, p) {
    var A = area(W, H, p.margin), g = p.gutter, o = [], i, ux = (A.w + g) / 12, uy = (A.h + g) / 12;
    if (ux * 2 <= g || uy * 2 <= g) throw "gutter";
    for (i = 0; i < p.cells.length; i++) { var c = p.cells[i]; o.push(rect(A.x + c[0] * ux, A.y + c[1] * uy, c[2] * ux - g, c[3] * uy - g)); }
    return o;
  };
  B.hierarchical = function (W, H, p) {
    var A = area(W, H, p.margin), r = weighted(A.y, A.h, [p.a, p.b, p.c], p.gutter), o = [], i;
    for (i = 0; i < 3; i++) o.push(rect(A.x, r[i][0], A.w, r[i][1]));
    return o;
  };
  B.asym = function (W, H, p) { var A = area(W, H, p.margin); return cells(weighted(A.x, A.w, [p.a, p.b, p.c], p.gutter), A.y, A.h); };
  B.compound = function (W, H, p) {
    var A = area(W, H, p.margin);
    return cells(split(A.x, A.w, p.a, p.gutter), A.y, A.h).concat(cells(split(A.x, A.w, p.b, p.gutter), A.y, A.h));
  };
  B.headerFooter = function (W, H, p) {
    var A = area(W, H, p.margin), h = A.h * p.head / 100, f = A.h * p.foot / 100, mid = A.h - h - f - 2 * p.gutter;
    if (mid <= 0) throw "gutter";
    return [rect(A.x, A.y, A.w, h)].concat(cells(split(A.x, A.w, p.cols, p.gutter), A.y + h + p.gutter, mid), [rect(A.x, A.y + A.h - f, A.w, f)]);
  };
  B.manuscript = function (W, H, p) {
    var w = W - p.inner - p.outer, h = H - p.top - p.bottom;
    if (w <= 0 || h <= 0) throw "margin";
    return [rect(p.inner, p.top, w, h)];
  };
  B.baseline = function (W, H, p) {
    var A = area(W, H, p.margin), o = [], y;
    for (y = A.y + p.offset; y <= A.y + A.h + EPS; y += p.step) o.push(line(A.x, y, A.x + A.w, y));
    return o;
  };
  B.editorial = function (W, H, p) {
    var A = area(W, H, p.margin), w = W / 2 - p.margin - p.spine;
    if (w <= 0) throw "margin";
    return cells(split(A.x, w, p.cols, p.gutter), A.y, A.h).concat([line(W / 2, 0, W / 2, H)], cells(split(W / 2 + p.spine, w, p.cols, p.gutter), A.y, A.h));
  };
  B.thirds = function (W, H, p) { var A = area(W, H, p.margin); return [rect(A.x, A.y, A.w, A.h)].concat(crossLines(A, [1 / 3, 2 / 3])); };
  B.fifths = function (W, H, p) { var A = area(W, H, p.margin); return [rect(A.x, A.y, A.w, A.h)].concat(crossLines(A, [.2, .4, .6, .8])); };
  B.goldenSection = function (W, H, p) { return crossLines(area(W, H, p.margin), [1 - 1 / PHI, 1 / PHI]); };
  B.spiral = function (W, H, p) {
    var A = area(W, H, p.margin), x = 0, y = 0, w = PHI, h = 1, o = [], L = [], C = [], i, s;
    for (i = 0; i < 9; i++) {
      s = Math.min(w, h);
      if (i % 4 === 0) { L.push([x + s, y, x + s, y + h]); C.push([x + s, y + s, s, -1, 0, 0, -1]); x += s; w -= s; }
      else if (i % 4 === 1) { L.push([x, y + s, x + w, y + s]); C.push([x, y + s, s, 0, -1, 1, 0]); y += s; h -= s; }
      else if (i % 4 === 2) { L.push([x + w - s, y, x + w - s, y + h]); C.push([x + w - s, y, s, 1, 0, 0, 1]); w -= s; }
      else { L.push([x, y + h - s, x + w, y + h - s]); C.push([x + w, y + h - s, s, 0, 1, -1, 0]); h -= s; }
    }
    var kx = Math.min(A.w / PHI, A.h), ky = kx;
    if (p.fit === "stretch") { kx = A.w / PHI; ky = A.h; }
    var fx = p.flip === "h" || p.flip === "hv", fy = p.flip === "v" || p.flip === "hv";
    var ox = A.x + (A.w - PHI * kx) / 2, oy = A.y + A.h - ky;
    function X(v) { return ox + (fx ? PHI - v : v) * kx; }
    function Y(v) { return oy + (fy ? 1 - v : v) * ky; }
    o.push(rect(ox, oy, PHI * kx, ky));
    for (i = 0; i < L.length; i++) o.push(line(X(L[i][0]), Y(L[i][1]), X(L[i][2]), Y(L[i][3])));
    for (i = 0; i < C.length; i++) {
      var q = C[i], r = q[2];
      o.push({ t: "curve", p: [X(q[0] + r * q[3]), Y(q[1] + r * q[4]),
        X(q[0] + r * (q[3] + K * q[5])), Y(q[1] + r * (q[4] + K * q[6])),
        X(q[0] + r * (q[5] + K * q[3])), Y(q[1] + r * (q[6] + K * q[4])),
        X(q[0] + r * q[5]), Y(q[1] + r * q[6])] });
    }
    return o;
  };
  B.fibonacci = function (W, H, p) {
    var A = area(W, H, p.margin), f = [1, 1], i, sum = 0, acc = 0, o = [];
    while (f.length < p.n) f.push(f[f.length - 1] + f[f.length - 2]);
    for (i = 0; i < p.n; i++) sum += f[i];
    for (i = 0; i < p.n - 1; i++) {
      acc += f[i];
      if (p.dir === "cols") o.push(line(A.x + A.w * acc / sum, A.y, A.x + A.w * acc / sum, A.y + A.h));
      else o.push(line(A.x, A.y + A.h * acc / sum, A.x + A.w, A.y + A.h * acc / sum));
    }
    return o;
  };
  B.ratio = function (W, H, p) {
    var A = area(W, H, p.margin), R = { r2: Math.SQRT2, r3: Math.sqrt(3), r5: Math.sqrt(5), phi: PHI, s: 1, "43": 4 / 3, "32": 1.5, "169": 16 / 9 }[p.prop];
    if (p.orient === "p") R = 1 / R;
    var w = Math.min(A.w, A.h * R), h = w / R, x = A.x + (A.w - w) / 2, y = A.y + (A.h - h) / 2;
    return [rect(x, y, w, h), line(x, y, x + w, y + h), line(x + w, y, x, y + h)];
  };
  B.villard = function (W, H, p) {
    var A = area(W, H, p.margin), l = A.x, t = A.y, r = l + A.w, b = t + A.h, m = l + A.w / 2;
    return [line(l, t, r, b), line(r, t, l, b), line(l, b, m, t), line(r, b, m, t)].concat(crossLines(A, [1 / 3, 2 / 3]));
  };
  B.dots = function (W, H, p) {
    var A = area(W, H, p.margin), o = [], i, j;
    if (p.cols * p.rows > 1000) throw "dots";
    for (j = 0; j < p.rows; j++) for (i = 0; i < p.cols; i++)
      o.push({ t: "circle", dot: true, x: A.x + A.w * (i + .5) / p.cols, y: A.y + A.h * (j + .5) / p.rows, r: p.size / 2 });
    return o;
  };
  B.isometric = function (W, H, p) { var A = area(W, H, p.margin); return family(A, 90, p.step).concat(family(A, 30, p.step), family(A, -30, p.step)); };
  B.triangular = function (W, H, p) { var A = area(W, H, p.margin); return family(A, 0, p.step).concat(family(A, 60, p.step), family(A, -60, p.step)); };
  B.hex = function (W, H, p) {
    var A = area(W, H, p.margin), R = p.size, h = Math.sqrt(3) * R, o = [], seen = {}, i, j, k;
    for (i = 0; (i * 1.5 - 1) * R < A.w; i++) for (j = 0; (j - .5) * h < A.h; j++) {
      var cx = A.x + R / 2 + i * 1.5 * R, cy = A.y + j * h + (i % 2 ? 0 : h / 2);
      for (k = 0; k < 6; k++) {
        var a = k * Math.PI / 3, b = a + Math.PI / 3;
        var x1 = cx + R * Math.cos(a), y1 = cy + R * Math.sin(a), x2 = cx + R * Math.cos(b), y2 = cy + R * Math.sin(b);
        var key = Math.round(x1 + x2) + "_" + Math.round(y1 + y2);
        if (seen[key]) continue;                  // спільне ребро малюємо один раз
        seen[key] = 1;
        var s = clip(A, x1, y1, x2, y2);
        if (s) o.push(s);
      }
    }
    return o;
  };
  B.diagonal = function (W, H, p) {
    var A = area(W, H, p.margin), q = Math.SQRT1_2, S = (A.w + A.h) * q, L = A.w + A.h, o = [rect(A.x, A.y, A.w, A.h)], n, i, k;
    function add(n, dn) {
      var c = split(0, S, n, p.gutter);
      for (i = 0; i < n - 1; i++) for (k = 0; k < 2; k++) {
        var d = k ? c[i + 1][0] : c[i][0] + c[i][1];
        var x = A.x + d * q, y = dn ? A.y + A.h - d * q : A.y + d * q, v = dn ? 1 : -1;
        var s = clip(A, x - L, y - v * L, x + L, y + v * L);
        if (s) o.push(s);
      }
    }
    add(p.cols, true); add(p.rows, false);
    return o;
  };

  // Веб-макет. blocks: {k:"header|footer|left|right", s:%} або {k:"sec", s:частка висоти, n:колонки}.
  // side "full": сайдбари на всю висоту, "in": між шапкою і футером. rect.b — індекс блоку.
  B.web = function (W, H, p) {
    var A = area(W, H, p.margin), g = p.gutter, o = [], one = {}, sec = [], i, j;
    for (i = 0; i < p.blocks.length; i++) if (p.blocks[i].k === "sec") sec.push(i); else one[p.blocks[i].k] = i;
    function put(b, x, y, w, h) {
      if (w <= EPS || h <= EPS) throw "gutter";
      var r = rect(x, y, w, h); r.b = b; o.push(r);
    }
    function sides(R) {
      var l = "left" in one ? A.w * p.blocks[one.left].s / 100 : 0, r = "right" in one ? A.w * p.blocks[one.right].s / 100 : 0;
      if (l) put(one.left, R.x, R.y, l, R.h);
      if (r) put(one.right, R.x + R.w - r, R.y, r, R.h);
      return { x: R.x + (l ? l + g : 0), y: R.y, w: R.w - (l ? l + g : 0) - (r ? r + g : 0), h: R.h };
    }
    function caps(R) {
      var h = "header" in one ? A.h * p.blocks[one.header].s / 100 : 0, f = "footer" in one ? A.h * p.blocks[one.footer].s / 100 : 0;
      if (h) put(one.header, R.x, R.y, R.w, h);
      if (f) put(one.footer, R.x, R.y + R.h - f, R.w, f);
      return { x: R.x, y: R.y + (h ? h + g : 0), w: R.w, h: R.h - (h ? h + g : 0) - (f ? f + g : 0) };
    }
    var M = p.side === "full" ? caps(sides(A)) : sides(caps(A));
    if (sec.length) {
      var ws = [], rows, cols;
      if (M.w <= 0 || M.h <= 0) throw "gutter";
      for (i = 0; i < sec.length; i++) ws.push(p.blocks[sec[i]].s);
      rows = weighted(M.y, M.h, ws, g);
      for (i = 0; i < sec.length; i++) {
        cols = split(M.x, M.w, p.blocks[sec[i]].n, g);
        for (j = 0; j < cols.length; j++) put(sec[i], cols[j][0], rows[i][0], cols[j][1], rows[i][1]);
      }
    }
    return o;
  };
  // Друк: монтажна область = обрізний формат. Розміри в мм.
  B.print = function (W, H, p) {
    var mm = 72 / 25.4, b = p.bleed * mm, s = p.safe * mm, c = p.comp * mm, v = p.dir === "v", L = v ? W : H, m, w, o = [], i, x = 0;
    if (p.fold === "half") w = [L / 2, L / 2];
    else if (p.fold === "c") { m = (L + c) / 3; w = [m, m, m - c]; }         // клапан, що ховається всередину, вужчий
    else if (p.fold === "z") w = [L / 3, L / 3, L / 3];
    else if (p.fold === "gate") { m = (L + 2 * c) / 4; w = [m - c, m, m, m - c]; }
    else w = [L];
    if (p.flap === "start") w.reverse();
    if (b) o.push(rect(-b, -b, W + 2 * b, H + 2 * b));
    o.push(rect(0, 0, W, H));
    for (i = 0; i < w.length; i++) {
      if (w[i] <= 2 * s || (v ? H : W) <= 2 * s) throw "margin";
      if (s) o.push(v ? rect(x + s, s, w[i] - 2 * s, H - 2 * s) : rect(s, x + s, W - 2 * s, w[i] - 2 * s));
      x += w[i];
      if (i < w.length - 1) o.push(v ? fold(x, -b, x, H + b) : fold(-b, x, W + b, x));
    }
    return o;
  };

  // Безпечні зони: [ширина, висота, зверху, справа, знизу, зліва] у px. Джерела — у README.
  var NET = {
    stories: [1080, 1920, 269, 65, 384, 65], reels: [1080, 1920, 269, 65, 672, 65],
    tiktok: [1080, 1920, 240, 120, 660, 120], shorts: [1080, 1920, 288, 192, 672, 48],
    banner: [2560, 1440, 508.5, 507, 508.5, 507]
  };
  B.social = function (W, H, p) {
    var f = NET[p.net], k = Math.min(W / f[0], H / f[1]), w = f[0] * k, h = f[1] * k, x = (W - w) / 2, y = (H - h) / 2;
    var o = [rect(x, y, w, h), rect(x + f[5] * k, y + f[2] * k, w - (f[3] + f[5]) * k, h - (f[2] + f[4]) * k)];
    var c = { "34": 4 / 3, "45": 5 / 4, "11": 1 }[p.crop];
    if (c && w * c < h) o.push(rect(x, y + (h - w * c) / 2, w, w * c));
    return o;
  };

  // Логотип. box: [x, y, w, h] знака на монтажній області; без нього — квадрат по центру.
  B.logo = function (W, H, p) {
    var s = Math.min(W, H) / 2, b = p.box || [(W - s) / 2, (H - s) / 2, s, s], w = b[2], h = b[3], cx = b[0] + w / 2, cy = b[1] + h / 2;
    var u = Math.max(w, h) / p.n, c = p.clear * u, F = { x: b[0] - c, y: b[1] - c, w: w + 2 * c, h: h + 2 * c };
    var o = [rect(b[0], b[1], w, h)], d, i, r, half = p.n % 2 ? .5 : 0;
    if (c) o.push(rect(F.x, F.y, F.w, F.h));
    function v(x) { o.push(line(x, F.y, x, F.y + F.h)); }
    function g(y) { o.push(line(F.x, y, F.x + F.w, y)); }
    function edge(d, a) { return Math.abs(d - a / 2 - c) < .01; }
    v(cx); g(cy);
    for (d = half ? u / 2 : u; d < F.w / 2 + EPS; d += u) if (!edge(d, w)) { v(cx - d); v(cx + d); }
    for (d = half ? u / 2 : u; d < F.h / 2 + EPS; d += u) if (!edge(d, h)) { g(cy - d); g(cy + d); }
    if (p.circles === "base") r = [Math.min(w, h) / 2, Math.sqrt(w * w + h * h) / 2];
    else if (p.circles === "phi") { r = [Math.max(w, h) / 2]; for (i = 0; i < 4; i++) r.push(r[i] / PHI); }
    else r = [];
    for (i = 0; i < r.length; i++) o.push({ t: "circle", x: cx, y: cy, r: r[i] });
    if (p.diag === "y") o.push(line(b[0], b[1], b[0] + w, b[1] + h), line(b[0] + w, b[1], b[0], b[1] + h));
    return o;
  };

  // Модулі, висота й проміжки яких кратні інтерліньяжу.
  function modLines(H, p) {
    var total = Math.floor((H - 2 * p.margin) / p.lead + EPS), n = Math.floor((total - (p.rows - 1) * p.gl) / p.rows);
    if (n < 1) throw "lead";
    return n;
  }
  B.modbase = function (W, H, p) {
    var A = area(W, H, p.margin), n = modLines(H, p), g = p.gl * p.lead, c = split(A.x, A.w, p.cols, g), o = [], i;
    for (i = 0; i < p.rows; i++) o = o.concat(cells(c, A.y + i * (n * p.lead + g), n * p.lead));
    if (p.lines === "y") for (i = 1; i < p.rows * n + (p.rows - 1) * p.gl; i++) o.push(line(A.x, A.y + i * p.lead, A.x + A.w, A.y + i * p.lead));
    return o;
  };

  // Перспектива: лінія горизонту та промені з 1, 2 або 3 точок сходу.
  B.perspective = function (W, H, p) {
    var A = area(W, H, p.margin), hy = A.y + A.h * p.hor / 100, cx = A.x + A.w * p.vx / 100, o = [line(A.x, hy, A.x + A.w, hy)], i, j, k, n, s;
    var C = [[A.x, A.y], [A.x + A.w, A.y], [A.x + A.w, A.y + A.h], [A.x, A.y + A.h]];
    function fan(vx, vy, ref, skip) {
      var lo = 9, hi = -9, far = 0, a, step, q;
      for (i = 0; i < 4; i++) {
        a = Math.atan2(C[i][1] - vy, C[i][0] - vx) - ref;
        a = Math.atan2(Math.sin(a), Math.cos(a));
        lo = Math.min(lo, a); hi = Math.max(hi, a); far = Math.max(far, Math.abs(C[i][0] - vx) + Math.abs(C[i][1] - vy));
      }
      step = (hi - lo) / p.rays;
      for (k = Math.ceil(lo / step); k <= Math.floor(hi / step); k++) {
        if (skip && k === 0) continue;
        a = ref + k * step; q = clip(A, vx, vy, vx + 2 * far * Math.cos(a), vy + 2 * far * Math.sin(a));
        if (q) o.push(q);
      }
    }
    if (p.pts === "1") {
      n = Math.max(1, Math.round(p.rays / 4));
      for (i = 0; i < 4; i++) for (j = 0; j < n; j++) {
        s = C[(i + 1) % 4]; s = clip(A, cx, hy, C[i][0] + (s[0] - C[i][0]) * j / n, C[i][1] + (s[1] - C[i][1]) * j / n);
        if (s) o.push(s);
      }
      for (i = 0; i < p.depth; i++) { k = 1 / (1 + i * .5); o.push(rect(cx + (A.x - cx) * k, hy + (A.y - hy) * k, A.w * k, A.h * k)); }
      return o;
    }
    k = A.w * p.dist / 100;
    var L = A.x - k, R = A.x + A.w + k, D = A.h * p.dist / 100;
    fan(L, hy, 0, true); fan(R, hy, Math.PI, true);
    if (p.pts === "3") { if (p.third === "down") fan(cx, A.y + A.h + D, -Math.PI / 2); else fan(cx, A.y - D, Math.PI / 2); }
    else o.push(line(cx, A.y, cx, A.y + A.h));
    return o;
  };

  // Розкладка виробу на аркуш. Розміри в мм, монтажна область = аркуш.
  function sheet(W, H, p) {
    var mm = 72 / 25.4, g = (2 * p.bleed + p.gap) * mm, best = null, t, i;
    for (i = 0; i < 2; i++) {
      if (p.rot === "0" && i || p.rot === "90" && !i) continue;
      t = { w: (i ? p.h : p.w) * mm, h: (i ? p.w : p.h) * mm, g: g, turned: !!i };
      t.cols = Math.floor((W - 2 * p.edge * mm + g) / (t.w + g) + 1e-4);
      t.rows = Math.floor((H - 2 * p.edge * mm + g) / (t.h + g) + 1e-4);
      if (t.cols > 0 && t.rows > 0 && (!best || t.cols * t.rows > best.cols * best.rows)) best = t;
    }
    if (!best) throw "fit";
    best.x = (W - best.cols * (best.w + g) + g) / 2; best.y = (H - best.rows * (best.h + g) + g) / 2;
    return best;
  }
  B.impose = function (W, H, p) {
    var mm = 72 / 25.4, t = sheet(W, H, p), b = p.bleed * mm, o = [], i, j, k, x, y, last;
    if (t.cols * t.rows > 2500) throw "many";
    for (j = 0; j < t.rows; j++) for (i = 0; i < t.cols; i++) {
      x = t.x + i * (t.w + t.g); y = t.y + j * (t.h + t.g);
      o.push(rect(x, y, t.w, t.h));
      if (b) o.push(rect(x - b, y - b, t.w + 2 * b, t.h + 2 * b));
    }
    if (!p.marks) return o;
    var off = b + mm, len = p.marks * mm, x2 = t.x + t.cols * (t.w + t.g) - t.g, y2 = t.y + t.rows * (t.h + t.g) - t.g;
    for (last = -1e9, i = 0; i < t.cols; i++) for (k = 0; k < 2; k++) {
      x = t.x + i * (t.w + t.g) + k * t.w; if (x - last < .01) continue; last = x;
      o.push(line(x, t.y - off - len, x, t.y - off), line(x, y2 + off, x, y2 + off + len));
    }
    for (last = -1e9, j = 0; j < t.rows; j++) for (k = 0; k < 2; k++) {
      y = t.y + j * (t.h + t.g) + k * t.h; if (y - last < .01) continue; last = y;
      o.push(line(t.x - off - len, y, t.x - off, y), line(x2 + off, y, x2 + off + len, y));
    }
    return o;
  };

  // Квадратна сітка (міліметрівка).
  B.square = function (W, H, p) {
    var A = area(W, H, p.margin), s = p.step * (p.unit === "mm" ? 72 / 25.4 : 1), o = [], x = A.x, y = A.y, w = A.w, h = A.h, i, nx, ny;
    if (p.fit === "whole") {
      nx = Math.floor(A.w / s + 1e-4); ny = Math.floor(A.h / s + 1e-4);
      if (nx < 1 || ny < 1) throw "small";
      w = nx * s; h = ny * s; x += (A.w - w) / 2; y += (A.h - h) / 2;
    }
    if (w / s + h / s > 6000) throw "many";
    o.push(rect(x, y, w, h));
    for (i = 1; i * s < w - .01; i++) o.push(line(x + i * s, y, x + i * s, y + h));
    for (i = 1; i * s < h - .01; i++) o.push(line(x, y + i * s, x + w, y + i * s));
    return o;
  };

  // Леттеринг: верхні виносні, рядкові, базова, нижні виносні та лінії нахилу.
  function letterRows(H, p) {
    var r = p.x * (1 + p.asc / 100 + p.desc / 100), n = Math.floor((H - 2 * p.margin + p.gap) / (r + p.gap) + 1e-6);
    if (n < 1) throw "small";
    return { h: r, n: n };
  }
  B.lettering = function (W, H, p) {
    var A = area(W, H, p.margin), r = letterRows(H, p), o = [], i, k, y, t, last;
    for (i = 0; i < r.n; i++) {
      y = A.y + i * (r.h + p.gap); t = [y, y + p.x * p.asc / 100, y + p.x * (1 + p.asc / 100), y + r.h];
      for (last = -1, k = 0; k < 4; k++) { if (t[k] - last < .01) continue; last = t[k]; o.push(line(A.x, t[k], A.x + A.w, t[k])); }
    }
    if (p.sstep) o = o.concat(family({ x: A.x, y: A.y, w: A.w, h: r.n * (r.h + p.gap) - p.gap }, -p.slant, p.sstep));
    return o;
  };

  // Ключові форми іконки: коло = жива зона, квадрат 90%, прямокутники 80% × 100%.
  B.icon = function (W, H, p) {
    var A = area(W, H, p.margin), s = Math.min(A.w, A.h), x = A.x + (A.w - s) / 2, y = A.y + (A.h - s) / 2, u = s / p.n, L = s - 2 * p.pad * u, c = x + s / 2, d = y + s / 2, o = [rect(x, y, s, s)], i;
    if (L <= 0) throw "small";
    function mid(w, h) { o.push(rect(c - w / 2, d - h / 2, w, h)); }
    if (p.pad) mid(L, L);
    if (p.px === "y") for (i = 1; i < p.n; i++) o.push(line(x + i * u, y, x + i * u, y + s), line(x, y + i * u, x + s, y + i * u));
    if (p.keys === "y") { o.push({ t: "circle", x: c, y: d, r: L / 2 }); mid(L * .9, L * .9); mid(L * .8, L); mid(L, L * .8); }
    if (p.axes === "y") o.push(line(c, y, c, y + s), line(x, d, x + s, d), line(x, y, x + s, y + s), line(x + s, y, x, y + s));
    return o;
  };

  // Календар: заголовок, 7 днів тижня і комірки точно за датами місяця.
  B.calendar = function (W, H, p) {
    var A = area(W, H, p.margin), g = p.gutter, o = [], i, c, r, gap = g * 4;
    function month(x, y, w, h, m) {
      var first = (new Date(p.year, m, 1).getDay() - (p.start === "mon" ? 1 : 0) + 7) % 7, days = new Date(p.year, m + 1, 0).getDate();
      var rows = p.per === "year" ? 6 : Math.ceil((first + days) / 7), col = split(x, w, 7, g), i, k, t = p.head, row;
      row = weighted(y, h, t ? [t, 6, 94 - t] : [6, 94], g);
      if (t) { o.push(rect(x, row[0][0], w, row[0][1])); row.shift(); }
      o = o.concat(cells(col, row[0][0], row[0][1]));
      row = split(row[1][0], row[1][1], rows, g);
      for (i = 0; i < days; i++) { k = first + i; o.push(rect(col[k % 7][0], row[Math.floor(k / 7)][0], col[k % 7][1], row[Math.floor(k / 7)][1])); }
    }
    if (p.per === "month") { month(A.x, A.y, A.w, A.h, +p.month); return o; }
    c = split(A.x, A.w, A.w > A.h ? 4 : 3, gap); r = split(A.y, A.h, 12 / c.length, gap);
    for (i = 0; i < 12; i++) month(c[i % c.length][0], r[Math.floor(i / c.length)][0], c[0][1], r[0][1], i);
    return o;
  };

  // Обкладинка: задня сторінка, корінець, передня, за потреби клапани. Мм.
  function coverSize(p) { var s = p.pages / 2 * p.paper / 1000; return { spine: s, w: 2 * p.w + s + 2 * p.flap, h: p.h }; }
  function place(W, H, w, h) {                     // центр монтажної області; виріб має вміститися
    if (w > W + .5 || h > H + .5) throw "board";
    return [(W - w) / 2, (H - h) / 2];
  }
  B.cover = function (W, H, p) {
    var mm = 72 / 25.4, z = coverSize(p), w = z.w * mm, h = z.h * mm, q = place(W, H, w, h), x = q[0], y = q[1], b = p.bleed * mm, s = p.safe * mm, o = [], i;
    var part = [p.flap, p.w, z.spine, p.w, p.flap];
    if (b) o.push(rect(x - b, y - b, w + 2 * b, h + 2 * b));
    o.push(rect(x, y, w, h));
    for (i = 0; i < 5; i++) {
      var pw = part[i] * mm; if (!pw) continue;
      if (x > q[0] + .01) o.push(fold(x, y - b, x, y + h + b));
      if (s && i !== 2) { if (pw <= 2 * s || h <= 2 * s) throw "margin"; o.push(rect(x + s, y + s, pw - 2 * s, h - 2 * s)); }
      x += pw;
    }
    return o;
  };

  // Розгортка коробки з клапанами: клейовий клапан, перед, бік, зад, бік. Мм.
  function boxSize(p) { return { w: p.glue + 2 * p.w + 2 * p.d, h: p.h + 2 * p.d + 2 * p.tuck }; }
  B.box = function (W, H, p) {
    var mm = 72 / 25.4, z = boxSize(p), q = place(W, H, z.w * mm, z.h * mm), w = p.w * mm, d = p.d * mm, h = p.h * mm, g = p.glue * mm, t = p.tuck * mm;
    var x0 = q[0] + g, x1 = x0 + w, x2 = x1 + d, x3 = x2 + w, x4 = x3 + d, T = q[1] + t + d, N = T + h, s = Math.min(g, h / 4), r = Math.min(t / 2, w / 6), e = Math.min(w / 2, d + t), c = d / 8, o = [], i;
    o.push(poly([x0, T, q[0], T + s, q[0], N - s, x0, N]), line(x4, T, x4, N));
    for (i = 0; i < 2; i++) {
      var y = i ? N : T, k = i ? 1 : -1;
      o.push(line(x0, y, x1, y));
      o.push(poly([x1, y, x1 + c, y + k * e, x2 - c, y + k * e, x2, y]));
      o.push(poly([x2, y, x2, y + k * d, x2 + r, y + k * (d + t), x3 - r, y + k * (d + t), x3, y + k * d, x3, y]));
      o.push(poly([x3, y, x3 + c, y + k * e, x4 - c, y + k * e, x4, y]));
      o.push(fold(x1, y, x2, y), fold(x2, y, x3, y), fold(x3, y, x4, y), fold(x2, y + k * d, x3, y + k * d));
    }
    o.push(fold(x0, T, x0, N), fold(x1, T, x1, N), fold(x2, T, x2, N), fold(x3, T, x3, N));
    return o;
  };

  // Полярна: кола, сектори, пелюстки. Для печаток, медалей, мандал, циферблатів.
  B.polar = function (W, H, p) {
    var A = area(W, H, p.margin), R = Math.min(A.w, A.h) / 2, x = A.x + A.w / 2, y = A.y + A.h / 2, q = R * p.inner / 100, o = [], i, a;
    for (i = 0; i < p.rings; i++) o.push({ t: "circle", x: x, y: y, r: p.rings === 1 ? R : q ? q + (R - q) * i / (p.rings - 1) : R * (i + 1) / p.rings });
    for (i = 0; i < p.rays; i++) {
      a = 2 * Math.PI * i / p.rays - Math.PI / 2;
      o.push(line(x + q * Math.cos(a), y + q * Math.sin(a), x + R * Math.cos(a), y + R * Math.sin(a)));
    }
    for (i = 0; i < p.petals; i++) {
      a = 2 * Math.PI * i / p.petals - Math.PI / 2;
      o.push({ t: "circle", x: x + R / 2 * Math.cos(a), y: y + R / 2 * Math.sin(a), r: R / 2 });
    }
    return o;
  };

  // Випадкове бенто на решітці 12×12. Закріплені комірки лишаються на місці.
  function randomBento(n, locked, rnd) {
    var best = null, tries, i;
    function inside(a, r) { return a[0] >= r[0] && a[1] >= r[1] && a[0] + a[2] <= r[0] + r[2] && a[1] + a[3] <= r[1] + r[3]; }
    function same(a, b) { return a[0] === b[0] && a[1] === b[1] && a[2] === b[2] && a[3] === b[3]; }
    function cuts(r, min) {
      var o = [], ax, c, j, ok;
      for (ax = 0; ax < 2; ax++) for (c = r[ax] + min; c <= r[ax] + r[ax + 2] - min; c++) {
        ok = true;
        for (j = 0; j < locked.length; j++) if (inside(locked[j], r) && locked[j][ax] < c && locked[j][ax] + locked[j][ax + 2] > c) ok = false;
        if (ok) o.push([ax, c]);
      }
      return o;
    }
    for (tries = 0; tries < 4000; tries++) {
      var R = [[0, 0, 12, 12]], guard = 0;
      while (guard++ < 60) {
        var pick = -1, must = false, big = 0;
        for (i = 0; i < R.length; i++) {
          var has = false, eq = false, j;
          for (j = 0; j < locked.length; j++) if (inside(locked[j], R[i])) { has = true; if (same(locked[j], R[i])) eq = true; }
          if (eq) continue;
          if (has) { pick = i; must = true; break; }
          var s = R[i][2] * R[i][3] * (.5 + rnd());
          if (s > big) { big = s; pick = i; }
        }
        if (!must && R.length >= n) break;
        if (pick < 0) break;
        var r = R[pick], cs = cuts(r, 3);
        if (!cs.length) cs = cuts(r, 2);
        if (!cs.length && must) cs = cuts(r, 1);
        if (!cs.length) break;
        var c = cs[Math.floor(rnd() * cs.length)], a = r.slice(0), b = r.slice(0), ax = c[0];
        a[ax + 2] = c[1] - r[ax]; b[ax] = c[1]; b[ax + 2] = r[ax] + r[ax + 2] - c[1];
        R.splice(pick, 1, a, b);
      }
      var kept = 0;
      for (i = 0; i < locked.length; i++) for (var m = 0; m < R.length; m++) if (same(locked[i], R[m])) kept++;
      if (kept !== locked.length) continue;
      if (R.length === n) return R;
      if (!best || Math.abs(R.length - n) < Math.abs(best.length - n)) best = R;
    }
    return best;
  }
  return { build: function (id, W, H, p) { return B[id](W, H, p); }, randomBento: randomBento, modLines: modLines, sheet: sheet, letterRows: letterRows, coverSize: coverSize, boxSize: boxSize, NET: NET };
})();
