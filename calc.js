// 블로그 계산기 공용 함수. 금액 단위는 모두 '만원'.
window.C = (function () {
  function num(id) {
    var v = String(document.getElementById(id).value || '').replace(/[^\d.]/g, '');
    return v ? parseFloat(v) : 0;
  }
  // 만원 → "1억 8,000만 원"
  function man(v) {
    v = Math.round(v);
    if (v <= 0) return '0원';
    var eok = Math.floor(v / 10000), m = v % 10000, s = '';
    if (eok) s += eok.toLocaleString('ko-KR') + '억';
    if (m) s += (s ? ' ' : '') + m.toLocaleString('ko-KR') + '만';
    return s + ' 원';
  }
  // 만원 → 원 단위까지 ("291만 0천 원" 대신 "2,910,000원")
  function won(v) { return Math.round(v * 10000).toLocaleString('ko-KR') + '원'; }
  function bracket(base, table) { // table: [[상한, 세율, 누진공제]...] 만원
    if (base <= 0) return 0;
    for (var i = 0; i < table.length; i++) if (base <= table[i][0]) return base * table[i][1] - table[i][2];
    return 0;
  }
  function steps(el, rows) {
    el.innerHTML = rows.map(function (r) {
      return '<div' + (r[2] ? ' class="tot"' : '') + '><span>' + r[0] + '</span><span>' + r[1] + '</span></div>';
    }).join('');
  }
  // 입력칸 아래에 읽기 쉬운 금액 표시, 값이 바뀌면 다시 계산
  function bind(ids, calc) {
    ids.forEach(function (id) {
      var el = document.getElementById(id), hint = document.getElementById(id + '-won');
      el.addEventListener('input', function () {
        var raw = el.value.replace(/[^\d]/g, '');
        el.value = raw ? parseInt(raw, 10).toLocaleString('ko-KR') : '';
        if (hint) hint.textContent = raw && el.dataset.unit !== 'year' ? man(parseInt(raw, 10)) : '';
        calc();
      });
      el.dispatchEvent(new Event('input'));
    });
  }
  function set(id, v) { var el = document.getElementById(id); el.value = v; el.dispatchEvent(new Event('input')); }
  function seg(groupId, calc) {
    var g = document.getElementById(groupId);
    g.addEventListener('click', function (e) {
      var b = e.target.closest('button'); if (!b) return;
      g.querySelectorAll('button').forEach(function (x) { x.setAttribute('aria-pressed', x === b ? 'true' : 'false'); });
      calc();
    });
    return function () { var b = g.querySelector('[aria-pressed="true"]'); return b ? b.dataset.v : null; };
  }
  return { num: num, man: man, won: won, bracket: bracket, steps: steps, bind: bind, set: set, seg: seg };
})();
