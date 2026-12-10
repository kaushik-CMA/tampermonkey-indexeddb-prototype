
(function (root) {
    'use strict';

    console.log('[Database Module] Loaded');

    root.TMProto = root.TMProto || {};

    root.TMProto.database = {
        test() {
            return 'Database module is communicating successfully!';
        }
    };

})(globalThis);
