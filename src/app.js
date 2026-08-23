(() => {
  const guide = window.GUIDE;

  if (!guide || !Array.isArray(guide.sections) || guide.sections.length === 0) {
    document.body.innerHTML = '<main class="load-error"><h1>Không tải được nội dung</h1><p>Chạy lại <code>npm run build</code>.</p></main>';
    throw new Error('GUIDE data is missing');
  }

  const elements = {
    brandTitle: document.getElementById('brandTitle'),
    pageCount: document.getElementById('pageCount'),
    updatedAt: document.getElementById('updatedAt'),
    navigation: document.getElementById('navigation'),
    searchInput: document.getElementById('searchInput'),
    breadcrumb: document.getElementById('breadcrumb'),
    readingLabel: document.getElementById('readingLabel'),
    document: document.getElementById('document'),
    previousButton: document.getElementById('previousButton'),
    nextButton: document.getElementById('nextButton'),
    progressBar: document.getElementById('progressBar'),
    copyLinkButton: document.getElementById('copyLinkButton'),
    printButton: document.getElementById('printButton'),
    menuButton: document.getElementById('menuButton'),
    sidebar: document.getElementById('sidebar'),
    backdrop: document.getElementById('backdrop'),
    toast: document.getElementById('toast')
  };

  const fileToSlug = new Map();
  const titleToSlug = new Map();
  let activeSlug = '';
  let toastTimer;

  guide.sections.forEach((section) => {
    fileToSlug.set(normalize(section.file.replace(/\.md$/i, '')), section.slug);
    titleToSlug.set(normalize(section.title), section.slug);
  });

  elements.brandTitle.textContent = guide.product.replace(/^Cẩm nang\s+/i, '');
  elements.pageCount.textContent = `${guide.sections.length} trang`;
  elements.updatedAt.textContent = `Cập nhật ${guide.updated}`;

  function escapeHtml(value) {
    return String(value ?? '').replace(/[&<>"']/g, (character) => ({
      '&': '&amp;',
      '<': '&lt;',
      '>': '&gt;',
      '"': '&quot;',
      "'": '&#039;'
    })[character]);
  }

  function normalize(value) {
    return String(value ?? '')
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '')
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '');
  }

  function renderInline(value) {
    return escapeHtml(value)
      .replace(/`([^`]+)`/g, '<code>$1</code>')
      .replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>')
      .replace(/__([^_]+)__/g, '<strong>$1</strong>')
      .replace(/(^|[^*])\*([^*\n]+)\*(?!\*)/g, '$1<em>$2</em>')
      .replace(/!\[([^\]]*)\]\(([^)]+)\)/g, '<img loading="lazy" src="$2" alt="$1" />')
      .replace(/\[([^\]]+)\]\(([^)]+)\)/g, '<a href="$2">$1</a>');
  }

  function markdownToHtml(source) {
    const lines = source.replace(/\r\n/g, '\n').split('\n');
    const output = [];
    let index = 0;

    while (index < lines.length) {
      const line = lines[index];

      if (/^```/.test(line)) {
        const buffer = [];
        index += 1;
        while (index < lines.length && !/^```/.test(lines[index])) {
          buffer.push(lines[index]);
          index += 1;
        }
        index += 1;
        output.push(`<pre><code>${escapeHtml(buffer.join('\n'))}</code></pre>`);
        continue;
      }

      if (/^#{1,3}\s/.test(line)) {
        const level = line.match(/^#+/)[0].length;
        output.push(`<h${level}>${renderInline(line.replace(/^#+\s/, ''))}</h${level}>`);
        index += 1;
        continue;
      }

      if (/^>\s?/.test(line)) {
        const buffer = [];
        while (index < lines.length && /^>\s?/.test(lines[index])) {
          buffer.push(lines[index].replace(/^>\s?/, ''));
          index += 1;
        }
        output.push(`<blockquote>${renderInline(buffer.join(' '))}</blockquote>`);
        continue;
      }

      if (/^\|.*\|/.test(line) && index + 1 < lines.length && /^\|[\s:|-]+\|/.test(lines[index + 1])) {
        const headers = line.split('|').slice(1, -1).map((cell) => `<th>${renderInline(cell.trim())}</th>`).join('');
        const rows = [];
        index += 2;

        while (index < lines.length && /^\|.*\|/.test(lines[index])) {
          const cells = lines[index].split('|').slice(1, -1).map((cell) => `<td>${renderInline(cell.trim())}</td>`).join('');
          rows.push(`<tr>${cells}</tr>`);
          index += 1;
        }

        output.push(`<div class="table-wrapper"><table><thead><tr>${headers}</tr></thead><tbody>${rows.join('')}</tbody></table></div>`);
        continue;
      }

      if (/^\s*[-*]\s/.test(line)) {
        const items = [];
        while (index < lines.length && /^\s*[-*]\s/.test(lines[index])) {
          let item = renderInline(lines[index].replace(/^\s*[-*]\s/, ''));
          index += 1;
          while (index < lines.length && /^(\s{2,}|\t)\S/.test(lines[index]) && !/^\s*([-*]|\d+\.)\s/.test(lines[index])) {
            item += `<br />${renderInline(lines[index].trim())}`;
            index += 1;
          }
          items.push(`<li>${item}</li>`);
        }
        output.push(`<ul>${items.join('')}</ul>`);
        continue;
      }

      if (/^\s*\d+\.\s/.test(line)) {
        const items = [];
        while (index < lines.length && /^\s*\d+\.\s/.test(lines[index])) {
          let item = renderInline(lines[index].replace(/^\s*\d+\.\s/, ''));
          index += 1;
          while (index < lines.length && /^(\s{2,}|\t)\S/.test(lines[index]) && !/^\s*([-*]|\d+\.)\s/.test(lines[index])) {
            item += `<br />${renderInline(lines[index].trim())}`;
            index += 1;
          }
          items.push(`<li>${item}</li>`);
        }
        output.push(`<ol>${items.join('')}</ol>`);
        continue;
      }

      if (line.trim() === '') {
        index += 1;
        continue;
      }

      const buffer = [];
      while (
        index < lines.length &&
        lines[index].trim() !== '' &&
        !/^(#{1,3}\s|>|\||\s*[-*]\s|\s*\d+\.\s|```)/.test(lines[index])
      ) {
        buffer.push(lines[index]);
        index += 1;
      }
      output.push(`<p>${renderInline(buffer.join(' '))}</p>`);
    }

    return output.join('\n');
  }

  function buildNavigation() {
    const groups = new Map();
    guide.sections.forEach((section, index) => {
      if (!groups.has(section.group)) groups.set(section.group, []);
      groups.get(section.group).push({ section, index });
    });

    const fragment = document.createDocumentFragment();
    groups.forEach((items, groupName) => {
      const group = document.createElement('div');
      group.className = 'nav-group';
      group.dataset.group = groupName;
      group.textContent = groupName;
      fragment.appendChild(group);

      items.forEach(({ section, index }) => {
        const button = document.createElement('button');
        button.type = 'button';
        button.className = 'nav-link';
        button.dataset.slug = section.slug;
        button.dataset.group = groupName;
        button.dataset.search = normalize(`${section.title} ${section.group} ${section.md}`);
        button.innerHTML = `<span class="nav-index">${String(index + 1).padStart(2, '0')}</span><span>${escapeHtml(section.title)}</span>`;
        button.addEventListener('click', () => showSection(section.slug));
        fragment.appendChild(button);
      });
    });

    elements.navigation.appendChild(fragment);
  }

  function sectionBySlug(slug) {
    return guide.sections.find((section) => section.slug === slug) ?? guide.sections[0];
  }

  function setPageButton(button, section, label) {
    if (!section) {
      button.disabled = true;
      button.innerHTML = '';
      return;
    }
    button.disabled = false;
    button.innerHTML = `<small>${label}</small><strong>${escapeHtml(section.title)}</strong>`;
    button.onclick = () => showSection(section.slug);
  }

  function showSection(slug, pushHash = true) {
    const section = sectionBySlug(slug);
    const sectionIndex = guide.sections.findIndex((item) => item.slug === section.slug);
    activeSlug = section.slug;

    elements.document.innerHTML = markdownToHtml(section.md);
    elements.breadcrumb.textContent = section.group;
    elements.readingLabel.textContent = `Trang ${sectionIndex + 1}/${guide.sections.length} · khoảng ${Math.max(2, Math.ceil(section.md.split(/\s+/).length / 220))} phút đọc`;

    document.querySelectorAll('.nav-link').forEach((link) => {
      link.classList.toggle('active', link.dataset.slug === section.slug);
    });

    setPageButton(elements.previousButton, guide.sections[sectionIndex - 1], 'Trang trước');
    setPageButton(elements.nextButton, guide.sections[sectionIndex + 1], 'Trang tiếp');

    document.title = `${section.title} · Referral & Affiliate`;
    if (pushHash && window.location.hash !== `#${section.slug}`) {
      window.history.replaceState(null, '', `#${section.slug}`);
    }

    bindDocumentLinks();
    closeMenu();
    window.scrollTo({ top: 0, behavior: 'instant' });
    updateProgress();
  }

  function bindDocumentLinks() {
    elements.document.querySelectorAll('a').forEach((link) => {
      const href = link.getAttribute('href') ?? '';
      if (!/\.md($|#)/i.test(href)) {
        if (/^https?:/i.test(href)) {
          link.target = '_blank';
          link.rel = 'noreferrer';
        }
        return;
      }

      link.addEventListener('click', (event) => {
        event.preventDefault();
        const fileName = href.split('#')[0].split('/').pop().replace(/\.md$/i, '');
        const targetSlug = fileToSlug.get(normalize(fileName)) || titleToSlug.get(normalize(link.textContent));
        if (targetSlug) showSection(targetSlug);
      });
    });
  }

  function filterNavigation(query) {
    const normalizedQuery = normalize(query);
    const visibleGroups = new Set();

    document.querySelectorAll('.nav-link').forEach((link) => {
      const visible = !normalizedQuery || link.dataset.search.includes(normalizedQuery);
      link.classList.toggle('hidden', !visible);
      if (visible) visibleGroups.add(link.dataset.group);
    });

    document.querySelectorAll('.nav-group').forEach((group) => {
      group.classList.toggle('hidden', !visibleGroups.has(group.dataset.group));
    });
  }

  function showToast(message) {
    window.clearTimeout(toastTimer);
    elements.toast.textContent = message;
    elements.toast.classList.add('visible');
    toastTimer = window.setTimeout(() => elements.toast.classList.remove('visible'), 1800);
  }

  function openMenu() {
    elements.sidebar.classList.add('open');
    elements.backdrop.hidden = false;
  }

  function closeMenu() {
    elements.sidebar.classList.remove('open');
    elements.backdrop.hidden = true;
  }

  function updateProgress() {
    const scrollable = document.documentElement.scrollHeight - window.innerHeight;
    const percentage = scrollable <= 0 ? 0 : Math.min(100, (window.scrollY / scrollable) * 100);
    elements.progressBar.style.width = `${percentage}%`;
  }

  elements.searchInput.addEventListener('input', (event) => filterNavigation(event.target.value));
  elements.menuButton.addEventListener('click', openMenu);
  elements.backdrop.addEventListener('click', closeMenu);
  elements.printButton.addEventListener('click', () => window.print());
  elements.copyLinkButton.addEventListener('click', async () => {
    try {
      await navigator.clipboard.writeText(window.location.href);
      showToast('Đã sao chép link trang');
    } catch {
      showToast('Không thể sao chép tự động');
    }
  });
  window.addEventListener('scroll', updateProgress, { passive: true });
  window.addEventListener('hashchange', () => showSection(window.location.hash.slice(1), false));

  document.addEventListener('keydown', (event) => {
    if (event.key === '/' && document.activeElement !== elements.searchInput) {
      event.preventDefault();
      elements.searchInput.focus();
    }
    if (event.key === 'Escape') {
      elements.searchInput.blur();
      closeMenu();
    }
    if (event.altKey && event.key === 'ArrowLeft') elements.previousButton.click();
    if (event.altKey && event.key === 'ArrowRight') elements.nextButton.click();
  });

  buildNavigation();
  showSection(window.location.hash.slice(1) || guide.sections[0].slug, false);
})();
