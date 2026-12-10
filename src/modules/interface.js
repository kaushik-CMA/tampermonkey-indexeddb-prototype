
(function (root) {
    'use strict';

    console.log('[Interface Module] Loaded');

    root.TMProto = root.TMProto || {};

    root.TMProto.interface = {
        initialize(database) {

            console.log('[Interface Module] Initializing');

            const message = database.test();

            const panel = document.createElement('div');

            panel.textContent = message;

            panel.style.cssText = `
                position: fixed;
                top: 20px;
                right: 20px;
                padding: 15px;
                background: #222;
                color: white;
                border-radius: 8px;
                z-index: 999999;
            `;

            document.body.appendChild(panel);
        }
    };

})(globalThis);
