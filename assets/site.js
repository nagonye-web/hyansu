/* 照片：有圖就顯示，沒圖就保留「照片待補」佔位 */
{
  for (const img of document.querySelectorAll('.ph img')) {
    const fig = img.parentElement;
    const ok = () => fig.classList.add('loaded');
    const bad = () => img.remove();
    if (img.complete) { img.naturalWidth ? ok() : bad(); }
    else { img.addEventListener('load', ok); img.addEventListener('error', bad); }
  }
  /* 手機版表格：替每格加上欄名 */
  for (const t of document.querySelectorAll('table.stack')) {
    const heads = [...t.tHead.rows[0].cells].map(c => c.textContent);
    for (const row of t.tBodies[0].rows) [...row.cells].forEach((c, i) => c.dataset.l = heads[i] || '');
  }
}
