/*
  Grid Generator: Illustrator side (ExtendScript, ES3).
  The panel computes the geometry (js/engine.js); this file only draws it.
  A grid is a locked group named GG_NAME, one per artboard.
  Illustrator sometimes drops object references in the middle of a script (error PARM / MRAP).
  Only a new call helps, so cep.js repeats it: every function here must be safe to run again.
  Keep this file pure ASCII: ExtendScript on Windows may read it in the system code page.
*/
var GG_NAME = "Grid Generator", GG_DOT = "dot", GG_FOLD = "fold";

function ggBoard(doc) {
    var i = doc.artboards.getActiveArtboardIndex(), r = doc.artboards[i].artboardRect, k = 1;
    try { k = doc.scaleFactor || 1; } catch (e) {}       // large canvas documents
    return { i: i, r: r, k: k, w: (r[2] - r[0]) * k, h: (r[1] - r[3]) * k };
}

// Grid groups whose centre is on this artboard.
// getByName is native: 5 ms where walking 4000 groups takes a second. quick = for polling.
function ggFind(doc, b, quick) {
    var out = [];
    function here(it) {
        if (!it.pageItems.length) return true;        // leftover of an interrupted run
        var q = it.geometricBounds, x = (q[0] + q[2]) / 2, y = (q[1] + q[3]) / 2;
        return x >= b.r[0] && x <= b.r[2] && y <= b.r[1] && y >= b.r[3];
    }
    function walk(layers) {
        for (var i = 0; i < layers.length; i++) {
            var gs = layers[i].groupItems, first = null, big = gs.length > 300, j;
            try { first = gs.getByName(GG_NAME); } catch (e) {}
            if (first && big && here(first)) out.push(first);
            else if (first && !(big && quick)) {
                for (j = 0; j < gs.length; j++) if (gs[j].name === GG_NAME && here(gs[j])) out.push(gs[j]);
            }
            walk(layers[i].layers);
        }
    }
    walk(doc.layers);
    return out;
}

// Unlocks and shows the layer and its parents, runs fn, then restores their state.
function ggOpen(layer, fn) {
    var st = [], l = layer, i;
    while (l && l.typename === "Layer") { st.push([l, l.locked, l.visible]); l = l.parent; }
    try {
        for (i = st.length - 1; i >= 0; i--) { st[i][0].locked = false; st[i][0].visible = true; }
        return fn();
    } finally {
        for (i = 0; i < st.length; i++) try { st[i][0].visible = st[i][2]; st[i][0].locked = st[i][1]; } catch (e) {}
    }
}

function ggUsable(layer) {
    for (var l = layer; l && l.typename === "Layer"; l = l.parent) if (l.locked || !l.visible) return false;
    return true;
}

function ggTarget(doc) {
    var cur = doc.activeLayer, i, l;
    if (ggUsable(cur)) return cur;
    for (i = 0; i < doc.layers.length; i++) if (doc.layers[i].name === GG_NAME && ggUsable(doc.layers[i])) return doc.layers[i];
    l = doc.layers.add();
    l.name = GG_NAME;
    return l;
}

function ggRemove(groups) {
    for (var i = 0; i < groups.length; i++) (function (g) {
        ggOpen(g.layer, function () { g.locked = false; g.hidden = false; g.remove(); });
    })(groups[i]);
}

function ggColor(c) {
    var k = new RGBColor();
    k.red = c[0]; k.green = c[1]; k.blue = c[2];
    return k;
}

// Common wrapper: document check, coordinate system, errors.
function ggRun(fn) {
    if (app.documents.length === 0) return "nodoc";
    var cs = app.coordinateSystem;
    try {
        app.coordinateSystem = CoordinateSystem.DOCUMENTCOORDINATESYSTEM;
        var doc = app.activeDocument;
        return fn(doc, ggBoard(doc));
    } catch (e) {
        return "error:" + (e.message || e) + (e.line ? " (" + e.line + ")" : "");
    } finally {
        app.coordinateSystem = cs;
    }
}

