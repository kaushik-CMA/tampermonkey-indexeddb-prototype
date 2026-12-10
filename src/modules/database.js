
(function (root) {
    'use strict';

    console.log('[Database] Loaded');

    root.TMProto = root.TMProto || {};

    function initialize(events) {

        events.on('record:add', (data) => {

            console.log('[Database] Received:', data);

            // Simulate saving a record

            events.emit('record:saved', {
                message: `Successfully received: ${data.value}`
            });

        });

    }

    root.TMProto.database = {
        initialize
    };

})(globalThis);
