/* ==========================================================================
   广西体育运动学校官网 · 整改版交互脚本
   纯原生 JS：公共页头/页脚/抽屉、首页轮播、列表分页、正文净化展示、站内搜索
   ========================================================================== */
(function () {
  'use strict';

  var DATA = window.__GXSS__;
  if (!DATA) return;
  document.documentElement.classList.add('js');

  /* ------------------------------ 基础工具 ------------------------------ */
  var qs = new URLSearchParams(location.search);
  var $ = function (sel, el) { return (el || document).querySelector(sel); };
  var $$ = function (sel, el) { return Array.prototype.slice.call((el || document).querySelectorAll(sel)); };

  function esc(s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }
  function escReg(s) { return s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'); }

  var ICONS = {
    search: '<circle cx="11" cy="11" r="7"/><path d="m20 20-3.2-3.2"/>',
    menu: '<path d="M4 7h16M4 12h16M4 17h16"/>',
    close: '<path d="M6 6l12 12M18 6 6 18"/>',
    'arrow-right': '<path d="M5 12h14M13 6l6 6-6 6"/>',
    'arrow-up': '<path d="M12 19V5M6 11l6-6 6 6"/>',
    'chevron-down': '<path d="m6 9 6 6 6-6"/>',
    'chevron-right': '<path d="m9 6 6 6-6 6"/>',
    'chevron-left': '<path d="m15 6-6 6 6 6"/>',
    phone: '<path d="M5 4h4l2 5-2.5 1.5a12 12 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2Z"/>',
    mail: '<rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/>',
    pin: '<path d="M12 21s7-5.5 7-11a7 7 0 1 0-14 0c0 5.5 7 11 7 11Z"/><circle cx="12" cy="10" r="2.5"/>',
    file: '<path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8l-5-5Z"/><path d="M14 3v5h5M9 13h6M9 17h4"/>',
    eye: '<path d="M2 12s3.5-6 10-6 10 6 10 6-3.5 6-10 6S2 12 2 12Z"/><circle cx="12" cy="12" r="2.6"/>',
    calendar: '<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M8 3v4M16 3v4M3 10h18"/>',
    user: '<circle cx="12" cy="8" r="4"/><path d="M4 21a8 8 0 0 1 16 0"/>',
    home: '<path d="M4 11 12 4l8 7v8a1 1 0 0 1-1 1h-4v-6H9v6H5a1 1 0 0 1-1-1v-8Z"/>',
    org: '<rect x="9" y="3" width="6" height="4.5" rx="1"/><rect x="3" y="15.5" width="6" height="4.5" rx="1"/><rect x="15" y="15.5" width="6" height="4.5" rx="1"/><path d="M12 7.5V13M6 15.5V13h12v2.5"/>',
    users: '<circle cx="9" cy="8" r="3.4"/><path d="M2.8 20a6.2 6.2 0 0 1 12.4 0"/><path d="M16 5.2a3.4 3.4 0 0 1 0 5.6M17.6 14.4A6.2 6.2 0 0 1 21.2 20"/>',
    activity: '<path d="M3 12h4.2l2.3-6 4.8 12 2.3-6H21"/>',
    palette: '<path d="M12 3.2a8.8 8.8 0 1 0 0 17.6c1.3 0 2.2-.9 2.2-2 0-1.6-1.1-1.9-1.1-3 0-1 .8-1.8 1.8-1.8h2.3a3.8 3.8 0 0 0 3.8-3.8c0-4-4.1-7-9-7Z"/><circle cx="7.9" cy="11.2" r=".9"/><circle cx="10.4" cy="7.8" r=".9"/><circle cx="14.6" cy="7.9" r=".9"/>',
    edit: '<path d="M4 20h4.2L19 9.2a2.1 2.1 0 0 0-3-3L5.2 16.8 4 20Z"/><path d="M14.5 7.5l2.8 2.8"/>',
    building: '<path d="M4 21V8l8-4 8 4v13"/><path d="M9.5 21v-6h5v6M8.5 10.5h.01M12 10.5h.01M15.5 10.5h.01"/>',
    inbox: '<path d="M4 13 6 5h12l2 8v5a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1v-5Z"/><path d="M4 13h5l1 2h4l1-2h5"/>',
    info: '<circle cx="12" cy="12" r="9"/><path d="M12 11v5M12 8h.01"/>',
    award: '<circle cx="12" cy="9" r="5"/><path d="m9 13-2 8 5-2.5L17 21l-2-8"/>',
    bell: '<path d="M18 8a6 6 0 1 0-12 0c0 7-3 7-3 9h18c0-2-3-2-3-9Z"/><path d="M10 21h4"/>',
    megaphone: '<path d="M3 11v2a1 1 0 0 0 1 1h2l4 4V6L6 10H4a1 1 0 0 0-1 1Z"/><path d="M14 8.5a5 5 0 0 1 0 7M17.5 6a9 9 0 0 1 0 12"/>',
    play: '<path d="M8.5 5.6v12.8a.6.6 0 0 0 .92.5l10.1-6.4a.6.6 0 0 0 0-1L9.42 5.1a.6.6 0 0 0-.92.5Z" fill="currentColor" stroke="none"/>',
    'arrow-up-right': '<path d="M7 17 17 7M9 7h8v8"/>',
    download: '<path d="M12 3.5v11.5M7.2 10.6 12 15.4l4.8-4.8M5 20h14"/>',
    heart: '<path d="M12 20.2S4.6 15.6 4.6 10.1A3.9 3.9 0 0 1 12 7.9a3.9 3.9 0 0 1 7.4 2.2c0 5.5-7.4 10.1-7.4 10.1Z"/>',
    comment: '<path d="M20.5 11.8a8 8 0 0 1-11.4 7.2L4 20.5l1.2-4.6a8 8 0 1 1 15.3-4.1Z"/>',
    share: '<path d="M4 12.5V19a1 1 0 0 0 1 1h14a1 1 0 0 0 1-1v-6.5M12 15V3.5M7.6 7.9 12 3.5l4.4 4.4"/>',
    music: '<path d="M9 18V5.2l10-2v12.6"/><circle cx="6.4" cy="18" r="2.6"/><circle cx="16.4" cy="15.8" r="2.6"/>',
    news: '<rect x="3.5" y="4.5" width="17" height="15" rx="2"/><path d="M7 8.5h6M7 12h10M7 15.5h8"/>',
    trophy: '<path d="M8 4h8v4.5a4 4 0 0 1-8 0V4Z"/><path d="M8 5.5H5.2v1.2A3.3 3.3 0 0 0 8.5 10M16 5.5h2.8v1.2A3.3 3.3 0 0 1 15.5 10"/><path d="M12 12.5v4M8 20.5h8M10 16.5h4v4h-4Z"/>',
    book: '<path d="M12 6.6C10.5 5.4 8.6 4.8 6 4.8H3.5v13.4H6c2.6 0 4.5.6 6 1.8 1.5-1.2 3.4-1.8 6-1.8h2.5V4.8H18c-2.6 0-4.5.6-6 1.8Z"/><path d="M12 6.6V20"/>',
    flag: '<path d="M5 21V4"/><path d="M5 5h13l-2.2 4L18 13H5"/>',
    video: '<rect x="3" y="6" width="12" height="12" rx="2"/><path d="m15 10.3 5.5-3v9.4l-5.5-3"/>',
    'pf-channels': '<path d="M12 12c-1.5-2.7-3.8-4.3-5.8-4.3a4.3 4.3 0 0 0 0 8.6c2 0 4.3-1.6 5.8-4.3Zm0 0c1.5-2.7 3.8-4.3 5.8-4.3a4.3 4.3 0 0 1 0 8.6c-2 0-4.3-1.6-5.8-4.3Z"/>',
    'pf-douyin': '<path d="M14.3 3.5v10.6a3.9 3.9 0 1 1-3-3.8"/><path d="M14.3 3.5c.5 2.7 2.3 4.4 5 4.7"/>',
    'pf-xhs': '<path d="M5.2 5.6A2.6 2.6 0 0 1 7.8 3H19v15.2H7.8a2.6 2.6 0 0 0-2.6 2.6V5.6Z"/><path d="M5.2 18.2A2.6 2.6 0 0 1 7.8 15.6H19"/><path d="M9.2 7.4h5.6M9.2 10.8h3.6"/>',
    'pf-weibo': '<ellipse cx="10.6" cy="13.4" rx="6.8" ry="5"/><circle cx="10.6" cy="13.4" r="2"/><path d="M15.4 6.4a6.4 6.4 0 0 1 3.8 3.1M17.6 3.8a9.4 9.4 0 0 1 2.4 2.3"/>'
  };
  function icon(name, cls) {
    return '<svg class="icon' + (cls ? ' ' + cls : '') + '" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + (ICONS[name] || '') + '</svg>';
  }

  var GLYPH = { 12: '新', 13: '告', 14: '党', 15: '赛', 16: '冠', 19: '媒', 20: '学', 95: '荣' };
  var COL_DESC = {
    12: '记录校园动态、训练竞赛与师生活动，讲好广西体校故事。',
    13: '采购公告、人事信息与校务公开，及时发布、公开透明。',
    14: '党建工作动态与党务公开信息，党建引领、凝心聚力。',
    15: '各级赛事战报与参赛资讯，见证拼搏时刻。',
    16: '冠军校友与优秀运动员的风采展示。',
    19: '主流媒体视角下的广西体育运动学校。',
    20: '人才培养方案、教学动态与育人成果。',
    95: '学校及师生获得的荣誉表彰与基地资质。'
  };

  /* 社交媒体平台品牌样式（体校视界卡片 / 关注入口共用） */
  var BRAND = {
    channels: { key: 'channels', name: '微信视频号', glyph: '视', bg: 'linear-gradient(140deg, #ffb347, #ef7a00)' },
    douyin: { key: 'douyin', name: '抖音', glyph: '抖', bg: 'linear-gradient(140deg, #3b3b4a, #0d0d14)' },
    xhs: { key: 'xhs', name: '小红书', glyph: '红', bg: 'linear-gradient(140deg, #ff4d6a, #e8112d)' },
    weibo: { key: 'weibo', name: '微博', glyph: '博', bg: 'linear-gradient(140deg, #ff8a4c, #d61f16)' }
  };
  var PF_ICON = { channels: 'pf-channels', douyin: 'pf-douyin', xhs: 'pf-xhs', weibo: 'pf-weibo' };
  function brandOf(name) {
    var n = String(name || '');
    if (n.indexOf('抖音') > -1) return BRAND.douyin;
    if (n.indexOf('小红书') > -1) return BRAND.xhs;
    if (n.indexOf('微博') > -1) return BRAND.weibo;
    return BRAND.channels;
  }
  function idFromLink(link) {
    var m = /[?&]id=(\d+)/.exec(String(link || ''));
    return m ? Number(m[1]) : 0;
  }

  function listUrl(col) { return 'list.html?column=' + encodeURIComponent(col); }
  function articleUrl(item) {
    var col = item.col != null ? item.col : (item.cols && item.cols[0]);
    return 'article.html?id=' + encodeURIComponent(item.id) + (col != null ? '&col=' + encodeURIComponent(col) : '');
  }
  function searchUrl(q) { return 'search.html' + (q ? '?q=' + encodeURIComponent(q) : ''); }

  function topOf(col) {
    var c = String(col), guard = 0;
    while (DATA.colParent[c] && guard++ < 12) c = String(DATA.colParent[c]);
    return c;
  }
  function colName(col) { return DATA.colName[String(col)] || ''; }

  function dateBits(d) {
    var p = String(d || '').split('-');
    return { y: p[0] || '', m: p[1] || '', d: p[2] || '' };
  }

  /* --------------------------- 正文纯文本 / 摘要 --------------------------- */
  function plainOf(id) {
    var a = DATA.articles[String(id)];
    if (!a) return '';
    if (a._plain == null) {
      var div = document.createElement('div');
      div.innerHTML = a.content || '';
      a._plain = (div.textContent || '').replace(/\s+/g, ' ').trim();
    }
    return a._plain;
  }
  function summaryOf(id, n) {
    var p = plainOf(id).replace(/^[\s\u3000]+/, '');
    n = n || 80;
    return p.length > n ? p.slice(0, n) + '…' : p;
  }

  function thumbHTML(item, cls) {
    var g = GLYPH[item.col] || GLYPH[item.cols && item.cols[0]] || '体';
    if (item.image) {
      return '<div class="thumb ' + (cls || '') + '"><img src="' + esc(item.image) + '" alt="' + esc(item.title) + '" loading="lazy" decoding="async" data-glyph="' + g + '"></div>';
    }
    return '<div class="thumb thumb--empty ' + (cls || '') + '" aria-hidden="true"><span class="thumb-glyph">' + g + '</span></div>';
  }

  /* ------------------------------ 公共页头 ------------------------------ */
  var NAV = [{ id: 'home', name: '首页', href: 'index.html', children: [] }].concat(
    DATA.nav.map(function (n) {
      var kids = n.children || [];
      var href = kids.length ? listUrl(kids[0].id) : (Number(n.id) === 9 ? 'contact.html' : listUrl(n.id));
      return { id: String(n.id), name: n.name, href: href, children: kids };
    })
  );

  /* 主导航图标（参考图：下行导航每项前带线性图标） */
  var NAV_ICO = { home: 'home', 2: 'news', 3: 'org', 4: 'users', 5: 'activity', 6: 'book', 7: 'palette', 8: 'edit', 10: 'building', 9: 'phone' };

  function navHTML(active, plain) {
    return NAV.map(function (item) {
      var on = item.id === String(active);
      var cls = 'nav-link' + (on ? ' is-active' : '');
      var cur = on ? ' aria-current="page"' : '';
      var ico = plain ? '' : '<span class="nav-ico" aria-hidden="true">' + icon(NAV_ICO[item.id] || 'chevron-right') + '</span>';
      if (!item.children.length) {
        return '<div class="nav-item"><a class="' + cls + '" href="' + item.href + '"' + cur + '>' + ico + esc(item.name) + '</a></div>';
      }
      var drop = item.children.map(function (c) {
        return '<a role="menuitem" href="' + listUrl(c.id) + '">' + esc(c.name) + '</a>';
      }).join('');
      return '<div class="nav-item"><a class="' + cls + '" href="' + item.href + '"' + cur + ' aria-haspopup="true">' + ico + esc(item.name) + icon('chevron-down') + '</a>' +
        '<div class="dropdown" role="menu" aria-label="' + esc(item.name) + '子栏目">' + drop + '</div></div>';
    }).join('');
  }

  function mountHeader(active, searchValue) {
    var s = DATA.site;
    var header = $('#site-header');
    /* 全站统一双行蓝色页头（首页由 hero.css 覆写为透明并叠在首屏图上） */
    header.innerHTML =
      '<div class="hd-top"><div class="container hd-top-in">' +
        '<a class="brand" href="index.html" aria-label="' + esc(s.name) + ' 首页"><img src="' + s.logo + '" alt="' + esc(s.name) + '" width="928" height="204"></a>' +
        '<div class="hd-links">' +
          '<span class="hd-addr">' + icon('pin') + esc(s.address) + '</span>' +
          '<a href="tel:' + esc(s.phone) + '">' + icon('phone') + esc(s.phone) + '</a>' +
          '<a href="mailto:' + esc(s.email) + '">' + icon('mail') + esc(s.email) + '</a>' +
        '</div>' +
        '<form class="hd-search" action="search.html" method="get" role="search">' +
          '<input type="search" name="q" value="' + esc(searchValue || '') + '" placeholder="搜新闻 / 公告" aria-label="站内搜索" autocomplete="off">' +
          '<button type="submit" aria-label="搜索">' + icon('search') + '</button>' +
        '</form>' +
        '<div class="hd-actions">' +
          '<a class="hd-icon-btn hd-search-btn" href="search.html" aria-label="站内搜索">' + icon('search') + '</a>' +
          '<button class="hd-icon-btn menu-btn" type="button" aria-label="打开导航菜单" aria-expanded="false" aria-controls="mobile-drawer">' + icon('menu') + '</button>' +
        '</div>' +
      '</div></div>' +
      '<div class="hd-nav"><div class="container hd-nav-in">' +
        '<nav class="nav" aria-label="主导航">' + navHTML(active) + '</nav>' +
      '</div></div>';

    var onScroll = function () {
      header.classList.toggle('is-scrolled', (window.scrollY || window.pageYOffset || 0) > 24);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    $('#site-header .menu-btn').addEventListener('click', openDrawer);
  }

  /* ------------------------------ 移动端抽屉 ------------------------------ */
  function drawerHTML(active) {
    var s = DATA.site;
    var groups = NAV.slice(1).map(function (item) {
      var on = item.id === String(active);
      if (!item.children.length) {
        return '<a class="drawer-home' + (on ? ' is-active' : '') + '" href="' + item.href + '">' + esc(item.name) + '</a>';
      }
      var subs = item.children.map(function (c) {
        return '<a class="' + (String(c.id) === String(active) ? 'is-active' : '') + '" href="' + listUrl(c.id) + '">' + esc(c.name) + '</a>';
      }).join('');
      return '<details class="drawer-group' + (on ? ' is-active' : '') + '"><summary><span class="g-name">' + esc(item.name) + '</span>' + icon('chevron-down') + '</summary>' +
        '<div class="drawer-sub">' + subs + '</div></details>';
    }).join('');

    return '<div class="drawer-overlay" id="drawer-overlay"></div>' +
      '<aside class="drawer" id="mobile-drawer" aria-label="移动端导航" aria-hidden="true">' +
        '<div class="drawer-head"><img src="' + s.logo + '" alt="' + esc(s.name) + '"><button class="drawer-close" type="button" aria-label="关闭菜单">' + icon('close') + '</button></div>' +
        '<div class="drawer-body">' +
          '<form class="drawer-search" action="search.html" method="get" role="search"><input type="search" name="q" placeholder="搜索新闻、公告…" aria-label="站内搜索"><button type="submit" aria-label="搜索">' + icon('search') + '</button></form>' +
          '<nav class="drawer-nav" aria-label="移动端主导航">' +
            '<a class="drawer-home' + (active === 'home' ? ' is-active' : '') + '" href="index.html">' + esc(NAV[0].name) + '</a>' +
            '<a class="drawer-special" href="shuangyou.html"><span class="g-name">' + icon('award') + '双优校建设专题</span>' + icon('chevron-right') + '</a>' +
            groups +
          '</nav>' +
          '<div class="drawer-contact">' +
            '<span>' + icon('pin') + esc(s.address) + '（邮编 ' + esc(s.postcode) + '）</span>' +
            '<span>' + icon('phone') + '<a href="tel:' + esc(s.phone) + '">' + esc(s.phone) + '</a></span>' +
            '<span>' + icon('mail') + '<a href="mailto:' + esc(s.email) + '">' + esc(s.email) + '</a></span>' +
          '</div>' +
          '<div class="drawer-qr"><img src="' + s.qr + '" alt="学校官方微信二维码" loading="lazy"><div><b>学校官方微信</b><span>扫码关注，及时获取校园资讯与招生信息</span></div></div>' +
        '</div>' +
      '</aside>';
  }

  var lastFocus = null;
  function openDrawer() {
    var drawer = $('#mobile-drawer'), overlay = $('#drawer-overlay'), btn = $('#site-header .menu-btn');
    if (!drawer) return;
    lastFocus = document.activeElement;
    drawer.classList.add('is-open');
    drawer.setAttribute('aria-hidden', 'false');
    overlay.classList.add('is-open');
    document.body.classList.add('is-locked');
    $$('[aria-controls="mobile-drawer"]').forEach(function (b) { b.setAttribute('aria-expanded', 'true'); });
    var closeBtn = $('.drawer-close', drawer);
    if (closeBtn) closeBtn.focus();
  }
  function closeDrawer() {
    var drawer = $('#mobile-drawer'), overlay = $('#drawer-overlay'), btn = $('#site-header .menu-btn');
    if (!drawer) return;
    drawer.classList.remove('is-open');
    drawer.setAttribute('aria-hidden', 'true');
    overlay.classList.remove('is-open');
    document.body.classList.remove('is-locked');
    $$('[aria-controls="mobile-drawer"]').forEach(function (b) { b.setAttribute('aria-expanded', 'false'); });
    if (lastFocus && lastFocus.focus) lastFocus.focus();
  }
  function bindDrawer() {
    var overlay = $('#drawer-overlay');
    if (overlay) overlay.addEventListener('click', closeDrawer);
    var closeBtn = $('#mobile-drawer .drawer-close');
    if (closeBtn) closeBtn.addEventListener('click', closeDrawer);
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape') {
        var drawer = $('#mobile-drawer');
        if (drawer && drawer.classList.contains('is-open')) closeDrawer();
      }
    });
  }

  /* ------------------------------ 公共页脚 ------------------------------ */
  function mountFooter() {
    var s = DATA.site;
    var year = new Date().getFullYear();
    var quick = NAV.map(function (n) { return '<a href="' + n.href + '">' + esc(n.name) + '</a>'; }).join('') +
      '<a href="shuangyou.html">双优校建设专题</a>';
    var cols = [[12, '学校新闻'], [13, '政务公开'], [14, '党务公开'], [15, '赛事播报'], [20, '中职教育'], [95, '荣誉资质']];
    var colLinks = cols.map(function (c) { return '<a href="' + listUrl(c[0]) + '">' + c[1] + '</a>'; }).join('');
    $('#site-footer').innerHTML =
      '<div class="container footer-top">' +
        '<div class="footer-brand">' +
          '<img src="' + s.logo + '" alt="' + esc(s.name) + '" width="928" height="204">' +
          '<p class="footer-tag">' + esc(s.name) + '官方门户网站，发布校园资讯、政务信息与办学成果。</p>' +
          '<ul class="footer-contact">' +
            '<li>' + icon('pin') + '<span>' + esc(s.address) + '（邮编 ' + esc(s.postcode) + '）</span></li>' +
            '<li>' + icon('phone') + '<span><a href="tel:' + esc(s.phone) + '">' + esc(s.phone) + '</a></span></li>' +
            '<li>' + icon('mail') + '<span><a href="mailto:' + esc(s.email) + '">' + esc(s.email) + '</a></span></li>' +
          '</ul>' +
        '</div>' +
        '<div class="footer-col"><h3>快速导航</h3><div class="footer-links">' + quick + '</div></div>' +
        '<div class="footer-col"><h3>内容栏目</h3><div class="footer-links">' + colLinks + '</div></div>' +
        '<div class="footer-qr"><div class="qr-box"><img src="' + s.qr + '" alt="学校官方微信二维码" loading="lazy"></div><span>扫码关注学校官方微信</span></div>' +
      '</div>' +
      '<div class="footer-bottom"><div class="container">' +
        '<span>© ' + year + ' ' + esc(s.copyright) + '</span>' +
        '<span><a href="' + esc(s.icpUrl) + '" target="_blank" rel="noopener">' + esc(s.icp) + '</a></span>' +
      '</div></div>';
  }

  function mountToTop() {
    var btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'to-top';
    btn.setAttribute('aria-label', '返回页面顶部');
    btn.innerHTML = icon('arrow-up');
    document.body.appendChild(btn);
    btn.addEventListener('click', function () { window.scrollTo({ top: 0, behavior: 'smooth' }); });
    var onScroll = function () { btn.classList.toggle('is-show', window.scrollY > 420); };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
  }

  function mountChrome(active, searchValue) {
    mountHeader(active, searchValue);
    document.body.insertAdjacentHTML('beforeend', drawerHTML(active));
    bindDrawer();
    mountFooter();
    mountToTop();
  }

  /* ------------------------------ 首页双优校专题飘窗 ------------------------------ */
  function mountShuangyouPop() {
    if ($('.sy-pop')) return;
    var KEY = 'gxss_sy_pop_closed';
    try { if (window.sessionStorage.getItem(KEY) === '1') return; } catch (err) {}
    var pop = document.createElement('aside');
    pop.className = 'sy-pop';
    pop.id = 'sy-pop';
    pop.setAttribute('role', 'complementary');
    pop.setAttribute('aria-label', '双优校建设专题入口');
    pop.innerHTML =
      '<a class="sy-pop-link" href="shuangyou.html" aria-label="进入双优校建设专题">' +
        '<span class="sy-pop-ico" aria-hidden="true"><b>双</b><b>优</b></span>' +
        '<span class="sy-pop-body">' +
          '<b>双优校建设专题</b>' +
          '<i>优质中职学校和专业建设计划</i>' +
          '<em>查看专题' + icon('arrow-right', 'xs') + '</em>' +
        '</span>' +
      '</a>' +
      '<button class="sy-pop-close" type="button" aria-label="关闭专题飘窗">' + icon('close', 'xs') + '</button>';
    document.body.appendChild(pop);
    window.requestAnimationFrame(function () {
      window.requestAnimationFrame(function () { pop.classList.add('is-in'); });
    });
    $('.sy-pop-close', pop).addEventListener('click', function () {
      pop.classList.remove('is-in');
      pop.classList.add('is-out');
      try { window.sessionStorage.setItem(KEY, '1'); } catch (err) {}
      setTimeout(function () { if (pop.parentNode) pop.parentNode.removeChild(pop); }, 480);
    });
  }

  /* ------------------------------ 图片兜底 ------------------------------ */
  document.addEventListener('error', function (e) {
    var img = e.target;
    if (!img || img.tagName !== 'IMG' || !img.dataset || !img.dataset.glyph) return;
    var hero = img.closest('.hero-slide');
    if (hero) { hero.classList.add('is-fallback'); img.remove(); return; }
    var host = img.closest('.thumb, .honor-img, .champ-media, .side-thumb, .ho-media, .bn-mini-media, .bn-feat, .cp-photo-media, .bv-mini-media, .bv-feat, .pt-media');
    if (!host) return;
    var glyph = img.dataset.glyph || '体';
    host.classList.add('thumb--empty');
    if (host.classList.contains('honor-img')) host.classList.add('is-empty');
    if (host.classList.contains('champ-media')) host.classList.add('champ-media--empty');
    host.innerHTML = '<span class="thumb-glyph" aria-hidden="true">' + glyph + '</span>';
  }, true);

  /* ------------------------------ 公共组件 ------------------------------ */
  function sectionHead(o) {
    return '<div class="sec-head">' +
      '<div class="sec-title"><span class="sec-no" aria-hidden="true">' + o.no + '</span><div>' +
        '<span class="sec-en">' + o.en + '</span>' +
        '<h2 class="sec-h">' + o.title + '</h2>' +
      '</div></div>' +
      (o.desc ? '<p class="sec-desc">' + o.desc + '</p>' : '') +
      (o.more ? '<a class="sec-more" href="' + o.more + '">查看更多' + icon('arrow-right', 'xs') + '</a>' : '') +
    '</div>';
  }

  function pagerHTML(total, page, size) {
    var pages = Math.ceil(total / size);
    if (pages <= 1) return '';
    var set = {};
    [1, pages, page - 1, page, page + 1].forEach(function (n) { if (n >= 1 && n <= pages) set[n] = 1; });
    var nums = Object.keys(set).map(Number).sort(function (a, b) { return a - b; });
    var html = '<nav class="pager" aria-label="分页导航">';
    html += '<button type="button" data-page="' + (page - 1) + '"' + (page <= 1 ? ' disabled' : '') + ' aria-label="上一页">' + icon('chevron-left', 'xs') + '<span>上一页</span></button>';
    var prev = 0;
    nums.forEach(function (n) {
      if (n - prev > 1) html += '<span class="ellipsis" aria-hidden="true">…</span>';
      html += '<button type="button" data-page="' + n + '"' + (n === page ? ' class="is-active" aria-current="page"' : '') + ' aria-label="第 ' + n + ' 页">' + n + '</button>';
      prev = n;
    });
    html += '<button type="button" data-page="' + (page + 1) + '"' + (page >= pages ? ' disabled' : '') + ' aria-label="下一页"><span>下一页</span>' + icon('chevron-right', 'xs') + '</button>';
    return html + '</nav>';
  }

  function emptyState(o) {
    return '<div class="empty-state">' +
      '<div class="empty-icon">' + icon(o.icon || 'inbox') + '</div>' +
      '<h2 class="empty-title">' + o.title + '</h2>' +
      '<p class="empty-text">' + o.text + '</p>' +
      '<div class="empty-actions">' + (o.actions || '') + '</div>' +
    '</div>';
  }

  function highlight(text, tokens) {
    var out = esc(text);
    tokens.forEach(function (t) {
      if (!t) return;
      try {
        out = out.replace(new RegExp(escReg(t), 'gi'), function (m) { return '<mark>' + m + '</mark>'; });
      } catch (err) { /* ignore */ }
    });
    return out;
  }

  function rowItem(it, opts) {
    opts = opts || {};
    var tokens = opts.tokens || null;
    var glyph = GLYPH[it.col] || '文';
    var title = tokens ? highlight(it.title, tokens) : esc(it.title);
    var sum = it.summary != null && it.summary !== '' ? it.summary : summaryOf(it.id, 92);
    var sumHtml = tokens ? highlight(sum, tokens) : esc(sum);
    var media = it.image
      ? '<div class="thumb row-thumb"><img src="' + esc(it.image) + '" alt="' + esc(it.title) + '" loading="lazy" decoding="async" data-glyph="' + glyph + '"></div>'
      : '<div class="row-icon" aria-hidden="true">' + icon(String(it.col) === '95' ? 'award' : 'file') + '</div>';
    return '<a class="row-item" href="' + articleUrl(it) + '">' + media +
      '<div class="row-main">' +
        '<h2 class="row-title">' + title + '</h2>' +
        (sumHtml ? '<p class="row-sum">' + sumHtml + '</p>' : '') +
        '<div class="row-meta">' +
          '<span class="mi">' + icon('calendar') + esc(it.date) + '</span>' +
          (it.views ? '<span class="mi">' + icon('eye') + '浏览 ' + esc(it.views) + '</span>' : '') +
          (it.tag ? '<span class="row-tag">' + esc(it.tag) + '</span>' : '') +
        '</div>' +
      '</div></a>';
  }

  function sidebarHTML(col, currentId) {
    var parentId = DATA.colParent[col];
    var group = parentId ? ((DATA.nav.filter(function (n) { return String(n.id) === String(parentId); })[0] || {}).children || []) : [];
    if (!group.length) group = [{ id: Number(col), name: colName(col) }];
    var links = group.map(function (g) {
      var on = String(g.id) === String(col);
      return '<a class="' + (on ? 'is-active' : '') + '" href="' + listUrl(g.id) + '"' + (on ? ' aria-current="page"' : '') + '><span>' + esc(g.name) + '</span>' + icon('chevron-right') + '</a>';
    }).join('');
    var recs = DATA.home.newsList.slice(0, 4).map(function (it, i) {
      return '<a href="' + articleUrl(it) + '"><span class="side-num">' + (i + 1) + '</span><span class="side-post-t">' + esc(it.title) + '</span></a>';
    }).join('');
    return '<div class="list-aside">' +
      '<div class="side-card"><h2 class="side-title">栏目导航</h2><div class="side-links">' + links + '</div></div>' +
      '<div class="side-card"><h2 class="side-title">推荐阅读</h2><div class="side-posts">' + recs + '</div></div>' +
    '</div>';
  }

  /* ================================ 首页 ================================ */
  function fmtDate(d) { return String(d || '').replace(/-/g, '.'); }

  function blkHead(o) {
    return '<header class="blk-head">' +
      '<div class="blk-head-main">' +
        '<span class="blk-en">' + (o.no ? '<b>' + o.no + '</b>' : '') + o.en + '</span>' +
        '<h2 class="blk-title">' + o.title + '</h2>' +
        (o.desc ? '<p class="blk-desc">' + o.desc + '</p>' : '') +
      '</div>' +
      '<div class="blk-head-side">' +
        (o.note ? '<span class="blk-note">' + icon('calendar') + esc(o.note) + '</span>' : '') +
        (o.more ? '<a class="blk-more" href="' + o.more + '">' + (o.moreText || '查看更多') + icon('arrow-right') + '</a>' : '') +
      '</div>' +
    '</header>';
  }

  function renderHome() {
    mountChrome('home');
    mountShuangyouPop();
    document.title = DATA.site.name + ' · 官方网站';
    var root = $('#page-root');
    var hero = DATA.hero, home = DATA.home, vid = DATA.video || {};

    /* 首屏全屏轮播：满幅图片自动播放，标题 / 日期 / 阅读全文叠放在左下角 */
    var slides = hero.map(function (h, i) {
      /* 首页背景图多端适配：后台可分别配置 PC 图（image）与移动端图（mimage），前端按设备自动选用 */
      var isM = !!(window.matchMedia && window.matchMedia('(max-width: 768px)').matches);
      var heroSrc = (isM && h.mimage) ? h.mimage : h.image;
      var heroPos = (isM && h.mpos) ? h.mpos : (h.pos || '50% 50%');
      var img = heroSrc
        ? '<img class="hero-img" src="' + esc(heroSrc) + '" alt="' + esc(h.title) + '" style="--pos:' + esc(heroPos) + ';--mpos:' + esc(heroPos) + '"' + (i === 0 ? ' fetchpriority="high"' : ' loading="lazy"') + ' decoding="async" data-glyph="赛">'
        : '';
      return '<a class="hero-slide' + (i === 0 ? ' is-active' : '') + '" href="' + articleUrl(h) + '" aria-label="' + esc(h.title) + '"' + (i === 0 ? '' : ' tabindex="-1" aria-hidden="true"') + '>' +
        img +
        '<span class="hero-shade" aria-hidden="true"></span>' +
        '<div class="hero-inner container">' +
          '<div class="hero-copy">' +
            '<span class="hero-kicker"><i aria-hidden="true"></i>焦点推荐<span class="hero-kicker-en">Focus</span></span>' +
            '<h2 class="hero-title">' + esc(h.title) + '</h2>' +
            '<span class="hero-meta">' +
              '<span class="hero-meta-item">' + icon('calendar') + '<time datetime="' + esc(h.date || '') + '">' + esc(fmtDate(h.date)) + '</time></span>' +
              '<span class="hero-more">阅读全文' + icon('arrow-right') + '</span>' +
            '</span>' +
          '</div>' +
        '</div>' +
      '</a>';
    }).join('');
    var bars = hero.map(function (h, i) {
      return '<button type="button" aria-label="切换到第 ' + (i + 1) + ' 张：' + esc(h.title) + '"' + (i === 0 ? ' aria-current="true"' : '') + '><span></span></button>';
    }).join('');
    var heroTotal = (hero.length < 10 ? '0' : '') + hero.length;

    /* 通知公告：紧随首屏的简洁资讯条 */
    var ticker = home.noticeList.slice(0, 4).map(function (n) {
      return '<a class="hs-ticker-item" href="' + articleUrl(n) + '"><time datetime="' + esc(n.date || '') + '">' + esc(fmtDate(String(n.date || '')).slice(5)) + '</time><span>' + esc(n.title) + '</span></a>';
    }).join('');

    /* 学校新闻：蓝底图文特稿（左图右文）+ 五张并列新闻卡 */
    var news = home.newsList;
    var nFeat = news[0];
    var featCard = '<a class="bn-feat" href="' + articleUrl(nFeat) + '">' +
        '<span class="bn-feat-media">' +
          (nFeat.image ? '<img src="' + esc(nFeat.image) + '" alt="' + esc(nFeat.title) + '" loading="lazy" decoding="async" data-glyph="新">' : '<span class="thumb-glyph" aria-hidden="true">新</span>') +
        '</span>' +
        '<span class="bn-feat-body">' +
          '<span class="bn-chip">' + esc(nFeat.tag || '学校新闻') + '</span>' +
          '<h3 class="bn-feat-title">' + esc(nFeat.title) + '</h3>' +
          '<span class="bn-feat-meta"><time datetime="' + esc(nFeat.date || '') + '">' + esc(fmtDate(nFeat.date)) + '</time><em>阅读全文' + icon('arrow-right', 'xs') + '</em></span>' +
        '</span></a>';
    var newsMinis = news.slice(1).map(function (it) {
      return '<a class="bn-mini" href="' + articleUrl(it) + '">' +
        '<span class="bn-mini-media"><img src="' + esc(it.image) + '" alt="' + esc(it.title) + '" loading="lazy" decoding="async" data-glyph="新"></span>' +
        '<span class="bn-mini-body">' +
          '<span class="bn-mini-title">' + esc(it.title) + '</span>' +
          '<span class="bn-mini-meta"><time datetime="' + esc(it.date || '') + '">' + esc(fmtDate(it.date)) + '</time><i>' + esc(it.tag || '学校新闻') + '</i></span>' +
        '</span></a>';
    }).join('');

    /* 政务公开：深蓝底两列公告清单（日期块 + 标题 + 箭头） */
    var noticeCards = home.noticeList.map(function (n, i) {
      var b = dateBits(n.date);
      return '<a class="nt-card" href="' + articleUrl(n) + '">' +
        '<span class="nt-date"><b>' + esc(b.d) + '</b><i>' + esc(b.y + '.' + b.m) + '</i></span>' +
        '<span class="nt-body">' +
          '<span class="nt-title">' + esc(n.title) + '</span>' +
          (i === 0 ? '<span class="nt-flag"><em class="nt-new">最新</em></span>' : '') +
        '</span>' +
        '<span class="nt-go" aria-hidden="true">' + icon('arrow-right') + '</span></a>';
    }).join('');
    var noticeLatest = home.noticeList[0] ? fmtDate(home.noticeList[0].date) : '';

    /* 荣誉殿堂：三列牌匾卡片（牌匾完整嵌在浅蓝衬底上，标题白底显示，不压字不裁切） */
    var honors = home.honorList.map(function (it, i) {
      var inner = it.image
        ? '<img src="' + esc(it.image) + '" alt="' + esc(it.title) + '" loading="lazy" decoding="async" data-glyph="荣">'
        : '<span class="thumb-glyph" aria-hidden="true">荣</span>';
      return '<a class="ho-card" href="' + articleUrl(it) + '">' +
        '<span class="ho-media">' + inner +
          '<span class="ho-no" aria-hidden="true">' + (i < 9 ? '0' : '') + (i + 1) + '</span>' +
        '</span>' +
        '<div class="ho-body">' +
          '<h3 class="ho-name">' + esc(it.title) + '</h3>' +
          '<span class="ho-go">查看荣誉' + icon('arrow-right', 'xs') + '</span>' +
        '</div>' +
      '</a>';
    }).join('');

    /* 冠军之路：暖灰底两列序号榜（序号 + 缩略图 + 日期标题） */
    var champs = home.championList.map(function (it, i) {
      var media = it.image
        ? '<img src="' + esc(it.image) + '" alt="' + esc(it.title) + '" loading="lazy" decoding="async" data-glyph="赛">'
        : '<span class="thumb-glyph" aria-hidden="true">赛</span>';
      return '<a class="ch-row" href="' + articleUrl(it) + '">' +
        '<span class="ch-no" aria-hidden="true">' + (i < 9 ? '0' : '') + (i + 1) + '</span>' +
        '<span class="ch-media champ-media' + (it.image ? '' : ' champ-media--empty') + '">' + media + '</span>' +
        '<span class="ch-body"><time datetime="' + esc(it.date || '') + '">' + esc(fmtDate(it.date)) + '</time><h3 class="ch-title">' + esc(it.title) + '</h3></span>' +
      '</a>';
    }).join('');

    /* 校园生活：人才培养方案纸感面板 + 两条图文横卡 */
    var camp = home.schLifeList;
    var campPhotos = camp.filter(function (x) { return x.image; }).slice(0, 2);
    var campDocs = camp.filter(function (x) { return !x.image; }).slice(0, 4);
    var campusPhotos = campPhotos.map(function (it) {
      return '<a class="cp-photo" href="' + articleUrl(it) + '">' +
        '<span class="cp-photo-media"><img src="' + esc(it.image) + '" alt="' + esc(it.title) + '" loading="lazy" decoding="async" data-glyph="学"></span>' +
        '<span class="cp-photo-body">' +
          '<span class="cp-photo-tag">' + esc(it.tag || '校园生活') + '</span>' +
          '<span class="cp-photo-title">' + esc(it.title) + '</span>' +
          '<time datetime="' + esc(it.date || '') + '">' + esc(fmtDate(it.date)) + '</time>' +
        '</span></a>';
    }).join('');
    var campusDocs = campDocs.map(function (it) {
      return '<a class="cp-doc" href="' + articleUrl(it) + '">' +
        '<span class="cp-doc-ico" aria-hidden="true">' + icon('file') + '</span>' +
        '<span class="cp-doc-title">' + esc(it.title) + '</span>' +
        '<span class="cp-doc-go" aria-hidden="true">' + icon('arrow-right', 'xs') + '</span></a>';
    }).join('');

    /* 体校视界：深色影像区（左侧平台 + 二维码，右侧主推视频 + 三张横卡） */
    var videoSection = '';
    if (vid.featured) {
      var vf = vid.featured;
      var vi = vid.items || [];
      var vp = vid.platforms || [];
      var qr = vid.qrCard;
      var pfIcon = function (b) { return PF_ICON[b.key] || 'pf-channels'; };
      var vPlatforms = vp.map(function (p) {
        return '<a class="bv-pl" href="' + esc(p.url || '#') + '"' + (p.url ? ' target="_blank" rel="noopener"' : '') + '>' +
          '<span class="bv-pl-ico" style="--bg:' + esc(p.bg || '#b4884b') + '">' + icon(PF_ICON[p.key] || 'pf-channels') + '</span>' +
          '<b>' + esc(p.name) + '</b>' + icon('arrow-up-right', 'xs') + '</a>';
      }).join('');
      var gItems = [{ it: vf, key: 'featured' }];
      vi.forEach(function (it, i) { gItems.push({ it: it, key: String(i) }); });
      var gFeat = gItems[0], fbd = brandOf(gFeat.it.platform);
      var vFeat = '<a class="bv-feat" href="' + esc(gFeat.it.link || '#') + '" data-video="featured" aria-label="' + esc(gFeat.it.title) + '">' +
          (gFeat.it.cover ? '<img src="' + esc(gFeat.it.cover) + '" alt="' + esc(gFeat.it.title) + '" style="--pos:' + esc(gFeat.it.pos || '50% 45%') + '" loading="lazy" decoding="async" data-glyph="' + esc(fbd.glyph) + '">' : '') +
          '<span class="bv-feat-shade" aria-hidden="true"></span>' +
          '<span class="bv-feat-body">' +
            '<span class="bv-feat-tag">' + icon('play') + '精选视频</span>' +
            '<h3 class="bv-feat-title">' + esc(gFeat.it.title) + '</h3>' +
            '<span class="bv-meta"><span class="bv-badge" style="background:' + fbd.bg + '" aria-hidden="true">' + icon(pfIcon(fbd), 'xs') + '</span><b>' + esc(fbd.name) + '</b><i>·</i><time datetime="' + esc(gFeat.it.date || '') + '">' + esc(fmtDate(gFeat.it.date || '')) + '</time></span>' +
          '</span></a>';
      var vMinis = gItems.slice(1).map(function (g) {
        var it = g.it, bd = brandOf(it.platform);
        return '<a class="bv-mini" href="' + esc(it.link || '#') + '" data-video="' + g.key + '" aria-label="' + esc(it.title) + '">' +
          '<span class="bv-mini-media">' +
            (it.cover ? '<img src="' + esc(it.cover) + '" alt="' + esc(it.title) + '" style="--pos:' + esc(it.pos || '50% 45%') + '" loading="lazy" decoding="async" data-glyph="' + esc(bd.glyph) + '">' : '') +
            '<span class="bv-play" aria-hidden="true">' + icon('play') + '</span>' +
          '</span>' +
          '<span class="bv-mini-body">' +
            '<span class="bv-mini-title">' + esc(it.title) + '</span>' +
            '<span class="bv-meta"><span class="bv-badge" style="background:' + bd.bg + '" aria-hidden="true">' + icon(pfIcon(bd), 'xs') + '</span><b>' + esc(bd.name) + '</b><i>·</i><time datetime="' + esc(it.date || '') + '">' + esc(fmtDate(it.date || '')) + '</time></span>' +
          '</span></a>';
      }).join('');
      videoSection = '<section class="blk-video" id="video" aria-label="体校视界"><div class="container bv-in">' +
        '<div class="bv-top">' +
          '<div class="bv-side">' +
            '<span class="bv-en">Follow Us · Social Media</span>' +
            '<h2 class="bv-title">体校视界</h2>' +
            '<p class="bv-sub">关注广西体育运动学校官方账号，看见赛场内外的更多精彩</p>' +
          '</div>' +
          '<div class="bv-tools">' +
            '<div class="bv-pls">' + vPlatforms + '</div>' +
            (qr && qr.image
              ? '<div class="bv-qr"><img src="' + esc(qr.image) + '" alt="' + esc((qr.title || '官方微信') + '二维码') + '" loading="lazy" decoding="async" width="54" height="54"><span><b>' + esc(qr.title || '官方微信') + '</b><i>' + esc(qr.text || '扫码关注') + '</i></span></div>'
              : '') +
          '</div>' +
        '</div>' +
        '<div class="bv-gallery">' + vFeat + '<div class="bv-list">' + vMinis + '</div></div>' +
      '</div></section>';
    }

    /* 党群建设：三列图文卡片 */
    var partyCards = home.partyList.map(function (it) {
      return '<a class="pt-card" href="' + articleUrl(it) + '">' +
        '<span class="pt-media">' + (it.image ? '<img src="' + esc(it.image) + '" alt="' + esc(it.title) + '" loading="lazy" decoding="async" data-glyph="党">' : '') + '</span>' +
        '<span class="pt-body">' +
          '<span class="pt-tag">' + esc(it.tag || '党群建设') + '</span>' +
          '<h3 class="pt-title">' + esc(it.title) + '</h3>' +
          '<time datetime="' + esc(it.date || '') + '">' + esc(fmtDate(it.date)) + '</time>' +
        '</span></a>';
    }).join('');

    /* 移动端快捷栏目入口（仅 ≤768px 显示） */
    var quickItems = [
      { name: '学校新闻', ico: 'news', href: listUrl(12) },
      { name: '通知公告', ico: 'bell', href: listUrl(13) },
      { name: '荣誉殿堂', ico: 'award', href: listUrl(95) },
      { name: '冠军之路', ico: 'trophy', href: listUrl(15) },
      { name: '校园生活', ico: 'book', href: listUrl(20) },
      { name: '体校视界', ico: 'video', href: '#video' },
      { name: '党群建设', ico: 'flag', href: listUrl(14) },
      { name: '联系我们', ico: 'phone', href: 'contact.html' }
    ];
    var mQuick = '<nav class="m-quick" aria-label="快捷栏目">' +
      '<div class="m-quick-head"><b>快捷入口</b><span>快速找到你关心的内容</span></div>' +
      '<div class="m-quick-grid">' + quickItems.map(function (q) {
        return '<a class="m-quick-item" href="' + q.href + '"><span class="m-quick-ico" aria-hidden="true">' + icon(q.ico) + '</span><span>' + q.name + '</span></a>';
      }).join('') + '</div></nav>';

    root.innerHTML =
      '<section class="hero" aria-label="焦点推荐">' +
        '<div class="hero-stage" data-carousel role="region" aria-roledescription="轮播图" aria-label="校园风采与获奖荣誉焦点图">' +
          slides +
          '<div class="hero-ui container">' +
            '<div class="hero-progress" role="group" aria-label="轮播切换">' + bars + '</div>' +
            '<div class="hero-tools">' +
              '<span class="hero-count" aria-hidden="true"><b data-hero-cur>01</b><i>/</i><span>' + heroTotal + '</span></span>' +
              '<button type="button" class="hero-toggle" aria-label="暂停自动播放" aria-pressed="false"><span class="ht-pause" aria-hidden="true"><i></i><i></i></span><span class="ht-play" aria-hidden="true"></span></button>' +
              '<button type="button" class="hero-arrow prev" aria-label="上一张">' + icon('chevron-left') + '</button>' +
              '<button type="button" class="hero-arrow next" aria-label="下一张">' + icon('chevron-right') + '</button>' +
            '</div>' +
          '</div>' +
        '</div>' +
      '</section>' +
      '<div class="home-sheet">' +
        '<div class="hs-ticker"><div class="container hs-ticker-in">' +
          '<span class="hs-ticker-label">' + icon('bell') + '通知公告</span>' +
          '<div class="hs-ticker-list">' + ticker + '</div>' +
          '<a class="hs-ticker-more" href="' + listUrl(13) + '">全部公告' + icon('arrow-right') + '</a>' +
        '</div></div>' +

      '<section class="blk blk-news"><div class="container">' +
        blkHead({ no: '01', en: 'School News', title: '学校新闻', desc: '记录校园动态，传递体校声音', more: listUrl(12), moreText: '更多新闻' }) +
        featCard +
        '<div class="bn-tiles">' + newsMinis + '</div>' +
      '</div></section>' +

      '<section class="blk blk-notice"><div class="container">' +
        '<div class="nt-board">' +
          blkHead({ no: '02', en: 'Announcements', title: '政务公开', desc: '采购公告、人事信息与校务公开，及时发布、公开透明。', more: listUrl(13), moreText: '全部公告', note: noticeLatest ? '更新至 ' + noticeLatest : '' }) +
          '<div class="nt-grid">' + noticeCards + '</div>' +
        '</div>' +
      '</div></section>' +

      '<section class="blk blk-honors"><div class="container">' +
        blkHead({ no: '03', en: 'Honors', title: '荣誉殿堂', desc: '国家级、自治区级荣誉表彰与高水平后备人才基地资质', more: listUrl(95), moreText: '全部荣誉' }) +
        '<div class="ho-grid">' + honors + '</div>' +
      '</div></section>' +

      '<section class="blk blk-champs"><div class="container">' +
        blkHead({ no: '04', en: 'Champions', title: '冠军之路', desc: '赛场争光，为校添彩，记录体校健儿的拼搏与荣光', more: listUrl(15), moreText: '全部赛事' }) +
        '<div class="ch-grid">' + champs + '</div>' +
      '</div></section>' +

      '<section class="blk blk-campus"><div class="container">' +
        blkHead({ no: '05', en: 'Campus Life', title: '校园生活', desc: '人才培养方案、校园活动与师生风采', more: listUrl(20), moreText: '更多内容' }) +
        '<div class="cp-grid">' +
          '<div class="cp-photos">' + campusPhotos + '</div>' +
          '<div class="cp-docs">' +
            '<div class="cp-docs-head"><h3>人才培养方案</h3><span>Talent Training</span></div>' +
            campusDocs +
          '</div>' +
        '</div>' +
      '</div></section>' +

      videoSection +

      '<section class="blk blk-party"><div class="container">' +
        blkHead({ no: '06', en: 'Party Building', title: '党群建设', desc: '党建引领聚合力，凝心铸魂育新人', more: listUrl(14), moreText: '更多动态' }) +
        '<div class="pt-grid">' + partyCards + '</div>' +
      '</div></section>' +
      mQuick +
      '</div>';
    armReveal(root, '.blk-head, .bn-feat, .bn-tiles > *, .nt-board, .ho-grid > *, .ch-grid > *, .cp-photos > *, .cp-docs, .bv-side, .bv-tools, .bv-feat, .bv-mini, .pt-grid > *', 45);

    /* 顶部阅读进度细线（下滑时渐显，随页面滚动推进） */
    var oldProg = $('.home-progress');
    if (oldProg) oldProg.remove();
    var prog = document.createElement('div');
    prog.className = 'home-progress';
    prog.setAttribute('aria-hidden', 'true');
    prog.innerHTML = '<i></i>';
    document.body.appendChild(prog);
    var progFill = prog.firstChild, progTick = false;
    function paintProgress() {
      var max = document.documentElement.scrollHeight - window.innerHeight;
      var r = max > 0 ? Math.min(1, Math.max(0, (window.scrollY || 0) / max)) : 0;
      progFill.style.transform = 'scaleX(' + r + ')';
      prog.classList.toggle('is-on', r > 0.015);
      progTick = false;
    }
    window.addEventListener('scroll', function () {
      if (!progTick) { progTick = true; window.requestAnimationFrame(paintProgress); }
    }, { passive: true });
    window.addEventListener('resize', paintProgress);
    paintProgress();
    if (videoSection) {
      $$('[data-video]', root).forEach(function (el) {
        el.addEventListener('click', function (e) {
          var key = el.getAttribute('data-video');
          var item = key === 'featured' ? vid.featured : (vid.items || [])[Number(key)];
          if (item && item.videoUrl) { e.preventDefault(); openVideo(item); }
        });
      });
    }
    observeReveal(root);
    initCarousel($('[data-carousel]', root));
    initHomeCurtain(root);
  }

  /* ------------------------------ 首页首屏整屏下滑过渡 ------------------------------ */
  /* 参考站体验：首屏满屏图片上轻轻下滑一次，内容面板用 1s ease-in-out 整体上滑盖住首屏 */
  function initHomeCurtain(root) {
    if (window.__homeCurtainCleanup) { window.__homeCurtainCleanup(); window.__homeCurtainCleanup = null; }
    var hero = $('.hero', root), sheet = $('.home-sheet', root), header = $('#site-header');
    if (!hero || !sheet) return;
    var reduce = !!(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches);
    var html = document.documentElement;
    var animating = false, settleUntil = 0, snapTimer = 0, tS = null;
    var lastCoverY = 0;

    function nowT() { return (window.performance && performance.now) ? performance.now() : Date.now(); }
    /* 滚动后页头会收紧（桌面 125→105，平板 57，手机 58），先克隆量出收紧高度，让面板正好停在页头下沿 */
    var hdrH = 0;
    function scrolledHeaderH() {
      if (hdrH) return hdrH;
      if (!header) return 0;
      var c = header.cloneNode(true);
      c.removeAttribute('id');
      c.className = header.className + ' is-scrolled';
      c.style.cssText = 'position:fixed;left:-9999px;top:0;visibility:hidden;pointer-events:none;width:' + header.offsetWidth + 'px';
      document.body.appendChild(c);
      hdrH = c.offsetHeight;
      c.parentNode.removeChild(c);
      return hdrH;
    }
    function coverY() { return Math.max(0, hero.offsetHeight - scrolledHeaderH()); }
    lastCoverY = coverY();

    /* 无视 CSS scroll-behavior:smooth，瞬间定位（用于动画收尾的同帧衔接） */
    function jump(y) {
      try { window.scrollTo({ top: y, left: 0, behavior: 'instant' }); }
      catch (err) {
        var prev = html.style.scrollBehavior;
        html.style.scrollBehavior = 'auto';
        html.scrollTop = y;
        window.scrollTo(0, y);
        html.style.scrollBehavior = prev;
      }
    }
    function easeInOutCubic(t) { return t < .5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2; }

    /* 部分状态下的原生滚动补间（滚动条拖动 / 锚点回落等） */
    function glide(to, dur, done) {
      var from = window.scrollY || 0, delta = to - from;
      if (Math.abs(delta) < 1) { jump(to); if (done) done(); return; }
      var t0 = nowT(); animating = true;
      (function step() {
        var p = Math.min(1, (nowT() - t0) / dur);
        jump(from + delta * easeInOutCubic(p));
        if (p < 1) { window.requestAnimationFrame(step); return; }
        animating = false; settleUntil = nowT() + 220;
        if (done) done();
      })();
    }

    /* 首屏停留时：面板本身从下方 100vh 处用 GPU transform 上滑（或滑回），1s ease-in-out */
    function slideSheet(dir, done) {
      var dist = coverY();
      sheet.style.setProperty('--curtain', dist + 'px');
      animating = true;
      sheet.classList.add('is-curtain-anim');
      sheet.classList.add(dir === 'up' ? 'is-curtain-up' : 'is-curtain-down');
      var finished = false, tid = 0;
      function fin(e) {
        if (e && (e.target !== sheet || e.propertyName !== 'transform')) return;
        if (finished) return; finished = true;
        sheet.removeEventListener('transitionend', fin);
        clearTimeout(tid);
        sheet.style.transition = 'none';
        sheet.classList.remove('is-curtain-up', 'is-curtain-down');
        jump(dir === 'up' ? dist : 0);
        void sheet.offsetHeight;
        sheet.style.transition = '';
        sheet.classList.remove('is-curtain-anim');
        animating = false; settleUntil = nowT() + 240;
        lastCoverY = coverY();
        if (done) done();
      }
      sheet.addEventListener('transitionend', fin);
      tid = setTimeout(function () { fin(); }, 1260);
    }

    function cover() {
      if (animating) return;
      var dist = coverY(), y = window.scrollY || 0;
      if (y >= dist - 0.5) return;
      if (header) header.classList.add('is-scrolled');
      if (reduce) { jump(dist); return; }
      if (y <= 2) slideSheet('up', null);
      else glide(dist, 840);
    }
    function uncover() {
      if (animating) return;
      var y = window.scrollY || 0, dist = coverY();
      if (y <= 0.5) return;
      if (reduce) { jump(0); if (header) header.classList.remove('is-scrolled'); return; }
      if (Math.abs(y - dist) <= 3) {
        slideSheet('down', function () { if (header) header.classList.remove('is-scrolled'); });
      } else {
        glide(0, 760, function () { if (header) header.classList.remove('is-scrolled'); });
      }
    }

    function isTyping(e) {
      var t = e.target;
      return !!(t && t.closest && t.closest('input, textarea, select, [contenteditable=""], [contenteditable="true"]'));
    }

    function onWheel(e) {
      if (e.ctrlKey) return;
      var dy = e.deltaY;
      if (!dy) return;
      if (animating || nowT() < settleUntil) { e.preventDefault(); return; }
      var y = window.scrollY || 0, dist = coverY();
      if (dy > 0) {
        if (y < dist - 0.5) { e.preventDefault(); cover(); }
      } else if (y > 0 && y <= dist + 2) {
        e.preventDefault(); uncover();
      }
    }

    function onKey(e) {
      var k = e.key || '';
      var isNavKey = (k === 'ArrowDown' || k === 'ArrowUp' || k === 'PageDown' || k === 'PageUp' || k === ' ' || k === 'Spacebar');
      if (animating) { if (isNavKey) e.preventDefault(); return; }
      if (!isNavKey || e.defaultPrevented || e.altKey || e.ctrlKey || e.metaKey || isTyping(e)) return;
      var y = window.scrollY || 0, dist = coverY();
      var down = (k === 'ArrowDown' || k === 'PageDown' || ((k === ' ' || k === 'Spacebar') && !e.shiftKey));
      var up = (k === 'ArrowUp' || k === 'PageUp' || ((k === ' ' || k === 'Spacebar') && e.shiftKey));
      if (down && y < dist - 0.5) { e.preventDefault(); cover(); }
      else if (up && y > 0 && y <= dist + 2) { e.preventDefault(); uncover(); }
    }

    function onTouchStart(e) {
      if (animating || e.touches.length !== 1) { tS = null; return; }
      var t = e.touches[0];
      tS = { x: t.clientX, y: t.clientY, y0: window.scrollY || 0, handled: false };
    }
    function onTouchMove(e) {
      if (animating) { if (e.cancelable) e.preventDefault(); return; }
      if (!tS) return;
      var t = e.touches[0], dx = t.clientX - tS.x, dy = t.clientY - tS.y;
      if (Math.abs(dx) > Math.abs(dy)) { if (!tS.handled) tS = null; return; }
      if (tS.handled) { if (e.cancelable) e.preventDefault(); return; }
      var y = window.scrollY || 0, dist = coverY();
      if (dy < -8 && tS.y0 <= 2 && y <= 2) {
        tS.handled = true; if (e.cancelable) e.preventDefault(); cover();
      } else if (dy > 8 && Math.abs(tS.y0 - y) < 3 && y > 0 && y <= dist + 2) {
        tS.handled = true; if (e.cancelable) e.preventDefault(); uncover();
      }
    }
    function onTouchEnd() { tS = null; }

    /* 拖滚动条/惯性停在半途时，自动吸附到 首屏 或 盖满 的静止位 */
    function onScroll() {
      if (animating) return;
      clearTimeout(snapTimer);
      snapTimer = setTimeout(function () {
        if (animating) return;
        var y = window.scrollY || 0, dist = coverY();
        if (y > 6 && y < dist - 6) {
          if (y < dist * 0.45) glide(0, 540, function () { if (header) header.classList.remove('is-scrolled'); });
          else glide(dist, 780);
        }
      }, 160);
    }

    function onResize() {
      hdrH = 0;
      var ny = coverY();
      if (!animating && lastCoverY && Math.abs((window.scrollY || 0) - lastCoverY) <= 3) jump(ny);
      lastCoverY = ny;
    }

    window.addEventListener('wheel', onWheel, { passive: false });
    window.addEventListener('keydown', onKey);
    window.addEventListener('touchstart', onTouchStart, { passive: true });
    window.addEventListener('touchmove', onTouchMove, { passive: false });
    window.addEventListener('touchend', onTouchEnd, { passive: true });
    window.addEventListener('touchcancel', onTouchEnd, { passive: true });
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onResize);

    window.__homeCurtainCleanup = function () {
      clearTimeout(snapTimer);
      window.removeEventListener('wheel', onWheel);
      window.removeEventListener('keydown', onKey);
      window.removeEventListener('touchstart', onTouchStart);
      window.removeEventListener('touchmove', onTouchMove);
      window.removeEventListener('touchend', onTouchEnd);
      window.removeEventListener('touchcancel', onTouchEnd);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onResize);
      sheet.classList.remove('is-curtain-anim', 'is-curtain-up', 'is-curtain-down');
      sheet.style.transition = '';
    };
  }

  function initCarousel(root) {
    if (!root) return;
    var slides = $$('.hero-slide', root);
    var bars = $$('.hero-progress button', root);
    if (!slides.length) return;
    var idx = 0, timer = null, userPaused = false;
    var DUR = 6500;
    var reduce = !!(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches);
    var cur = $('[data-hero-cur]', root);
    var toggle = $('.hero-toggle', root);
    root.style.setProperty('--hero-dur', DUR + 'ms');

    function pad(n) { return (n < 10 ? '0' : '') + n; }
    function paintBars(reset) {
      bars.forEach(function (b, i) {
        var fill = b.firstElementChild;
        if (i === idx) b.setAttribute('aria-current', 'true'); else b.removeAttribute('aria-current');
        if (reset && fill) {
          fill.style.animation = 'none';
          void fill.offsetWidth;
          fill.style.animation = '';
        }
      });
    }
    function paintToggle() {
      if (!toggle) return;
      toggle.setAttribute('aria-pressed', userPaused ? 'true' : 'false');
      toggle.setAttribute('aria-label', userPaused ? '继续自动播放' : '暂停自动播放');
      toggle.setAttribute('title', userPaused ? '继续自动播放' : '暂停自动播放');
      toggle.classList.toggle('is-paused', userPaused);
    }
    function render(n) {
      idx = (n + slides.length) % slides.length;
      slides.forEach(function (s, i) {
        var on = i === idx;
        s.classList.toggle('is-active', on);
        if (on) { s.removeAttribute('aria-hidden'); s.removeAttribute('tabindex'); }
        else { s.setAttribute('aria-hidden', 'true'); s.setAttribute('tabindex', '-1'); }
      });
      if (cur) cur.textContent = pad(idx + 1);
      paintBars(true);
    }
    function clearTimer() { if (timer) { clearTimeout(timer); timer = null; } }
    function schedule() {
      clearTimer();
      if (reduce || userPaused || document.hidden) return;
      timer = setTimeout(function () { render(idx + 1); schedule(); }, DUR);
    }
    function go(n) { render(n); schedule(); }
    function setPaused(p) {
      userPaused = p;
      root.classList.toggle('is-paused', p);
      paintToggle();
      if (p) { clearTimer(); paintBars(false); }
      else { paintBars(true); schedule(); }
    }

    render(0);
    paintToggle();
    if (reduce) root.classList.add('is-paused');
    else schedule();

    bars.forEach(function (b, i) {
      b.addEventListener('click', function () { go(i); });
    });
    var next = $('.hero-arrow.next', root), prev = $('.hero-arrow.prev', root);
    if (next) next.addEventListener('click', function () { go(idx + 1); });
    if (prev) prev.addEventListener('click', function () { go(idx - 1); });
    if (toggle) toggle.addEventListener('click', function () { setPaused(!userPaused); });

    root.addEventListener('keydown', function (e) {
      if (e.key === 'ArrowLeft') go(idx - 1);
      if (e.key === 'ArrowRight') go(idx + 1);
    });

    /* 触屏左右滑动切换 */
    var sx = null, sy = null;
    root.addEventListener('pointerdown', function (e) {
      if (e.pointerType === 'mouse') return;
      sx = e.clientX; sy = e.clientY;
    });
    root.addEventListener('pointerup', function (e) {
      if (sx == null) return;
      var dx = e.clientX - sx, dy = e.clientY - sy;
      sx = null; sy = null;
      if (Math.abs(dx) > 44 && Math.abs(dx) > Math.abs(dy)) go(idx + (dx < 0 ? 1 : -1));
    });
    root.addEventListener('pointercancel', function () { sx = null; });

    document.addEventListener('visibilitychange', function () {
      if (document.hidden) { clearTimer(); }
      else if (!userPaused && !reduce) { paintBars(true); schedule(); }
    });
  }

  /* ------------------------------ 滚动显现 ------------------------------ */
  function armReveal(scope, sel, step) {
    $$(sel, scope).forEach(function (el, i) {
      if (el.hasAttribute('data-reveal')) return;
      el.setAttribute('data-reveal', '');
      el.style.setProperty('--rv-delay', Math.min(i, 5) * (step || 70) + 'ms');
    });
  }
  function observeReveal(scope) {
    var els = $$('[data-reveal]', scope);
    if (!els.length) return;
    if (!('IntersectionObserver' in window)) {
      els.forEach(function (el) { el.classList.add('is-in'); });
      return;
    }
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) { en.target.classList.add('is-in'); io.unobserve(en.target); }
      });
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0 });
    els.forEach(function (el) { io.observe(el); });
  }

  /* ------------------------------ 视频播放弹窗 ------------------------------ */
  function openVideo(item) {
    var modal = $('#video-modal');
    if (!modal) {
      document.body.insertAdjacentHTML('beforeend',
        '<dialog class="vmodal" id="video-modal" aria-label="视频播放">' +
          '<div class="vmodal-box">' +
            '<button class="vmodal-close" type="button" aria-label="关闭视频">' + icon('close') + '</button>' +
            '<video class="vmodal-video" controls playsinline preload="metadata"></video>' +
            '<div class="vmodal-cap"></div>' +
          '</div>' +
        '</dialog>');
      modal = $('#video-modal');
      modal.addEventListener('click', function (e) { if (e.target === modal) modal.close(); });
      modal.addEventListener('close', function () {
        var v = $('video', modal);
        if (v) { v.pause(); v.removeAttribute('src'); v.load(); }
      });
      $('.vmodal-close', modal).addEventListener('click', function () { modal.close(); });
    }
    var video = $('video', modal);
    if (item.cover) video.setAttribute('poster', item.cover);
    video.src = item.videoUrl;
    $('.vmodal-cap', modal).textContent = item.title || '';
    if (typeof modal.showModal === 'function') modal.showModal(); else modal.setAttribute('open', '');
    var p = video.play();
    if (p && p.catch) p.catch(function () {});
  }

  /* ============================== 栏目列表页 ============================== */
  function renderList() {
    var col = qs.get('column') || '12';
    if (String(col) === '9') { location.replace('contact.html'); return; }
    var name = colName(col) || '栏目列表';
    var parentId = DATA.colParent[String(col)];
    var parentName = parentId ? colName(parentId) : '';
    var items = DATA.lists[String(col)] || [];
    var PAGE = 8;
    var page = Math.max(1, parseInt(qs.get('page') || '1', 10) || 1);
    var activeTop = topOf(col);

    mountChrome(activeTop);
    document.title = name + ' - ' + DATA.site.name;

    var group = parentId ? ((DATA.nav.filter(function (n) { return String(n.id) === String(parentId); })[0] || {}).children || []) : [];
    var tabs = '';
    if (group.length > 0) {
      tabs = '<div class="tabs-bar"><div class="container"><div class="tabs-wrap" role="tablist" aria-label="子栏目">' +
        group.map(function (g) {
          var on = String(g.id) === String(col);
          return '<a class="tab' + (on ? ' is-active' : '') + '" role="tab" aria-selected="' + on + '" href="' + listUrl(g.id) + '">' + esc(g.name) + '</a>';
        }).join('') + '</div></div></div>';
    }

    var root = $('#page-root');
    root.innerHTML =
      '<section class="page-band"><div class="container">' +
        '<nav class="crumb" aria-label="面包屑"><a href="index.html">首页</a>' + icon('chevron-right') +
          (parentName ? '<span>' + esc(parentName) + '</span>' + icon('chevron-right') : '') +
          '<span aria-current="page">' + esc(name) + '</span></nav>' +
        '<h1 class="page-band-title">' + esc(name) + '</h1>' +
        '<p class="page-band-desc">' + esc(COL_DESC[String(col)] || '查看本栏目最新发布的文章与资讯。') + '</p>' +
      '</div></section>' + tabs +
      '<div class="page-body"><div class="container list-layout">' +
        sidebarHTML(col) +
        '<div class="list-main" id="list-main"></div>' +
      '</div></div>';

    armReveal(root, '.page-band .crumb, .page-band-title, .page-band-desc', 60);
    armReveal(root, '.list-aside .side-card', 90);
    observeReveal(root);
    var main = $('#list-main');

    function draw() {
      var pages = Math.max(1, Math.ceil(items.length / PAGE));
      if (page > pages) page = pages;
      if (!items.length) {
        main.innerHTML = emptyState({
          icon: 'inbox',
          title: '该栏目内容正在整理中',
          text: '本栏目暂时没有可显示的内容，您可以浏览其他栏目，或使用站内搜索查找相关文章。',
          actions: '<a class="btn btn--primary" href="index.html">返回首页</a><a class="btn btn--ghost" href="search.html">站内搜索</a>'
        });
        return;
      }
      var slice = items.slice((page - 1) * PAGE, page * PAGE);
      main.innerHTML = slice.map(function (it) { return rowItem(it); }).join('') + pagerHTML(items.length, page, PAGE);
      $$('.row-item', main).forEach(function (el, i) { el.setAttribute('data-reveal', ''); el.style.setProperty('--rv-delay', Math.min(i, 5) * 55 + 'ms'); });
      observeReveal(main);
      $$('.pager button[data-page]', main).forEach(function (b) {
        b.addEventListener('click', function () {
          var p = parseInt(b.dataset.page, 10);
          if (!p || p === page) return;
          page = p;
          draw();
          try { history.replaceState(null, '', 'list.html?column=' + encodeURIComponent(col) + (page > 1 ? '&page=' + page : '')); } catch (e) {}
          var top = $('.page-body');
          if (top) window.scrollTo({ top: top.offsetTop - 80, behavior: 'smooth' });
        });
      });
    }
    draw();
  }

  /* ------------------------------ 正文表格适配 ------------------------------ */
  /* 列多的宽表：外层 .table-wrap 横向滑动并显示滑动提示；列少的窄表自动铺满容器宽度 */
  function tableColCount(t) {
    var row = t.rows && t.rows[0];
    if (!row) return 0;
    var n = 0;
    for (var i = 0; i < row.cells.length; i++) n += (row.cells[i].colSpan || 1);
    return n;
  }
  function syncTableHints(scope) {
    $$('.table-wrap', scope || document).forEach(function (wrap) {
      var hint = wrap.previousElementSibling;
      var over = wrap.scrollWidth > wrap.clientWidth + 1;
      wrap.classList.toggle('is-scrollable', over);
      if (hint && hint.classList && hint.classList.contains('table-hint')) hint.classList.toggle('is-on', over);
    });
  }
  function enhanceTables(scope) {
    $$('table', scope).forEach(function (t) {
      var wrap = (t.parentElement && t.parentElement.classList.contains('table-wrap')) ? t.parentElement : null;
      if (!wrap) {
        wrap = document.createElement('div');
        wrap.className = 'table-wrap';
        wrap.setAttribute('role', 'region');
        wrap.setAttribute('aria-label', '表格，可左右滑动查看完整内容');
        wrap.tabIndex = 0;
        t.parentNode.insertBefore(wrap, t);
        wrap.appendChild(t);
      }
      var cols = tableColCount(t);
      var textLen = (t.textContent || '').replace(/\s+/g, '').length;
      wrap.classList.toggle('is-wide', cols >= 4 || (cols === 3 && textLen > 110));
      var prev = wrap.previousElementSibling;
      if (!prev || !prev.classList.contains('table-hint')) {
        var hint = document.createElement('div');
        hint.className = 'table-hint';
        hint.innerHTML = icon('info', 'xs') + '<span>左右滑动查看完整表格</span>';
        wrap.parentNode.insertBefore(hint, wrap);
      }
    });
    syncTableHints(scope);
  }
  var tblResizeRaf = 0;
  window.addEventListener('resize', function () {
    if (tblResizeRaf) return;
    tblResizeRaf = window.requestAnimationFrame(function () { tblResizeRaf = 0; syncTableHints(document); });
  });

  /* ============================== 文章详情页 ============================== */
  function renderArticle() {
    var id = qs.get('id');
    var art = DATA.articles[String(id)];
    var root = $('#page-root');
    if (!art) {
      mountChrome('');
      document.title = '文章不存在 - ' + DATA.site.name;
      root.innerHTML = '<div class="page-body"><div class="container">' + emptyState({
        icon: 'file',
        title: '未找到这篇文章',
        text: '链接可能已经失效，或文章已被调整。您可以返回首页，或使用站内搜索查找其他内容。',
        actions: '<a class="btn btn--primary" href="index.html">返回首页</a><a class="btn btn--ghost" href="search.html">站内搜索</a>'
      }) + '</div></div>';
      return;
    }
    var colParam = qs.get('col');
    var col = (colParam && art.cols.indexOf(Number(colParam)) !== -1) ? String(colParam) : String(art.cols[0] || 12);
    var cName = colName(col);
    var parentId = DATA.colParent[col];
    var parentName = parentId ? colName(parentId) : '';
    mountChrome(topOf(col));
    document.title = art.title + ' - ' + DATA.site.name;

    var list = DATA.lists[col] || [];
    var idx = -1;
    for (var i = 0; i < list.length; i++) { if (String(list[i].id) === String(id)) { idx = i; break; } }
    var newer = idx > 0 ? list[idx - 1] : null;
    var older = idx >= 0 && idx < list.length - 1 ? list[idx + 1] : null;
    var related = list.filter(function (x) { return String(x.id) !== String(id); }).slice(0, 4);
    var relatedHTML = related.map(function (r) {
      return '<a class="side-post-item" href="' + articleUrl(r) + '">' +
        (r.image ? '<div class="side-thumb"><img src="' + esc(r.image) + '" alt="' + esc(r.title) + '" loading="lazy" decoding="async" data-glyph="' + (GLYPH[r.col] || '文') + '"></div>' : '') +
        '<span class="side-post-t">' + esc(r.title) + '</span></a>';
    }).join('');

    root.innerHTML =
      '<div class="article-wrap">' +
        '<div class="container article-head">' +
          '<nav class="crumb" aria-label="面包屑"><a href="index.html">首页</a>' + icon('chevron-right') +
            (parentName ? '<span>' + esc(parentName) + '</span>' + icon('chevron-right') : '') +
            '<a href="' + listUrl(col) + '">' + esc(cName) + '</a>' + icon('chevron-right') +
            '<span aria-current="page">正文</span></nav>' +
          '<span class="chip">' + esc(cName) + '</span>' +
          '<h1 class="article-title">' + esc(art.title) + '</h1>' +
          '<div class="article-meta">' +
            '<span>' + icon('calendar') + '发布时间：' + esc(art.date) + '</span>' +
            (art.author ? '<span>' + icon('user') + '作者：' + esc(art.author) + '</span>' : '') +
            (art.source ? '<span>来源：' + esc(art.source) + '</span>' : '') +
            '<span>' + icon('eye') + '浏览 ' + esc(art.views) + '</span>' +
            '<span class="font-ctrl" role="group" aria-label="正文字号调节">字号' +
              '<button type="button" data-font="dec" aria-label="减小字号">A-</button>' +
              '<button type="button" data-font="reset" aria-label="恢复默认字号">A</button>' +
              '<button type="button" data-font="inc" aria-label="增大字号">A+</button>' +
            '</span>' +
          '</div>' +
        '</div>' +
        '<div class="container article-layout">' +
          '<article class="article-card">' +
            '<div class="article-body" id="article-body">' + art.content + '</div>' +
            '<div class="article-foot">' +
              '<a class="btn btn--ghost" href="' + listUrl(col) + '">' + icon('chevron-left', 'xs') + '返回' + esc(cName) + '</a>' +
              '<span class="article-foot-note">责任编辑：' + esc(art.author || DATA.site.name) + '</span>' +
            '</div>' +
          '</article>' +
          '<aside class="article-aside" aria-label="相关阅读">' +
            '<div class="side-card"><h2 class="side-title">相关阅读</h2>' + (relatedHTML || '<p class="side-post-t">暂无更多内容</p>') + '</div>' +
          '</aside>' +
        '</div>' +
        '<div class="container article-pn">' +
          (newer
            ? '<a class="pn-card" href="' + articleUrl(newer) + '"><span class="pn-label">' + icon('chevron-left', 'xs') + '上一篇</span><span class="pn-title">' + esc(newer.title) + '</span></a>'
            : '<div class="pn-card is-empty"><span class="pn-label">' + icon('chevron-left', 'xs') + '上一篇</span><span>已经是第一篇了</span></div>') +
          (older
            ? '<a class="pn-card next" href="' + articleUrl(older) + '"><span class="pn-label">下一篇' + icon('chevron-right', 'xs') + '</span><span class="pn-title">' + esc(older.title) + '</span></a>'
            : '<div class="pn-card next is-empty"><span class="pn-label">下一篇' + icon('chevron-right', 'xs') + '</span><span>已经是最后一篇了</span></div>') +
        '</div>' +
      '</div>';

    /* 正文后处理：表格自适应包裹、图注判断、字号调节 */
    var body = $('#article-body');

    enhanceTables(body);

    $$('p.fig + p', body).forEach(function (p) {
      if (!p.classList.contains('fig') && p.textContent.trim().length > 46) p.classList.add('no-cap');
    });

    armReveal(root, '.article-head > *, .article-card', 70);
    armReveal(root, '.article-aside .side-card, .article-pn .pn-card', 90);
    observeReveal(root);

    var size = 18;
    var setSize = function () {
      size = Math.max(15, Math.min(22, size));
      body.style.setProperty('--art-size', size + 'px');
    };
    $$('.font-ctrl button', root).forEach(function (b) {
      b.addEventListener('click', function () {
        var act = b.dataset.font;
        if (act === 'inc') size += 1; else if (act === 'dec') size -= 1; else size = 18;
        setSize();
      });
    });
  }

  /* ============================== 站内搜索页 ============================== */
  var HOT = ['人才培养方案', '采购公告', '亚运会', '体操', '举重', '游泳'];

  function searchArticles(q) {
    var tokens = String(q || '').toLowerCase().trim().split(/\s+/).filter(Boolean);
    if (!tokens.length) return null;
    var out = [];
    Object.keys(DATA.articles).forEach(function (k) {
      var a = DATA.articles[k];
      var title = a.title.toLowerCase();
      var hay = title + ' ' + plainOf(a.id).toLowerCase();
      var hit = tokens.every(function (t) { return hay.indexOf(t) !== -1; });
      if (hit) out.push({ a: a, score: tokens.every(function (t) { return title.indexOf(t) !== -1; }) ? 2 : 1 });
    });
    out.sort(function (x, y) { return (y.score - x.score) || String(y.a.date).localeCompare(String(x.a.date)); });
    return { tokens: tokens, items: out.map(function (r) { return r.a; }) };
  }

  function renderSearch() {
    mountChrome('');
    var q = (qs.get('q') || '').trim();
    var page = Math.max(1, parseInt(qs.get('page') || '1', 10) || 1);
    var PAGE = 6;
    var root = $('#page-root');
    document.title = (q ? '“' + q + '”的搜索结果' : '站内搜索') + ' - ' + DATA.site.name;

    var hotHTML = HOT.map(function (h) { return '<a class="hot-tag" href="' + searchUrl(h) + '">' + esc(h) + '</a>'; }).join('');

    root.innerHTML =
      '<section class="page-band search-band"><div class="container">' +
        '<nav class="crumb" aria-label="面包屑"><a href="index.html">首页</a>' + icon('chevron-right') + '<span aria-current="page">站内搜索</span></nav>' +
        '<h1 class="page-band-title">站内搜索</h1>' +
        '<form class="search-form-lg" action="search.html" method="get" role="search">' +
          '<div class="field">' + icon('search') +
            '<input type="search" name="q" value="' + esc(q) + '" placeholder="输入关键词，如：人才培养方案、采购公告、体操" aria-label="搜索关键词" autocomplete="off">' +
          '</div>' +
          '<button class="btn btn--gold" type="submit">' + icon('search') + '搜索</button>' +
        '</form>' +
      '</div></section>' +
      '<div class="page-body"><div class="container"><div id="search-body"></div></div></div>';

    var box = $('#search-body');

    function drawHome() {
      var latest = DATA.home.newsList.slice(0, 4).map(function (it) {
        return rowItem({
          id: it.id, title: it.title, date: it.date, image: (DATA.articles[String(it.id)] || {}).image || it.image,
          col: it.col, tag: it.tag, summary: summaryOf(it.id, 84)
        });
      }).join('');
      box.innerHTML =
        '<div class="search-suggest"><h2>热门搜索</h2><div class="hot-list">' + hotHTML + '</div></div>' +
        '<div class="search-summary">最新推荐</div>' +
        '<div class="list-main">' + latest + '</div>';
    }

    if (!q) { drawHome(); return; }

    var res = searchArticles(q);
    var items = res.items;
    var tokens = res.tokens;

    function draw() {
      if (!items.length) {
        box.innerHTML =
          '<div class="empty-state">' +
            '<div class="empty-icon">' + icon('search') + '</div>' +
            '<h2 class="empty-title">未找到与“' + esc(q) + '”相关的内容</h2>' +
            '<p class="empty-text">请检查关键词是否正确，或尝试减少关键词数量、更换更常见的词语。您也可以试试下面的热门搜索：</p>' +
            '<div class="empty-actions" style="margin-bottom:18px"><div class="hot-list" style="justify-content:center">' + hotHTML + '</div></div>' +
            '<div class="empty-actions"><a class="btn btn--ghost" href="search.html">重新搜索</a><a class="btn btn--primary" href="index.html">返回首页</a></div>' +
          '</div>';
        return;
      }
      var pages = Math.max(1, Math.ceil(items.length / PAGE));
      if (page > pages) page = pages;
      var slice = items.slice((page - 1) * PAGE, page * PAGE);
      box.innerHTML =
        '<div class="search-summary">为您找到与 <b>“' + esc(q) + '”</b> 相关的内容约 <b>' + items.length + '</b> 条</div>' +
        '<div class="list-main">' +
          slice.map(function (a) {
            return rowItem({
              id: a.id, title: a.title, date: a.date.slice(0, 10), image: a.image,
              col: a.cols[0], tag: colName(a.cols[0]), views: a.views, summary: summaryOf(a.id, 96)
            }, { tokens: tokens });
          }).join('') +
        '</div>' +
        pagerHTML(items.length, page, PAGE);
      $$('.pager button[data-page]', box).forEach(function (b) {
        b.addEventListener('click', function () {
          var p = parseInt(b.dataset.page, 10);
          if (!p || p === page) return;
          page = p;
          draw();
          try { history.replaceState(null, '', 'search.html?q=' + encodeURIComponent(q) + (page > 1 ? '&page=' + page : '')); } catch (e) {}
          window.scrollTo({ top: $('.page-body').offsetTop - 80, behavior: 'smooth' });
        });
      });
    }
    draw();
  }

  /* ============================== 联系我们页 ============================== */
  function renderContact() {
    mountChrome('9');
    document.title = '联系我们 - ' + DATA.site.name;
    var s = DATA.site;
    var root = $('#page-root');
    root.innerHTML =
      '<section class="page-band"><div class="container">' +
        '<nav class="crumb" aria-label="面包屑"><a href="index.html">首页</a>' + icon('chevron-right') + '<span aria-current="page">联系我们</span></nav>' +
        '<h1 class="page-band-title">联系我们</h1>' +
        '<p class="page-band-desc">欢迎来电来函咨询，或到校参观交流。我们期待与您沟通。</p>' +
      '</div></section>' +
      '<div class="page-body"><div class="container">' +
        '<div class="contact-grid">' +
          '<div class="info-card">' +
            '<div class="info-row"><span class="info-ico">' + icon('pin') + '</span><div>' +
              '<div class="info-label">学校地址</div>' +
              '<div class="info-value">' + esc(s.address) + '</div>' +
              '<div class="info-sub">邮政编码：' + esc(s.postcode) + '</div></div></div>' +
            '<div class="info-row"><span class="info-ico">' + icon('phone') + '</span><div>' +
              '<div class="info-label">联系电话</div>' +
              '<div class="info-value"><a href="tel:' + esc(s.phone) + '">' + esc(s.phone) + '</a></div>' +
              '<div class="info-sub">工作日 上午 8:00–12:00，下午 15:00–18:00</div></div></div>' +
            '<div class="info-row"><span class="info-ico">' + icon('mail') + '</span><div>' +
              '<div class="info-label">电子邮箱</div>' +
              '<div class="info-value"><a href="mailto:' + esc(s.email) + '">' + esc(s.email) + '</a></div>' +
              '<div class="info-sub">建议注明事由与联系方式，便于我们及时回复</div></div></div>' +
            '<div class="info-row"><div class="qr-card"><img src="' + s.qr + '" alt="学校官方微信二维码" loading="lazy">' +
              '<div><b>学校官方微信</b><span>扫描左侧二维码，关注学校官方微信，<br>及时获取校园资讯与招生信息。</span></div></div></div>' +
          '</div>' +
          '<div class="map-card">' +
            '<img src="' + s.map + '" alt="广西体育运动学校位置示意图：位于南宁市中华路7号，紧邻人民公园" loading="lazy">' +
            '<div class="map-cap">' + icon('pin') + '<span>学校位置示意图 · ' + esc(s.address) + '（南宁市人民公园西侧）</span></div>' +
          '</div>' +
        '</div>' +
      '</div></div>';

    armReveal(root, '.page-band > .container > *, .info-card, .map-card', 80);
    observeReveal(root);
  }

  /* ================================ 404 页 ================================ */
  function renderNotFound() {
    mountChrome('');
    document.title = '页面未找到 - ' + DATA.site.name;
    $('#page-root').innerHTML =
      '<section class="notfound"><div class="container nf-grid">' +
        '<div class="nf-code" aria-hidden="true">404</div>' +
        '<div>' +
          '<h1 class="nf-title">抱歉，您访问的页面不存在</h1>' +
          '<p class="nf-text">页面可能已被删除、移动或您输入的网址有误，也可能是网站栏目正在调整。您可以返回首页重新浏览，或直接搜索需要的内容。</p>' +
          '<div class="nf-actions">' +
            '<a class="btn btn--primary" href="index.html">' + icon('home', 'xs') + '返回首页</a>' +
            '<a class="btn btn--ghost" href="search.html">' + icon('search', 'xs') + '站内搜索</a>' +
          '</div>' +
          '<div class="nf-links"><span>热门栏目：</span>' +
            '<a href="' + listUrl(12) + '">学校新闻</a>' +
            '<a href="' + listUrl(13) + '">政务公开</a>' +
            '<a href="' + listUrl(15) + '">赛事播报</a>' +
            '<a href="' + listUrl(20) + '">中职教育</a>' +
            '<a href="contact.html">联系我们</a>' +
          '</div>' +
        '</div>' +
      '</div></section>';
  }

  /* ================================ 链接跳转兜底 ================================ */
  /* 部分内嵌预览环境会拦截 a 标签的默认跳转（preventDefault），这里在点击后检查一次，若默认跳转被阻止则主动导航 */
  document.addEventListener('click', function (e) {
    var a = e.target && e.target.closest ? e.target.closest('a[href]') : null;
    if (!a || a.hasAttribute('data-video') || a.hasAttribute('download')) return;
    /* 轮播里左右两侧的邻图点击只用于切换轮播，不做强制跳转 */
    if (a.closest('[data-carousel]') && !a.classList.contains('is-active')) return;
    if (a.target && a.target !== '_self') return;
    var href = a.getAttribute('href') || '';
    if (!href || href.charAt(0) === '#' || /^(javascript:|mailto:|tel:)/i.test(href)) return;
    setTimeout(function () {
      if (e.defaultPrevented) window.location.href = a.href;
    }, 0);
  }, true);

  /* ============================== 双优校建设专题 ============================== */
  function renderShuangyou() {
    var SY = window.__SHUANGYOU__;
    var root = $('#page-root');
    var site = DATA.site;
    mountChrome('');

    if (!SY) {
      document.title = '双优校建设专题 - ' + site.name;
      root.innerHTML = '<div class="sy-body"><div class="container">' + emptyState({
        icon: 'award',
        title: '专题内容正在整理中',
        text: '“双优校”建设专题材料正在整理上传，敬请期待。您可以先浏览学校其他栏目。',
        actions: '<a class="btn btn--primary" href="index.html">返回首页</a>'
      }) + '</div></div>';
      return;
    }

    var cats = SY.cats || [];
    function catInfo(key) {
      for (var i = 0; i < cats.length; i++) if (cats[i].key === key) return cats[i];
      return { key: key, name: key, glyph: '专', code: '' };
    }
    function artOf(it) { return it.articleId ? DATA.articles[String(it.articleId)] : null; }
    function itemTitle(it) { var a = artOf(it); return it.title || (a && a.title) || ''; }
    function itemDate(it) { var a = artOf(it); var d = it.date || (a && a.date) || ''; return String(d).slice(0, 10); }
    function itemCover(it) { var a = artOf(it); return it.cover || (a && a.image) || ''; }
    function itemSummary(it) { if (it.summary) return it.summary; var a = artOf(it); return a ? summaryOf(a.id, 86) : ''; }
    var items = (SY.items || []).slice().sort(function (a, b) { return itemDate(b).localeCompare(itemDate(a)); });
    function countOf(key) { return key === 'all' ? items.length : items.filter(function (x) { return x.cat === key; }).length; }
    function itemUrl(it, cat) {
      return 'shuangyou.html?item=' + encodeURIComponent(it.slug) + (cat && cat !== 'all' ? '&cat=' + encodeURIComponent(cat) : '');
    }

    function cardHTML(it, fromCat) {
      var c = catInfo(it.cat);
      var cover = itemCover(it);
      var media;
      if (cover) {
        media = '<span class="sy-card-media"><img src="' + esc(cover) + '" alt="' + esc(itemTitle(it)) + '" loading="lazy" decoding="async">' +
          '<span class="sy-cat">' + esc(c.name) + '</span></span>';
      } else {
        media = '<span class="sy-card-media sy-card-media--doc"><span class="sy-card-glyph" aria-hidden="true">' + esc(c.glyph || '专') + '</span>' +
          '<span class="sy-card-code" aria-hidden="true">' + esc(c.code || c.name) + '</span>' +
          '<span class="sy-cat">' + esc(c.name) + '</span></span>';
      }
      var sum = itemSummary(it);
      var hasAtt = it.attachments && it.attachments.length;
      return '<a class="sy-card" href="' + itemUrl(it, fromCat) + '">' + media +
        '<span class="sy-card-body">' +
          '<span class="sy-date">' + icon('calendar') + '<time datetime="' + esc(itemDate(it)) + '">' + esc(itemDate(it)) + '</time>' + (hasAtt ? '<span>· 含附件</span>' : '') + '</span>' +
          '<h3 class="sy-card-title">' + esc(itemTitle(it)) + '</h3>' +
          (sum ? '<span class="sy-card-sum">' + esc(sum) + '</span>' : '') +
          '<span class="sy-card-go">查看详情' + icon('arrow-right', 'xs') + '</span>' +
        '</span></a>';
    }

    var curCat = qs.get('cat') || 'all';
    if (curCat !== 'all' && !cats.some(function (c) { return c.key === curCat; })) curCat = 'all';

    /* ---------------- 条目详情 ---------------- */
    var slug = qs.get('item');
    if (slug) {
      var it = null;
      for (var k = 0; k < items.length; k++) if (items[k].slug === slug) { it = items[k]; break; }
      if (!it) {
        document.title = '未找到专题材料 - 双优校建设专题 - ' + site.name;
        root.innerHTML = '<div class="sy-detail"><div class="container"><div class="sy-body" style="padding-top:0">' + emptyState({
          icon: 'file',
          title: '未找到该专题材料',
          text: '该条专题材料可能已调整或下线，您可以返回专题首页查看其他建设成果。',
          actions: '<a class="btn btn--primary" href="shuangyou.html">返回双优校建设专题</a><a class="btn btn--ghost" href="index.html">返回首页</a>'
        }) + '</div></div></div>';
        return;
      }
      var art = artOf(it);
      var c = catInfo(it.cat);
      var title = itemTitle(it), date = itemDate(it), cover = itemCover(it);
      var bodyHTML = it.body || (art && art.content) || '';
      var hasBodyImg = /<img/i.test(bodyHTML);
      document.title = title + ' - 双优校建设专题 - ' + site.name;

      var attaches = (it.attachments || []).map(function (f) {
        return '<a href="' + esc(f.file) + '" download="' + esc(f.name) + '">' + icon('file') +
          '<span class="att-name">' + esc(f.name) + '</span>' +
          (f.size ? '<span class="att-size">' + esc(f.size) + '</span>' : '') +
          '<span class="att-dl">' + icon('download', 'xs') + '下载</span></a>';
      }).join('');

      var sideCats = cats.map(function (cc) {
        return '<a href="shuangyou.html' + (cc.key === 'all' ? '' : '?cat=' + encodeURIComponent(cc.key)) + '"' + (cc.key === it.cat ? ' class="is-active"' : '') + '><span>' + esc(cc.name) + '</span><i>' + countOf(cc.key) + '</i></a>';
      }).join('');
      var recent = items.filter(function (x) { return x.slug !== it.slug; }).slice(0, 5);
      var recentHTML = recent.map(function (x, i) {
        return '<a href="' + itemUrl(x) + '"><b>' + (i < 9 ? '0' : '') + (i + 1) + '</b><span>' + esc(itemTitle(x)) + '</span></a>';
      }).join('');
      var related = items.filter(function (x) { return x.slug !== it.slug && x.cat === it.cat; });
      if (related.length < 3) {
        related = related.concat(items.filter(function (x) { return x.slug !== it.slug && x.cat !== it.cat; }));
      }
      related = related.slice(0, 3);
      var backUrl = 'shuangyou.html' + (it.cat !== 'all' ? '?cat=' + encodeURIComponent(it.cat) : '');

      root.innerHTML =
        '<div class="sy-detail"><div class="container">' +
          '<nav class="crumb" aria-label="面包屑"><a href="index.html">首页</a>' + icon('chevron-right') +
            '<a href="shuangyou.html">双优校建设专题</a>' + icon('chevron-right') +
            '<a href="shuangyou.html?cat=' + encodeURIComponent(it.cat) + '">' + esc(c.name) + '</a>' + icon('chevron-right') +
            '<span aria-current="page">正文</span></nav>' +
          '<div class="sy-detail-layout">' +
            '<article class="article-card sy-article">' +
              '<span class="chip">' + esc(c.name) + '</span>' +
              '<h1 class="article-title">' + esc(title) + '</h1>' +
              '<div class="article-meta">' +
                '<span>' + icon('calendar') + '<time datetime="' + esc(date) + '">' + esc(date) + '</time></span>' +
                '<span>' + icon('award') + '双优校建设专题</span>' +
                (art ? '<span>' + icon('eye') + '浏览 ' + esc(art.views || 0) + '</span>' : '') +
              '</div>' +
              (cover && !hasBodyImg ? '<div class="sy-cover"><img src="' + esc(cover) + '" alt="' + esc(title) + '"></div>' : '') +
              '<div class="article-body" id="sy-body">' + bodyHTML + '</div>' +
              (attaches ? '<div class="sy-attach"><h2>' + icon('file') + '附件下载</h2>' + attaches + '</div>' : '') +
              '<div class="article-foot">' +
                '<a class="btn btn--ghost" href="' + backUrl + '">' + icon('chevron-left', 'xs') + '返回专题列表</a>' +
                '<span class="article-foot-note">' + esc(site.name) + ' · 双优校建设专题</span>' +
              '</div>' +
            '</article>' +
            '<aside class="sy-aside" aria-label="专题导航">' +
              '<div class="sy-side-card"><h2>成果分类</h2><div class="sy-side-cats">' + sideCats + '</div></div>' +
              '<div class="sy-side-card"><h2>最新材料</h2><div class="sy-side-list">' + recentHTML + '</div></div>' +
            '</aside>' +
          '</div>' +
          (related.length ? '<section class="sy-related" aria-label="相关材料"><div class="sy-sec-head"><h2><span>RELATED</span>相关材料</h2></div><div class="sy-grid">' +
            related.map(function (x) { return cardHTML(x); }).join('') + '</div></section>' : '') +
        '</div></div>';

      var bodyEl = $('#sy-body');
      enhanceTables(bodyEl);
      $$('p.fig + p', bodyEl).forEach(function (p) {
        if (!p.classList.contains('fig') && p.textContent.trim().length > 46) p.classList.add('no-cap');
      });
      $$('img', bodyEl).forEach(function (img) {
        img.addEventListener('error', function () {
          var fig = img.closest('p.fig');
          if (fig && fig.parentNode) fig.parentNode.removeChild(fig);
          else if (img.parentNode) img.parentNode.removeChild(img);
          syncTableHints(bodyEl);
        });
      });
      return;
    }

    /* ---------------- 专题首页（成果分类展示） ---------------- */
    document.title = '双优校建设专题 - ' + site.name;
    var list = curCat === 'all' ? items : items.filter(function (x) { return x.cat === curCat; });
    var tabs = cats.map(function (c) {
      var on = c.key === curCat;
      var href = 'shuangyou.html' + (c.key === 'all' ? '' : '?cat=' + encodeURIComponent(c.key));
      return '<a class="sy-tab' + (on ? ' is-active' : '') + '" href="' + href + '"' + (on ? ' aria-current="page"' : '') + '>' + esc(c.name) + '<i>' + countOf(c.key) + '</i></a>';
    }).join('');
    var statsHTML = (SY.stats || []).map(function (st) {
      return '<li class="sy-stat"><span class="sy-stat-k">' + esc(st.k) + '<i>' + esc(st.unit || '') + '</i></span><span class="sy-stat-l">' + esc(st.label) + '</span></li>';
    }).join('');
    var goalsHTML = (SY.goals || []).map(function (g, i) {
      return '<li><i>' + (i + 1) + '</i>' + esc(g) + '</li>';
    }).join('');

    root.innerHTML =
      '<section class="sy-band"><div class="container">' +
        '<nav class="crumb" aria-label="面包屑"><a href="index.html">首页</a>' + icon('chevron-right') + '<span aria-current="page">双优校建设专题</span></nav>' +
        '<div class="sy-band-in">' +
          '<div class="sy-band-copy">' +
            '<span class="sy-band-kicker">' + esc(SY.kicker || '') + '</span>' +
            '<h1 class="sy-band-title">' + esc(SY.title || '双优校建设专题') + '</h1>' +
            '<p class="sy-band-sub">' + esc(SY.subtitle || '') + '</p>' +
          '</div>' +
          '<div class="sy-seal" aria-hidden="true"><b>双优</b><span>B 类立项建设单位</span><i>' + esc(SY.en || 'DOUBLE EXCELLENCE') + '</i></div>' +
        '</div>' +
      '</div></section>' +
      '<div class="sy-body"><div class="container">' +
        '<ul class="sy-stats" aria-label="建设概况">' + statsHTML + '</ul>' +
        '<section class="sy-goal" aria-label="建设目标">' +
          '<div class="sy-goal-card">' +
            '<span>CONSTRUCTION GOALS</span>' +
            '<h2>建设目标</h2>' +
            '<p>以“提质培优、增值赋能”为主线，围绕十个方面建设任务，努力建成广西体育特色鲜明、行业认可、全区一流、全国领先的优质中等职业学校。</p>' +
          '</div>' +
          '<div class="sy-goal-tags"><h3>十大建设任务</h3><ul class="sy-goal-list">' + goalsHTML + '</ul></div>' +
        '</section>' +
        '<section aria-label="建设成果分类展示">' +
          '<div class="sy-sec-head">' +
            '<h2><span>ACHIEVEMENTS</span>建设成果分类展示</h2>' +
            '<p>更新至 ' + esc(SY.updated || '') + ' · 共 ' + items.length + ' 条专题材料</p>' +
          '</div>' +
          '<nav class="sy-tabs" aria-label="成果分类">' + tabs + '</nav>' +
          '<div class="sy-grid">' +
            (list.length ? list.map(function (x) { return cardHTML(x, curCat); }).join('') : '<div class="sy-empty">该分类暂无材料，<a href="shuangyou.html">查看全部专题材料</a></div>') +
          '</div>' +
        '</section>' +
      '</div></div>';
  }

  /* ================================ 启动 ================================ */
  var page = document.body.dataset.page;
  if (page === 'home') renderHome();
  else if (page === 'list') renderList();
  else if (page === 'article') renderArticle();
  else if (page === 'search') renderSearch();
  else if (page === 'contact') renderContact();
  else if (page === 'shuangyou') renderShuangyou();
  else renderNotFound();
})();
