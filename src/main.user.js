
// ==UserScript==
// @name         TM Modular Prototype
// @namespace    TMPrototype
// @version      1.0
// @description  Testing modular JavaScript loading
// @match        https://epaper.navhindtimes.in/*
// @require      https://raw.githubusercontent.com/kaushik-CMA/tampermonkey-indexeddb-prototype/main/src/modules/database.js
// @require      https://raw.githubusercontent.com/kaushik-CMA/tampermonkey-indexeddb-prototype/main/src/modules/interface.js
// @grant        none
// ==/UserScript==

(function () {
    'use strict';

    console.log('[Main] Starting application');

    const app = globalThis.TMProto;

    if (!app?.database || !app?.interface) {
        console.error('[Main] Required modules unavailable');
        return;
    }

    console.log('[Main] All modules loaded');

    app.interface.initialize(app.database);

})();
