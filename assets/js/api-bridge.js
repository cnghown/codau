/* Route legacy PHP URLs to Vercel Functions so the original template can stay intact. */
(function () {
    'use strict';
    if (!window.fetch || window.__WB_API_BRIDGE__) return;

    var originalFetch = window.fetch.bind(window);

    function bodyAsObject(body) {
        if (body instanceof FormData) {
            var result = {};
            body.forEach(function (value, key) {
                if (typeof value === 'string') result[key] = value;
            });
            return result;
        }
        if (body instanceof URLSearchParams) {
            var values = {};
            body.forEach(function (value, key) { values[key] = value; });
            return values;
        }
        if (typeof body === 'string') {
            try { return JSON.parse(body); }
            catch (_) {
                var parsed = new URLSearchParams(body);
                var values = {};
                parsed.forEach(function (value, key) { values[key] = value; });
                return values;
            }
        }
        return body || {};
    }

    function jsonInit(init, body) {
        var headers = new Headers((init && init.headers) || {});
        headers.set('Content-Type', 'application/json');
        return Object.assign({}, init || {}, {
            method: 'POST',
            headers: headers,
            body: JSON.stringify(bodyAsObject(body))
        });
    }

    window.fetch = async function (input, init) {
        var request = input instanceof Request ? input : null;
        var rawUrl = request ? request.url : (typeof input === 'string' ? input : (input && input.url) || '');
        var url;
        try { url = new URL(rawUrl, window.location.href); }
        catch (_) { return originalFetch(input, init); }

        var options = init || {};
        if (request && !init && request.method !== 'GET' && request.method !== 'HEAD') {
            var contentType = request.headers.get('content-type') || '';
            var requestBody = contentType.indexOf('application/json') >= 0
                ? await request.clone().text()
                : await request.clone().formData();
            options = { method: request.method, headers: request.headers, body: requestBody };
        }

        if (url.pathname.endsWith('/php/message.php')) {
            return originalFetch('/api/messages', jsonInit(options, options.body));
        }
        if (url.pathname.endsWith('/php/get-messages.php')) {
            return originalFetch('/api/messages' + url.search, { cache: 'no-store' });
        }
        if (url.pathname.endsWith('/function/signature/get_signatures.php')) {
            return originalFetch('/api/signatures' + url.search, { cache: 'no-store' });
        }
        if (url.pathname.endsWith('/function/signature/save_signature.php') ||
            url.pathname.endsWith('/function/signature/delete_signature.php')) {
            return originalFetch('/api/signatures', jsonInit(options, options.body));
        }
        return originalFetch(input, init);
    };

    window.__WB_API_BRIDGE__ = true;
})();
