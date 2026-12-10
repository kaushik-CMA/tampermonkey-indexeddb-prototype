
// ==UserScript==
// @name         TM Modular Prototype
// @namespace    TMPrototype
// @version      1.2
// @updateURL    https://raw.githubusercontent.com/kaushik-CMA/tampermonkey-indexeddb-prototype/main/src/main.user.js
// @downloadURL  https://raw.githubusercontent.com/kaushik-CMA/tampermonkey-indexeddb-prototype/main/src/main.user.js
// @description  Testing modular JavaScript loading
// @match        https://epaper.navhindtimes.in/*
// @require      https://raw.githubusercontent.com/kaushik-CMA/tampermonkey-indexeddb-prototype/main/src/modules/database.js
// @require      https://raw.githubusercontent.com/kaushik-CMA/tampermonkey-indexeddb-prototype/main/src/modules/interface.js
// @require      https://raw.githubusercontent.com/kaushik-CMA/tampermonkey-indexeddb-prototype/main/src/modules/events.js
// @grant        none
// ==/UserScript==

(function () {
    'use strict';

    const app = globalThis.TMProto;

    if (!app?.events || !app?.database || !app?.interface) {
        console.error('[Main] Missing modules');
        return;
    }

    console.log('[Main] Initializing application');

    app.database.initialize(app.events);

    app.interface.initialize(app.events);

})();