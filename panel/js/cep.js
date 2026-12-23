/*
  Мінімальний міст CEP ↔ Illustrator (замість CSInterface.js).
  Поза Illustrator (у звичайному браузері) працює в демо-режимі,
  щоб інтерфейс можна було переглянути й налагодити.
*/
(function (global) {
    "use strict";

    var cep = global.__adobe_cep__ || null;

    function evalScript(script) {
        return new Promise(function (resolve) {
            if (!cep) { resolve("error:Панель відкрита поза Illustrator (демо-режим)."); return; }
            // PARM (MRAP): Illustrator зрідка втрачає об'єкти посеред скрипта, новий виклик проходить.
            var left = 3;
            (function run() {
                cep.evalScript(script, function (result) {
                    if (left-- > 0 && /1346458189|MRAP|PARM/.test(result)) setTimeout(run, 150);
                    else resolve(result);
                });
            })();
        });
    }

    // Безпечна передача рядка в ExtendScript-виклик.
    function call(fn) {
        var args = Array.prototype.slice.call(arguments, 1).map(function (a) {
            return JSON.stringify(String(a));
        });
        return evalScript(fn + "(" + args.join(",") + ")");
    }

    function extensionPath() {
        if (!cep) return "";
        try { return cep.getSystemPath("extension"); } catch (e) { return ""; }
    }

    function hostSkin() {
        if (!cep) return null;
        try { return JSON.parse(cep.getHostEnvironment()).appSkinInfo; } catch (e) { return null; }
    }

    // Мова інтерфейсу Illustrator або браузера, напр. "uk_UA".
    function locale() {
        if (cep) try { return JSON.parse(cep.getHostEnvironment()).appUILocale || ""; } catch (e) {}
        return navigator.language || "";
    }

    function on(type, handler) {
        if (!cep) return;
        try { cep.addEventListener(type, handler); } catch (e) {}
    }

    // Розбір відповіді ExtendScript toSource() — це JS-літерал.
    function parseSource(str) {
        if (!str || /^error:/.test(str) || str === "EvalScript error.") return null;
        try { return (new Function("return " + str))(); } catch (e) { return null; }
    }

    // Відкрити посилання в системному браузері (у панелі CEP звичайний перехід не працює).
    function openURL(url) {
        try {
            if (global.cep && global.cep.util && global.cep.util.openURLInDefaultBrowser) {
                global.cep.util.openURLInDefaultBrowser(url);
                return;
            }
        } catch (e) {}
        global.open(url, "_blank");
    }

    global.CEP = {
        openURL: openURL,
        available: !!cep,
        evalScript: evalScript,
        call: call,
        extensionPath: extensionPath,
        hostSkin: hostSkin,
        locale: locale,
        on: on,
        parseSource: parseSource
    };
})(window);
