/* hero-svg.js — flat-vector SVG 420x760: персонаж в рост, друг, аватар, портрет, liveScene */
(function () {
  'use strict';
  var NS = 'http://www.w3.org/2000/svg';
  var uid = 0;
  function nid(p) { uid++; return (p || 'id') + '_' + uid; }

  function el(name, attrs, children) {
    var n = document.createElementNS(NS, name);
    if (attrs) for (var k in attrs) if (attrs[k] !== undefined && attrs[k] !== null) n.setAttribute(k, attrs[k]);
    if (children) (Array.isArray(children) ? children : [children]).forEach(function (c) { if (c) n.appendChild(c); });
    return n;
  }
  function P(d, fill, stroke, sw, cls) {
    var a = { d: d }; a.fill = fill || 'none';
    if (stroke) { a.stroke = stroke; a['stroke-width'] = sw || 3; a['stroke-linejoin'] = 'round'; a['stroke-linecap'] = 'round'; }
    if (cls) a['class'] = cls;
    return el('path', a);
  }
  function R(x, y, w, h, r, fill, stroke, sw, cls) {
    var a = { x: x, y: y, width: w, height: h };
    if (r) a.rx = r;
    a.fill = fill || 'none';
    if (stroke) { a.stroke = stroke; a['stroke-width'] = sw || 3; a['stroke-linejoin'] = 'round'; }
    if (cls) a['class'] = cls;
    return el('rect', a);
  }
  function E(cx, cy, rx, ry, fill, stroke, sw, cls) {
    var a = { cx: cx, cy: cy, rx: rx, ry: ry }; a.fill = fill || 'none';
    if (stroke) { a.stroke = stroke; a['stroke-width'] = sw || 3; }
    if (cls) a['class'] = cls;
    return el('ellipse', a);
  }
  function C(cx, cy, r, fill, stroke, sw, cls) {
    var a = { cx: cx, cy: cy, r: r }; a.fill = fill || 'none';
    if (stroke) { a.stroke = stroke; a['stroke-width'] = sw || 3; }
    if (cls) a['class'] = cls;
    return el('circle', a);
  }
  function L(x1, y1, x2, y2, stroke, sw, cls) {
    var a = { x1: x1, y1: y1, x2: x2, y2: y2, stroke: stroke, 'stroke-width': sw || 2, 'stroke-linecap': 'round' };
    if (cls) a['class'] = cls;
    return el('line', a);
  }

  /* ---------- цвета ---------- */
  function heroColors(user) {
    var fem = user.gender === 'female';
    return {
      hair: user.hairColor || '#3a2a20',
      hairHi: 'rgba(255,255,255,.22)',
      jacket: fem ? '#c73d3d' : '#287a7f',
      jacketDark: fem ? '#8a2020' : '#195257',
      jacketHi: fem ? '#dd5555' : '#3f989e',
      top: fem ? '#ffe9e0' : '#f4ecd6',
      pants: fem ? '#463a60' : '#2c3646',
      skirt: fem ? '#6a5acd' : null,
      shoes: '#1c2230',
      sole: '#e4ebf4',
      skin: '#ffe0c9',
      skinSh: '#f0b48f',
      blush: 'rgba(244,110,110,.38)',
      outline: '#2a1d24'
    };
  }
  function friendColors() {
    return {
      hair: '#c97130',
      hairHi: 'rgba(255,255,255,.22)',
      jacket: '#495a78',
      jacketDark: '#2e3c56',
      jacketHi: '#5e7395',
      top: '#f4c84a',
      pants: '#2c3646',
      skirt: null,
      shoes: '#1c2230',
      sole: '#e4ebf4',
      skin: '#ffe0c9',
      skinSh: '#f0b48f',
      blush: 'rgba(244,110,110,.38)',
      outline: '#2a1d24'
    };
  }

  /* ---------- defs: генерируем все 4 неба сразу ---------- */
  function defs(id) {
    var d = el('defs');
    var variants = {
      skyStreet:    ['#0a0f2a', '#221c40', '#432a50', '#2a2140'],
      skyRoom:      ['#121828', '#1c2540', '#28314e'],
      skyKitchen:   ['#171e33', '#212a46', '#2c3654'],
      skyClassroom: ['#121a2e', '#1b2440', '#27304c']
    };
    Object.keys(variants).forEach(function (name) {
      var g = el('linearGradient', { id: id + name, x1: 0, y1: 0, x2: 0, y2: 1 });
      variants[name].forEach(function (c, i) {
        g.appendChild(el('stop', { offset: (i / (variants[name].length - 1) * 100) + '%', 'stop-color': c }));
      });
      d.appendChild(g);
    });

    var mg = el('radialGradient', { id: id + 'mg' });
    mg.appendChild(el('stop', { offset: '0%', 'stop-color': '#fff3c4', 'stop-opacity': .9 }));
    mg.appendChild(el('stop', { offset: '45%', 'stop-color': '#ffe7a0', 'stop-opacity': .24 }));
    mg.appendChild(el('stop', { offset: '100%', 'stop-color': '#ffe7a0', 'stop-opacity': 0 }));
    d.appendChild(mg);

    var cone = el('linearGradient', { id: id + 'cone', x1: 0, y1: 0, x2: 0, y2: 1 });
    cone.appendChild(el('stop', { offset: '0%', 'stop-color': '#ffe9a0', 'stop-opacity': .34 }));
    cone.appendChild(el('stop', { offset: '100%', 'stop-color': '#ffe9a0', 'stop-opacity': 0 }));
    d.appendChild(cone);

    var beam = el('linearGradient', { id: id + 'beam', x1: 0, y1: 0, x2: 0, y2: 1 });
    beam.appendChild(el('stop', { offset: '0%', 'stop-color': '#cfe0ff', 'stop-opacity': .14 }));
    beam.appendChild(el('stop', { offset: '100%', 'stop-color': '#cfe0ff', 'stop-opacity': 0 }));
    d.appendChild(beam);

    var vig = el('radialGradient', { id: id + 'vig', cx: '50%', cy: '44%', r: '78%' });
    vig.appendChild(el('stop', { offset: '60%', 'stop-color': '#000', 'stop-opacity': 0 }));
    vig.appendChild(el('stop', { offset: '100%', 'stop-color': '#000', 'stop-opacity': .55 }));
    d.appendChild(vig);

    var sc = el('radialGradient', { id: id + 'screen' });
    sc.appendChild(el('stop', { offset: '0%', 'stop-color': '#7fd8ff', 'stop-opacity': .55 }));
    sc.appendChild(el('stop', { offset: '100%', 'stop-color': '#2a6bd0', 'stop-opacity': .15 }));
    d.appendChild(sc);

    var iris = el('radialGradient', { id: id + 'iris', cx: '38%', cy: '30%', r: '70%' });
    iris.appendChild(el('stop', { offset: '0%', 'stop-color': '#b07840' }));
    iris.appendChild(el('stop', { offset: '60%', 'stop-color': '#7a471f' }));
    iris.appendChild(el('stop', { offset: '100%', 'stop-color': '#3a2210' }));
    d.appendChild(iris);

    return d;
  }

  /* ---------- фоны ---------- */
  function building(x, y, w, h, cols, rows, seed) {
    var g = el('g');
    g.appendChild(R(x, y, w, h, 2, '#161c31', '#0a0e1c', 2.5));
    g.appendChild(R(x - 4, y - 7, w + 8, 9, 3, '#1d2440', '#0a0e1c', 2));
    var cw = (w - 16) / cols, rh = (h - 22) / rows;
    for (var r = 0; r < rows; r++) for (var c = 0; c < cols; c++) {
      var k = (seed * 7 + r * 5 + c * 3) % 7;
      var lit = (k === 0 || k === 3), blue = (k === 5);
      var wx = x + 8 + c * cw + (cw - 10) / 2, wy = y + 12 + r * rh + (rh - 11) / 2;
      g.appendChild(R(wx, wy, 10, 11, 1.5, lit ? '#ffd98a' : blue ? '#9ecbff' : '#1d2439', '#0a0e1c', 1));
    }
    return g;
  }
  function lamp(x, id) {
    var g = el('g');
    g.appendChild(R(x - 2, 350, 4, 300, 2, '#0a0f1c'));
    g.appendChild(P('M ' + x + ' 352 Q ' + (x + 18) + ' 342 ' + (x + 26) + ' 350', 'none', '#0a0f1c', 4));
    g.appendChild(C(x + 26, 352, 8, '#ffe9a0'));
    g.appendChild(C(x + 26, 352, 30, 'url(#' + id + 'mg)'));
    g.appendChild(P('M ' + (x + 16) + ' 356 L ' + (x + 36) + ' 356 L ' + (x + 68) + ' 640 L ' + (x - 16) + ' 640 Z', 'url(#' + id + 'cone)'));
    return g;
  }
  function snow(n) {
    var g = el('g');
    for (var i = 0; i < n; i++) {
      var c = C((i * 67) % 420, (i * 41) % 760, 1.2 + (i % 3) * .6, '#e6f1ff');
      c.setAttribute('opacity', '.7');
      c.style.animation = 'snowFall ' + (6 + (i % 5)) + 's linear ' + (-(i * .9)) + 's infinite';
      g.appendChild(c);
    }
    return g;
  }

  function bgStreet(id) {
    var g = el('g');
    g.appendChild(R(0, 0, 420, 760, 0, 'url(#' + id + 'skyStreet)'));
    for (var i = 0; i < 44; i++) {
      var c = C((i * 97) % 420, (i * 53) % 300, i % 6 === 0 ? 1.6 : 1, i % 4 ? '#dfe9ff' : '#ffe9a8');
      c.setAttribute('opacity', '.65');
      c.style.animation = 'twinkle ' + (1.6 + (i % 5) * .4) + 's ease-in-out ' + (-(i * .3)) + 's infinite alternate';
      g.appendChild(c);
    }
    var cl = el('g', { opacity: .16 });
    cl.appendChild(E(90, 130, 60, 14, '#cbd6ff'));
    cl.appendChild(E(140, 122, 38, 11, '#cbd6ff'));
    cl.appendChild(E(330, 190, 66, 15, '#cbd6ff'));
    cl.appendChild(E(292, 182, 34, 10, '#cbd6ff'));
    cl.style.animation = 'drift 28s ease-in-out infinite alternate';
    g.appendChild(cl);

    g.appendChild(C(338, 110, 78, 'url(#' + id + 'mg)'));
    g.appendChild(C(338, 110, 22, '#fff7d6'));
    g.appendChild(C(332, 104, 4, 'rgba(190,170,120,.35)'));
    g.appendChild(C(345, 116, 2.8, 'rgba(190,170,120,.3)'));

    g.appendChild(P('M0 520 L40 520 L40 470 L70 470 L70 508 L116 508 L116 440 L156 440 L156 500 L206 500 L206 460 L240 460 L240 512 L292 512 L292 448 L334 448 L334 506 L376 506 L376 466 L420 466 L420 760 L0 760 Z', '#11162b'));
    g.appendChild(building(10, 400, 86, 190, 4, 7, 1));
    g.appendChild(building(104, 360, 74, 230, 3, 8, 2));
    g.appendChild(building(304, 380, 72, 210, 3, 7, 3));
    g.appendChild(building(382, 420, 46, 170, 2, 6, 4));

    g.appendChild(R(0, 588, 420, 20, 0, '#262d42'));
    g.appendChild(R(0, 585, 420, 5, 0, '#39415c'));
    g.appendChild(R(0, 608, 420, 152, 0, '#1a2032'));
    for (var d = 0; d < 6; d++) g.appendChild(R(18 + d * 70, 676, 36, 5, 2, 'rgba(226,232,240,.25)'));

    g.appendChild(lamp(60, id));
    g.appendChild(lamp(358, id));
    g.appendChild(snow(32));
    return g;
  }

  function bgRoom(id) {
    var g = el('g');
    g.appendChild(R(0, 0, 420, 760, 0, 'url(#' + id + 'skyRoom)'));
    for (var i = 0; i < 15; i++) g.appendChild(R(14 + i * 28, 0, 10, 600, 0, 'rgba(255,255,255,.02)'));
    g.appendChild(R(0, 600, 420, 160, 0, '#121829'));
    g.appendChild(R(0, 597, 420, 5, 0, '#232c44'));
    for (var p = 0; p < 6; p++) g.appendChild(L(0, 630 + p * 16, 420, 630 + p * 16, 'rgba(255,255,255,.03)', 1.5));
    g.appendChild(E(170, 690, 140, 26, 'rgba(60,40,90,.8)'));
    g.appendChild(E(170, 690, 100, 16, 'none', 'rgba(255,255,255,.08)', 2));

    g.appendChild(R(30, 80, 140, 140, 6, '#0c1226', '#2a3350', 4));
    g.appendChild(R(38, 88, 124, 124, 3, 'url(#' + id + 'skyRoom)'));
    g.appendChild(C(124, 122, 13, '#fff7d6'));
    g.appendChild(C(124, 122, 26, 'url(#' + id + 'mg)'));
    g.appendChild(L(100, 88, 100, 212, '#2a3350', 4));
    g.appendChild(L(38, 150, 162, 150, '#2a3350', 4));
    g.appendChild(R(24, 222, 152, 10, 3, '#2a3350', '#0c1226', 3));
    g.appendChild(P('M 28 74 L 78 74 C 72 140 72 190 78 232 L 40 232 C 32 180 32 130 28 74 Z', '#3b2f5e', '#171226', 3, 'curtain'));
    g.appendChild(P('M 172 74 L 126 74 C 132 140 132 190 126 232 L 160 232 C 168 180 168 130 172 74 Z', '#3b2f5e', '#171226', 3, 'curtain'));
    g.appendChild(L(20, 72, 180, 72, '#0e1424', 5));
    g.appendChild(P('M 40 232 L 160 232 L 330 600 L 130 600 Z', 'url(#' + id + 'beam)'));

    g.appendChild(C(356, 120, 26, '#dfe7f2', '#131a2a', 3.5));
    g.appendChild(L(356, 120, 356, 102, '#131a2a', 2.8));
    g.appendChild(L(356, 120, 368, 125, '#131a2a', 2.8));
    g.appendChild(C(356, 120, 2.4, '#131a2a'));

    g.appendChild(R(298, 170, 86, 100, 4, '#22305a', '#101830', 3));
    g.appendChild(P('M 341 196 L 348 218 L 370 218 L 352 231 L 358 254 L 341 240 L 324 254 L 330 231 L 312 218 L 334 218 Z', 'rgba(255,220,120,.5)'));

    g.appendChild(R(250, 520, 160, 12, 4, '#7c5233', '#3a2412', 3));
    g.appendChild(R(258, 532, 10, 70, 2, '#3a2412'));
    g.appendChild(R(392, 532, 10, 70, 2, '#3a2412'));
    g.appendChild(R(282, 420, 92, 62, 6, '#0d1220', '#2b3550', 3));
    g.appendChild(R(290, 428, 76, 46, 3, 'url(#' + id + 'screen)', '#0a0f1c', 2, 'monitor'));
    g.appendChild(R(318, 484, 18, 12, 2, '#20263c'));
    g.appendChild(R(300, 496, 54, 6, 2, '#20263c'));
    return g;
  }

  function bgKitchen(id) {
    var g = el('g');
    g.appendChild(R(0, 0, 420, 760, 0, 'url(#' + id + 'skyKitchen)'));
    g.appendChild(R(0, 300, 420, 240, 0, '#232a40'));
    for (var i = 0; i < 18; i++) g.appendChild(L(i * 26, 300, i * 26, 540, 'rgba(255,255,255,.04)', 1.5));
    for (var j = 0; j < 9; j++) g.appendChild(L(0, 300 + j * 28, 420, 300 + j * 28, 'rgba(255,255,255,.04)', 1.5));

    g.appendChild(R(30, 80, 130, 120, 5, '#0c1226', '#2a3350', 4));
    g.appendChild(R(38, 88, 114, 104, 3, 'url(#' + id + 'skyKitchen)'));
    g.appendChild(C(122, 118, 11, '#fff7d6'));
    g.appendChild(L(95, 88, 95, 192, '#2a3350', 3.5));
    g.appendChild(L(38, 140, 152, 140, '#2a3350', 3.5));
    g.appendChild(P('M 26 74 L 62 74 C 56 110 56 160 62 196 L 38 196 C 30 160 30 110 26 74 Z', '#3b2f5e', '#171226', 3, 'curtain'));
    g.appendChild(L(20, 72, 160, 72, '#0e1424', 5));

    g.appendChild(R(266, 80, 144, 96, 5, '#3a3452', '#191a2c', 3));
    g.appendChild(L(338, 80, 338, 176, '#191a2c', 3));
    g.appendChild(R(310, 122, 16, 5, 2, '#c9c2b2'));
    g.appendChild(R(360, 122, 16, 5, 2, '#c9c2b2'));

    g.appendChild(R(166, 190, 90, 7, 2, '#3a3452', '#191a2c', 2));
    g.appendChild(R(172, 154, 18, 34, 3, '#d98f4a', '#333a46', 2));
    g.appendChild(R(172, 149, 18, 6, 2, '#8a93a5'));
    g.appendChild(R(196, 148, 18, 40, 3, '#8fbf6a', '#333a46', 2));
    g.appendChild(R(196, 143, 18, 6, 2, '#8a93a5'));
    g.appendChild(R(220, 156, 18, 32, 3, '#e05d5d', '#333a46', 2));
    g.appendChild(R(220, 151, 18, 6, 2, '#8a93a5'));

    g.appendChild(L(284, 232, 284, 280, '#8a93a5', 3));
    g.appendChild(E(284, 290, 7, 9, '#8a93a5', '#333a46', 2));
    g.appendChild(L(312, 232, 312, 276, '#8a93a5', 3));
    g.appendChild(P('M 305 276 L 319 276 L 316 296 L 308 296 Z', '#8a93a5', '#333a46', 2));

    g.appendChild(R(0, 540, 420, 14, 0, '#c9c2b2', '#4a4436', 3));
    g.appendChild(R(0, 554, 420, 96, 0, '#2f3a55'));
    g.appendChild(L(105, 554, 105, 650, '#1c2338', 3));
    g.appendChild(L(210, 554, 210, 650, '#1c2338', 3));
    g.appendChild(L(315, 554, 315, 650, '#1c2338', 3));
    g.appendChild(R(70, 590, 22, 5, 2, '#c9c2b2'));
    g.appendChild(R(175, 590, 22, 5, 2, '#c9c2b2'));
    g.appendChild(R(280, 590, 22, 5, 2, '#c9c2b2'));

    g.appendChild(R(0, 650, 420, 110, 0, '#141a2a'));
    g.appendChild(R(0, 647, 420, 5, 0, '#232c44'));

    var pot = el('g');
    pot.appendChild(R(236, 492, 62, 38, 8, '#8a93a5', '#333a46', 3.5));
    pot.appendChild(R(230, 484, 74, 11, 5, '#aab3c2', '#333a46', 3));
    pot.appendChild(R(224, 500, 9, 13, 3, '#6f7787', '#333a46', 2.5));
    pot.appendChild(R(300, 500, 9, 13, 3, '#6f7787', '#333a46', 2.5));
    pot.appendChild(E(267, 490, 27, 6, '#d98f4a', '#333a46', 2.5));
    [[-16, -8], [0, -16], [16, -8]].forEach(function (p, i) {
      var s = E(267 + p[0], 474 + p[1], 8, 10, '#fff');
      s.setAttribute('opacity', '.5');
      s.setAttribute('class', 'steam');
      s.style.animationDelay = (i * .5) + 's';
      pot.appendChild(s);
    });
    g.appendChild(pot);
    return g;
  }

  function bgClassroom(id) {
    var g = el('g');
    g.appendChild(R(0, 0, 420, 760, 0, 'url(#' + id + 'skyClassroom)'));
    g.appendChild(R(50, 80, 230, 140, 6, '#1d3b2f', '#6b4a2f', 8));
    g.appendChild(L(74, 112, 190, 112, 'rgba(255,255,255,.5)', 3));
    g.appendChild(L(74, 138, 160, 138, 'rgba(255,255,255,.4)', 3));
    g.appendChild(L(74, 164, 210, 164, 'rgba(255,255,255,.4)', 3));
    g.appendChild(R(62, 220, 206, 10, 3, '#6b4a2f', '#3a2210', 3));

    g.appendChild(C(356, 120, 24, '#e7edf6', '#131a2a', 3.5));
    g.appendChild(L(356, 120, 356, 104, '#131a2a', 2.8));
    g.appendChild(L(356, 120, 366, 126, '#131a2a', 2.8));

    g.appendChild(R(318, 180, 92, 130, 5, '#0c1226', '#2a3350', 4));
    g.appendChild(R(326, 188, 76, 114, 3, 'url(#' + id + 'skyClassroom)'));
    g.appendChild(C(382, 214, 10, '#fff7d6'));
    g.appendChild(L(364, 188, 364, 302, '#2a3350', 3.5));
    g.appendChild(L(326, 245, 402, 245, '#2a3350', 3.5));
    g.appendChild(P('M 312 176 L 344 176 C 340 214 340 270 344 310 L 320 310 C 314 270 314 214 312 176 Z', '#3b2f5e', '#171226', 3, 'curtain'));
    g.appendChild(L(306, 174, 410, 174, '#0e1424', 5));

    g.appendChild(R(0, 640, 420, 120, 0, '#141a2a'));
    g.appendChild(R(0, 637, 420, 5, 0, '#232c44'));
    return g;
  }

  function deskFront() {
    var g = el('g');
    g.appendChild(R(110, 560, 200, 18, 4, '#8a5a33', '#3a2210', 4));
    g.appendChild(R(118, 578, 184, 70, 2, '#6f4728', '#3a2210', 4));
    g.appendChild(P('M 110 565 L 310 565', 'none', 'rgba(255,255,255,.12)', 2));
    g.appendChild(R(146, 546, 50, 13, 2, '#e8eef7', '#4a5568', 2.5));
    g.appendChild(L(206, 547, 232, 551, '#f43f5e', 3));
    g.appendChild(R(256, 536, 18, 28, 4, '#38bdf8', '#1b1218', 2.6));
    g.appendChild(R(259, 540, 12, 16, 1.5, 'rgba(224,246,255,.9)'));
    return g;
  }
  function mopObj() {
    var g = el('g', { class: 'mop' });
    g.appendChild(L(210, 430, 236, 640, '#8a5a33', '#3a2210', 5));
    g.appendChild(R(198, 638, 78, 16, 7, '#cbd5e1', '#64748b', 3));
    for (var i = 0; i < 6; i++) g.appendChild(L(208 + i * 13, 654, 208 + i * 13, 664, '#94a3b8', 2.4));
    var p1 = C(204, 650, 7, '#dfe7f2'); p1.setAttribute('opacity', '.3'); p1.setAttribute('class', 'puff');
    var p2 = C(282, 652, 7, '#dfe7f2'); p2.setAttribute('opacity', '.3'); p2.setAttribute('class', 'puff'); p2.style.animationDelay = '.3s';
    g.appendChild(p1); g.appendChild(p2);
    return g;
  }
  function sparkles() {
    var g = el('g');
    [[120, 160], [300, 200], [150, 320], [290, 360], [210, 110]].forEach(function (p, i) {
      var s = el('g', { transform: 'translate(' + p[0] + ',' + p[1] + ') scale(' + (0.9 + (i % 2) * .5) + ')' });
      var st = P('M0 -8 L2.2 -2.2 L8 0 L2.2 2.2 L0 8 L-2.2 2.2 L-8 0 L-2.2 -2.2 Z', '#ffe58a', '#b8860b', 1.2, 'sp');
      st.style.animationDelay = (i * .22) + 's';
      s.appendChild(st);
      g.appendChild(s);
    });
    return g;
  }

  /* ---------- персонаж: глаза, рот, брови, волосы, рука ---------- */
  function drawEye(parent, cx, cy, c, id, em, side) {
    var big = (em === 'shock' || em === 'surprised');
    var closed = (em === 'happy');

    if (closed) {
      parent.appendChild(P(
        'M ' + (cx - 12) + ' ' + (cy + 2) + ' Q ' + cx + ' ' + (cy - 10) + ' ' + (cx + 12) + ' ' + (cy + 2),
        'none', c.outline, 3.6, 'ch-eyes-open'
      ));
      return;
    }

    var rx = big ? 11 : 10;
    var ry = big ? 15 : 13;

    var open = el('g', { class: 'ch-eyes-open' });
    open.appendChild(E(cx, cy, rx, ry, '#ffffff', c.outline, 2.4));
    var irisRx = big ? 7 : 6.8;
    var irisRy = big ? 10 : 9.2;
    open.appendChild(E(cx, cy + 1, irisRx, irisRy, 'url(#' + id + 'iris)'));
    open.appendChild(E(cx, cy + 1, big ? 3.4 : 3.6, big ? 5 : 5, '#1a0e08'));
    open.appendChild(C(cx - 3, cy - 4, big ? 3 : 2.7, '#ffffff'));
    open.appendChild(C(cx + 2.5, cy + 5, 1.4, 'rgba(255,255,255,.85)'));

    var lidY = cy - ry + 1;
    open.appendChild(P(
      'M ' + (cx - rx - 1) + ' ' + (lidY + 3) + ' Q ' + cx + ' ' + (lidY - 5) + ' ' + (cx + rx + 1) + ' ' + (lidY + 3),
      'none', c.outline, 2.8
    ));

    if (side === 'l') {
      open.appendChild(L(cx - rx - 1, lidY + 3, cx - rx - 5, lidY - 1, c.outline, 2.2));
    } else {
      open.appendChild(L(cx + rx + 1, lidY + 3, cx + rx + 5, lidY - 1, c.outline, 2.2));
    }

    parent.appendChild(open);

    if (em !== 'shock') {
      var closedG = el('g', { class: 'ch-eyes-closed', opacity: '0' });
      closedG.appendChild(P(
        'M ' + (cx - 10) + ' ' + (cy - 2) + ' Q ' + cx + ' ' + (cy + 6) + ' ' + (cx + 10) + ' ' + (cy - 2),
        'none', c.outline, 3
      ));
      parent.appendChild(closedG);
    }
  }

  function drawMouth(parent, c, em) {
    var cy = -353;
    if (em === 'shock') {
      parent.appendChild(E(0, cy, 6.5, 9, '#7a3540', c.outline, 2.4));
    } else if (em === 'surprised') {
      parent.appendChild(E(0, cy, 4.2, 5.2, '#7a3540', c.outline, 2.2));
    } else if (em === 'scared') {
      parent.appendChild(P('M -8 ' + (cy - 2) + ' Q -4 ' + (cy + 4) + ' 0 ' + (cy - 2) + ' Q 4 ' + (cy + 4) + ' 8 ' + (cy - 2), 'none', c.outline, 2.8));
    } else if (em === 'happy') {
      parent.appendChild(P('M -9 ' + (cy - 4) + ' Q 0 ' + (cy + 8) + ' 9 ' + (cy - 4), 'none', c.outline, 3));
    } else if (em === 'sad') {
      parent.appendChild(P('M -7 ' + (cy + 2) + ' Q 0 ' + (cy - 5) + ' 7 ' + (cy + 2), 'none', c.outline, 2.8));
    } else if (em === 'angry') {
      parent.appendChild(P('M -8 ' + (cy + 1) + ' Q 0 ' + (cy - 5) + ' 8 ' + (cy + 1), 'none', c.outline, 2.8));
    } else {
      parent.appendChild(P('M -7 ' + (cy - 1) + ' Q 0 ' + (cy + 5) + ' 7 ' + (cy - 1), 'none', c.outline, 2.8));
    }
  }

  function drawBrows(parent, c, em) {
    var y = -403;
    var tilt = 0;
    if (em === 'shock' || em === 'surprised') { y = -408; tilt = -3; }
    else if (em === 'sad') { y = -400; tilt = 3; }
    else if (em === 'angry') { y = -402; tilt = -4; }

    parent.appendChild(P('M -30 ' + y + ' Q -19 ' + (y - 4) + ' -8 ' + (y + tilt), 'none', c.hair, 2.8));
    parent.appendChild(P('M 8 ' + (y + tilt) + ' Q 19 ' + (y - 4) + ' 30 ' + y, 'none', c.hair, 2.8));
  }

  function drawHairFront(parent, c, person, em) {
    var hl = person.hairLen;
    var dMain = 'M -44 -378 C -48 -420 -22 -438 2 -438 C 28 -438 52 -416 48 -372 C 44 -392 38 -404 30 -396 C 26 -416 12 -428 0 -416 C -10 -428 -26 -420 -32 -400 C -38 -406 -44 -394 -44 -378 Z';
    parent.appendChild(P(dMain, c.hair, c.outline, 3));

    parent.appendChild(P('M -32 -400 C -26 -422 -10 -430 2 -420 C 0 -410 -6 -404 -14 -402 C -20 -400 -26 -400 -32 -400 Z', c.hair, c.outline, 2.4));
    parent.appendChild(P('M 6 -422 C 20 -424 34 -408 38 -392 C 30 -398 22 -402 14 -404 C 10 -406 8 -410 6 -418 Z', c.hair, c.outline, 2.4));
    parent.appendChild(P('M -26 -420 Q 0 -434 26 -418', 'none', c.hairHi, 4.5));

    if (hl !== 'short') {
      var len = hl === 'long' ? -240 : -300;
      parent.appendChild(P('M -44 -384 C -52 -350 -50 -' + (hl === 'long' ? '270' : '320') + ' -44 ' + len + ' L -34 ' + (len + 6) + ' C -40 -320 -40 -360 -36 -384 Z', c.hair, c.outline, 2.6));
      parent.appendChild(P('M 44 -384 C 52 -350 50 -' + (hl === 'long' ? '270' : '320') + ' 44 ' + len + ' L 34 ' + (len + 6) + ' C 40 -320 40 -360 36 -384 Z', c.hair, c.outline, 2.6));
    }
  }

  function drawArm(side, pose, c) {
    var shoulderX = side === 'l' ? -40 : 40;
    var shoulderY = -300;
    var g = el('g', { class: 'ch-arm ch-arm-' + side });
    var dir = side === 'l' ? -1 : 1;
    var dUpper = 'M ' + (shoulderX + dir * 2) + ' ' + (shoulderY + 6) +
                 ' Q ' + (shoulderX + dir * 20) + ' ' + (shoulderY + 60) + ' ' + (shoulderX + dir * 12) + ' ' + (shoulderY + 90) +
                 ' L ' + (shoulderX - dir * 6) + ' ' + (shoulderY + 88) +
                 ' Q ' + (shoulderX - dir * 12) + ' ' + (shoulderY + 58) + ' ' + (shoulderX - dir * 14) + ' ' + (shoulderY + 10) + ' Z';
    g.appendChild(P(dUpper, c.jacket, c.outline, 3));

    var handX = shoulderX + dir * 6;
    var handY = shoulderY + 105;
    g.appendChild(E(handX, handY, 11, 12, c.skin, c.outline, 2.6));

    var angle = 0;
    if (pose === 'shock') angle = side === 'l' ? 140 : -140;
    else if (pose === 'happy') angle = side === 'l' ? 158 : -158;
    else if (pose === 'phone' && side === 'r') angle = -155;
    else if (pose === 'cook' && side === 'r') angle = -80;
    else if (pose === 'clean' && side === 'r') angle = -55;
    else if (pose === 'sad') angle = side === 'l' ? -8 : 8;

    g.setAttribute('transform', 'rotate(' + angle + ' ' + shoulderX + ' ' + shoulderY + ')');

    if (pose === 'phone' && side === 'r') {
      g.appendChild(R(handX - 9, handY - 14, 18, 30, 4, '#38bdf8', c.outline, 2.4));
      g.appendChild(R(handX - 6, handY - 10, 12, 18, 1.6, 'rgba(224,246,255,.9)'));
    }
    if (pose === 'cook' && side === 'r') {
      g.appendChild(L(handX, handY, handX + 20, handY + 40, '#a3adbd', 3.2));
      g.appendChild(E(handX + 22, handY + 45, 8, 4, '#a3adbd', c.outline, 2));
    }
    if (pose === 'clean' && side === 'r') {
      g.appendChild(L(handX, handY, handX + 14, handY + 40, '#8a5a33', 3.2));
    }
    return g;
  }

  function charFront(c, o, id) {
    var em = o.emotion || 'calm';
    var act = o.action || 'idle';
    var person = { hairLen: c.hairLen || 'short' };
    var body = el('g', { class: 'ch-body' });

    if (person.hairLen === 'long') {
      body.appendChild(P('M -44 -390 C -58 -340 -60 -280 -52 -240 L 52 -240 C 60 -280 58 -340 44 -390 Z', c.hair, c.outline, 3, 'ch-hairback'));
    } else if (person.hairLen === 'medium') {
      body.appendChild(P('M -44 -392 C -56 -352 -58 -302 -52 -272 L 52 -272 C 58 -302 56 -352 44 -392 Z', c.hair, c.outline, 3, 'ch-hairback'));
    }

    if (act !== 'sit') {
      var legFill = c.skirt ? c.skin : c.pants;
      var legL = el('g', { class: 'ch-leg ch-leg-l' });
      legL.appendChild(P('M -20 -190 Q -24 -100 -22 -14 L -4 -14 Q -2 -100 0 -190 Z', legFill, c.outline, 3));
      legL.appendChild(P('M -30 -16 L -30 0 Q -30 5 -25 5 L -6 5 Q -2 5 -2 -2 L -2 -16 Z', c.shoes, c.outline, 2.6));
      legL.appendChild(R(-30, -4, 28, 4, 2, c.sole));
      body.appendChild(legL);

      var legR = el('g', { class: 'ch-leg ch-leg-r' });
      legR.appendChild(P('M 0 -190 Q 2 -100 4 -14 L 22 -14 Q 24 -100 20 -190 Z', legFill, c.outline, 3));
      legR.appendChild(P('M 2 -16 L 2 -2 Q 2 5 6 5 L 25 5 Q 30 5 30 0 L 30 -16 Z', c.shoes, c.outline, 2.6));
      legR.appendChild(R(2, -4, 28, 4, 2, c.sole));
      body.appendChild(legR);

      if (c.skirt) {
        body.appendChild(P('M -34 -186 L 34 -186 L 46 -140 Q 0 -128 -46 -140 Z', c.skirt, c.outline, 3));
        body.appendChild(P('M -30 -146 Q 0 -138 30 -146', 'none', 'rgba(255,255,255,.16)', 2));
      }
    }

    body.appendChild(P('M -38 -310 Q -42 -260 -38 -186 Q 0 -176 38 -186 Q 42 -260 38 -310 Q 0 -320 -38 -310 Z', c.top, c.outline, 3));

    if (c.hasJacket) {
      body.appendChild(P('M -38 -310 Q -44 -252 -40 -188 L -10 -186 L -10 -312 Z', c.jacket, c.outline, 3));
      body.appendChild(P('M 38 -310 Q 44 -252 40 -188 L 10 -186 L 10 -312 Z', c.jacket, c.outline, 3));
      body.appendChild(P('M -34 -300 Q -38 -252 -35 -210 L -26 -210 Q -28 -252 -26 -300 Z', c.jacketHi, 'none', 0));
      body.appendChild(P('M -10 -312 L -2 -290 L -16 -280 L -10 -312 Z', c.jacketDark, c.outline, 2));
      body.appendChild(P('M 10 -312 L 2 -290 L 16 -280 L 10 -312 Z', c.jacketDark, c.outline, 2));
      body.appendChild(L(-10, -308, -10, -190, c.jacketHi, 2.4));
      body.appendChild(L(10, -308, 10, -190, c.jacketHi, 2.4));
      body.appendChild(R(-36, -240, 12, 10, 2, c.jacketDark));
      body.appendChild(R(24, -240, 12, 10, 2, c.jacketDark));
    }

    body.appendChild(R(-9, -330, 18, 20, 6, c.skinSh, c.outline, 2.4));

    var head = el('g', { class: 'ch-head' });
    head.appendChild(E(-44, -382, 6, 10, c.skin, c.outline, 2.4));
    head.appendChild(E(44, -382, 6, 10, c.skin, c.outline, 2.4));
    head.appendChild(P('M -42 -382 C -42 -420 -22 -434 0 -434 C 22 -434 42 -420 42 -382 C 42 -352 26 -334 0 -334 C -26 -334 -42 -352 -42 -382 Z', c.skin, c.outline, 3));
    head.appendChild(E(-26, -366, 10, 5.2, c.blush));
    head.appendChild(E(26, -366, 10, 5.2, c.blush));

    drawEye(head, -18, -385, c, id, em, 'l');
    drawEye(head, 18, -385, c, id, em, 'r');
    drawBrows(head, c, em);
    head.appendChild(P('M 0 -370 Q 3 -365 -1 -363', 'none', c.outline, 2));
    drawMouth(head, c, em);

    if (em === 'sad') head.appendChild(P('M 22 -362 q 3 5 0 8 q -3 -3 0 -8 Z', '#8fd9ff', c.outline, 1.4, 'tear'));
    if (em === 'scared' || em === 'shock') head.appendChild(P('M 40 -420 q 4 5 0 9 q -4 -4 0 -9 Z', '#8fd9ff', c.outline, 1.4));

    drawHairFront(head, c, person, em);

    if (c.gender === 'female' && person.hairLen !== 'short') {
      head.appendChild(C(30, -416, 5, '#f472b6'));
      head.appendChild(C(30, -416, 2, '#fde68a'));
    }

    if (act === 'shock') {
      var mkExcl = function (x, y, s) {
        var g = el('g', { class: 'ch-excl', transform: 'translate(' + x + ',' + y + ') scale(' + s + ')' });
        g.appendChild(P('M -2 -12 L 2 -12 L 1.4 4 L -1.4 4 Z', '#ffe066', c.outline, 1.6));
        g.appendChild(C(0, 9, 2.2, '#ffe066', c.outline, 1.6));
        return g;
      };
      head.appendChild(mkExcl(-58, -434, 1));
      head.appendChild(mkExcl(58, -434, 1));
    }

    body.appendChild(head);

    var pose = act;
    if (pose === 'walk' || pose === 'idle' || pose === 'sit') {
      var armL = drawArm('l', 'down', c);
      var armR = drawArm('r', 'down', c);
      if (act === 'walk') {
        armL.setAttribute('transform', 'rotate(18 -40 -300)');
        armR.setAttribute('transform', 'rotate(-18 40 -300)');
      }
      body.appendChild(armL);
      body.appendChild(armR);
    } else {
      body.appendChild(drawArm('l', pose, c));
      body.appendChild(drawArm('r', pose, c));
    }
    return body;
  }

  function charSide(c, o, id) {
    var em = o.emotion || 'calm';
    var act = o.action || 'idle';
    var person = { hairLen: c.hairLen || 'short' };
    var body = el('g', { class: 'ch-body' });

    if (act === 'walk' || act === 'idle') {
      var armB = el('g', { class: 'ch-arm ch-arm-b' });
      armB.appendChild(P('M -6 -290 Q -14 -240 -12 -190 L -4 -190 Q -4 -240 2 -290 Z', c.jacketDark, c.outline, 2.6));
      body.appendChild(armB);
    }

    var legFill = c.skirt ? c.skin : c.pants;
    var legB = el('g', { class: 'ch-leg ch-leg-l' });
    legB.appendChild(P('M -14 -190 Q -18 -100 -16 -16 L 2 -16 Q 4 -100 4 -190 Z', legFill, c.outline, 3));
    legB.appendChild(P('M -20 -16 L -20 0 Q -20 5 -16 5 L 2 5 Q 6 5 6 -2 L 6 -16 Z', c.shoes, c.outline, 2.6));
    legB.appendChild(R(-20, -4, 26, 4, 2, c.sole));

    var legF = el('g', { class: 'ch-leg ch-leg-r' });
    legF.appendChild(P('M 2 -190 Q 4 -100 6 -16 L 24 -16 Q 26 -100 20 -190 Z', legFill, c.outline, 3));
    legF.appendChild(P('M 4 -16 L 4 -2 Q 4 5 8 5 L 26 5 Q 30 5 30 -2 L 30 -16 Z', c.shoes, c.outline, 2.6));
    legF.appendChild(R(4, -4, 26, 4, 2, c.sole));

    body.appendChild(legB);
    body.appendChild(legF);

    if (c.skirt) {
      body.appendChild(P('M -28 -186 L 28 -186 L 38 -140 Q 0 -128 -38 -140 Z', c.skirt, c.outline, 3));
    }

    body.appendChild(P('M -18 -310 C -26 -258 -26 -216 -20 -186 L 20 -186 C 24 -216 24 -258 16 -310 Z', c.jacket, c.outline, 3));
    body.appendChild(P('M -14 -300 C -20 -256 -20 -218 -16 -196 L -8 -196 C -10 -218 -10 -256 -6 -298 Z', c.jacketHi, 'none', 0));
    if (c.hasJacket) {
      body.appendChild(P('M 12 -308 L 20 -252 L 8 -252 L 2 -308 Z', c.top, c.outline, 2.2));
      body.appendChild(L(16, -306, 14, -190, c.jacketHi, 2.4));
    }

    body.appendChild(R(-4, -330, 14, 20, 5, c.skinSh, c.outline, 2.4));

    var head = el('g', { class: 'ch-head' });

    if (person.hairLen === 'long') {
      head.appendChild(P('M -20 -410 C -42 -382 -48 -320 -40 -240 L -16 -244 C -22 -320 -18 -372 -8 -410 Z', c.hair, c.outline, 2.8, 'ch-hairback'));
    } else if (person.hairLen === 'medium') {
      head.appendChild(P('M -20 -410 C -40 -380 -46 -330 -40 -272 L -16 -276 C -22 -330 -18 -376 -8 -410 Z', c.hair, c.outline, 2.8, 'ch-hairback'));
    }

    head.appendChild(P(
      'M -32 -410 C -32 -426 -18 -434 2 -434 C 20 -434 34 -424 36 -406 C 36 -398 42 -392 44 -386 C 45 -382 42 -380 38 -380 L 34 -376 C 36 -370 36 -362 30 -356 C 24 -346 12 -336 -2 -334 C -20 -334 -32 -346 -34 -364 C -36 -382 -36 -396 -32 -410 Z',
      c.skin, c.outline, 3
    ));

    head.appendChild(E(14, -366, 8, 4.4, c.blush));
    head.appendChild(E(-8, -380, 7, 11, c.skin, c.outline, 2.4));
    head.appendChild(P('M -8 -386 Q -4 -380 -8 -374', 'none', c.skinSh, 1.8));

    if (em === 'happy') {
      head.appendChild(P('M 10 -390 Q 20 -398 30 -388', 'none', c.outline, 3.4));
    } else {
      var big = (em === 'shock' || em === 'surprised');
      var open = el('g', { class: 'ch-eyes-open' });
      open.appendChild(E(20, -388, 7, big ? 11 : 9.5, '#fff', c.outline, 2.4));
      open.appendChild(E(22, -387, big ? 4.6 : 5.4, big ? 7.4 : 6.8, 'url(#' + id + 'iris)'));
      open.appendChild(C(23, -387, 2.6, '#1a0e08'));
      open.appendChild(C(19, -392, 2, '#ffffff'));
      open.appendChild(P('M 11 -394 Q 21 -404 32 -392', 'none', c.outline, 2.8));
      open.appendChild(L(31, -395, 35, -400, c.outline, 2.2));
      head.appendChild(open);
      if (em !== 'shock') {
        var cl = el('g', { class: 'ch-eyes-closed', opacity: '0' });
        cl.appendChild(P('M 12 -388 Q 20 -381 29 -388', 'none', c.outline, 3));
        head.appendChild(cl);
      }
    }

    head.appendChild(P('M 8 -406 Q 20 -412 32 -402', 'none', c.hair, 2.8));

    if (em === 'shock') head.appendChild(E(28, -350, 4.5, 6, '#7a3540', c.outline, 2));
    else if (em === 'surprised') head.appendChild(E(28, -351, 3, 4, '#7a3540', c.outline, 2));
    else if (em === 'happy') head.appendChild(P('M 22 -354 Q 28 -346 34 -354', 'none', c.outline, 2.6));
    else if (em === 'sad') head.appendChild(P('M 23 -350 Q 28 -356 33 -350', 'none', c.outline, 2.6));
    else head.appendChild(P('M 24 -352 Q 28 -348 32 -352', 'none', c.outline, 2.6));

    if (em === 'sad') head.appendChild(P('M 22 -366 q 3 5 0 8 q -3 -3 0 -8 Z', '#8fd9ff', c.outline, 1.4, 'tear'));

    head.appendChild(P('M -34 -410 C -28 -436 4 -444 30 -430 C 42 -420 44 -402 38 -384 C 34 -398 26 -406 16 -404 C 10 -416 0 -420 -8 -408 C -14 -418 -24 -416 -30 -398 C -36 -400 -38 -404 -34 -410 Z', c.hair, c.outline, 3));
    head.appendChild(P('M -10 -428 Q 8 -436 24 -426', 'none', c.hairHi, 4.4));

    if (act === 'shock') {
      var ex = el('g', { class: 'ch-excl', transform: 'translate(20,-444) scale(1)' });
      ex.appendChild(P('M -2 -12 L 2 -12 L 1.4 4 L -1.4 4 Z', '#ffe066', c.outline, 1.6));
      ex.appendChild(C(0, 9, 2.2, '#ffe066', c.outline, 1.6));
      head.appendChild(ex);
    }

    body.appendChild(head);

    var armF = el('g', { class: 'ch-arm ch-arm-f' });
    if (act === 'cook') {
      armF.appendChild(P('M 4 -290 Q 26 -272 26 -242 L 10 -236 Q 8 -264 -6 -288 Z', c.jacket, c.outline, 3));
      armF.appendChild(E(18, -234, 10, 10, c.skin, c.outline, 2.6));
      armF.appendChild(L(18, -232, 42, -196, '#a3adbd', 3.2));
      armF.appendChild(E(46, -192, 8, 4, '#a3adbd', c.outline, 2));
    } else if (act === 'clean') {
      armF.appendChild(P('M 4 -290 Q 22 -270 22 -242 L 6 -238 Q 4 -262 -6 -288 Z', c.jacket, c.outline, 3));
      armF.appendChild(E(14, -234, 10, 10, c.skin, c.outline, 2.6));
    } else if (act === 'phone') {
      armF.appendChild(P('M 4 -290 Q 30 -304 32 -336 L 14 -340 Q 12 -312 -6 -294 Z', c.jacket, c.outline, 3));
      armF.appendChild(E(22, -348, 10, 10, c.skin, c.outline, 2.6));
      armF.appendChild(R(12, -374, 18, 34, 4.5, '#38bdf8', c.outline, 2.6));
      armF.appendChild(R(15, -368, 12, 18, 2, 'rgba(224,246,255,.9)'));
    } else if (act === 'shock' || act === 'happy') {
      var ang = act === 'shock' ? -140 : -158;
      armF.setAttribute('transform', 'rotate(' + ang + ' 4 -290)');
      armF.appendChild(P('M 4 -290 Q 18 -250 18 -200 L 0 -198 Q 0 -250 -6 -290 Z', c.jacket, c.outline, 3));
      armF.appendChild(E(10, -186, 10, 10, c.skin, c.outline, 2.6));
    } else if (act === 'sad') {
      armF.appendChild(P('M 4 -290 Q 16 -250 14 -200 L -2 -198 Q 0 -250 -6 -290 Z', c.jacket, c.outline, 3));
      armF.appendChild(E(8, -186, 10, 10, c.skin, c.outline, 2.6));
    } else {
      armF.appendChild(P('M 4 -290 Q 20 -250 18 -200 L 0 -198 Q 0 -250 -6 -290 Z', c.jacket, c.outline, 3));
      armF.appendChild(E(10, -186, 10, 10, c.skin, c.outline, 2.6));
      if (act === 'walk') armF.setAttribute('transform', 'rotate(-18 4 -290)');
    }
    body.appendChild(armF);
    return body;
  }

  function buildChar(o) {
    var c = Object.assign({
      outline: '#2a1d24', skin: '#ffe0c9', skinSh: '#f0b48f', blush: 'rgba(244,110,110,.38)',
      hair: '#3a2a20', hairHi: 'rgba(255,255,255,.22)',
      jacket: '#287a7f', jacketDark: '#195257', jacketHi: '#3f989e', top: '#f4ecd6',
      pants: '#2c3646', shoes: '#1c2230', sole: '#e4ebf4',
      hasJacket: true, skirt: null, gender: 'male'
    }, o.colors || {});
    c.hairLen = o.hairLen || 'short';

    var g = el('g', {
      class: 'char view-' + (o.view || 'front') + ' act-' + (o.action || 'idle') + ' emo-' + (o.emotion || 'calm'),
      transform: 'translate(' + o.x + ',' + o.y + ') scale(' + ((o.flip ? -1 : 1) * (o.scale || 1)) + ',' + (o.scale || 1) + ')'
    });
    g.appendChild(E(0, 4, 44, 8, 'rgba(0,0,0,.4)'));
    g.appendChild((o.view === 'side') ? charSide(c, o, o.id) : charFront(c, o, o.id));
    return g;
  }

  /* ---------- СЦЕНА 420x760 ---------- */
  function scene(story, shot, user) {
    var id = nid('sc');
    var svg = el('svg', { xmlns: NS, viewBox: '0 0 420 760', preserveAspectRatio: 'xMidYMid slice' });
    svg.appendChild(defs(id));

    var cam = shot.cam || { z: 1, cx: 210, cy: 380 };
    var world = el('g', {
      transform: 'translate(' + (210 - cam.cx * cam.z) + ' ' + (380 - cam.cy * cam.z) + ') scale(' + cam.z + ')'
    });

    world.appendChild(shot.loc === 'street' ? bgStreet(id)
      : shot.loc === 'room' ? bgRoom(id)
      : shot.loc === 'kitchen' ? bgKitchen(id)
      : bgClassroom(id));

    (shot.chars || []).forEach(function (ch) {
      var isFriend = ch.who === 'friend';
      world.appendChild(buildChar({
        id: id, x: ch.x, y: ch.y, scale: ch.scale || 1.0, flip: ch.flip || false,
        view: ch.view || 'front', action: ch.action || 'idle', emotion: ch.emotion || 'calm',
        colors: isFriend ? friendColors() : heroColors(user),
        hairLen: isFriend ? 'short' : (user.hairLen || 'short'),
        skirt: !isFriend && user.bottomType === 'skirt' && user.gender === 'female' ? (heroColors(user).skirt) : null
      }));
    });

    if (shot.loc === 'classroom') world.appendChild(deskFront());
    if (shot.extra === 'mop') world.appendChild(mopObj());
    if (shot.extra === 'sparkles') world.appendChild(sparkles());

    svg.appendChild(world);
    svg.appendChild(R(0, 0, 420, 760, 0, 'url(#' + id + 'vig)'));
    return svg;
  }

  /* ---------- LIVE SCENE: цельная анимация ---------- */
  function liveScene(story, user) {
    var id = nid('lv');
    var svg = el('svg', { xmlns: NS, viewBox: '0 0 420 760', preserveAspectRatio: 'xMidYMid slice' });
    svg.appendChild(defs(id));

    var world = el('g', { 'class': 'lv-world' });
    var bgLayer = el('g', { 'class': 'lv-bg' });
    var charLayer = el('g', { 'class': 'lv-chars' });
    var fxLayer = el('g', { 'class': 'lv-fx' });
    world.appendChild(bgLayer);
    world.appendChild(charLayer);
    world.appendChild(fxLayer);
    svg.appendChild(world);
    svg.appendChild(R(0, 0, 420, 760, 0, 'url(#' + id + 'vig)'));

    function buildBgFor(loc) {
      if (loc === 'street') return bgStreet(id);
      if (loc === 'room') return bgRoom(id);
      if (loc === 'kitchen') return bgKitchen(id);
      return bgClassroom(id);
    }

    var locs = {};
    story.shots.forEach(function (s) { if (!locs[s.loc]) locs[s.loc] = buildBgFor(s.loc); });
    Object.keys(locs).forEach(function (k) {
      locs[k].style.opacity = '0';
      locs[k].style.transition = 'opacity 0.5s ease';
      bgLayer.appendChild(locs[k]);
    });

    var currentLoc = null;
    var currentCam = { z: 1, cx: 210, cy: 380 };
    var tweenHandle = null;

    function applyCam(z, cx, cy) {
      world.setAttribute('transform',
        'translate(' + (210 - cx * z) + ' ' + (380 - cy * z) + ') scale(' + z + ')');
    }

    function setCamera(cam, animate) {
      if (tweenHandle) cancelAnimationFrame(tweenHandle);
      var from = { z: currentCam.z, cx: currentCam.cx, cy: currentCam.cy };
      var to = { z: cam.z, cx: cam.cx, cy: cam.cy };
      currentCam = to;
      if (!animate) { applyCam(to.z, to.cx, to.cy); return; }
      var start = performance.now(), dur = 800;
      function step(now) {
        var t = Math.min((now - start) / dur, 1);
        var e = t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2;
        applyCam(
          from.z + (to.z - from.z) * e,
          from.cx + (to.cx - from.cx) * e,
          from.cy + (to.cy - from.cy) * e
        );
        if (t < 1) tweenHandle = requestAnimationFrame(step);
      }
      tweenHandle = requestAnimationFrame(step);
    }

    function setBackground(loc) {
      if (currentLoc === loc) return;
      Object.keys(locs).forEach(function (k) {
        locs[k].style.opacity = k === loc ? '1' : '0';
      });
      currentLoc = loc;
    }

    function makeChar(ch) {
      return buildChar({
        id: id, x: ch.x, y: ch.y, scale: ch.scale || 1.0, flip: ch.flip || false,
        view: ch.view || 'front', action: ch.action || 'idle', emotion: ch.emotion || 'calm',
        colors: ch.who === 'friend' ? friendColors() : heroColors(user),
        hairLen: ch.who === 'friend' ? 'short' : (user.hairLen || 'short'),
        skirt: ch.who !== 'friend' && user.bottomType === 'skirt' && user.gender === 'female' ? heroColors(user).skirt : null
      });
    }

    function setChars(chars, animate) {
      if (animate) {
        charLayer.style.transition = 'opacity 0.3s ease';
        charLayer.style.opacity = '0';
        setTimeout(function () {
          charLayer.innerHTML = '';
          (chars || []).forEach(function (ch) { charLayer.appendChild(makeChar(ch)); });
          charLayer.style.opacity = '1';
        }, 300);
      } else {
        charLayer.innerHTML = '';
        (chars || []).forEach(function (ch) { charLayer.appendChild(makeChar(ch)); });
      }
    }

    function setFx(extra) {
      fxLayer.innerHTML = '';
      if (extra === 'mop') fxLayer.appendChild(mopObj());
      if (extra === 'sparkles') fxLayer.appendChild(sparkles());
    }

    function go(shot, animate) {
      if (animate === undefined) animate = true;
      setBackground(shot.loc);
      setCamera(shot.cam || { z: 1, cx: 210, cy: 380 }, animate);
      setChars(shot.chars || [], animate);
      setFx(shot.extra || null);
    }

    var first = story.shots[0];
    if (first) {
      setBackground(first.loc);
      setCamera(first.cam || { z: 1, cx: 210, cy: 380 }, false);
      setChars(first.chars || [], false);
      setFx(first.extra || null);
    }

    return { svg: svg, go: go };
  }

  /* ---------- АВАТАР 120x120 ---------- */
  function avatar(user) {
    var id = nid('av');
    var svg = el('svg', { xmlns: NS, viewBox: '0 0 120 120' });
    svg.appendChild(defs(id));

    var bg = el('linearGradient', { id: id + 'bg', x1: 0, y1: 0, x2: 1, y2: 1 });
    bg.appendChild(el('stop', { offset: '0%', 'stop-color': '#203b50' }));
    bg.appendChild(el('stop', { offset: '100%', 'stop-color': '#0c1520' }));
    svg.querySelector('defs').appendChild(bg);

    svg.appendChild(el('circle', { cx: 60, cy: 60, r: 60, fill: 'url(#' + id + 'bg)' }));
    svg.appendChild(el('circle', { cx: 60, cy: 44, r: 42, fill: 'url(#' + id + 'mg)', opacity: .3 }));

    var hc = heroColors(user);
    var g = el('g', { transform: 'translate(58,113) scale(0.26)' });
    g.appendChild(E(0, 4, 44, 8, 'rgba(0,0,0,.4)'));
    g.appendChild(charFront(Object.assign({}, hc, {
      hairLen: user.hairLen || 'short',
      skirt: (user.gender === 'female' && user.bottomType === 'skirt') ? hc.skirt : null,
      gender: user.gender || 'male',
      hasJacket: true
    }), { action: 'idle', emotion: 'happy' }, id));
    svg.appendChild(g);

    svg.appendChild(el('circle', { cx: 60, cy: 60, r: 58, fill: 'none', stroke: 'rgba(0,0,0,.3)', 'stroke-width': 5 }));
    return svg;
  }

  /* ---------- ПОРТРЕТ 420x520 ---------- */
  function portrait(user) {
    var id = nid('pt');
    var svg = el('svg', { xmlns: NS, viewBox: '0 0 420 520', preserveAspectRatio: 'xMidYMid slice' });
    svg.appendChild(defs(id));

    var bg = el('linearGradient', { id: id + 'bg', x1: 0, y1: 0, x2: 1, y2: 1 });
    bg.appendChild(el('stop', { offset: '0%', 'stop-color': '#1b2f4a' }));
    bg.appendChild(el('stop', { offset: '55%', 'stop-color': '#3a2558' }));
    bg.appendChild(el('stop', { offset: '100%', 'stop-color': '#0f1624' }));
    svg.querySelector('defs').appendChild(bg);

    svg.appendChild(el('rect', { x: 0, y: 0, width: 420, height: 520, fill: 'url(#' + id + 'bg)' }));
    for (var i = 0; i < 12; i++) {
      var a = (i / 12) * Math.PI * 2;
      var x1 = 210 + Math.cos(a) * 40, y1 = 250 + Math.sin(a) * 40;
      var x2 = 210 + Math.cos(a) * 340, y2 = 250 + Math.sin(a) * 340;
      svg.appendChild(L(x1, y1, x2, y2, 'rgba(255,255,255,.05)', 18));
    }
    for (var s = 0; s < 28; s++) {
      var c = C((s * 67) % 420, (s * 41) % 280, s % 6 === 0 ? 1.6 : 1, s % 4 ? '#dfe9ff' : '#ffe9a8');
      c.setAttribute('opacity', '.55');
      c.style.animation = 'twinkle ' + (1.6 + (s % 5) * .4) + 's ease-in-out infinite alternate';
      svg.appendChild(c);
    }
    svg.appendChild(el('circle', { cx: 210, cy: 230, r: 170, fill: 'url(#' + id + 'mg)', opacity: .2 }));

    var hc = heroColors(user);
    var g = el('g', { transform: 'translate(210,548) scale(1.05)' });
    g.appendChild(E(0, 4, 44, 8, 'rgba(0,0,0,.45)'));
    g.appendChild(charFront(Object.assign({}, hc, {
      hairLen: user.hairLen || 'short',
      skirt: (user.gender === 'female' && user.bottomType === 'skirt') ? hc.skirt : null,
      gender: user.gender || 'male',
      hasJacket: true
    }), { action: 'idle', emotion: 'happy' }, id));
    svg.appendChild(g);

    svg.appendChild(R(0, 0, 420, 520, 0, 'url(#' + id + 'vig)'));
    return svg;
  }

  window.HeroSVG = { scene: scene, liveScene: liveScene, avatar: avatar, portrait: portrait };
})();