(() => {
  const menuButton = document.querySelector('[data-menu-button]');
  const sidebar = document.querySelector('[data-sidebar]');
  if (menuButton && sidebar) {
    menuButton.addEventListener('click', () => {
      const open = sidebar.classList.toggle('open');
      menuButton.setAttribute('aria-expanded', String(open));
    });
  }

  const search = document.querySelector('[data-doc-search]');
  const cards = [...document.querySelectorAll('[data-search-card]')];
  const empty = document.querySelector('[data-search-empty]');
  if (search) {
    search.addEventListener('input', () => {
      const query = search.value.trim().toLowerCase();
      if (!cards.length) return;
      let shown = 0;
      cards.forEach(card => {
        const match = card.textContent.toLowerCase().includes(query);
        card.hidden = !match;
        if (match) shown++;
      });
      if (empty) empty.classList.toggle('visible', shown === 0);
    });
    search.addEventListener('keydown', event => {
      if (event.key === 'Enter' && !cards.length && search.value.trim()) {
        location.href = './?q=' + encodeURIComponent(search.value.trim());
      }
    });
    const q = new URLSearchParams(location.search).get('q');
    if (q && cards.length) { search.value = q; search.dispatchEvent(new Event('input')); }
  }

  const keywords = /\b(from|import|with|as|for|in|if|while|def|return|print|True|False|None|lambda)\b/g;
  document.querySelectorAll('pre.code code').forEach(code => {
    if (code.dataset.lang !== 'python') return;
    const escaped = code.textContent.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
    code.innerHTML = escaped.split('\n').map(line => {
      const hash = line.search(/#(?=(?:[^"]*"[^"]*")*[^"]*$)/);
      const body = hash >= 0 ? line.slice(0, hash) : line;
      const comment = hash >= 0 ? '<span class="c">' + line.slice(hash) + '</span>' : '';
      return body.split(/("(?:[^"\\]|\\.)*")/).map((part, i) => i % 2
        ? '<span class="s">' + part + '</span>'
        : part.replace(keywords, '<span class="k">$1</span>').replace(/\b(0x[0-9a-fA-F]+|\d[\d_]*)\b/g, '<span class="n">$1</span>')
      ).join('') + comment;
    }).join('\n');
  });

  document.querySelectorAll('pre.code').forEach(pre => {
    const wrap = document.createElement('div');
    wrap.className = 'code-wrap';
    pre.replaceWith(wrap);
    wrap.appendChild(pre);
    if (!navigator.clipboard) return;
    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'copy-button';
    button.textContent = 'Copy';
    button.addEventListener('click', async () => {
      await navigator.clipboard.writeText(pre.textContent);
      button.textContent = 'Copied';
      setTimeout(() => { button.textContent = 'Copy'; }, 1500);
    });
    wrap.appendChild(button);
  });
})();
