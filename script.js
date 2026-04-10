/**
 * YOURLINK — Template Engine
 * Reads from config.js and generates the entire page.
 */

(function () {
    'use strict';

    var C = window.YOURLINK;
    if (!C) return console.error('YourLink: config.js not loaded');

    // ============================================
    // SVG ICONS
    // ============================================

    var ICONS = {
        arrow: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M7 17L17 7"/><path d="M7 7h10v10"/></svg>',
        copy: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="9" y="9" width="13" height="13" rx="2"/><path d="M5 15H4a2 2 0 01-2-2V4a2 2 0 012-2h9a2 2 0 012 2v1"/></svg>',
        grid: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/><rect x="14" y="14" width="7" height="7" rx="1"/></svg>',
        mail: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="4" width="20" height="16" rx="2"/><path d="M22 4L12 13 2 4"/></svg>',
        windows: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M0 3.449L9.75 2.1v9.451H0m10.949-9.602L24 0v11.4H10.949M0 12.6h9.75v9.451L0 20.699M10.949 12.6H24V24l-12.9-1.801"/></svg>',
        mobile: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><rect x="5" y="2" width="14" height="20" rx="2"/><line x1="12" y1="18" x2="12" y2="18.01"/></svg>',
        x: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/></svg>',
        instagram: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><rect x="2" y="2" width="20" height="20" rx="5"/><circle cx="12" cy="12" r="5"/><circle cx="17.5" cy="6.5" r="1.5" fill="currentColor" stroke="none"/></svg>',
        tiktok: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M19.59 6.69a4.83 4.83 0 01-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 01-2.88 2.5 2.89 2.89 0 01-2.89-2.89 2.89 2.89 0 012.89-2.89c.28 0 .54.04.79.1v-3.5a6.37 6.37 0 00-.79-.05A6.34 6.34 0 003.15 15.2a6.34 6.34 0 006.34 6.34 6.34 6.34 0 006.34-6.34V9.05a8.16 8.16 0 004.76 1.52V7.12a4.84 4.84 0 01-1-.43z"/></svg>',
        facebook: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/></svg>',
        linkedin: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/></svg>',
        discord: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M20.317 4.37a19.791 19.791 0 00-4.885-1.515.074.074 0 00-.079.037c-.21.375-.444.864-.608 1.25a18.27 18.27 0 00-5.487 0 12.64 12.64 0 00-.617-1.25.077.077 0 00-.079-.037A19.736 19.736 0 003.677 4.37a.07.07 0 00-.032.027C.533 9.046-.32 13.58.099 18.057a.082.082 0 00.031.057 19.9 19.9 0 005.993 3.03.078.078 0 00.084-.028c.462-.63.874-1.295 1.226-1.994a.076.076 0 00-.041-.106 13.107 13.107 0 01-1.872-.892.077.077 0 01-.008-.128 10.2 10.2 0 00.372-.292.074.074 0 01.077-.01c3.928 1.793 8.18 1.793 12.062 0a.074.074 0 01.078.01c.12.098.246.198.373.292a.077.077 0 01-.006.127 12.299 12.299 0 01-1.873.892.077.077 0 00-.041.107c.36.698.772 1.362 1.225 1.993a.076.076 0 00.084.028 19.839 19.839 0 006.002-3.03.077.077 0 00.032-.054c.5-5.177-.838-9.674-3.549-13.66a.061.061 0 00-.031-.03zM8.02 15.33c-1.183 0-2.157-1.085-2.157-2.419 0-1.333.956-2.419 2.157-2.419 1.21 0 2.176 1.096 2.157 2.42 0 1.333-.956 2.418-2.157 2.418zm7.975 0c-1.183 0-2.157-1.085-2.157-2.419 0-1.333.956-2.419 2.157-2.419 1.21 0 2.176 1.096 2.157 2.42 0 1.333-.947 2.418-2.157 2.418z"/></svg>',
        venmo: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M12 2v20M17 5H9.5a3.5 3.5 0 000 7h5a3.5 3.5 0 010 7H6"/></svg>',
        btc: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M23.638 14.904c-1.602 6.43-8.113 10.34-14.542 8.736C2.67 22.05-1.244 15.525.362 9.105 1.962 2.67 8.475-1.243 14.9.358c6.43 1.605 10.342 8.115 8.738 14.546zm-6.35-4.613c.24-1.59-.974-2.45-2.64-3.03l.54-2.153-1.315-.33-.525 2.107c-.345-.087-.7-.169-1.053-.25l.53-2.12-1.315-.33-.54 2.153c-.285-.065-.565-.13-.84-.2l.001-.007-1.815-.453-.35 1.407s.975.224.955.238c.535.136.63.494.614.778l-.614 2.467c.037.009.085.023.138.045l-.14-.036-.86 3.45c-.065.162-.23.406-.6.315.013.02-.956-.239-.956-.239l-.652 1.51 1.715.427c.318.08.63.164.938.243l-.545 2.19 1.312.328.54-2.164c.36.098.708.188 1.05.27l-.54 2.14 1.316.33.545-2.184c2.245.424 3.93.253 4.64-1.774.57-1.637-.03-2.58-1.217-3.196.867-.2 1.52-.77 1.694-1.94zM14.84 16.06c-.403 1.636-3.136.75-4.024.53l.72-2.876c.888.22 3.72.66 3.304 2.346zm.405-4.028c-.37 1.49-2.646.73-3.385.545l.65-2.607c.74.184 3.115.53 2.735 2.062z"/></svg>',
        eth: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M11.944 17.97L4.58 13.62 11.943 24l7.37-10.38-7.372 4.35h.003zM12.056 0L4.69 12.223l7.365 4.354 7.365-4.35L12.056 0z"/></svg>',
        usdt: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 0C5.373 0 0 5.373 0 12s5.373 12 12 12 12-5.373 12-12S18.627 0 12 0zm-.1 4.2h4.96v2.74h-2.3v1.39c2.34.19 4.1.84 4.1 1.62v1.73c0 .78-1.76 1.43-4.1 1.62v5.5h-2.66v-5.5c-2.34-.19-4.1-.84-4.1-1.62V9.95c0-.78 1.76-1.43 4.1-1.62V6.94H9.56V4.2h2.34zm1.33 5.65c-2.68 0-4.85.53-4.85 1.18s2.17 1.18 4.85 1.18 4.85-.53 4.85-1.18-2.17-1.18-4.85-1.18z"/></svg>',
        usdc: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 0C5.373 0 0 5.373 0 12s5.373 12 12 12 12-5.373 12-12S18.627 0 12 0zm0 3.6A8.4 8.4 0 0120.4 12 8.4 8.4 0 0112 20.4 8.4 8.4 0 013.6 12 8.4 8.4 0 0112 3.6zm-1.2 4.8v1.08c-1.32.36-2.28 1.32-2.28 2.52 0 1.56 1.44 2.28 2.88 2.64.96.24 1.44.6 1.44 1.08 0 .6-.6 1.08-1.44 1.08-.84 0-1.44-.36-1.68-.96l-1.08.48c.36.84 1.08 1.44 2.16 1.68V18h1.2v-1.08c1.44-.36 2.4-1.32 2.4-2.64 0-1.56-1.2-2.16-2.76-2.52-1.08-.24-1.56-.48-1.56-1.08 0-.48.48-.96 1.32-.96.72 0 1.2.36 1.44.84l1.08-.48c-.36-.72-1.08-1.32-2.04-1.44V6h-1.2l.12.4z"/></svg>',
        sol: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M4.52 16.57a.65.65 0 01.46-.19h16.5a.33.33 0 01.23.56l-3.19 3.19a.65.65 0 01-.46.19H1.56a.33.33 0 01-.23-.56l3.19-3.19zm0-12.76a.67.67 0 01.46-.19h16.5a.33.33 0 01.23.56l-3.19 3.19a.65.65 0 01-.46.19H1.56a.33.33 0 01-.23-.56l3.19-3.19zm17.02 6.19a.65.65 0 00-.46-.19H4.58a.33.33 0 00-.23.56l3.19 3.19c.12.12.29.19.46.19h16.5a.33.33 0 00.23-.56l-3.19-3.19z"/></svg>',
    };

    var WALLET_NAMES = { venmo: 'Venmo', btc: 'Bitcoin', eth: 'Ethereum', usdt: 'Tether', usdc: 'USDC', sol: 'Solana' };
    var SOCIAL_ICONS = { x_personal: 'x', x_brand: 'x', instagram: 'instagram', tiktok: 'tiktok', facebook: 'facebook', linkedin: 'linkedin', discord: 'discord' };
    var SOCIAL_BADGES = { x_personal: 'ME', x_brand: 'BIZ' };

    // ============================================
    // HELPERS
    // ============================================

    function el(tag, cls, html) {
        var e = document.createElement(tag);
        if (cls) e.className = cls;
        if (html) e.innerHTML = html;
        return e;
    }

    function arrow() { return '<div class="tile-arrow">' + ICONS.arrow + '</div>'; }

    function isPlaceholder(url) {
        return !url || url === '' || url === '#' || url === '#demo';
    }

    // ============================================
    // SET ACCENT COLOR + META
    // ============================================

    if (C.accent) document.documentElement.style.setProperty('--accent', C.accent);

    var metaTitle = C.name + (C.platform.name ? ' | ' + C.platform.name : '');
    var metaDesc = C.title;
    document.title = metaTitle;
    var metaMap = { 'meta[name="description"]': metaDesc, 'meta[property="og:title"]': metaTitle, 'meta[property="og:description"]': metaDesc, 'meta[name="twitter:title"]': metaTitle, 'meta[name="twitter:description"]': metaDesc };
    Object.keys(metaMap).forEach(function (sel) { var m = document.querySelector(sel); if (m) m.content = metaMap[sel]; });

    // ============================================
    // BUILD TILES — track cell usage for blanks
    // ============================================

    var grid = document.getElementById('grid');
    var cellsUsed = 0;

    // --- Identity (1x1) ---
    var identity = el('div', 'tile t-identity');
    identity.innerHTML =
        '<img src="' + C.photo + '" alt="' + C.name + '" class="tile-bg-img">' +
        '<div class="tile-bg-overlay">' +
            '<h1 class="id-name">' + C.name + '</h1>' +
            '<p class="id-title">' + C.title.replace(C.brandName, '<span class="accent">' + C.brandName + '</span>') + '</p>' +
            (C.quote ? '<p class="id-tagline">\u201c' + C.quote + '\u201d</p>' : '') +
        '</div>';
    grid.appendChild(identity);
    cellsUsed += 1;

    // --- Hero (1x1, same backdrop treatment) ---
    if (C.platform.name) {
        var hasUrl = C.platform.url && !isPlaceholder(C.platform.url);
        var hero = el(hasUrl ? 'a' : 'div', 'tile t-hero');
        if (hasUrl) { hero.href = C.platform.url; hero.target = '_blank'; hero.rel = 'noopener'; }
        hero.innerHTML =
            (C.platform.logo ? '<img src="' + C.platform.logo + '" alt="" class="hero-bg">' : '') +
            '<div class="hero-overlay">' +
                '<div class="tile-label">' + (C.platform.label || 'Platform') + '</div>' +
                '<div class="hero-bottom">' +
                    '<span class="tile-title lg">' + C.platform.name + '</span>' +
                    '<span class="tile-sub">' + C.platform.subtitle + '</span>' +
                '</div>' +
            '</div>' + (hasUrl ? arrow() : '');
        grid.appendChild(hero);
        cellsUsed += 1;
    }

    // --- Social (span 2 cols) ---
    // Show all socials that have at least a handle or desc (not just url)
    var activeSocials = [];
    Object.keys(C.socials).forEach(function (key) {
        var s = C.socials[key];
        if (s.handle || s.desc || s.url) activeSocials.push(key);
    });

    if (activeSocials.length > 0) {
        var social = el('div', 'tile t-social span-2c');
        var iconsRow = '<div class="social-icons">';
        activeSocials.forEach(function (key, i) {
            var iconKey = SOCIAL_ICONS[key] || key;
            var badge = SOCIAL_BADGES[key] ? '<span class="social-badge">' + SOCIAL_BADGES[key] + '</span>' : '';
            iconsRow += '<button class="social-btn' + (i === 0 ? ' active' : '') + '" data-social="' + key + '">' + ICONS[iconKey] + badge + '</button>';
        });
        iconsRow += '</div>';

        var first = C.socials[activeSocials[0]];
        var firstIsPlaceholder = isPlaceholder(first.url);
        social.innerHTML =
            '<div class="tile-label">Social</div>' + iconsRow +
            '<div class="social-detail" id="socialDetail">' +
                '<div class="social-detail-name" id="socialName">' + (first.handle || activeSocials[0]) + '</div>' +
                '<div class="social-detail-desc" id="socialDesc">' + (first.desc || '') + '</div>' +
                '<a href="' + (firstIsPlaceholder ? '#' : first.url) + '" ' + (firstIsPlaceholder ? '' : 'target="_blank" rel="noopener"') + ' class="social-detail-link' + (firstIsPlaceholder ? ' disabled' : '') + '" id="socialLink">' +
                    (firstIsPlaceholder ? 'Set URL in config.js' : 'Visit ' + ICONS.arrow.replace('viewBox', 'width="12" height="12" viewBox')) +
                '</a>' +
            '</div>';
        grid.appendChild(social);
        cellsUsed += 2;
    }

    // --- Wallet (span 2 cols x 2 rows) ---
    var activeWallets = [];
    Object.keys(C.wallets).forEach(function (key) {
        if (C.wallets[key].addr) activeWallets.push(key);
    });

    if (activeWallets.length > 0) {
        var wallet = el('div', 'tile t-wallet span-2c2r');
        var coinsRow = '<div class="coin-icons">';
        activeWallets.forEach(function (key, i) {
            coinsRow += '<button class="coin-btn' + (i === 0 ? ' active' : '') + '" data-coin="' + key + '">' +
                '<svg class="coin-svg c-' + key + '">' + ICONS[key].replace(/<svg[^>]*>/, '').replace('</svg>', '') + '</svg>' +
                '<span>' + (WALLET_NAMES[key] || key.toUpperCase()) + '</span></button>';
        });
        coinsRow += '</div>';

        wallet.innerHTML =
            '<div class="tile-label">Support</div>' + coinsRow +
            '<div class="wallet-display" id="walletDisplay">' +
                '<div class="wallet-coin-name" id="walletCoinName"></div>' +
                '<div class="wallet-qr" id="walletQR"></div>' +
                '<div class="wallet-addr-row">' +
                    '<code class="wallet-addr" id="walletAddr"></code>' +
                    '<button class="wallet-copy" id="walletCopy" aria-label="Copy">' + ICONS.copy + '</button>' +
                '</div>' +
            '</div>';
        grid.appendChild(wallet);
        cellsUsed += 4;
    }

    // --- Modules (1x1) ---
    if (C.modules && (C.modules.url || C.modules.title)) {
        var modHasUrl = C.modules.url && !isPlaceholder(C.modules.url);
        var modules = el(modHasUrl ? 'a' : 'div', 'tile t-modules');
        if (modHasUrl) { modules.href = C.modules.url; modules.target = '_blank'; modules.rel = 'noopener'; }
        modules.innerHTML =
            '<div class="tile-label">Learn</div>' +
            '<div class="tile-main">' + ICONS.grid.replace('<svg', '<svg class="tile-icon"') +
                '<span class="tile-title">' + C.modules.title + '</span></div>' +
            '<span class="tile-sub">' + C.modules.subtitle + '</span>' + arrow();
        grid.appendChild(modules);
        cellsUsed += 1;
    }

    // --- Apps (1x1) ---
    var activeApps = C.apps.filter(function (a) { return a.url || a.name; });
    if (activeApps.length > 0) {
        var apps = el('div', 'tile t-apps');
        var appsList = '<div class="apps-list">';
        activeApps.forEach(function (app) {
            var iconSvg = ICONS[app.icon] || ICONS.mobile;
            var appHasUrl = app.url && !isPlaceholder(app.url);
            var tag = appHasUrl ? 'a' : 'div';
            var attrs = appHasUrl ? ' href="' + app.url + '" target="_blank" rel="noopener"' : '';
            appsList += '<' + tag + attrs + ' class="app-row">' +
                iconSvg.replace('<svg', '<svg class="app-icon"') +
                '<div class="app-text"><span class="app-name">' + app.name + '</span>' +
                '<span class="app-sub">' + app.store + '</span></div>' +
                '<div class="tile-arrow">' + ICONS.arrow + '</div></' + tag + '>';
        });
        appsList += '</div>';
        apps.innerHTML = '<div class="tile-label">Apps</div>' + appsList;
        grid.appendChild(apps);
        cellsUsed += 1;
    }

    // --- Contact (1x1) ---
    if (C.contact && C.contact.email) {
        var contact = el('button', 'tile t-contact');
        contact.id = 'contactTile';
        contact.innerHTML =
            '<div class="tile-label">' + (C.contact.label || 'Contact') + '</div>' +
            '<div class="tile-main">' + ICONS.mail.replace('<svg', '<svg class="tile-icon"') +
                '<span class="tile-title">Contact Me</span></div>' +
            '<span class="tile-sub contact-hint">' + C.contact.email + ' \u00b7 Tap to copy</span>';
        grid.appendChild(contact);
        cellsUsed += 1;
    }

    // --- Blank filler tiles ---
    var totalCells = 12;
    var remaining = totalCells - cellsUsed;

    while (remaining > 0) {
        var blank = el('div', 'tile t-blank');
        grid.appendChild(blank);
        remaining -= 1;
    }

    // ============================================
    // INTERACTIONS
    // ============================================

    // Entrance
    var tiles = document.querySelectorAll('.tile');
    tiles.forEach(function (tile, i) {
        setTimeout(function () {
            tile.style.transition = 'opacity 0.8s ease-in-out, transform 0.8s ease-in-out';
            tile.classList.add('tile--visible');
            setTimeout(function () { tile.style.transition = ''; }, 900);
        }, 100 + i * 120);
    });

    // Hero logo fade in
    var heroBg = document.querySelector('.hero-bg');
    if (heroBg) {
        setTimeout(function () { heroBg.classList.add('hero-locked'); }, 600);
    }

    // Mouse glow on ALL tiles including blanks
    document.querySelectorAll('.tile').forEach(function (tile) {
        var glow = el('div', 'tile-glow');
        tile.appendChild(glow);
        tile.addEventListener('mousemove', function (e) {
            var r = tile.getBoundingClientRect();
            tile.style.setProperty('--mx', (e.clientX - r.left) + 'px');
            tile.style.setProperty('--my', (e.clientY - r.top) + 'px');
        });
    });

    // Social selector
    if (activeSocials.length > 0) {
        var socialBtns = document.querySelectorAll('.social-btn');
        var socialName = document.getElementById('socialName');
        var socialDesc = document.getElementById('socialDesc');
        var socialLink = document.getElementById('socialLink');
        var socialDetail = document.getElementById('socialDetail');

        socialBtns.forEach(function (btn) {
            btn.addEventListener('click', function () {
                var key = btn.getAttribute('data-social');
                var data = C.socials[key];
                if (!data || btn.classList.contains('active')) return;

                socialBtns.forEach(function (b) { b.classList.remove('active'); });
                btn.classList.add('active');

                socialDetail.classList.add('fading');
                setTimeout(function () {
                    socialName.textContent = data.handle || key;
                    socialDesc.textContent = data.desc || '';
                    var placeholder = isPlaceholder(data.url);
                    socialLink.href = placeholder ? '#' : data.url;
                    socialLink.textContent = placeholder ? 'Set URL in config.js' : 'Visit ';
                    socialLink.className = 'social-detail-link' + (placeholder ? ' disabled' : '');
                    if (!placeholder) {
                        socialLink.target = '_blank';
                        socialLink.rel = 'noopener';
                        socialLink.innerHTML = 'Visit ' + ICONS.arrow.replace('viewBox', 'width="12" height="12" viewBox');
                    }
                    socialDetail.classList.remove('fading');
                }, 450);
            });
        });
    }

    // Wallet selector
    if (activeWallets.length > 0) {
        var coinBtns = document.querySelectorAll('.coin-btn');
        var walletQR = document.getElementById('walletQR');
        var walletAddr = document.getElementById('walletAddr');
        var walletCopy = document.getElementById('walletCopy');
        var walletDisplay = document.getElementById('walletDisplay');
        var walletCoinName = document.getElementById('walletCoinName');
        var currentAddr = '';

        function renderQR(addr) {
            walletQR.innerHTML = '';
            if (typeof qrcode === 'undefined') return;
            var qr = qrcode(0, 'M');
            qr.addData(addr);
            qr.make();
            var temp = el('div'); temp.innerHTML = qr.createImgTag(4, 0);
            var img = temp.querySelector('img');
            if (img) { img.style.cssText = 'width:100%;height:100%;image-rendering:pixelated;display:block'; walletQR.appendChild(img); }
        }

        function selectCoin(key) {
            var data = C.wallets[key];
            if (!data) return;
            currentAddr = data.addr;
            coinBtns.forEach(function (b) { b.classList.remove('active'); });
            var active = document.querySelector('.coin-btn[data-coin="' + key + '"]');
            if (active) active.classList.add('active');
            walletDisplay.classList.add('fading');
            setTimeout(function () {
                walletCoinName.textContent = WALLET_NAMES[key] || key.toUpperCase();
                var short = data.addr.length > 24 ? data.addr.substring(0, 14) + '...' + data.addr.substring(data.addr.length - 6) : data.addr;
                walletAddr.textContent = short;
                walletAddr.title = data.addr;
                renderQR(data.addr);
                walletDisplay.classList.remove('fading');
            }, 450);
        }

        coinBtns.forEach(function (btn) {
            btn.addEventListener('click', function () {
                if (btn.classList.contains('active')) return;
                selectCoin(btn.getAttribute('data-coin'));
            });
        });

        walletCopy.addEventListener('click', function () {
            if (!currentAddr) return;
            navigator.clipboard.writeText(currentAddr).then(function () {
                walletCopy.classList.add('copied');
                showToast('Address copied!');
                setTimeout(function () { walletCopy.classList.remove('copied'); }, 2000);
            });
        });

        selectCoin(activeWallets[0]);
    }

    // Contact copy
    var contactTile = document.getElementById('contactTile');
    if (contactTile) {
        contactTile.addEventListener('click', function () {
            navigator.clipboard.writeText(C.contact.email).then(function () {
                var hint = contactTile.querySelector('.contact-hint');
                hint.textContent = 'Copied!';
                showToast('Email copied!');
                setTimeout(function () { hint.textContent = C.contact.email + ' \u00b7 Tap to copy'; }, 2000);
            });
        });
    }

    // Share
    var shareBtn = document.getElementById('shareBtn');
    shareBtn.addEventListener('click', function () {
        if (navigator.share) {
            navigator.share({ title: document.title, url: window.location.href });
        } else {
            navigator.clipboard.writeText(window.location.href).then(function () { showToast('Link copied!'); });
        }
    });

    // Toast
    var toastEl = document.getElementById('toast');
    var toastTimer;
    function showToast(msg) {
        toastEl.textContent = msg;
        toastEl.classList.add('show');
        clearTimeout(toastTimer);
        toastTimer = setTimeout(function () { toastEl.classList.remove('show'); }, 2000);
    }

})();
