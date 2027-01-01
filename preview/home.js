/* Trois Lions · Home (2026-12)
   Rebuilds the home page from the text that is already on it: the statement, the six practice areas,
   the three principles and the theatre list are read from the page, so the page's own code blocks stay the source.
   If anything expected is missing, nothing is changed and the original page shows. */
(function () {
  'use strict';
  if (window.TLH_OFF || window.__tlhBuilt) return;
  var D = document, H = D.documentElement;
  var CALM = !!(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches);
  var HOVER = !!(window.matchMedia && window.matchMedia('(hover: hover) and (pointer: fine)').matches);
  var IDS = ['tl-about', 'tl-practice', 'tl-approach', 'tl-theatres'];

  /* ── data that is not on the page: Korean names, coordinates, drawings ── */
  var REGION_KR = { 'East Africa': '동아프리카', 'West & Central Africa': '서·중부 아프리카', 'Middle East': '중동', 'South Asia': '남아시아', 'South & Southeast Asia': '남아시아·동남아시아', 'East Asia': '동아시아', 'Europe': '유럽' };
  /* name on the page → [Korean name (Ministry of Foreign Affairs usage), longitude, latitude of the capital, counted as a country] */
  var PLACE = {
    'Uganda': ['우간다', 32.58, 0.35, 1], 'Ethiopia': ['에티오피아', 38.74, 9.03, 1], 'Kenya': ['케냐', 36.82, -1.29, 1],
    'Nigeria': ['나이지리아', 7.4, 9.08, 1], 'Democratic Republic of Congo': ['콩고민주공화국', 15.31, -4.32, 1], 'Democratic Republic of the Congo': ['콩고민주공화국', 15.31, -4.32, 1],
    'Syria': ['시리아', 36.29, 33.51, 1], 'Türkiye': ['튀르키예', 32.86, 39.93, 1], 'Iraq': ['이라크', 44.37, 33.31, 1],
    'Thailand': ['태국', 100.5, 13.76, 1], 'Nepal': ['네팔', 85.32, 27.72, 1], 'India': ['인도', 77.21, 28.61, 1], 'Pakistan': ['파키스탄', 73.05, 33.68, 1], 'Afghanistan': ['아프가니스탄', 69.21, 34.56, 1],
    'Republic of Korea': ['대한민국', 126.98, 37.57, 1], 'Japan': ['일본', 139.69, 35.68, 1],
    'EU': ['유럽연합', 4.35, 50.85, 0], 'European Union': ['유럽연합', 4.35, 50.85, 0], 'United Kingdom': ['영국', -0.13, 51.51, 1], 'France': ['프랑스', 2.35, 48.86, 1], 'Croatia': ['크로아티아', 15.98, 45.81, 1],
    'Bosnia & Herzegovina': ['보스니아헤르체고비나', 18.41, 43.86, 1], 'Bosnia and Herzegovina': ['보스니아헤르체고비나', 18.41, 43.86, 1], 'Ukraine': ['우크라이나', 30.52, 50.45, 1]
  };
  var HOME = 'Republic of Korea';
  /* the three principles in Korean (draft wording, to be confirmed) */
  /* removed from the first principle on 2026-12-30; dropped when the page is read, in case the page's own block still carries the two sentences */
  var PILLAR_DROP = ' There are no junior analysts. There are no associates.';
  var PILLAR_KR = [
    ['파트너 직접 수행', '모든 업무는 계약 체결 권한을 가진 파트너가 직접 수행합니다.'],
    ['현장 정보', '분쟁 지역, 정부·국가기관과의 협상 등 결과가 중대한 현장에서 직접 활동한 경험에 근거해 자문합니다. 활동 지역은 아래 6개 권역입니다.'],
    ['결과 중심', '업무의 성과는 그 결과 실제로 달라진 것으로 평가합니다.']
  ];
  /* 2027-01-01 · wording revised after the audit of the site's copy. The page's own code blocks are being edited to the same wording;
     while a block still carries the earlier text (left), the revised text (right) stands in for it. Text that already reads as revised passes through untouched.
     Not revised, because they are the owner's own sentences and the English lines paired with them: the About statement, the Approach quotation, the Theatres statement. */
  var LABEL_KR_NEW = { '영역': '업무 분야', '접근': '수행 원칙' };
  var NAME_NEW = { 'Democratic Republic of Congo': 'Democratic Republic of the Congo', 'Bosnia & Herzegovina': 'Bosnia and Herzegovina', 'EU': 'European Union', 'South Asia': 'South & Southeast Asia' };
  var PILLAR_NEW = {
    'Principal-Led': ['Partner-Led', 'Every engagement is conducted in person by a partner with authority to bind the firm.'],
    'Field Intelligence': ['Field Intelligence', 'Our counsel draws on work carried out in person in conflict zones, in negotiations with sovereign counterparties, and in other settings of grave consequence, across the six theatres set out below.'],
    'Outcome Over Output': ['Measured by Outcome', 'Our work is measured by what changes as a result of it.']
  };
  var PILLAR_OLD_P = {   /* the earlier wording of each principle: only this is replaced, so an edited block is never overwritten */
    'Principal-Led': 'Every engagement is conducted directly by a principal with contractual authority.',
    'Field Intelligence': 'Our counsel draws on direct presence in conflict zones, sovereign negotiations, and high-consequence environments across four continents and seven theatres.',
    'Outcome Over Output': 'We do not measure our work by what is presented. We measure it by what moves.'
  };
  var DESC_NEW = {
    'End-to-end capital formation and investment structuring for technology and infrastructure ventures, from institutional engagement to term sheet execution.':
      'Capital formation and investment structuring for technology and infrastructure ventures, from the first institutional approach to the executed term sheet.',
    'Contextual analysis of political risk, regulatory trajectories, and macroeconomic dynamics in frontier markets, grounded in field-level intelligence.':
      'Analysis of political risk, regulatory direction, and macroeconomic conditions in frontier markets, founded on intelligence gathered in the field.',
    /* 04: the same term the Dispute & Negotiation page gave up (work that reads as the practice of law is done by the partner law firms) */
    'Pre-litigation strategy, commercial dispute resolution, and structured negotiation for complex multi-party conflicts with cross-border dimensions.':
      'Dispute strategy and structured negotiation for complex multi-party conflicts with cross-border dimensions.',
    /* 05: "enterprises" outside the institutional terms (small and medium-sized enterprises, micro-enterprises) reads as "companies" */
    'Governance architecture, ESG audit coordination, and compliance design for enterprises seeking institutional credibility in international capital markets.':
      'Governance architecture, ESG audit coordination, and compliance design for companies seeking institutional credibility in international capital markets.'
  };
  /* the six practices in Korean: the page's blocks carry the English description only */
  var DESC_KR = {
    '/strategic-advisory': '규제와 정치 환경이 서로 다른 여러 국가에서 활동하는 의사결정권자를 위해 의사결정 구조를 설계하고 이해관계자를 분석합니다.',
    '/investment-attraction': '기술·인프라 사업의 자본 조달과 투자 구조 설계를 기관투자자 협의부터 텀시트 체결까지 수행합니다.',
    '/political-economy': '프런티어 시장의 정치적 리스크, 규제 방향, 거시경제 여건을 현장 정보에 근거해 분석합니다.',
    '/dispute-negotiation': '국경을 넘는 다자간 분쟁에서 분쟁 대응 전략을 수립하고 협상을 수행합니다.',
    '/esg-governance': '국제 자본시장에 진입하려는 기업의 거버넌스 구조를 설계하고 ESG 감사를 조율합니다.',
    '/cross-border-transactions': '아프리카, 중동, 남아시아·동남아시아의 기술 이전, 합작 투자, 인프라 양허 사업을 자문합니다.'
  };
  var PARA_NEW = {
    'Trois Lions is a strategic consultancy headquartered in Seoul. Our practice spans political economy, cross-border transactions, investment structuring, and the resolution of complex disputes. We advise principals, sovereign entities, and enterprises at inflection points where the cost of poor counsel is irrecoverable.':
      'Trois Lions is a strategic consultancy headquartered in Seoul. Our practice spans political economy, cross-border transactions, investment structuring, and the resolution of complex disputes. We advise principals, sovereign entities, and companies at inflection points where the cost of poor counsel is irrecoverable.',
    'That practice is founded upon first-hand experience of conflict-affected theatres, emerging economies, and multilateral environments. We do not produce mere reports. We create outcomes.':
      'That practice is founded upon first-hand experience of conflict-affected theatres, emerging economies, and multilateral fora. We do not produce mere reports. We create outcomes.',
    '트로아리옹은 서울에 본사를 둔 전략 자문사입니다. 업무 영역은 정치경제, 국경 간 거래, 투자 구조 설계, 복합 분쟁 해결에 걸쳐 있습니다. 부실한 자문이 초래하는 손실을 회복할 수 없는 전환점에서 의사결정권자, 정부·국가기관, 기업에 자문을 제공합니다.':
      '트로아리옹은 서울에 본사를 둔 전략 자문사입니다. 업무 분야는 정치경제, 국경 간 거래, 투자 구조 설계, 복합 분쟁 해결에 걸쳐 있습니다. 자문의 실패가 회복할 수 없는 손실로 이어지는 전환점에서 의사결정권자, 정부·국가기관, 기업을 자문합니다.'
  };
  function revised(table, s) { return Object.prototype.hasOwnProperty.call(table, s) ? table[s] : s; }
  /* About copy confirmed on 2026-12-30. It stands in for the page's own About text while the page still carries the
     text it replaces (`was`, compared after whitespace is collapsed). Once the page's code block is edited, the page's text shows;
     a heading that reads the same as the confirmed one keeps the confirmed line breaks. */
  var ABOUT_NEW = {
    was: {
      h: 'We do not explain what we do. Those who require us already know.',
      p: 'Trois Lions is a strategic consultancy headquartered in Seoul, operating across political economy, cross-border transactions, investment structuring, and complex dispute resolution. The firm serves principals, sovereign entities, and enterprises at inflection points where the cost of poor counsel is irreversible. Our practice is built on direct experience across conflict-affected theatres, emerging economies, and multilateral environments. We do not produce reports. We produce outcomes.'
    },
    /* \u00a0 keeps a phrase on one line, so a narrow column breaks only between phrases:
       "There are / irreversible decisions." · "It is for these / that we are retained." · "번복할 수 없는 / 결정이 있습니다." · "트로아리옹을 / 선임하는 이유입니다." */
    en: ['There are irreversible\u00a0decisions.', 'It is for these that\u00a0we\u00a0are\u00a0retained.'],
    kr: ['번복할\u00a0수\u00a0없는 결정이\u00a0있습니다.', '트로아리옹을 선임하는\u00a0이유입니다.'],
    pen: [
      'Trois Lions is a strategic consultancy headquartered in Seoul. Our practice spans political economy, cross-border transactions, investment structuring, and the resolution of complex disputes. We advise principals, sovereign entities, and companies at inflection points where the cost of poor counsel is irrecoverable.',
      'That practice is founded upon first-hand experience of conflict-affected theatres, emerging economies, and multilateral fora. We do not produce mere reports. We create outcomes.'
    ],
    pkr: [
      '트로아리옹은 서울에 본사를 둔 전략 자문사입니다. 업무 분야는 정치경제, 국경 간 거래, 투자 구조 설계, 복합 분쟁 해결에 걸쳐 있습니다. 자문의 실패가 회복할 수 없는 손실로 이어지는 전환점에서 의사결정권자, 정부·국가기관, 기업을 자문합니다.',
      '이러한 업무는 분쟁 지역, 신흥국, 다자 무대에서 직접 축적한 경험에 바탕을 두고 있습니다. 우리는 한낱 보고서를 생산하지 않습니다. 성과를 창출합니다.'
    ]
  };
  /* forms of engagement (structure agreed on 2026-12-30). The page's own code blocks hold no such block, so the text lives here. */
  var PRE = /[?&]preview=1(&|$)/.test(location.search);
  var ENGAGE = {
    url: '/engagement', preview: '/engagement?preview=1',   /* 2027-01-01: 이 사이트 안의 주소 (전에는 별도 호스팅의 주소) */
    en: ['One standard governs all\u00a0our\u00a0work.', 'Engagement takes three\u00a0forms.'],
    kr: ['기준은\u00a0하나이며,', '수임 형태는\u00a0셋입니다.'],
    forms: [
      ['I', 'Mandate', '건별 수임', 'Companies and institutions', '기업·기관', 'A defined matter is entrusted to the firm and carried to its conclusion, with all six practices at its disposal.', '특정 사안을 수임하여 6개 업무 분야의 역량을 모두 활용해 종결 시까지 수행합니다.', 'mandate'],
      ['II', 'Retainer', '정기 자문', 'Small and medium-sized enterprises and micro-enterprises', '중소기업·소상공인', 'Continuing advice on a monthly retainer, with a partner\u2019s hours reserved in advance.', '월 구독 방식의 정기 자문이며, 파트너의 자문 시간을 매월 사전에 확보합니다.', 'retainer'],
      ['III', 'Private Counsel', '개인 자문', 'Individuals', '개인', 'Advice for the private client on a monthly retainer, extending, where required, to agency on the client\u2019s behalf.', '개인 고객을 위한 월 구독 자문이며, 필요한 경우 에이전시 계약으로 확대합니다.', 'private']
    ]
  };
  /* land mask: Natural Earth (public domain), sampled on a 2-degree grid */
  var LAND = { step: 2, lon0: -20, lat1: 62, cols: 85, rows: '0007e7fffffffffffffff8,0007e3ffffffffffffff80,0180c7fffffffffffffe00,03828ffffffffffffffc00,06c7ffffffffffffffff40,00dfffffffffffffffff40,007fffffffffffffffff40,007fffffeffffffffffe00,007f7f87cffffffffffc00,03f19f03cffffffffff840,03e24f7fe7ffffffffe080,07c00dffc7fffffff84080,018600ffe7fffffffe6100,01fe000ffffffffffc4f00,03ff000ffffffffffc1000,07ffeffffffffffffe0000,07ffffffdffffffffe0000,1fffffefe7fffffffc0000,1fffffe7f01ffffff80000,3ffffff7ff0ffffff00000,3ffffffbfe07f8ff000000,3ffffff9fe03f07e800000,3ffffffdf801e07f020000,3ffffffde001c01f020000,3fffffff8001c01f800000,3fffffff3000c003000000,1fffffffe0008010008000,0fffffffe0002008008000,0607ffffc000002c180000,0001ffff80000014380000,0001ffff00000018f80000,0001fffe0000000c7a0800,0001fffc00000006320380,0000fffc000000020001e0,0000fffc00000001c001f0,00007ffc00000000000090,00007ffc00000000000000,0000fffc20000000001c40,0000fffc20000000007c60,0000fff8e000000001ffe0,0000fff0e000000001ffe0,00007ff0c00000000ffff8,00007ff0c00000001ffff8,00007fe0800000001ffff8,00003fc0000000001ffff8,00003fc0000000001ffff8,00001f80000000000ffff8,00001f00000000000f07f8,00000000000000000801f8,00000000000000000000f8'.split(',') };
  var U = 8 / LAND.step;                         /* map units per degree: one dot every 8 units */
  var MW = LAND.cols * 8, MH = LAND.rows.length * 8;

  /* ── small helpers ── */
  function esc(s) { return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;'); }
  function nb(s) { return esc(s).replace(/ /g, '\u00a0'); }      /* a name stays on one line; lists break at the separators */
  function txt(el) { return el ? el.textContent.replace(/\s+/g, ' ').trim() : ''; }
  function all(sel, root) { return [].slice.call((root || D).querySelectorAll(sel)); }
  /* text of an element as lines: <br> and block-level children are line boundaries; `skip` leaves a child out */
  function lines(el, skip) {
    var out = [''];
    function brk() { if (out[out.length - 1].trim()) out.push(''); }
    (function walk(n) {
      for (var c = n.firstChild; c; c = c.nextSibling) {
        if (c.nodeType === 3) { out[out.length - 1] += c.nodeValue.replace(/\s+/g, ' '); continue; }
        if (c.nodeType !== 1 || c === skip) continue;
        if (c.tagName === 'BR') { brk(); continue; }
        var disp = getComputedStyle(c).display;
        if (disp === 'none') continue;
        var blk = !/^(inline|contents|ruby)/.test(disp);
        if (blk) brk();
        walk(c);
        if (blk) brk();
      }
    })(el);
    return out.map(function (s) { return s.replace(/\s+/g, ' ').trim(); }).filter(Boolean).map(esc);
  }
  function onView(el, enter, leave, th) {
    if (!('IntersectionObserver' in window)) { enter(); return; }
    new IntersectionObserver(function (es) {
      es.forEach(function (e) { if (e.isIntersecting) enter(); else if (leave) leave(); });
    }, { threshold: th == null ? 0.3 : th }).observe(el);
  }
  function stack(ls) { return ls.map(function (l) { return '<span class="tlh-l">' + l + '</span>'; }).join(' '); }   /* one block per line of a statement */
  function label(en, kr) { return '<p class="tlh-label tlh-rv">' + esc(en) + (kr ? ' <s>·</s> <i>' + esc(kr) + '</i>' : '') + '</p>'; }
  function splitLabel(el, en, kr) { var t = txt(el), i = t.indexOf('·'), r = i < 0 ? [t || en, kr] : [t.slice(0, i).trim() || en, t.slice(i + 1).trim() || kr]; r[1] = revised(LABEL_KR_NEW, r[1]); return r; }
  var P = function (d, cls, delay) { return '<path' + (cls ? ' class="' + cls + '"' : '') + (/\bdr\b/.test(cls || '') ? ' pathLength="1"' : '') + (delay ? ' style="--d:' + delay + 's"' : '') + ' d="' + d + '"/>'; };
  var C = function (x, y, r, cls, delay) { return '<circle' + (cls ? ' class="' + cls + '"' : '') + (delay ? ' style="--d:' + delay + 's"' : '') + ' cx="' + x + '" cy="' + y + '" r="' + r + '"/>'; };
  function ell(cx, cy, rx, ry) { return 'M' + (cx - rx) + ' ' + cy + 'a' + rx + ' ' + ry + ' 0 1 0 ' + (2 * rx) + ' 0a' + rx + ' ' + ry + ' 0 1 0 ' + (-2 * rx) + ' 0'; }

  /* ── drawings ── */
  /* who the firm serves, and when: three kinds of client arrive at one point; from there the paths part */
  function figTurn(who) {
    var s = '<span class="tlh-lb n">Inflection point<i>전환점</i></span><div class="tlh-who">';
    who.forEach(function (w, i) { s += '<span class="tlh-lb c" data-i="' + i + '" role="button" tabindex="0">' + w[0] + '<i>' + w[1] + '</i></span>'; });
    s += '</div><svg viewBox="0 0 300 240" aria-hidden="true">' + P('M156 110V2', 'fd q', 1.5);
    s += P('M4 40H36C92 40 98 120 148 120', 'in dr', 0.1) + P('M4 120H148', 'in dr', 0.25) + P('M4 200H36C92 200 98 120 148 120', 'in dr', 0.4);
    s += P('M164 120C212 120 228 78 292 78', 'out dr', 1.3) + P('M164 120C212 120 228 162 284 176', 'fd d q', 1.9);
    s += C(156, 120, 8, 'ring fd', 1.2) + C(156, 120, 8, 'fd', 1.2) + C(156, 120, 3, 'fa fd', 1.2) + C(292, 78, 2.6, 'f fd', 2.6);
    s += C(4, 40, 2.2, 'f fd', 0.1) + C(4, 120, 2.2, 'f fd', 0.25) + C(4, 200, 2.2, 'f fd', 0.4) + '<circle class="run" r="3.4"/></svg>';
    return s;
  }
  /* one drawing for each practice area, keyed by the page it links to */
  var PFIG = {
    'strategic-advisory': function () {
      return P('M24 110H96', 'dr') + P('M96 110C140 110 140 54 184 54', 'dr q', 0.25) + P('M96 110C140 110 140 166 184 166', 'dr q', 0.25) +
        P('M184 54C232 54 232 26 280 26', 'dr q', 0.55) + P('M184 54C232 54 232 82 280 82', 'dr q', 0.55) + P('M184 166C232 166 232 138 280 138', 'dr q', 0.55) + P('M184 166C232 166 232 194 280 194', 'dr q', 0.55) +
        P('M24 110H96C140 110 140 54 184 54C232 54 232 82 280 82H330', 'dr a', 0.95) +
        C(24, 110, 2.8, 'f') + C(96, 110, 2, 'f fd', 0.3) + C(184, 54, 2, 'f fd', 0.6) + C(184, 166, 2, 'f fd q', 0.6) +
        C(280, 26, 3, 'fd q', 1) + C(280, 138, 3, 'fd q', 1) + C(280, 194, 3, 'fd q', 1) + C(334, 82, 3.6, 'fa fd', 2.2);
    },
    'investment-attraction': function () {
      return P('M16 30C96 30 126 86 214 86H306', 'dr q', 0) + P('M16 70C96 70 136 98 214 98H306', 'dr', 0.12) + P('M16 110H306', 'dr', 0.24) + P('M16 150C96 150 136 122 214 122H306', 'dr', 0.36) + P('M16 190C96 190 126 134 214 134H306', 'dr q', 0.48) +
        P('M214 64H306V156H214Z', 'dr a', 0.9) + P('M306 110H346', 'dr a', 1.9) + P('M339 104L346 110L339 116', 'fd a', 2.5) +
        C(16, 30, 2, 'f q') + C(16, 70, 2, 'f') + C(16, 110, 2, 'f') + C(16, 150, 2, 'f') + C(16, 190, 2, 'f q');
    },
    'political-economy': function () {
      return '<g transform="rotate(-9 176 112)">' + P(ell(176, 112, 150, 84), 'dr q', 0) + P(ell(170, 110, 110, 59), 'dr', 0.25) + P(ell(164, 108, 72, 37), 'dr', 0.5) + P(ell(158, 106, 34, 16), 'dr', 0.75) +
        C(254.3, 72.1, 7, 'fd a', 1.6) + C(254.3, 72.1, 3, 'fa fd', 1.6) + '</g>' + P('M252 58L296 30H342', 'dr a', 1.8) + P('M158 106L247 68', 'fd d q', 1.4);
    },
    'dispute-negotiation': function () {
      return P('M46 110Q180 4 314 110', 'dr q', 0) + P('M46 110Q180 216 314 110', 'dr q', 0) + P('M46 110Q180 46 314 110', 'dr', 0.3) + P('M46 110Q180 174 314 110', 'dr', 0.3) +
        P('M46 110Q180 84 314 110', 'dr', 0.6) + P('M46 110Q180 136 314 110', 'dr', 0.6) + P('M46 110H314', 'dr a', 1.2) +
        C(40, 110, 5, '') + C(320, 110, 5, '') + C(180, 110, 3.4, 'fa fd', 2.3);
    },
    'esg-governance': function () {
      return P('M36 192H324', 'dr', 0) + P('M54 183H306', 'dr q', 0.15) + P('M86 183V96', 'dr', 0.4) + P('M148 183V96', 'dr', 0.55) + P('M212 183V96', 'dr', 0.7) + P('M274 183V96', 'dr', 0.85) +
        P('M62 96H298', 'dr a', 1.3) + P('M72 86H288', 'dr q', 1.7) + P('M72 86L180 36L288 86', 'dr', 1.9) + C(180, 36, 2.6, 'fa fd', 3);
    },
    'cross-border-transactions': function () {
      return P('M180 18V202', 'fd d', 0.1) + P('M88 150C140 196 236 176 272 84', 'dr q', 0.5) + P('M88 147C130 60 220 40 271 75', 'dr a', 0.9) + P('M262 74L272 76L268 66', 'fd a', 2.2) +
        C(84, 150, 5, '') + C(84, 150, 2, 'f') + C(276, 78, 5, '') + C(180, 64.6, 3.4, 'fa fd', 1.7) + C(180, 180.5, 2.4, 'f fd q', 1.3);
    }
  };
  function practiceFig(href) {
    var key = String(href || '').replace(/^.*\/\/[^/]+/, '').replace(/^\/+|\/+$/g, '');
    var f = PFIG[key] || PFIG['strategic-advisory'];
    return '<svg viewBox="0 0 360 220" aria-hidden="true">' + f() + '</svg>';
  }
  /* the three principles */
  var PRFIG = [
    function () {
      return '<svg class="p1" viewBox="0 0 230 100" aria-hidden="true">' + P('M29 58C58 22 78 18 100 18H130C152 18 172 22 201 58', 'd q') + C(88, 19.4, 3, 'q') + C(142, 19.4, 3, 'q') + P('M108 26L122 10', '') +
        C(24, 62, 5, '') + C(206, 62, 5, '') + P('M30 62H200', 'a') + C(196, 62, 3.2, 'fa mv') + '</svg>';
    },
    function () {
      return '<svg class="p2" viewBox="0 0 230 100" aria-hidden="true">' + P('M14 86H216', '') + C(56, 86, 3, 'f') + P('M56 62A24 24 0 0 1 80 86', 'w w1') + P('M56 40A46 46 0 0 1 102 86', 'w w2') + P('M56 18A68 68 0 0 1 124 86', 'w w3 a') +
        P('M106 36L182 26', 'd q') + C(190, 25, 5, '') + C(190, 25, 2.2, 'fa') + '</svg>';
    },
    function () {
      return '<svg class="p3" viewBox="0 0 230 100" aria-hidden="true">' + P('M14 34H42V74H14Z', 'q') + P('M22 28H50V68H22Z', 'q') + P('M30 22H58V62H30Z', '') +
        P('M96 58H216', '') + P('M96 52V64M216 52V64', '') + C(118, 58, 4, 'q') + C(206, 58, 4.2, 'fa mv') + '</svg>';
    }
  ];

  /* ── read the page ── */
  function read() {
    var a = D.getElementById('tl-about'), p = D.getElementById('tl-practice'), ap = D.getElementById('tl-approach'), th = D.getElementById('tl-theatres');
    if (!a || !p || !ap || !th) return null;
    var d = { el: [a, p, ap, th] };
    var h = a.querySelector('h2'), hk = h && h.querySelector('.kr');
    if (!h) return null;
    d.about = { label: splitLabel(a.querySelector('.tl-label'), 'About', '소개'), en: lines(h, hk), kr: hk ? lines(hk) : [],
      pen: all('.tl-about-text p', a).filter(function (x) { return !/\bkr-text\b/.test(x.className); }).map(txt).filter(Boolean),
      pkr: all('.tl-about-text p.kr-text', a).map(txt).filter(Boolean) };
    /* the heading: the page's block holds either the text that was replaced or, once the block itself has been edited, the confirmed text.
       Either way the confirmed lines are used, because their non-breaking spaces keep each phrase on one line (reading the page collapses them). */
    var flat = function (a) { return a.join(' ').replace(/\s+/g, ' ').trim(); };
    if (flat(d.about.en) === ABOUT_NEW.was.h) { d.about.en = ABOUT_NEW.en.map(esc); d.about.kr = ABOUT_NEW.kr.map(esc); }
    else {
      if (flat(d.about.en) === flat(ABOUT_NEW.en)) d.about.en = ABOUT_NEW.en.map(esc);
      if (flat(d.about.kr) === flat(ABOUT_NEW.kr)) d.about.kr = ABOUT_NEW.kr.map(esc);
    }
    if (d.about.pen.join(' ') === ABOUT_NEW.was.p) { d.about.pen = ABOUT_NEW.pen.slice(); d.about.pkr = ABOUT_NEW.pkr.slice(); }
    d.about.pen = d.about.pen.map(function (t) { return revised(PARA_NEW, t); }); d.about.pkr = d.about.pkr.map(function (t) { return revised(PARA_NEW, t); });
    d.practice ={ label: splitLabel(p.querySelector('.tl-label'), 'Practice', '업무 분야'), items: all('a.tl-practice-item', p).map(function (x) {
      var href = x.getAttribute('href') || '#', pk = x.querySelector('p.kr-desc');
      return { href: href, n: txt(x.querySelector('.tl-practice-num')), en: txt(x.querySelector('h3')), kr: txt(x.querySelector('.kr-title')), p: revised(DESC_NEW, txt(x.querySelector('p'))), pk: pk ? txt(pk) : (DESC_KR[href.replace(/^https?:\/\/[^\/]+/, '').replace(/[?#].*$/, '').replace(/\/$/, '')] || '') };
    }).filter(function (x) { return x.en; }) };
    var q = ap.querySelector('.tl-approach-quote'), qk = q && q.querySelector('.kr-quote');
    d.approach = { label: splitLabel(ap.querySelector('.tl-label'), 'Approach', '수행 원칙'), en: q ? lines(q, qk) : [], kr: qk ? lines(qk) : [],
      pillars: all('.tl-pillar', ap).map(function (x) {
        var r = { n: txt(x.querySelector('.tl-pillar-num')), t: txt(x.querySelector('h4')), p: txt(x.querySelector('p')).replace(PILLAR_DROP, '') }, nw = PILLAR_NEW[r.t];
        if (nw && r.p === PILLAR_OLD_P[r.t]) { r.t = nw[0]; r.p = nw[1]; }
        return r;
      }).filter(function (x) { return x.t; }) };
    var th2 = th.querySelector('h2'), th2k = th2 && th2.querySelector('.kr'), regions = [];
    all('.tl-theatre-item', th).forEach(function (x) {
      var name = txt(x.querySelector('.tl-theatre-name')), list = txt(x.querySelector('.tl-theatre-detail')).split('·').map(function (s) { return s.trim(); }).filter(Boolean);
      if (!list.length) return;
      list = list.map(function (c) { return revised(NAME_NEW, c); });
      if (!name && regions.length) { regions[regions.length - 1].list = regions[regions.length - 1].list.concat(list); return; }   /* a row without a name continues the region above it */
      regions.push({ name: revised(NAME_NEW, name), list: list });
    });
    d.theatres = { label: splitLabel(th.querySelector('.tl-label'), 'Theatres', '활동 지역'), en: th2 ? lines(th2, th2k) : [], kr: th2k ? lines(th2k) : [], regions: regions };
    var langs = '';
    all('.tl-contact-block').forEach(function (b) { if (/^languages$/i.test(txt(b.querySelector('label')))) langs = txt(b.querySelector('p')); });
    d.langs = langs ? langs.split('·').map(function (s) { return s.trim(); }).filter(Boolean).length : 0;
    if (d.practice.items.length < 2 || !d.about.en.length || !regions.length) return null;
    return d;
  }

  /* ── build the sections ── */
  function secAbout(d) {
    var a = d.about, countries = 0;
    d.theatres.regions.forEach(function (r) { r.list.forEach(function (c) { if (!PLACE[c] || PLACE[c][3]) countries++; }); });
    var who = [['Principals', '의사결정권자'], ['Sovereign entities', '정부·국가기관'], ['Companies', '기업']];
    var facts = [['Seoul', 'Headquarters', '본사', 'contact', 0], [d.practice.items.length, 'Practice areas', '업무 분야', 'tl-practice', 1], [countries, 'Countries', '활동 국가', 'tl-theatres', 1]];
    if (d.langs) facts.push([d.langs, 'Languages', '사용 언어', 'contact', 1]);
    var s = '<section class="tlh-sec tlh-about" id="tl-about"><div class="tlh-in">' + label(a.label[0], a.label[1]);
    s += '<div class="tlh-lead"><div class="tlh-rv"><h2 class="tlh-h">' + stack(a.en) + '</h2>' + (a.kr.length ? '<p class="tlh-hk">' + stack(a.kr) + '</p>' : '') + '</div>';
    s += '<figure class="tlh-fig tlh-turn tlh-rv" aria-label="Principals, sovereign entities, and companies at an inflection point · 전환점에 선 의사결정권자, 정부·국가기관, 기업">' + figTurn(who) + '</figure></div>';
    s += '<div class="tlh-facts tlh-rv">' + facts.map(function (f) {
      return '<a class="tlh-fact" href="#' + (f[3] === 'contact' ? 'footer-sections' : f[3]) + '" data-go="' + f[3] + '"><b' + (f[4] ? ' data-n="' + f[0] + '"' : '') + '>' + esc(f[0]) + '</b><span>' + f[1] + '</span><i>' + f[2] + '</i></a>';
    }).join('') + '</div>';
    if (a.pen.length || a.pkr.length) {
      s += '<div class="tlh-body tlh-rv"><div>' + a.pen.map(function (t) { return '<p class="tlh-en">' + esc(t) + '</p>'; }).join('') + '</div><div>' + a.pkr.map(function (t) { return '<p class="tlh-kr">' + esc(t) + '</p>'; }).join('') + '</div></div>';
    }
    return s + '</div></section>';
  }
  function stage(it) {
    return '<div class="tlh-fig tlh-px-fig">' + practiceFig(it.href) + '</div>' + (it.p ? '<p class="tlh-px-desc">' + esc(it.p) + '</p>' : '') + (it.pk ? '<p class="tlh-px-desc tlh-px-desc-kr">' + esc(it.pk) + '</p>' : '') +
      '<a class="tlh-more" href="' + esc(it.href) + '">View practice<i>자세히 보기</i><svg viewBox="0 0 30 9" aria-hidden="true"><path d="M0 4.5H29M24.5 .5L29 4.5L24.5 8.5"/></svg></a>';
  }
  function secPractice(d) {
    var p = d.practice, s = '<section class="tlh-sec is-dark tlh-practice" id="tl-practice"><div class="tlh-in">' + label(p.label[0], p.label[1]) + '<div class="tlh-px tlh-rv"><div class="tlh-px-list" role="tablist" aria-orientation="vertical">';
    p.items.forEach(function (it, i) {
      s += '<button type="button" class="tlh-px-row' + (i ? '' : ' is-on') + '" role="tab" id="tlh-px-t' + i + '" aria-controls="tlh-px-panel" aria-selected="' + (i ? 'false' : 'true') + '" tabindex="' + (i ? -1 : 0) + '" data-i="' + i + '"><b>' + esc(it.n || ('0' + (i + 1))) + '</b><span>' + esc(it.en) + '</span><i>' + esc(it.kr) + '</i></button>';
    });
    return s + '</div><div class="tlh-px-stage" id="tlh-px-panel" role="tabpanel" aria-labelledby="tlh-px-t0">' + stage(p.items[0]) + '</div></div></div></section>';
  }
  function secEngage() {
    var e = ENGAGE, href = PRE ? e.preview : e.url;
    var s = '<section class="tlh-sec is-dark tlh-engage" id="tl-engagement"><div class="tlh-in"><div class="tlh-eg-rule"></div>' + label('Engagement', '수임 형태');
    s += '<div class="tlh-rv"><h2 class="tlh-h">' + stack(e.en.map(esc)) + '</h2><p class="tlh-hk">' + stack(e.kr.map(esc)) + '</p></div>';
    s += '<div class="tlh-eg-grid tlh-rv">' + e.forms.map(function (f) {
      return '<a class="tlh-eg" href="' + href + '#' + f[7] + '"><span class="tlh-eg-n">' + f[0] + '</span><h3>' + f[1] + '<i>' + f[2] + '</i></h3><p class="tlh-eg-for">' + f[3] + '<i>' + f[4] + '</i></p><p class="tlh-en">' + esc(f[5]) + '</p><p class="tlh-kr">' + esc(f[6]) + '</p></a>';
    }).join('') + '</div>';
    s += '<a class="tlh-more tlh-eg-more tlh-rv" href="' + href + '">Forms of engagement and fees<span><i>수임 형태 및 자문료</i><svg viewBox="0 0 30 9" aria-hidden="true"><path d="M0 4.5H29M24.5 .5L29 4.5L24.5 8.5"/></svg></span></a>';
    return s + '</div></section>';
  }
  function secApproach(d) {
    var a = d.approach, s = '<section class="tlh-sec tlh-approach" id="tl-approach"><div class="tlh-in">' + label(a.label[0], a.label[1]);
    if (a.en.length) s += '<blockquote class="tlh-quote tlh-rv"><p class="tlh-q">' + a.en.join(' ') + '</p>' + (a.kr.length ? '<p class="tlh-qk">' + a.kr.join('<br>') + '</p>' : '') + '</blockquote>';
    if (a.pillars.length) {
      s += '<div class="tlh-tri tlh-rv">' + a.pillars.map(function (x, i) {
        var k = a.pillars.length === PILLAR_KR.length ? PILLAR_KR[i] : null, fig = PRFIG[i % PRFIG.length]();
        return '<article class="tlh-pr" tabindex="0"><div class="tlh-fig tlh-pr-fig">' + fig + '</div><b class="tlh-pr-n">' + esc(x.n) + '</b><h3>' + esc(x.t) + (k ? '<i>' + k[0] + '</i>' : '') + '</h3><p class="tlh-en">' + esc(x.p) + '</p>' + (k ? '<p class="tlh-kr">' + k[1] + '</p>' : '') + '</article>';
      }).join('') + '</div>';
    }
    return s + '</div></section>';
  }
  function mx(lon) { return (lon - LAND.lon0) * U; }
  function my(lat) { return (LAND.lat1 - lat) * U; }
  function secTheatres(d) {
    var t = d.theatres, dots = '', nodes = '', arcs = '', hits = '', hx = mx(PLACE[HOME][1]), hy = my(PLACE[HOME][2]);
    LAND.rows.forEach(function (row, j) {
      for (var i = 0; i < LAND.cols; i++) if ((parseInt(row.charAt(i >> 2), 16) >> (3 - (i & 3))) & 1) dots += 'M' + (i * 8 + 4) + ' ' + (j * 8 + 4) + 'h0';
    });
    t.regions.forEach(function (r, k) {
      r.list.forEach(function (c) {
        var pl = PLACE[c]; if (!pl) return;
        var x = +mx(pl[1]).toFixed(1), y = +my(pl[2]).toFixed(1);
        if (c === HOME) return;
        var dx = x - hx, dy = y - hy, len = Math.sqrt(dx * dx + dy * dy) || 1, nx = dy / len, ny = -dx / len;
        if (ny > 0) { nx = -nx; ny = -ny; }
        var lift = Math.min(70, len * 0.2);
        arcs += '<path class="arc" pathLength="1" data-k="' + k + '" d="M' + hx.toFixed(1) + ' ' + hy.toFixed(1) + 'Q' + ((x + hx) / 2 + nx * lift).toFixed(1) + ' ' + ((y + hy) / 2 + ny * lift).toFixed(1) + ' ' + x + ' ' + y + '"/>';
        nodes += '<circle class="nd" data-k="' + k + '" cx="' + x + '" cy="' + y + '" r="3.6"/>';
        hits += '<circle class="hit" data-k="' + k + '" data-en="' + esc(c) + '" data-kr="' + esc(pl[0]) + '" cx="' + x + '" cy="' + y + '" r="11"/>';
      });
    });
    var hk = -1; t.regions.forEach(function (r, k) { if (r.list.indexOf(HOME) >= 0) hk = k; });
    var s = '<section class="tlh-sec has-rule tlh-theatres" id="tl-theatres"><div class="tlh-in"><div class="tlh-rule"></div>' + label(t.label[0], t.label[1]);
    s += '<div class="tlh-rv">' + (t.en.length ? '<h2 class="tlh-h">' + stack(t.en) + '</h2>' : '') + (t.kr.length ? '<p class="tlh-hk">' + stack(t.kr) + '</p>' : '') + '</div>';
    s += '<div class="tlh-geo tlh-rv"><div class="tlh-geo-map"><figure class="tlh-fig tlh-map" aria-label="Map of the theatres · 활동 지역 지도"><svg viewBox="0 0 ' + MW + ' ' + MH + '" aria-hidden="true"><path class="land" d="' + dots + '"/>' + arcs + nodes +
      '<circle class="home-r" cx="' + hx.toFixed(1) + '" cy="' + hy.toFixed(1) + '" r="8"/><circle class="home nd0" data-k="' + hk + '" cx="' + hx.toFixed(1) + '" cy="' + hy.toFixed(1) + '" r="4.4"/>' + hits +
      '<circle class="hit" data-k="' + hk + '" data-en="Seoul · ' + esc(HOME) + '" data-kr="서울 · ' + PLACE[HOME][0] + '" cx="' + hx.toFixed(1) + '" cy="' + hy.toFixed(1) + '" r="11"/></svg>' +
      '<span class="tlh-lb seoul" style="left:' + (hx / MW * 100).toFixed(2) + '%;top:' + ((hy + 15) / MH * 100).toFixed(2) + '%">Seoul</span><span class="tlh-tip" role="status"></span></figure>' +
      '<div class="tlh-cap" aria-live="polite"></div></div>';
    s += '<div class="tlh-regions" role="group" aria-label="Regions · 권역">' + t.regions.map(function (r, k) {
      return '<button type="button" class="tlh-rg" data-k="' + k + '" aria-pressed="false"><b>' + esc(r.name) + '</b>' + (REGION_KR[r.name] ? ' <i>' + REGION_KR[r.name] + '</i>' : '') + ' <em>' + r.list.map(nb).join(' · ') + '</em><em class="k" lang="ko">' + r.list.map(function (c) { return nb(PLACE[c] ? PLACE[c][0] : c); }).join(' · ') + '</em></button>';
    }).join('') + '</div></div>';
    return s + '</div></section>';
  }

  /* ── behaviour ── */
  function reveal(root) {
    all('.tlh-rv', root).forEach(function (el) { onView(el, function () { el.classList.add('is-in'); }, null, 0.12); });
    all('.tlh-fig', root).forEach(function (el) { if (!/tlh-px-fig|tlh-pr-fig/.test(el.className)) onView(el, function () { el.classList.add('is-live'); }, null, 0.35); });
  }
  function facts(root) {
    var box = root.querySelector('.tlh-facts'); if (!box) return;
    var nums = all('b[data-n]', box), done = false;
    onView(box, function () {
      if (done) return; done = true;
      if (CALM) return;
      nums.forEach(function (b) {
        var n = +b.getAttribute('data-n'), t0 = 0;
        if (!(n > 0)) return;
        b.textContent = '0';
        (function step(t) { if (!t0) t0 = t; var k = Math.min(1, (t - t0) / 1300), e = 1 - Math.pow(1 - k, 3); b.textContent = String(Math.round(n * e)); if (k < 1) requestAnimationFrame(step); })(performance.now());
      });
    }, null, 0.4);
    all('.tlh-fact', box).forEach(function (a) {
      a.addEventListener('click', function (e) {
        var go = a.getAttribute('data-go'), target = go === 'contact' ? (D.querySelector('.tl-contact') || D.getElementById('footer-sections')) : D.getElementById(go);
        if (!target) return;
        e.preventDefault();
        target.scrollIntoView({ behavior: CALM ? 'auto' : 'smooth', block: 'start' });
      });
    });
  }
  function turn(root) {
    var fig = root.querySelector('.tlh-turn'); if (!fig) return;
    var ins = all('svg .in', fig), out = fig.querySelector('svg .out'), dot = fig.querySelector('svg .run'), lbs = all('.tlh-lb.c', fig);
    var raf = 0, timer = 0, touched = false, visible = false, cur = -1;
    function play(i) {
      if (raf) cancelAnimationFrame(raf);
      cur = i;
      fig.classList.add('has-on');
      ins.forEach(function (p, k) { p.classList.toggle('is-on', k === i); });
      lbs.forEach(function (l, k) { l.classList.toggle('is-on', k === i); });
      if (CALM || !ins[i].getTotalLength) return;
      var a = ins[i], la = a.getTotalLength(), lb = out.getTotalLength(), t0 = 0, T = 2400;
      dot.style.opacity = 1;
      (function step(t) {
        if (!t0) t0 = t;
        var k = Math.min(1, (t - t0) / T), e = k < 0.5 ? 2 * k * k : 1 - Math.pow(-2 * k + 2, 2) / 2, s = e * (la + 16 + lb), pt;
        if (s <= la) pt = a.getPointAtLength(s); else if (s <= la + 16) pt = { x: 148 + (s - la), y: 120 }; else pt = out.getPointAtLength(s - la - 16);
        dot.setAttribute('cx', pt.x.toFixed(1)); dot.setAttribute('cy', pt.y.toFixed(1));
        if (k < 1) raf = requestAnimationFrame(step); else { dot.style.opacity = 0; raf = 0; }
      })(performance.now());
    }
    function tick() { clearInterval(timer); if (CALM || touched || !visible) return; timer = setInterval(function () { play((cur + 1) % ins.length); }, 4200); }
    lbs.forEach(function (l, i) {
      function go() { touched = true; clearInterval(timer); play(i); }
      l.addEventListener('click', go);
      l.addEventListener('keydown', function (e) { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); go(); } });
      if (HOVER) l.addEventListener('mouseenter', go);
    });
    onView(fig, function () { visible = true; if (cur < 0 && !CALM) setTimeout(function () { if (!touched && visible) { play(0); tick(); } }, 2600); else tick(); }, function () { visible = false; clearInterval(timer); }, 0.4);
  }
  function practice(root, items) {
    var list = root.querySelector('.tlh-px-list'), panel = root.querySelector('.tlh-px-stage'); if (!list || !panel) return;
    var rows = all('.tlh-px-row', list), cur = 0, narrow = window.matchMedia ? window.matchMedia('(max-width:1000px)') : null;
    function place() {                                   /* on narrow screens the panel sits directly under the selected row */
      if (narrow && narrow.matches) { if (rows[cur].nextSibling !== panel) list.insertBefore(panel, rows[cur].nextSibling); }
      else if (panel.parentNode === list) list.parentNode.appendChild(panel);
    }
    function live() { var f = panel.querySelector('.tlh-fig'); if (f) { void f.offsetWidth; f.classList.add('is-live'); } }
    function go(i, focus) {
      if (i === cur) return;
      cur = i;
      rows.forEach(function (r, k) { var on = k === i; r.classList.toggle('is-on', on); r.setAttribute('aria-selected', on ? 'true' : 'false'); r.tabIndex = on ? 0 : -1; });
      panel.innerHTML = stage(items[i]);
      panel.setAttribute('aria-labelledby', rows[i].id);
      panel.classList.remove('is-swap'); void panel.offsetWidth; panel.classList.add('is-swap');
      place(); live();
      if (focus) rows[i].focus();
    }
    rows.forEach(function (r, i) {
      r.addEventListener('click', function () { go(i); });
      if (HOVER) r.addEventListener('mouseenter', function () { if (!(narrow && narrow.matches)) go(i); });
      r.addEventListener('keydown', function (e) {
        var n = e.key === 'ArrowDown' ? i + 1 : e.key === 'ArrowUp' ? i - 1 : e.key === 'Home' ? 0 : e.key === 'End' ? rows.length - 1 : -1;
        if (n < 0 || n >= rows.length) return;
        e.preventDefault(); go(n, true);
      });
    });
    if (narrow) { if (narrow.addEventListener) narrow.addEventListener('change', place); else if (narrow.addListener) narrow.addListener(place); }
    place();
    onView(panel, live, null, 0.3);
  }
  function principles(root) {
    all('.tlh-pr', root).forEach(function (el, i) {
      function play() { el.classList.remove('is-play'); void el.offsetWidth; el.classList.add('is-play'); }
      var seen = false;
      onView(el, function () { if (seen) return; seen = true; if (!CALM) setTimeout(play, 300 + i * 350); }, null, 0.5);
      if (HOVER) el.addEventListener('mouseenter', play);
      el.addEventListener('click', play);
      el.addEventListener('focus', play);
    });
  }
  function map(root, regions) {
    var fig = root.querySelector('.tlh-map'), cap = root.querySelector('.tlh-cap'); if (!fig) return;
    var btns = all('.tlh-rg', root), nodes = all('svg .nd', fig), arcs = all('svg .arc', fig), tip = fig.querySelector('.tlh-tip');
    var cur = -1, timer = 0, touched = false, visible = false;
    function caption(k) {
      if (k < 0) { cap.innerHTML = '<p class="tlh-en">Select a region to see its countries.</p><p class="tlh-kr">권역을 선택하면 해당 국가가 표시됩니다.</p>'; return; }
      var r = regions[k], kr = r.list.map(function (c) { return nb(PLACE[c] ? PLACE[c][0] : c); }).join(' · ');
      cap.innerHTML = '<p class="tlh-en"><b>' + nb(r.name) + '</b> — ' + r.list.map(nb).join(' · ') + '</p><p class="tlh-kr"><b>' + nb(REGION_KR[r.name] || r.name) + '</b> — ' + kr + '</p>';
    }
    function select(k) {
      cur = k;
      fig.classList.toggle('has-on', k >= 0);
      btns.forEach(function (b, i) { var on = i === k; b.classList.toggle('is-on', on); b.setAttribute('aria-pressed', on ? 'true' : 'false'); });
      nodes.forEach(function (n) { n.classList.toggle('is-on', +n.getAttribute('data-k') === k); });
      arcs.forEach(function (a) { var on = +a.getAttribute('data-k') === k; a.classList.remove('is-on'); if (on) { void a.getBoundingClientRect(); a.classList.add('is-on'); } });
      caption(k);
    }
    function user() { touched = true; clearInterval(timer); }
    function tick() { clearInterval(timer); if (CALM || touched || !visible) return; timer = setInterval(function () { select((cur + 1) % regions.length); }, 3000); }
    btns.forEach(function (b, i) {
      b.addEventListener('click', function () { user(); select(cur === i && !HOVER ? -1 : i); });
      if (HOVER) b.addEventListener('mouseenter', function () { user(); select(i); });
      b.addEventListener('focus', function () { if (cur !== i) { user(); select(i); } });
    });
    all('svg .hit', fig).forEach(function (h) {
      function showTip() {
        tip.innerHTML = esc(h.getAttribute('data-en')) + '<i>' + esc(h.getAttribute('data-kr')) + '</i>';
        tip.style.left = (+h.getAttribute('cx') / MW * 100).toFixed(2) + '%'; tip.style.top = (+h.getAttribute('cy') / MH * 100).toFixed(2) + '%';
        tip.classList.add('is-on');
      }
      function hideTip() { tip.classList.remove('is-on'); }
      h.addEventListener('mouseenter', function () { user(); showTip(); var k = +h.getAttribute('data-k'); if (k >= 0 && k !== cur) select(k); });
      h.addEventListener('mouseleave', hideTip);
      h.addEventListener('click', function () { user(); var k = +h.getAttribute('data-k'); if (k >= 0) select(k); showTip(); clearTimeout(h._t); h._t = setTimeout(hideTip, 2600); });
    });
    caption(-1);
    onView(fig, function () { visible = true; if (cur < 0 && !touched && !CALM) setTimeout(function () { if (!touched && visible) { select(0); tick(); } }, 1800); else tick(); }, function () { visible = false; clearInterval(timer); }, 0.35);
  }

  /* ── navigation to the band and to the Engagement page ──
     The site's own menu script (in the page footer) does not list Engagement yet. Until it does, the item is added here:
     once to the row of links under the hero (to the band on this page) and once to the overlay menu (to the Engagement page).
     When the menu script lists it itself, nothing is added. */
  function navRow() {
    var list = null;
    all('ul').forEach(function (u) { if (!list && u.querySelector('a[href$="/press-release"]') && u.querySelector('a[href$="/reports"]')) list = u; });
    if (!list || list.querySelector('a[href$="#tl-engagement"]') || list.querySelector('a[href*="/engagement"]')) return;
    var p = list.querySelector('a[href$="#tl-practice"]'), li = p && p.parentNode;
    if (!li || li.tagName !== 'LI' || li.parentNode !== list) return;
    var item = li.cloneNode(true), a = item.querySelector('a');
    if (!a) return;
    a.setAttribute('href', '#tl-engagement'); a.textContent = 'Engagement'; item.removeAttribute('id');
    list.insertBefore(item, li.nextSibling);
    undoList.push(function () { if (item.parentNode) item.parentNode.removeChild(item); });
  }
  function menuItem() {
    var nav = D.querySelector('#tlxMenu .tlx-menu-nav');
    if (!nav) return false;
    if (nav.querySelector('a[href*="/engagement"]')) return true;
    var a = D.createElement('a'), s = D.createElement('span'), k = D.createElement('i');
    a.className = 'tlx-m-item'; a.setAttribute('href', PRE ? ENGAGE.preview : ENGAGE.url);
    s.textContent = 'Engagement'; k.textContent = '수임 형태';
    a.appendChild(s); a.appendChild(k);
    var sub = nav.querySelector('.tlx-m-sub');
    nav.insertBefore(a, (sub ? sub.nextSibling : nav.querySelector('a[href$="#tl-approach"]')) || null);
    return true;
  }
  function menuWhenReady() {
    if (menuItem()) return;
    var go = function () { [0, 300, 1200, 3000].forEach(function (t) { setTimeout(menuItem, t); }); };
    if (D.readyState === 'loading') D.addEventListener('DOMContentLoaded', go); else go();
    window.addEventListener('load', menuItem);
  }

  /* ── put it on the page ── */
  var undoList = [];
  function undo() {
    undoList.forEach(function (f) { try { f(); } catch (e) {} });
    undoList = [];
    H.classList.remove('tlh-on');
  }
  function build() {
    var d = read();
    if (!d) throw new Error('home: expected content not found');
    var first = d.el[0], host = first.parentNode;
    var root = D.createElement('div');
    root.className = 'tlh-root';
    root.innerHTML = secAbout(d) + secPractice(d) + secEngage() + secApproach(d) + secTheatres(d);
    /* the old blocks give their ids to the new sections and are hidden; the three later page sections are hidden whole */
    d.el.forEach(function (el, i) {
      el.removeAttribute('id'); el.setAttribute('data-tlh-id', IDS[i]);
      undoList.push(function () { el.setAttribute('id', IDS[i]); el.removeAttribute('data-tlh-id'); });
      var box = i ? (el.closest ? el.closest('section.page-section') : null) : null;
      if (box && box.contains(first)) box = null;
      var hide = box || el;
      hide.classList.add('tlh-hide'); undoList.push(function () { hide.classList.remove('tlh-hide'); });
    });
    all('.tl-divider', host).forEach(function (x) { x.classList.add('tlh-hide'); undoList.push(function () { x.classList.remove('tlh-hide'); }); });
    host.insertBefore(root, first);
    undoList.push(function () { if (root.parentNode) root.parentNode.removeChild(root); });
    H.classList.add('tlh-on');
    window.__tlhBuilt = true;
    try { navRow(); } catch (e) {}
    reveal(root); facts(root); turn(root); practice(root, d.practice.items); principles(root); map(root, d.theatres.regions);
    /* arriving with an address that points into the page (from the menu on another page) */
    var hash = (location.hash || '').slice(1);
    if (IDS.indexOf(hash) >= 0 || hash === 'tl-engagement') setTimeout(function () { var t = D.getElementById(hash); if (t) t.scrollIntoView(); }, 60);
  }
  function show() { H.className = H.className.replace(/(^|\s)tlh-wait(?=\s|$)/g, ''); }
  function run() {
    if (window.TLH_OFF || window.__tlhBuilt) return;
    try { build(); } catch (e) { undo(); window.TLH_OFF = 1; if (window.console) console.warn('[home] ' + e.message); }
    show();
  }
  function start() {
    var n = 0;
    (function poll() {
      if (window.TLH_OFF) return;
      if (getComputedStyle(H).getPropertyValue('--tlh-css').replace(/\s/g, '') === '1') return run();
      if (++n > 70) { window.TLH_OFF = 1; show(); return; }
      setTimeout(poll, 50);
    })();
  }
  if (D.readyState === 'loading') D.addEventListener('DOMContentLoaded', start); else start();
  try { menuWhenReady(); } catch (e) {}
})();
