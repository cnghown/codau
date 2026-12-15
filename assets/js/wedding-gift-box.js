(function () {
    'use strict';
    if (!document.body || document.getElementById('wbGiftBoxRoot')) return;

    var CONFIG = {
        subtitle: 'Hộp Mừng Cưới • Nhà Gái',
        title: 'Gửi Trao Yêu Thương',
        name: 'BUI THI THU PHUONG',
        bank: 'Ngân hàng Techcombank',
        stkDisplay: '1903 8096 8730 16',
        stkCopy: '19038096873016',
        qrSrc: 'assets/image/qr-mung-cuoi.png',
        qrFileName: 'QR-Mung-Cuoi-Bui-Thi-Thu-Phuong.png'
    };

    var style = document.createElement('style');
    style.id = 'wbGiftBoxStyles';
    style.textContent = [
        '@keyframes wbGiftWiggle {',
        '  0%, 58%, 100% { transform: rotate(0deg) scale(1); }',
        '  62% { transform: rotate(-10deg) scale(1.06) translateY(-2px); }',
        '  67% { transform: rotate(10deg) scale(1.08) translateY(-4px); }',
        '  72% { transform: rotate(-8deg) scale(1.06) translateY(-2px); }',
        '  77% { transform: rotate(7deg) scale(1.04) translateY(-1px); }',
        '  82% { transform: rotate(-4deg) scale(1.02); }',
        '  87% { transform: rotate(0deg) scale(1); }',
        '}',
        '@keyframes wbLidHop {',
        '  0%, 58%, 100% { transform: translateY(0) rotate(0deg); }',
        '  64% { transform: translateY(-4px) rotate(-5deg); }',
        '  70% { transform: translateY(-5px) rotate(5deg); }',
        '  76% { transform: translateY(-2px) rotate(-3deg); }',
        '  84% { transform: translateY(0) rotate(0deg); }',
        '}',
        '@keyframes wbPulseRing {',
        '  0% { transform: scale(0.9); opacity: 0.72; }',
        '  72% { transform: scale(1.45); opacity: 0; }',
        '  100% { transform: scale(1.45); opacity: 0; }',
        '}',
        '@keyframes wbTwinkle {',
        '  0%, 100% { opacity: 0.2; transform: scale(0.6) rotate(0deg); }',
        '  50% { opacity: 1; transform: scale(1.15) rotate(20deg); }',
        '}',
        '@keyframes wbModalPop {',
        '  0% { opacity: 0; transform: scale(0.72) translateY(26px); }',
        '  65% { opacity: 1; transform: scale(1.03) translateY(-3px); }',
        '  100% { opacity: 1; transform: scale(1) translateY(0); }',
        '}',
        '.wb-gift-trigger {',
        '  position: fixed; right: 16px; bottom: 16px; z-index: 99990;',
        '  width: 52px; height: 52px; padding: 0; border: none; background: transparent;',
        '  cursor: pointer; outline: none; -webkit-tap-highlight-color: transparent;',
        '  display: flex; align-items: center; justify-content: center;',
        '  transition: opacity 0.45s ease, transform 0.45s ease;',
        '}',
        'body.w21-khoa .wb-gift-trigger { opacity: 0; pointer-events: none; transform: scale(0.75); }',
        '.wb-gift-halo {',
        '  position: absolute; inset: 2px; border-radius: 9999px; pointer-events: none;',
        '  background: rgba(224, 134, 150, 0.36);',
        '  animation: wbPulseRing 2.6s cubic-bezier(0.22, 1, 0.36, 1) infinite;',
        '}',
        '.wb-gift-sparkle { position: absolute; pointer-events: none; }',
        '.wb-gift-sparkle-1 { top: -6px; left: -4px; width: 14px; height: 14px; animation: wbTwinkle 1.9s ease-in-out infinite; }',
        '.wb-gift-sparkle-2 { top: 0; right: -6px; width: 12px; height: 12px; animation: wbTwinkle 2.3s ease-in-out 0.6s infinite; }',
        '.wb-gift-svg-wrap {',
        '  position: relative; width: 50px; height: 50px; display: flex; align-items: center; justify-content: center;',
        '  animation: wbGiftWiggle 2.6s ease-in-out infinite; transform-origin: center bottom;',
        '  filter: drop-shadow(0 5px 12px rgba(173, 104, 116, 0.4));',
        '  transition: transform 0.2s ease;',
        '}',
        '.wb-gift-trigger:hover .wb-gift-svg-wrap { animation-play-state: paused; transform: scale(1.1) translateY(-3px); }',
        '.wb-gift-trigger:active .wb-gift-svg-wrap { transform: scale(0.95); }',
        '.wb-gift-lid { animation: wbLidHop 2.6s ease-in-out infinite; transform-origin: center bottom; }',
        '.wb-gift-canvas {',
        '  position: fixed; inset: 0; width: 100%; height: 100%; pointer-events: none; z-index: 99999;',
        '}',
        '.wb-gift-overlay {',
        '  position: fixed; inset: 0; z-index: 99995; display: none;',
        '  align-items: center; justify-content: center; padding: 18px;',
        '  background: rgba(65, 38, 43, 0.52); backdrop-filter: blur(5px); -webkit-backdrop-filter: blur(5px);',
        '}',
        '.wb-gift-overlay.is-open { display: flex; }',
        '.wb-gift-card {',
        '  position: relative; width: 100%; max-width: 336px; border-radius: 20px; padding: 22px 20px 20px;',
        '  text-align: center; box-sizing: border-box;',
        '  background: linear-gradient(180deg, #FFFDFB 0%, #FDF2EE 100%);',
        '  border: 1.5px solid #ebd0cc; box-shadow: 0 22px 48px rgba(74, 38, 45, 0.28);',
        '  font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif;',
        '  animation: wbModalPop 0.45s cubic-bezier(0.22, 1, 0.36, 1) forwards;',
        '}',
        '.wb-gift-close {',
        '  position: absolute; top: 12px; right: 12px; width: 30px; height: 30px; border-radius: 9999px;',
        '  border: none; background: #f5e2e5; color: #8c5a62; font-size: 14px; line-height: 1;',
        '  display: flex; align-items: center; justify-content: center; cursor: pointer;',
        '  transition: transform 0.15s ease, background 0.15s ease;',
        '}',
        '.wb-gift-close:hover { background: #efd2d7; transform: scale(1.06); }',
        '.wb-gift-sub {',
        '  font-size: 11px; letter-spacing: 0.16em; text-transform: uppercase; font-weight: 600;',
        '  color: #b9828b; margin: 0;',
        '}',
        '.wb-gift-title {',
        '  font-family: Georgia, "Times New Roman", serif; font-style: italic; font-weight: 700;',
        '  font-size: 22px; color: #7c4d55; margin: 4px 0 0;',
        '}',
        '.wb-gift-qr-frame {',
        '  position: relative; width: 196px; height: 196px; margin: 14px auto; padding: 10px;',
        '  border-radius: 16px; background: #ffffff; border: 1px solid #f0d9d5;',
        '  box-shadow: 0 6px 18px rgba(173, 114, 124, 0.14); box-sizing: border-box;',
        '  display: flex; align-items: center; justify-content: center;',
        '}',
        '.wb-gift-qr-frame img { width: 100%; height: 100%; object-fit: contain; display: block; border-radius: 8px; }',
        '.wb-gift-corner { position: absolute; width: 12px; height: 12px; border-color: #d49b72; border-style: solid; pointer-events: none; }',
        '.wb-gift-c-tl { top: 5px; left: 5px; border-width: 2px 0 0 2px; border-top-left-radius: 5px; }',
        '.wb-gift-c-tr { top: 5px; right: 5px; border-width: 2px 2px 0 0; border-top-right-radius: 5px; }',
        '.wb-gift-c-bl { bottom: 5px; left: 5px; border-width: 0 0 2px 2px; border-bottom-left-radius: 5px; }',
        '.wb-gift-c-br { bottom: 5px; right: 5px; border-width: 0 2px 2px 0; border-bottom-right-radius: 5px; }',
        '.wb-gift-name { font-size: 14px; font-weight: 700; color: #7a4b53; letter-spacing: 0.04em; margin: 0; }',
        '.wb-gift-bank { font-size: 13px; color: #9e7279; margin: 3px 0 0; }',
        '.wb-gift-stk {',
        '  font-family: ui-monospace, SFMono-Regular, Menlo, Consolas, monospace;',
        '  font-size: 16px; font-weight: 700; color: #6b3c44; letter-spacing: 0.04em; margin: 4px 0 0;',
        '}',
        '.wb-gift-actions { display: flex; gap: 8px; margin-top: 15px; }',
        '.wb-gift-btn-primary, .wb-gift-btn-secondary {',
        '  flex: 1; padding: 9px 12px; border-radius: 9999px; font-size: 13px; font-weight: 600;',
        '  cursor: pointer; text-decoration: none; text-align: center; box-sizing: border-box;',
        '  transition: transform 0.15s ease, opacity 0.15s ease;',
        '}',
        '.wb-gift-btn-primary {',
        '  border: none; color: #ffffff; background: linear-gradient(135deg, #d88392, #b86473);',
        '  box-shadow: 0 4px 12px rgba(184, 100, 115, 0.3);',
        '}',
        '.wb-gift-btn-secondary {',
        '  border: 1px solid #e6c6cc; color: #8c5a62; background: #ffffff;',
        '}',
        '.wb-gift-btn-primary:active, .wb-gift-btn-secondary:active { transform: scale(0.96); }'
    ].join('\n');
    document.head.appendChild(style);

    var root = document.createElement('div');
    root.id = 'wbGiftBoxRoot';
    root.innerHTML = [
        '<canvas class="wb-gift-canvas" id="wbGiftCanvas" aria-hidden="true"></canvas>',
        '<button type="button" class="wb-gift-trigger" id="wbGiftTrigger" aria-label="Mở hộp quà mừng cưới">',
        '  <span class="wb-gift-halo"></span>',
        '  <svg class="wb-gift-sparkle wb-gift-sparkle-1" viewBox="0 0 24 24" fill="#e6b267" aria-hidden="true">',
        '    <path d="M12 1l2.4 7.6L22 11l-7.6 2.4L12 21l-2.4-7.6L2 11l7.6-2.4z"/>',
        '  </svg>',
        '  <svg class="wb-gift-sparkle wb-gift-sparkle-2" viewBox="0 0 24 24" fill="#e58c9b" aria-hidden="true">',
        '    <path d="M12 1l2.4 7.6L22 11l-7.6 2.4L12 21l-2.4-7.6L2 11l7.6-2.4z"/>',
        '  </svg>',
        '  <div class="wb-gift-svg-wrap">',
        '    <svg viewBox="0 0 64 64" width="50" height="50" aria-hidden="true">',
        '      <defs>',
        '        <linearGradient id="wbBoxGrad" x1="0" y1="0" x2="1" y2="1">',
        '          <stop offset="0%" stop-color="#f8d2da"/>',
        '          <stop offset="100%" stop-color="#e59eac"/>',
        '        </linearGradient>',
        '        <linearGradient id="wbLidGrad" x1="0" y1="0" x2="1" y2="1">',
        '          <stop offset="0%" stop-color="#fce2e7"/>',
        '          <stop offset="100%" stop-color="#eab0bc"/>',
        '        </linearGradient>',
        '        <linearGradient id="wbGoldGrad" x1="0" y1="0" x2="1" y2="1">',
        '          <stop offset="0%" stop-color="#f3d59b"/>',
        '          <stop offset="100%" stop-color="#cfa05a"/>',
        '        </linearGradient>',
        '      </defs>',
        '      <rect x="11" y="27" width="42" height="29" rx="5" fill="url(#wbBoxGrad)"/>',
        '      <rect x="28.5" y="27" width="7" height="29" fill="url(#wbGoldGrad)"/>',
        '      <g class="wb-gift-lid">',
        '        <rect x="8" y="19" width="48" height="10" rx="4" fill="url(#wbLidGrad)"/>',
        '        <rect x="28.5" y="19" width="7" height="10" fill="url(#wbGoldGrad)"/>',
        '        <path d="M32 19 C26 10, 15 11, 18 18 C20 21, 27 20, 32 19 Z" fill="url(#wbGoldGrad)"/>',
        '        <path d="M32 19 C38 10, 49 11, 46 18 C44 21, 37 20, 32 19 Z" fill="url(#wbGoldGrad)"/>',
        '        <circle cx="32" cy="18.5" r="3.2" fill="#fff3d6" stroke="#cfa05a" stroke-width="1.2"/>',
        '      </g>',
        '    </svg>',
        '  </div>',
        '</button>',
        '<div class="wb-gift-overlay" id="wbGiftOverlay" role="dialog" aria-modal="true" aria-label="Hộp mừng cưới">',
        '  <div class="wb-gift-card" id="wbGiftCard">',
        '    <button type="button" class="wb-gift-close" id="wbGiftClose" aria-label="Đóng">✕</button>',
        '    <p class="wb-gift-sub">' + CONFIG.subtitle + '</p>',
        '    <h3 class="wb-gift-title">' + CONFIG.title + '</h3>',
        '    <div class="wb-gift-qr-frame">',
        '      <span class="wb-gift-corner wb-gift-c-tl"></span>',
        '      <span class="wb-gift-corner wb-gift-c-tr"></span>',
        '      <span class="wb-gift-corner wb-gift-c-bl"></span>',
        '      <span class="wb-gift-corner wb-gift-c-br"></span>',
        '      <img src="' + CONFIG.qrSrc + '" alt="Mã QR ' + CONFIG.name + '" />',
        '    </div>',
        '    <p class="wb-gift-name">' + CONFIG.name + '</p>',
        '    <p class="wb-gift-bank">' + CONFIG.bank + '</p>',
        '    <p class="wb-gift-stk">' + CONFIG.stkDisplay + '</p>',
        '    <div class="wb-gift-actions">',
        '      <button type="button" class="wb-gift-btn-primary" id="wbGiftCopyBtn">Sao chép STK</button>',
        '      <a class="wb-gift-btn-secondary" href="' + CONFIG.qrSrc + '" download="' + CONFIG.qrFileName + '">Tải mã QR</a>',
        '    </div>',
        '  </div>',
        '</div>'
    ].join('\n');
    document.body.appendChild(root);

    var trigger = document.getElementById('wbGiftTrigger');
    var overlay = document.getElementById('wbGiftOverlay');
    var card = document.getElementById('wbGiftCard');
    var closeBtn = document.getElementById('wbGiftClose');
    var copyBtn = document.getElementById('wbGiftCopyBtn');
    var canvas = document.getElementById('wbGiftCanvas');
    var ctx = canvas.getContext('2d');

    var hasOpenedOnce = false;
    var particles = [];
    var rafId = null;

    function drawHeart(c, x, y, s) {
        c.beginPath();
        c.moveTo(x, y + s * 0.3);
        c.bezierCurveTo(x, y, x - s * 0.5, y, x - s * 0.5, y + s * 0.3);
        c.bezierCurveTo(x - s * 0.5, y + s * 0.65, x, y + s * 0.85, x, y + s);
        c.bezierCurveTo(x, y + s * 0.85, x + s * 0.5, y + s * 0.65, x + s * 0.5, y + s * 0.3);
        c.bezierCurveTo(x + s * 0.5, y, x, y, x, y + s * 0.3);
        c.fill();
    }

    function animateParticles() {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        var alive = false;
        for (var i = 0; i < particles.length; i++) {
            var p = particles[i];
            if (p.life <= 0) continue;
            alive = true;
            p.x += p.vx;
            p.y += p.vy;
            p.vy += 0.18;
            p.vx *= 0.985;
            p.rot += p.vrot;
            p.life -= p.decay;

            ctx.save();
            ctx.globalAlpha = Math.max(0, p.life);
            ctx.translate(p.x, p.y);
            ctx.rotate(p.rot);
            ctx.fillStyle = p.color;
            if (p.shape === 'heart') {
                drawHeart(ctx, -p.size * 0.5, -p.size * 0.5, p.size * 1.45);
            } else if (p.shape === 'circle') {
                ctx.beginPath();
                ctx.arc(0, 0, p.size * 0.45, 0, Math.PI * 2);
                ctx.fill();
            } else {
                ctx.fillRect(-p.size * 0.5, -p.size * 0.3, p.size, p.size * 0.6);
            }
            ctx.restore();
        }
        if (alive) {
            rafId = requestAnimationFrame(animateParticles);
        } else {
            ctx.clearRect(0, 0, canvas.width, canvas.height);
            rafId = null;
        }
    }

    function launchConfetti() {
        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;
        var ox = canvas.width - 42;
        var oy = canvas.height - 42;
        var colors = ['#e58c9b', '#f2c37e', '#d66b7e', '#f7d6dc', '#e8a87c', '#ffffff'];
        particles = [];
        for (var i = 0; i < 54; i++) {
            var angle = -Math.PI * 0.58 - (Math.random() * 0.72 - 0.18) * Math.PI * 0.62;
            var speed = 4.2 + Math.random() * 7.8;
            particles.push({
                x: ox,
                y: oy,
                vx: Math.cos(angle) * speed,
                vy: Math.sin(angle) * speed - 2.0,
                size: 4.5 + Math.random() * 5.5,
                color: colors[i % colors.length],
                rot: Math.random() * Math.PI * 2,
                vrot: (Math.random() - 0.5) * 0.22,
                life: 1,
                decay: 0.011 + Math.random() * 0.009,
                shape: i % 3 === 0 ? 'heart' : (i % 3 === 1 ? 'circle' : 'rect')
            });
        }
        if (rafId) cancelAnimationFrame(rafId);
        animateParticles();
    }

    function openModal() {
        hasOpenedOnce = true;
        overlay.classList.add('is-open');
        card.style.animation = 'none';
        void card.offsetWidth;
        card.style.animation = '';
        launchConfetti();
    }

    function closeModal() {
        overlay.classList.remove('is-open');
    }

    function copyText(text) {
        if (navigator.clipboard && navigator.clipboard.writeText) {
            return navigator.clipboard.writeText(text).catch(function () {
                fallbackCopy(text);
            });
        }
        fallbackCopy(text);
        return Promise.resolve();
    }

    function fallbackCopy(text) {
        var ta = document.createElement('textarea');
        ta.value = text;
        ta.setAttribute('readonly', '');
        ta.style.position = 'fixed';
        ta.style.opacity = '0';
        document.body.appendChild(ta);
        ta.select();
        try { document.execCommand('copy'); } catch (e) { }
        document.body.removeChild(ta);
    }

    trigger.addEventListener('click', openModal);
    closeBtn.addEventListener('click', closeModal);
    overlay.addEventListener('click', function (e) {
        if (e.target === overlay) closeModal();
    });
    document.addEventListener('keydown', function (e) {
        if (e.key === 'Escape' && overlay.classList.contains('is-open')) closeModal();
    });

    var copyTimer = null;
    copyBtn.addEventListener('click', function () {
        copyText(CONFIG.stkCopy).then(function () {
            copyBtn.textContent = 'Đã sao chép ✓';
            if (copyTimer) clearTimeout(copyTimer);
            copyTimer = setTimeout(function () {
                copyBtn.textContent = 'Sao chép STK';
            }, 1800);
        });
    });

    // Tự động mở hộp quà 1 lần khi kéo đến cuối trang nếu khách chưa bấm
    var autoOpenTimer = null;
    function checkBottomScroll() {
        if (hasOpenedOnce) return;
        if (document.body.classList.contains('w21-khoa')) return;
        var scrollTop = window.pageYOffset || document.documentElement.scrollTop || document.body.scrollTop || 0;
        var viewportH = window.innerHeight || document.documentElement.clientHeight || 0;
        var docH = Math.max(document.documentElement.scrollHeight, document.body.scrollHeight);
        if (scrollTop > 300 && (scrollTop + viewportH >= docH - 45)) {
            hasOpenedOnce = true;
            window.removeEventListener('scroll', checkBottomScroll);
            autoOpenTimer = setTimeout(openModal, 250);
        }
    }
    window.addEventListener('scroll', checkBottomScroll, { passive: true });
})();