function ggState() {
    return ggRun(function (doc, b) {
        var g = ggFind(doc, b, true);
        return ["ok", b.w, b.h, b.i, g.length ? 1 : 0, g.length && g[0].hidden ? 1 : 0, doc.name].join("|");
    });
}

function ggDraw(job) {
    return ggRun(function (doc, b) {
        if (Math.abs(b.w - job.w) > 0.05 || Math.abs(b.h - job.h) > 0.05) return "size";
        var cur = doc.activeLayer, old = ggFind(doc, b), layer = old.length ? old[0].layer : ggTarget(doc), n = 0, k = b.k, L = b.r[0], T = b.r[1];
        var color = ggColor(job.rgb);

        function X(v) { return L + v / k; }
        function Y(v) { return T - v / k; }
        function finish(p, dots, fold) {
            var fill = job.strokes && dots;
            p.filled = fill;
            p.stroked = !fill;
            p.opacity = 100;
            if (fill) p.fillColor = color;
            else {
                p.strokeWidth = (job.strokes ? job.sw : 1) / k;
                p.strokeDashes = fold && job.strokes ? [6 / k, 4 / k] : [];
                if (job.strokes) p.strokeColor = color;
            }
            if (dots) p.name = GG_DOT;
            if (fold) p.name = GG_FOLD;
            if (!job.strokes) p.guides = true;
            n++;
        }
        function path(g, s) {
            var p, i, a, pt;
            if (s[0] === 0) return g.pathItems.rectangle(Y(s[2]), X(s[1]), s[3] / k, s[4] / k);
            if (s[0] === 2) return g.pathItems.ellipse(Y(s[2] - s[3]), X(s[1] - s[3]), 2 * s[3] / k, 2 * s[3] / k);
            p = g.pathItems.add();
            if (s[0] === 4) {
                for (a = [], i = 1; i < s.length; i += 2) a.push([X(s[i]), Y(s[i + 1])]);
                p.setEntirePath(a); return p;
            }
            if (s[0] === 1 || s[0] === 11) { p.setEntirePath([[X(s[1]), Y(s[2])], [X(s[3]), Y(s[4])]]); return p; }
            // [3, x0,y0, c1x,c1y,c2x,c2y,x,y, ...]
            for (i = 1; i < s.length; i += 6) {
                a = [X(s[i]), Y(s[i + 1])];
                pt = p.pathPoints.add();
                pt.anchor = a;
                pt.leftDirection = i > 1 ? [X(s[i - 2]), Y(s[i - 1])] : a;
                pt.rightDirection = i + 3 < s.length ? [X(s[i + 2]), Y(s[i + 3])] : a;
                pt.pointType = PointType.CORNER;
            }
            return p;
        }

        ggOpen(layer, function () {
            // Illustrator refuses to draw while the active layer is locked, so activate the grid layer.
            doc.activeLayer = layer;
            var g = layer.groupItems.add(), i, j, set;
            try {
                g.name = GG_NAME;                     // named first: a repeated call can find and replace it
                for (i = 0; i < job.sets.length; i++) {
                    set = job.sets[i];
                    for (j = 0; j < set.items.length; j++) finish(path(g, set.items[j]), set.dots, set.items[j][0] === 11);
                }
                g.locked = true;
            } catch (e) { try { g.remove(); } catch (x) {} throw e; }          // a failed grid leaves nothing behind
            finally { try { doc.activeLayer = cur; } catch (x) {} }
        });
        ggRemove(old);
        return "ok:" + n;
    });
}

function ggClear() {
    return ggRun(function (doc, b) {
        var g = ggFind(doc, b);
        if (!g.length) return "none";
        ggRemove(g);
        return "ok";
    });
}

