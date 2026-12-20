// 1) El clip de ETH termina en negro: vuelve a empezar antes de ese final.
document.querySelectorAll('[data-n="eth4"] video').forEach(v => {
  v.addEventListener('timeupdate', () => { if (v.currentTime > 2.3) v.currentTime = 0; });
});
// 2) Los botones de video completo aparecen solo si ese video ya esta subido.
(() => {
  const st = document.createElement('style');
  st.textContent = '.go.off,.card.off i{display:none}.card.off{cursor:default}.card.off:hover{scale:1}';
  document.head.append(st);
  const grupos = {};
  document.querySelectorAll('[data-v]').forEach(b => {
    b.classList.add('off'); b.disabled = true;
    (grupos[b.dataset.v] ||= []).push(b);
  });
  for (const v in grupos) {
    fetch('parte-1/media/' + v + '.mp4', { method: 'HEAD' }).then(r => {
      if (r.ok) grupos[v].forEach(b => { b.classList.remove('off'); b.disabled = false; });
    }).catch(() => {});
  }
})();
