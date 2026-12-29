/* Trois Lions · Practice pages (2026-12)
   Rebuilds a practice page as four chapters: when clients come, what we do, what remains, how we work.
   The page's own thesis and full statement are kept; everything here is added around them. */
(function () {
  'use strict';
  if (window.tlpReady) return;
  window.tlpReady = true;

  var CALM = !!(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches);

  /* ── shared: how we work (from the Approach section of the home page) ── */
  var WAYS = [
    ['Principal-led', '파트너 직접 수행',
      'Every engagement is conducted directly by a principal with contractual authority. There are no junior analysts. There are no associates.',
      '모든 사안은 계약상 권한을 가진 파트너가 직접 수행합니다. 주니어 애널리스트와 어소시에이트를 두지 않습니다.'],
    ['Field intelligence', '현장의 정보',
      'Our counsel draws on direct presence in conflict zones, sovereign negotiations, and high-consequence environments across four continents and seven theatres.',
      '분쟁 지역, 주권 협상, 결과가 무거운 현장에 직접 있었던 경험에서 자문이 나옵니다. 네 개 대륙, 일곱 개 활동 지역에 걸친 경험입니다.'],
    ['Outcome over output', '산출물보다 결과',
      'We do not measure our work by what is presented. We measure it by what moves.',
      '일의 값은 실제로 움직인 것으로 잽니다.']
  ];

  /* ── pages ── */
  var PAGES = {
    '/strategic-advisory': {
      label: ['Strategic Advisory', '전략 자문'],
      lead: ['The architecture of decisions under conditions where information is partial, stakeholders are misaligned, and the consequences of error compound across jurisdictions and timeframes.',
        '정보가 불완전하고, 이해관계자의 이해가 어긋나며, 오판의 대가가 관할권과 시간축을 넘어 복리로 쌓이는 조건에서 의사결정의 구조를 설계합니다.'],
      when: {
        items: [
          ['Before a commitment that cannot be reversed.', '되돌릴 수 없는 결정을 앞두었을 때'],
          ['On entering a market where political risk and commercial logic cannot be separated.', '정치적 리스크와 상업적 논리를 분리할 수 없는 시장에 들어설 때'],
          ['When a regulatory shift in one jurisdiction alters a transaction in another.', '한 관할권의 규제 변동이 다른 관할권의 거래를 흔들 때'],
          ['When a single appointment to a board reshapes the balance of a venture.', '이사회의 인사 하나가 사업 전체의 균형을 바꿀 때']
        ],
        figure: 'compound',
        compound: {
          range: ['When counsel enters', '자문이 들어오는 시점'],
          axis: ['Consequence of error', '오판의 대가'],
          ends: [['Earlier', '이른 개입'], ['Later', '늦은 개입']],
          stages: [['Before the commitment', '결정 이전'], ['At the commitment', '결정 시점'], ['After second-order effects', '이차 효과 이후'], ['After third-order effects', '삼차 효과 이후']],
          meter: ['What can still be prevented', '아직 막을 수 있는 것'],
          caption: ['The consequences of error compound across jurisdictions and timeframes.', '오판의 대가는 관할권과 시간축을 넘어 복리로 쌓입니다.']
        }
      },
      does: {
        figure: 'topology',
        steps: [
          ['Read what is presented', '제시된 것을 읽습니다', 'The formal structure: the parties, the board, the regulator of record.', '공식 구조입니다. 계약 당사자, 이사회, 소관 규제기관.'],
          ['Map who actually decides', '실제로 결정하는 이를 그립니다', 'The unstated interests of sovereign actors, the institutional memory of regulators, the reputational calculus of principals who never appear in the documents.', '주권 행위자의 비공표 이해, 규제기관의 제도적 기억, 문서에 등장하지 않는 의사결정자의 평판 셈법.'],
          ['Trace what follows', '이후의 파급을 따라갑니다', 'The second- and third-order effects that surface only after commitment.', '실행 이후에야 드러나는 이차·삼차 효과.'],
          ['Design the decision', '결정을 설계합니다', 'The sequence of regulatory engagement, the calibration of local partnerships, governance that survives political transition, and the interlocutors whose endorsement determines access.', '규제 접촉의 순서, 현지 파트너십의 조율, 정치적 전환을 견디는 거버넌스, 진입을 좌우하는 접점 기관.']
        ],
        topology: {
          alt: 'A decision at the centre, its formal structure, the informal networks around it, and the effects that follow.',
          labels: {
            hub: ['Decision', '결정'], B: ['Board', '이사회'], R: ['Regulator', '규제기관'], X: ['Counterparty', '거래 상대방'], L: ['Local partner', '현지 파트너'],
            S: ['Sovereign actor', '주권 행위자'], M: ['Institutional memory', '제도적 기억'], P: ['Principal off the record', '문서 밖의 의사결정자'], J: ['Another jurisdiction', '다른 관할권']
          }
        }
      },
      left: {
        items: [
          ['Decision architecture', '의사결정 구조', 'The formal structure, the informal networks, and the effects that follow, in one frame.', '공식 구조, 비공식 영향력, 이후의 파급을 한 틀에 담습니다.'],
          ['Stakeholder map', '이해관계자 지도', 'Drawn beyond the organisational chart.', '조직도 너머까지 그립니다.'],
          ['Regulatory sequence', '규제 접촉의 순서', 'Whom to engage, and in what order.', '누구를 어떤 순서로 만날지 정합니다.'],
          ['Partnership calibration', '현지 파트너십의 조율', 'Local partners, weighed and balanced.', '현지 파트너의 무게와 균형을 맞춥니다.'],
          ['Governance design', '거버넌스 설계', 'Structures that survive political transition.', '정치적 전환을 견디는 구조를 세웁니다.'],
          ['Institutional interlocutors', '접점 기관', 'The precise institutions whose endorsement determines access.', '진입을 좌우하는 정확한 기관을 짚습니다.']
        ],
        glyphs: ['layers', 'nodes', 'sequence', 'meet', 'frame', 'one']
      }
    }
  };

  var CH = [
    ['I', 'When clients come to us', '찾으시는 때', 'When', '찾으시는 때'],
    ['II', 'What we do', '하는 일', 'What we do', '하는 일'],
    ['III', 'What you are left with', '손에 남는 것', 'What remains', '손에 남는 것'],
    ['IV', 'How we work', '일하는 방식', 'How we work', '일하는 방식']
  ];

  /* ── rendering (plain strings, so the same markup can later be placed in the page itself) ── */
  function bi(en, kr) { return '<p class="tlp-en">' + en + '</p><p class="tlp-kr">' + kr + '</p>'; }
  function head(n) {
    return '<div class="tlp-ch-head tlp-rv"><div class="tlp-label"><b>' + CH[n][0] + '</b></div>' +
      '<h3 class="tlp-h">' + CH[n][1] + '</h3><p class="tlp-hk">' + CH[n][2] + '</p></div>';
  }

  var GLYPH = {
    layers: '<svg class="tlp-gl g1" viewBox="0 0 64 64" aria-hidden="true"><path class="mv u" d="M12 22 32 13 52 22 32 31Z"/><path d="M12 32 32 23 52 32 32 41Z"/><path class="mv d a" d="M12 42 32 33 52 42 32 51Z"/></svg>',
    nodes: '<svg class="tlp-gl g2" viewBox="0 0 64 64" aria-hidden="true"><path d="M32 33 15 19M32 33 48 15M32 33 51 46M32 33 20 50"/><path class="mv a" d="M15 19Q30 4 48 15"/><circle class="f" cx="32" cy="33" r="2.6"/><circle class="f" cx="15" cy="19" r="2"/><circle class="fa" cx="48" cy="15" r="2.2"/><circle class="f" cx="51" cy="46" r="2"/><circle class="f" cx="20" cy="50" r="2"/></svg>',
    sequence: '<svg class="tlp-gl g3" viewBox="0 0 64 64" aria-hidden="true"><path d="M10 32H54M10 27V37M24.67 27V37M39.33 27V37M54 27V37"/><circle class="mv fa" cx="10" cy="32" r="3.2"/></svg>',
    meet: '<svg class="tlp-gl g4" viewBox="0 0 64 64" aria-hidden="true"><circle cx="25" cy="32" r="13"/><circle class="mv a" cx="39" cy="32" r="13"/></svg>',
    frame: '<svg class="tlp-gl g5" viewBox="0 0 64 64" aria-hidden="true" style="overflow:hidden"><path class="mv a" d="M-32 41q8-9 16 0t16 0 16 0 16 0 16 0 16 0 16 0 16 0"/><path d="M19 14H45V50H19ZM19 25H45"/></svg>',
    one: '<svg class="tlp-gl g6" viewBox="0 0 64 64" aria-hidden="true"><circle class="f" cx="16" cy="16" r="1.6"/><circle class="f" cx="32" cy="16" r="1.6"/><circle class="f" cx="16" cy="32" r="1.6"/><circle class="f" cx="32" cy="32" r="1.6"/><circle class="f" cx="48" cy="32" r="1.6"/><circle class="f" cx="16" cy="48" r="1.6"/><circle class="f" cx="32" cy="48" r="1.6"/><circle class="f" cx="48" cy="48" r="1.6"/><circle class="mv a" cx="48" cy="16" r="5"/><circle class="fa" cx="48" cy="16" r="2.6"/></svg>'
  };

  function figCompound(c) {
    return '<figure class="tlp-chart" data-fig="compound">' +
      '<p class="tlp-axis">' + c.axis[0] + '<i>' + c.axis[1] + '</i></p>' +
      '<svg viewBox="0 0 520 250" role="img" aria-label="' + c.caption[0] + '">' +
      '<path class="borne fx"/><path class="gain fx"/>' +
      '<path class="ax" d="M8 236H512"/><path class="tick" d="M8 236v6M118.9 236v6M260 236v6M401.1 236v6M512 236v6"/>' +
      '<path class="curve" pathLength="1"/><path class="gain-line fx"/><path class="mark fx"/><circle class="dot fx" r="4.2"/></svg>' +
      '<input class="tlp-range" type="range" min="0" max="100" step="1" value="94" aria-label="' + c.range[0] + '">' +
      '<p class="tlp-ends"><span>' + c.ends[0][0] + ' · ' + c.ends[0][1] + '</span><span>' + c.ends[1][0] + ' · ' + c.ends[1][1] + '</span></p>' +
      '<div class="tlp-read" aria-live="polite">' +
      '<div><small>' + c.range[0] + '<i>' + c.range[1] + '</i></small><strong data-stage></strong></div>' +
      '<div><small>' + c.meter[0] + '<i>' + c.meter[1] + '</i></small><div class="tlp-meter"><span></span></div></div></div>' +
      '<figcaption class="tlp-cap">' + bi(c.caption[0], c.caption[1]) + '<span class="tlp-note">Illustrative <i>개념도</i></span></figcaption></figure>';
  }

  var TOPO = { C: [260, 262], B: [260, 96], R: [414, 190], X: [398, 366], L: [150, 378], S: [92, 204], M: [468, 112], P: [266, 446], J: [118, 120] };
  function figTopology(t) {
    var p = TOPO, s = '<div class="tlp-topo" data-fig="topology" data-step="1">' +
      '<svg viewBox="0 0 520 520" role="img" aria-label="' + t.alt + '">' +
      '<g class="l3"><circle class="ring" cx="260" cy="262" r="66"/><circle class="ring" cx="260" cy="262" r="130"/><circle class="ring" cx="260" cy="262" r="200"/>' +
      '<circle class="pulse p1" cx="260" cy="262" r="66"/><circle class="pulse p2" cx="260" cy="262" r="130"/><circle class="pulse p3" cx="260" cy="262" r="200"/>' +
      '<circle class="far" cx="118" cy="120" r="4"/></g>';
    ['B', 'R', 'X', 'L'].forEach(function (k) { s += '<path class="ln l1 draw" pathLength="1" d="M260 262L' + p[k][0] + ' ' + p[k][1] + '"/>'; });
    s += '<g class="l2"><path class="inf" d="M92 204Q255 116 414 190"/><path class="inf" d="M92 204Q84 306 150 378"/><path class="inf" d="M266 446Q352 442 398 366"/><path class="inf" d="M266 446Q190 446 150 378"/><path class="inf" d="M468 112L414 190"/>' +
      '<circle class="nd2" cx="92" cy="204" r="4"/><circle class="nd2" cx="468" cy="112" r="4"/><circle class="nd2" cx="266" cy="446" r="4"/></g>' +
      '<g class="l4"><rect class="frame" x="236" y="238" width="48" height="48"/><path class="way" pathLength="1" d="M414 190Q332 404 150 378Q92 318 92 204"/></g>';
    ['B', 'R', 'X', 'L'].forEach(function (k) { s += '<circle class="nd" cx="' + p[k][0] + '" cy="' + p[k][1] + '" r="4"/>'; });
    s += '<circle class="hub" cx="260" cy="262" r="9"/><circle class="hub-dot" cx="260" cy="262" r="2.6"/></svg>';
    var L = [['hub', 260, 294, ''], ['B', 246, 82, ' r'], ['R', 414, 203, ''], ['X', 398, 379, ''], ['L', 150, 391, ''],
      ['S', 92, 217, ' g l2'], ['M', 502, 70, ' r g l2'], ['P', 266, 459, ' g l2'], ['J', 118, 133, ' l3']];
    L.forEach(function (l) {
      s += '<p class="lb' + l[3] + '" style="left:' + (l[1] / 5.2).toFixed(2) + '%;top:' + (l[2] / 5.2).toFixed(2) + '%">' + t.labels[l[0]][0] + '<i>' + t.labels[l[0]][1] + '</i></p>';
    });
    [[1, 436, 156], [2, 126, 346], [3, 66, 172]].forEach(function (n) {
      s += '<p class="lb n l4" style="left:' + (n[1] / 5.2).toFixed(2) + '%;top:' + (n[2] / 5.2).toFixed(2) + '%">' + n[0] + '</p>';
    });
    return s + '</div>';
  }

  function render(d, thesis) {
    var h = '';
    /* hero */
    h += '<section class="tlp-sec tlp-hero"><div class="tlp-in">' +
      '<div class="tlp-label tlp-rv">' + d.label[0] + ' <i>' + d.label[1] + '</i></div>' +
      '<div class="tlp-hero-grid"><div class="tlp-rv"><h2 class="tlp-thesis">' + thesis[0] + '</h2><p class="tlp-thesis-k">' + thesis[1] + '</p></div>' +
      '<div class="tlp-lead tlp-rv">' + bi(d.lead[0], d.lead[1]) + '</div></div>' +
      '<ol class="tlp-toc tlp-rv">' + CH.map(function (c, i) {
        return '<li><a href="#tlp-' + (i + 1) + '"><b>' + c[0] + '</b><span>' + c[3] + '</span><i>' + c[4] + '</i></a></li>';
      }).join('') + '</ol></div></section>';
    /* I */
    h += '<section class="tlp-sec has-rule" id="tlp-1"><div class="tlp-in"><div class="tlp-rule"></div><div class="tlp-ch-grid">' + head(0) +
      '<div class="tlp-ch-fig tlp-rv">' + figCompound(d.when.compound) + '</div>' +
      '<div class="tlp-ch-body tlp-rv"><ol class="tlp-list">' + d.when.items.map(function (i) { return '<li><div>' + bi(i[0], i[1]) + '</div></li>'; }).join('') + '</ol></div>' +
      '</div></div></section>';
    /* II */
    h += '<section class="tlp-sec is-dark" id="tlp-2"><div class="tlp-in"><div class="tlp-ch-grid">' + head(1) +
      '<div class="tlp-ch-fig tlp-rv">' + figTopology(d.does.topology) + '</div>' +
      '<div class="tlp-ch-body tlp-rv"><ol class="tlp-steps">' + d.does.steps.map(function (s, i) {
        return '<li><button type="button" class="tlp-step" data-step="' + (i + 1) + '" aria-pressed="' + (i === 0) + '"><b>0' + (i + 1) + '</b><span><strong>' + s[0] + '<i>' + s[1] + '</i></strong>' +
          '<span class="more"><span><span class="tlp-en" style="display:block">' + s[2] + '</span><span class="tlp-kr" style="display:block">' + s[3] + '</span></span></span></span></button></li>';
      }).join('') + '</ol></div></div></div></section>';
    /* III */
    h += '<section class="tlp-sec" id="tlp-3"><div class="tlp-in"><div class="tlp-ch-grid is-wide">' + head(2) +
      '<div class="tlp-ch-fig tlp-rv"><ul class="tlp-ins">' + d.left.items.map(function (it, i) {
        return '<li><button type="button" class="tlp-in-b" aria-pressed="false"><span class="top">' + GLYPH[d.left.glyphs[i]] + '<b>0' + (i + 1) + '</b></span>' +
          '<span><strong>' + it[0] + '</strong><em>' + it[1] + '</em><span class="tlp-en" style="display:block">' + it[2] + '</span><span class="tlp-kr" style="display:block">' + it[3] + '</span></span></button></li>';
      }).join('') + '</ul></div></div></div></section>';
    /* IV */
    h += '<section class="tlp-sec is-dark" id="tlp-4"><div class="tlp-in"><div class="tlp-ch-grid is-wide">' + head(3) +
      '<div class="tlp-ch-fig tlp-rv"><ul class="tlp-ways">' + WAYS.map(function (w) {
        return '<li><strong>' + w[0] + '</strong><em>' + w[1] + '</em>' + bi(w[2], w[3]) + '</li>';
      }).join('') + '</ul>' +
      '<div class="tlp-enq"><small>Enquiries <i>문의</i></small><a href="mailto:consult@troislions.com">consult@troislions.com</a><span>한국어 · English · Français</span></div></div>' +
      '</div></div></section>';
    /* statement: the page's own text is moved in here */
    h += '<section class="tlp-sec" id="tlp-statement"><div class="tlp-in"><div class="tlp-label tlp-rv">Statement <i>전문</i></div>' +
      '<div class="tlp-st tlp-rv"><div class="tlp-st-en"></div><div class="tlp-st-kr"></div></div></div></section>';
    return h;
  }

  /* ── behaviour ── */
  function onView(el, enter, leave) {
    if (!('IntersectionObserver' in window)) { enter(); return; }
    new IntersectionObserver(function (es) {
      es.forEach(function (e) { if (e.isIntersecting) enter(); else if (leave) leave(); });
    }, { threshold: 0.3 }).observe(el);
  }

  function compound(fig, c) {
    var svg = fig.querySelector('svg'), q = function (s) { return svg.querySelector(s); };
    var range = fig.querySelector('.tlp-range'), stage = fig.querySelector('[data-stage]'), meter = fig.querySelector('.tlp-meter span');
    var X0 = 8, X1 = 512, YB = 236, YT = 18, K = 3, E = Math.exp(K) - 1;
    function f(x) { return (Math.exp(K * x) - 1) / E; }
    function F(x) { return ((Math.exp(K * x) - 1) / K - x) / E; }
    function px(x) { return (X0 + (X1 - X0) * x).toFixed(1); }
    function py(v) { return (YB - (YB - YT) * v).toFixed(1); }
    function pts(a, b) { var s = '', n = 48, i, x; for (i = 0; i <= n; i++) { x = a + (b - a) * i / n; s += (i ? 'L' : 'M') + px(x) + ' ' + py(f(x)); } return s; }
    q('.curve').setAttribute('d', pts(0, 1));
    var last = -1;
    function set(p) {
      p = Math.max(0, Math.min(1, p));
      q('.borne').setAttribute('d', pts(0, p) + 'L' + px(p) + ' ' + YB + 'L' + px(0) + ' ' + YB + 'Z');
      q('.gain').setAttribute('d', pts(p, 1) + 'L' + px(1) + ' ' + YB + 'L' + px(p) + ' ' + YB + 'Z');
      q('.gain-line').setAttribute('d', pts(p, 1));
      q('.mark').setAttribute('d', 'M' + px(p) + ' ' + (YB + 6) + 'V' + py(f(p)));
      q('.dot').setAttribute('cx', px(p)); q('.dot').setAttribute('cy', py(f(p)));
      meter.style.width = (100 * (F(1) - F(p)) / F(1)).toFixed(1) + '%';
      var i = p < 0.22 ? 0 : p < 0.5 ? 1 : p < 0.78 ? 2 : 3;
      if (i !== last) { last = i; stage.innerHTML = c.stages[i][0] + '<i>' + c.stages[i][1] + '</i>'; range.setAttribute('aria-valuetext', c.stages[i][0]); }
    }
    var touched = false, raf = 0;
    function user() { touched = true; if (raf) cancelAnimationFrame(raf); }
    range.addEventListener('input', function () { user(); set(range.value / 100); });
    range.addEventListener('pointerdown', user);
    range.addEventListener('keydown', user);
    set(0.94);
    var shown = false;
    onView(fig, function () {
      if (shown) return; shown = true;
      fig.classList.add('is-in');
      if (CALM) { range.value = 18; set(0.18); return; }
      setTimeout(function () {
        if (touched) return;
        var t0 = 0, A = 0.94, B = 0.18, D = 2600;
        (function step(t) {
          if (touched) return;
          if (!t0) t0 = t;
          var k = Math.min(1, (t - t0) / D), e = k < 0.5 ? 4 * k * k * k : 1 - Math.pow(-2 * k + 2, 3) / 2, p = A + (B - A) * e;
          range.value = Math.round(p * 100); set(p);
          if (k < 1) raf = requestAnimationFrame(step);
        })(performance.now());
      }, 1500);
    });
  }

  function topology(sec) {
    var fig = sec.querySelector('.tlp-topo'), list = sec.querySelector('.tlp-steps'), btns = [].slice.call(sec.querySelectorAll('.tlp-step'));
    var cur = 1, timer = 0, touched = false, visible = false;
    function press(n) { btns.forEach(function (b) { b.setAttribute('aria-pressed', String(+b.getAttribute('data-step') === n)); }); }
    function go(n) { cur = n; fig.setAttribute('data-step', n); press(n); }
    /* 단계가 바뀌어도 구역의 높이가 흔들리지 않게, 가장 긴 상태의 높이를 미리 잡아 둔다 */
    function hold() {
      list.style.minHeight = ''; list.classList.add('is-measuring');
      var max = 0, n;
      for (n = 1; n <= btns.length; n++) { press(n); max = Math.max(max, list.offsetHeight); }
      press(cur); void list.offsetHeight; list.classList.remove('is-measuring');
      list.style.minHeight = max + 'px';
    }
    var rz = 0;
    window.addEventListener('resize', function () { clearTimeout(rz); rz = setTimeout(hold, 200); });
    window.addEventListener('load', hold);
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(hold);
    hold();
    function tick() { clearInterval(timer); if (CALM || touched || !visible) return; timer = setInterval(function () { go(cur % 4 + 1); }, 4600); }
    btns.forEach(function (b) { b.addEventListener('click', function () { touched = true; clearInterval(timer); go(+b.getAttribute('data-step')); }); });
    onView(fig, function () { fig.classList.add('is-in'); visible = true; tick(); }, function () { visible = false; clearInterval(timer); });
  }

  function instruments(sec) {
    var list = sec.querySelector('.tlp-ins'), btns = [].slice.call(list.querySelectorAll('.tlp-in-b'));
    var cur = -1, timer = 0, touched = false, visible = false;
    function go(n) { cur = n; btns.forEach(function (b, i) { b.setAttribute('aria-pressed', String(i === n)); }); }
    function tick() { clearInterval(timer); if (CALM || touched || !visible) return; if (cur < 0) go(0); timer = setInterval(function () { go((cur + 1) % btns.length); }, 3200); }
    btns.forEach(function (b, i) { b.addEventListener('click', function () { touched = true; clearInterval(timer); go(cur === i ? -1 : i); }); });
    onView(list, function () { visible = true; tick(); }, function () { visible = false; clearInterval(timer); });
  }

  function enhance(root, d) {
    var rv = [].slice.call(root.querySelectorAll('.tlp-rv'));
    if ('IntersectionObserver' in window && !CALM) {
      var io = new IntersectionObserver(function (es) { es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add('is-in'); io.unobserve(e.target); } }); }, { threshold: 0.12, rootMargin: '0px 0px -6% 0px' });
      rv.forEach(function (e) { io.observe(e); });
    } else rv.forEach(function (e) { e.classList.add('is-in'); });
    var c = root.querySelector('[data-fig="compound"]'); if (c) compound(c, d.when.compound);
    var t = root.querySelector('#tlp-2'); if (t && t.querySelector('.tlp-topo')) topology(t);
    var i = root.querySelector('#tlp-3'); if (i && i.querySelector('.tlp-ins')) instruments(i);
    [].forEach.call(root.querySelectorAll('.tlp-toc a'), function (a) {
      a.addEventListener('click', function (e) {
        var to = root.querySelector(a.getAttribute('href')); if (!to) return;
        e.preventDefault(); to.scrollIntoView({ behavior: CALM ? 'auto' : 'smooth', block: 'start' });
      });
    });
  }

  function init() {
    var d = PAGES[(window.TLP_PATH || location.pathname).replace(/\/+$/, '')];
    var content = document.querySelector('.tl-content');
    if (!d || !content || content.querySelector('.tlp-root')) return;
    var en = content.querySelector('.tl-en-section'), kr = content.querySelector('.tl-kr-section');
    if (!en || !kr) return;
    var h2e = en.querySelector('h2'), h2k = kr.querySelector('h2');
    if (!h2e || !h2k) return;
    var lines = function (el) { return el.innerHTML.split(/<br\s*\/?>/i).map(function (s) { var t = document.createElement('i'); t.innerHTML = s; return t.textContent.trim(); }).filter(Boolean).map(function (s) { return s.replace(/&/g, '&amp;').replace(/</g, '&lt;'); }).join('<br>'); };
    var root = document.createElement('div');
    root.className = 'tlp-root';
    root.innerHTML = render(d, [lines(h2e), lines(h2k)]);
    content.insertBefore(root, content.firstChild);
    var be = en.querySelector('.tl-body-text'), bk = kr.querySelector('.tl-body-text');
    if (be) root.querySelector('.tlp-st-en').appendChild(be);
    if (bk) root.querySelector('.tlp-st-kr').appendChild(bk);
    [en, kr, content.querySelector('.tl-lang-divider')].forEach(function (e) { if (e) e.style.display = 'none'; });
    enhance(root, d);
    if (/[?&]preview=1(&|$)/.test(location.search)) {
      var tag = document.createElement('div'); tag.className = 'tlp-preview'; tag.textContent = 'Preview'; document.body.appendChild(tag);
    }
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init); else init();
})();
