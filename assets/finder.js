/* 挑選香氣：勾選條件 → 即時篩選，並把條件寫進網址（?scene=date&cat=perfume） */
{
  const form = document.getElementById('filters');
  const cards = [...document.querySelectorAll('#grid .pcard')];
  const count = document.getElementById('count');
  const empty = document.getElementById('empty');
  const link = document.getElementById('link');
  const guides = document.getElementById('guides');
  const keys = ['scene', 'cat', 'fam'];

  const picked = () => Object.fromEntries(keys.map(k =>
    [k, [...form.querySelectorAll(`input[name=${k}]:checked`)].map(i => i.value)]));

  const query = sel => {
    const s = keys.filter(k => sel[k].length).map(k => k + '=' + sel[k].join(',')).join('&');
    return s ? '?' + s : '';
  };

  function apply(push) {
    const sel = picked();
    let n = 0;
    for (const c of cards) {
      const d = { scene: c.dataset.scenes.split(' '), cat: [c.dataset.cat], fam: c.dataset.fam.split(' ') };
      const show = keys.every(k => !sel[k].length || sel[k].some(v => d[k].includes(v)));
      c.hidden = !show;
      if (show) n++;
    }
    count.textContent = `符合 ${n} 件商品`;
    empty.hidden = n > 0;
    guides.innerHTML = '';
    for (const s of sel.scene) {
      const a = document.createElement('a');
      a.className = 'chip';
      a.href = s + '.html';
      a.textContent = `閱讀${window.SCENES[s]}香氣指南 →`;
      guides.append(a);
    }
    const q = query(sel);
    link.textContent = 'finder/' + q;
    if (push) { try { history.replaceState(null, '', location.pathname + q); } catch (e) {} }
  }

  /* 讀取網址上的條件 */
  try {
    const p = new URLSearchParams(location.search);
    keys.forEach(k => (p.get(k) || '').split(',').filter(Boolean).forEach(v => {
      const el = document.getElementById(`${k}-${v}`);
      if (el) el.checked = true;
    }));
  } catch (e) {}

  form.addEventListener('change', () => apply(true));
  form.addEventListener('reset', () => setTimeout(() => apply(true), 0));
  document.getElementById('copy').addEventListener('click', async e => {
    const full = location.origin + location.pathname + query(picked());
    try { await navigator.clipboard.writeText(full); e.target.textContent = '已複製'; }
    catch (err) { e.target.textContent = '請手動複製'; }
    setTimeout(() => e.target.textContent = '複製此組合網址', 1600);
  });
  apply(false);
}