function ggShow(on) {
    return ggRun(function (doc, b) {
        var g = ggFind(doc, b);
        if (!g.length) return "none";
        for (var i = 0; i < g.length; i++) (function (it) {
            ggOpen(it.layer, function () { it.locked = false; it.hidden = !on; it.locked = true; });
        })(g[i]);
        return "ok";
    });
}

// Turns the grid into regular artwork: releases guides, unlocks, selects.
// The group is renamed, so the next grid does not replace it.
function ggStroke(o) {
    return ggRun(function (doc, b) {
        var g = ggFind(doc, b), n = 0, cur = doc.activeLayer, color = ggColor(o.rgb), i;
        if (!g.length) return "none";
        for (i = 0; i < g.length; i++) (function (it) {
            var layer = it.layer;
            ggOpen(layer, function () {
                doc.activeLayer = layer;             // selection cannot change while the active layer is locked
                if (!n) try { doc.selection = null; } catch (e) {}   // fails if something selected sits on a locked layer
                try {
                    it.locked = false; it.hidden = false;
                    var ps = it.pathItems, j, p, dot;
                    for (j = 0; j < ps.length; j++) {
                        p = ps[j]; dot = p.name === GG_DOT;
                        if (p.guides) p.guides = false;
                        p.filled = dot; p.stroked = !dot;
                        if (dot) p.fillColor = color;
                        else { p.strokeColor = color; p.strokeWidth = o.sw / b.k; p.strokeDashes = p.name === GG_FOLD ? [6 / b.k, 4 / b.k] : []; }
                        n++;
                    }
                    it.name = o.name;
                } finally { try { doc.activeLayer = cur; } catch (x) {} }
            });
            try { it.selected = true; } catch (e) {}      // locked layer: the lines are ready but not selected
        })(g[i]);
        return "ok:" + n;
    });
}

// Bounds of the selection relative to the active artboard, y down.
function ggSelection() {
    return ggRun(function (doc, b) {
        var s = doc.selection, q = null, i, r;
        if (!s || !s.length) return "none";
        for (i = 0; i < s.length; i++) {
            r = s[i].geometricBounds; if (!r) continue;
            q = q ? [Math.min(q[0], r[0]), Math.max(q[1], r[1]), Math.max(q[2], r[2]), Math.min(q[3], r[3])] : [r[0], r[1], r[2], r[3]];
        }
        if (!q || q[2] - q[0] < 0.01 || q[1] - q[3] < 0.01) return "none";
        var x = (q[0] + q[2]) / 2, y = (q[1] + q[3]) / 2;
        if (x < b.r[0] || x > b.r[2] || y > b.r[1] || y < b.r[3]) return "out";
        return "ok:" + [(q[0] - b.r[0]) * b.k, (b.r[1] - q[1]) * b.k, (q[2] - q[0]) * b.k, (q[1] - q[3]) * b.k].join(",");
    });
}

// Resizes the active artboard, keeping its top left corner.
// drop: the panel redraws the grid afterwards, so remove the old one now;
// on a much smaller artboard its centre would be outside and it would be left behind.
function ggResize(w, h, drop) {
    return ggRun(function (doc, b) {
        var old = drop ? ggFind(doc, b) : [];
        doc.artboards[b.i].artboardRect = [b.r[0], b.r[1], b.r[0] + w / b.k, b.r[1] - h / b.k];
        ggRemove(old);
        return "ok";
    });
}

function ggWrite(f, text) {
    f.encoding = "UTF-8";
    f.lineFeed = "Unix";
    if (!f.open("w")) return "error:" + f.error;
    f.write(text);
    f.close();
    return f.error ? "error:" + f.error : "ok";
}

function ggSave(name, text) {
    var win = $.os.indexOf("Windows") >= 0;
    var f = new File(Folder.desktop.fsName + "/" + name).saveDlg("SVG", win ? "SVG:*.svg" : undefined);
    if (!f) return "cancel";
    if (!/\.svg$/i.test(f.name)) f = new File(f.fsName + ".svg");
    return ggWrite(f, text);
}
