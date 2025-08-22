(function(){
  const data = window.ARTISAN_COMMANDS || [];
  const grids = document.querySelectorAll('.command-grid');
  const searchInput = document.getElementById('search');

  function render(commands){
    const grouped = commands.reduce((acc,c)=>{(acc[c.category]=acc[c.category]||[]).push(c);return acc;},{});
    grids.forEach(grid=>{
      const category = grid.getAttribute('data-category');
      const list = grouped[category]||[];
      grid.innerHTML = list.map(cmd=>card(cmd)).join('');
    });
  }

  function card(cmd){
    const tagBadges = (cmd.tags||[]).map(t=>`<span class="badge">${escapeHtml(t)}</span>`).join('');
    return `<div class="command-card" data-name="${escapeHtml(cmd.name)}" data-search="${escapeHtml((cmd.name+' '+cmd.signature+' '+cmd.description+' '+(cmd.tags||[]).join(' ')).toLowerCase())}">
      <button class="copy-btn" data-copy="php artisan ${escapeHtml(cmd.name)}" title="Copiar comando">📋</button>
      <h4><code>${escapeHtml(cmd.name)}</code></h4>
      <p><strong>Uso:</strong> <code>${escapeHtml(cmd.signature)}</code></p>
      <p>${escapeHtml(cmd.description)}</p>
      <div class="badges">${tagBadges}</div>
    </div>`;
  }

  function escapeHtml(str){
    return str.replace(/[&<>"']/g, s=>({"&":"&amp;","<":"&lt;",">":"&gt;","\"":"&quot;","'":"&#39;"}[s]));
  }

  function filter(q){
    const term = q.trim().toLowerCase();
    document.querySelectorAll('.command-card').forEach(card=>{
      const hay = card.getAttribute('data-search');
      card.style.display = hay.includes(term) ? '' : 'none';
    });
  }

  document.addEventListener('click', e=>{
    const btn = e.target.closest('.copy-btn');
    if(btn){
      const txt = btn.getAttribute('data-copy');
      navigator.clipboard.writeText(txt).then(()=>{
        btn.classList.add('copied');
        btn.textContent='✔';
        setTimeout(()=>{btn.classList.remove('copied');btn.textContent='📋';},1500);
      }).catch(()=>{
        alert('No se pudo copiar');
      });
    }
  });

  searchInput.addEventListener('input', e=>filter(e.target.value));

  // Inicial
  render(data);
})();
