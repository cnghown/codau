(function () {
    'use strict';
    if (!document.body || document.querySelector('.wb-romance-atmosphere')) return;
    if (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    var overlay = document.createElement('div');
    overlay.className = 'wb-romance-atmosphere';
    overlay.setAttribute('aria-hidden', 'true');

    var isBride = typeof defaultUserTag !== 'undefined' && defaultUserTag === 'nhagai';
    overlay.style.setProperty('--petal-color', isBride ? '#b05d72' : '#ac7134');
    overlay.style.setProperty('--petal-light', isBride ? '#f1c4cf' : '#f2d8a3');

    [
        ['2%', '8px', '19s', '-8s', '46px'],
        ['8%', '10px', '23s', '-17s', '-60px'],
        ['14%', '7px', '21s', '-13s', '54px'],
        ['86%', '9px', '24s', '-4s', '-50px'],
        ['93%', '11px', '20s', '-15s', '64px'],
        ['98%', '7px', '22s', '-10s', '-42px']
    ].forEach(function (values) {
        var petal = document.createElement('i');
        petal.className = 'wb-romance-petal';
        petal.style.setProperty('--left', values[0]);
        petal.style.setProperty('--size', values[1]);
        petal.style.setProperty('--duration', values[2]);
        petal.style.setProperty('--delay', values[3]);
        petal.style.setProperty('--sway', values[4]);
        overlay.appendChild(petal);
    });

    document.body.appendChild(overlay);
})();
