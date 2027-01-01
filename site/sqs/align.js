window.__tlAlign = function (v, spec) {
  var fnv16 = function (s) { var h = 0x811c9dc5, i; for (i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 16777619); } return (h >>> 0).toString(16); };
  var parse = function (s) { return new DOMParser().parseFromString('<!DOCTYPE html><body>' + s, 'text/html'); };
  var paras = function (el) { return [].slice.call(el.querySelectorAll('p')).map(function (p) { return p.textContent.replace(/\s+/g, ' ').trim(); }).filter(Boolean).join('\n'); };
  var flat = function (el) { return el.textContent.replace(/\s+/g, ''); };
  var heads = function (el) { return el.innerHTML.split(/<br\s*\/?>/i).map(function (s) { return s.replace(/<[^>]*>/g, '').replace(/\s+/g, ' ').trim(); }).filter(Boolean).join('<br>'); };
  var d0 = parse(v), SEC = { en: 'tl-en-section', kr: 'tl-kr-section' }, ranges = [], info = {};
  if (d0.querySelectorAll('.tl-body-text').length !== 2 || d0.querySelectorAll('.tl-en-section').length !== 1 || d0.querySelectorAll('.tl-kr-section').length !== 1) return { err: 'structure' };
  var iEn = v.indexOf(SEC.en), iKr = v.indexOf(SEC.kr);
  if (iEn < 0 || iKr < iEn || v.indexOf(SEC.en, iEn + 1) >= 0 || v.indexOf(SEC.kr, iKr + 1) >= 0) return { err: 'section order' };
  var langs = ['en', 'kr'], k, lang;
  for (k = 0; k < 2; k++) {
    lang = langs[k];
    var el = d0.querySelector('.' + SEC[lang] + ' .tl-body-text');
    if (!el) return { err: 'no body ' + lang };
    if ([].slice.call(el.children).some(function (c) { return c.tagName !== 'P'; })) return { err: 'non-paragraph child ' + lang };
    var cur = fnv16(paras(el));
    if (cur !== spec[lang].old) return { err: 'current text differs from the recorded original (' + lang + ')', hash: cur };
    var i = v.indexOf('tl-body-text', lang === 'en' ? iEn : iKr);
    if (i < 0 || (lang === 'en' && i > iKr)) return { err: 'body position ' + lang };
    var a = v.indexOf('>', i) + 1, b = v.indexOf('</div>', a);
    if (a <= 0 || b < 0) return { err: 'range ' + lang };
    var inner = v.slice(a, b);
    if ((inner.match(/<p[\s>]/g) || []).length !== spec[lang].oldCount || /<div/i.test(inner)) return { err: 'paragraph count ' + lang };
    var m1 = inner.match(/^([ \t]*\r?\n)([ \t]*)<p/), m2 = inner.match(/\n([ \t]*)$/);
    var body = m1 ? m1[1] + spec[lang].new.map(function (t) { return m1[2] + '<p>' + t + '</p>'; }).join('\n') + '\n' + (m2 ? m2[1] : '')
                  : spec[lang].new.map(function (t) { return '<p>' + t + '</p>'; }).join('');
    ranges.push([a, b, body]);
  }
  var keys = [['h2e', 'en'], ['h2k', 'kr']];
  for (k = 0; k < 2; k++) {
    var key = keys[k][0]; lang = keys[k][1];
    if (!spec[key]) continue;
    var h = d0.querySelector('.' + SEC[lang] + ' h2');
    if (!h || d0.querySelectorAll('.' + SEC[lang] + ' h2').length !== 1) return { err: 'heading ' + key };
    if (flat(h) !== spec[key].old) return { err: 'heading differs from the recorded original (' + key + ')', now: flat(h) };
    var a0 = v.indexOf('<h2', lang === 'en' ? iEn : iKr), a2 = v.indexOf('>', a0) + 1, b2 = v.indexOf('</h2>', a2);
    if (a0 < 0 || b2 < 0 || (lang === 'en' && a0 > iKr)) return { err: 'heading range ' + key };
    var inn = v.slice(a2, b2);
    ranges.push([a2, b2, inn.match(/^\s*/)[0] + spec[key].new + inn.match(/\s*$/)[0]]);
  }
  ranges.sort(function (x, y) { return y[0] - x[0]; });
  var t = v;
  ranges.forEach(function (r) { t = t.slice(0, r[0]) + r[2] + t.slice(r[1]); });
  var lab = /(Practice\s*(?:&nbsp;)?\s*·\s*(?:&nbsp;)?\s*)영역/g, lm = t.match(lab);
  info.label = lm ? lm.length : 0;
  if (info.label > 1) return { err: 'label count ' + info.label };
  t = t.replace(lab, function (x, p) { return p + '업무 분야'; });
  var d1 = parse(t);
  for (k = 0; k < 2; k++) {
    lang = langs[k];
    var e1 = d1.querySelector('.' + SEC[lang] + ' .tl-body-text');
    if (!e1 || fnv16(paras(e1)) !== spec[lang].newHash || e1.querySelectorAll('p').length !== spec[lang].new.length) return { err: 'result check ' + lang };
  }
  for (k = 0; k < 2; k++) {
    var key2 = keys[k][0];
    var h1 = d1.querySelector('.' + SEC[keys[k][1]] + ' h2'), h0 = d0.querySelector('.' + SEC[keys[k][1]] + ' h2');
    if (spec[key2] ? heads(h1) !== spec[key2].new : h1.innerHTML !== h0.innerHTML) return { err: 'result heading ' + key2 };
  }
  var strip = function (doc) { [].slice.call(doc.querySelectorAll('.tl-body-text, .tl-en-section h2, .tl-kr-section h2')).forEach(function (e) { e.textContent = ''; }); return doc.body.innerHTML.replace(/Practice(\s|&nbsp;)*·(\s|&nbsp;)*(영역|업무 분야)/g, 'PL'); };
  if (strip(d0) !== strip(d1)) return { err: 'something else changed' };
  info.from = v.length; info.to = t.length; info.ranges = ranges.length; info.en = spec.en.newHash; info.kr = spec.kr.newHash;
  return { t: t, info: info };
};
