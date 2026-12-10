
(function (root) {
    'use strict';

    console.log('[Events] Loaded');

    root.TMProto = root.TMProto || {};

    const listeners = {};

    function on(event, callback) {
        listeners[event] = listeners[event] || [];
        listeners[event].push(callback);
    }

    function emit(event, data) {
        (listeners[event] || []).forEach(callback => {
            callback(data);
        });
    }

    function off(event, callback) {
        listeners[event] = (listeners[event] || [])
            .filter(listener => listener !== callback);
    }

    root.TMProto.events = {
        on,
        emit,
        off
    };

})(globalThis);
