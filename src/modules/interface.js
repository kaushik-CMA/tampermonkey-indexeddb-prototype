
(function (root) {
    'use strict';

    console.log('[Interface] Loaded');

    root.TMProto = root.TMProto || {};

    function initialize(events) {

        const panel = document.createElement('div');

        panel.style.cssText = `
            position: fixed;
            top: 20px;
            right: 20px;
            width: 300px;
            padding: 15px;
            background: #222;
            color: white;
            border-radius: 8px;
            z-index: 999999;
        `;

        const input = document.createElement('input');
        input.placeholder = 'Enter a record';

        const button = document.createElement('button');
        button.textContent = 'Submit';

        const output = document.createElement('p');
        output.textContent = 'Waiting for input...';

        button.onclick = () => {
            events.emit('record:add', {
                value: input.value
            });
        };

        events.on('record:saved', (data) => {
            output.textContent = data.message;
        });

        panel.append(input, button, output);
        document.body.appendChild(panel);
    }

    root.TMProto.interface = {
        initialize
    };

})(globalThis);
