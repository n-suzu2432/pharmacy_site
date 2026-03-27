// スクロール時ヘッダーに影
const header = document.getElementById('header');
window.addEventListener('scroll', () => {
  header.classList.toggle('scrolled', window.scrollY > 10);
}, { passive: true });

// ハンバーガーメニュー
const hamburger = document.getElementById('hamburger');
const nav = document.getElementById('nav');
hamburger.addEventListener('click', () => {
  const isOpen = hamburger.classList.toggle('open');
  nav.classList.toggle('open', isOpen);
  hamburger.setAttribute('aria-expanded', isOpen);
});

// カテゴリーバッジを動的生成
const categoryLabels = {
  disease:   { label: '病気・予防', cls: 'badge-disease' },
  food:      { label: '食事・栄養', cls: 'badge-food' },
  lifestyle: { label: '生活習慣',   cls: 'badge-lifestyle' },
};
document.querySelectorAll('.card[data-category]').forEach(card => {
  const cat = card.dataset.category;
  const info = categoryLabels[cat];
  if (!info) return;
  const wrap = card.querySelector('.card-img-wrap');
  if (!wrap) return;
  const badge = document.createElement('span');
  badge.className = `card-badge ${info.cls}`;
  badge.textContent = info.label;
  wrap.appendChild(badge);
});

// カード
const cards = [...document.querySelectorAll('.card')];
const countDisplay = document.getElementById('article-count');
const paginationEl = document.getElementById('pagination');

const PAGE_LIMIT = 9;
let currentPage = 0;
let currentCat = 'all';
let currentKeyword = '';

// 現在のフィルター条件で表示すべきカードを返す
function getFilteredCards() {
  return cards.filter(card => {
    const catMatch = currentCat === 'all' || card.dataset.category === currentCat;
    const title = card.querySelector('.card-title, .card-title--light')?.textContent.toLowerCase() || '';
    const desc  = card.querySelector('.card-desc')?.textContent.toLowerCase() || '';
    const kwMatch = !currentKeyword || title.includes(currentKeyword) || desc.includes(currentKeyword);
    return catMatch && kwMatch;
  });
}

// フィルターを適用して再描画
function applyFilters() {
  const filtered = getFilteredCards();

  // 全カードを一旦非表示
  cards.forEach(c => {
    c.classList.add('card-hidden-extra');
    c.classList.remove('hidden');
  });

  // フィルター外のカードに hidden を付与
  cards.forEach(c => {
    const inFiltered = filtered.includes(c);
    c.classList.toggle('hidden', !inFiltered);
  });

  showPage(0, filtered);
}

// ページ表示
function showPage(pageIndex, filteredCards) {
  currentPage = pageIndex;

  const pageCards = filteredCards.slice(pageIndex * PAGE_LIMIT, (pageIndex + 1) * PAGE_LIMIT);

  // フィルター済みカードの card-hidden-extra を制御
  filteredCards.forEach((card, i) => {
    const onThisPage = Math.floor(i / PAGE_LIMIT) === pageIndex;
    card.classList.toggle('card-hidden-extra', !onThisPage);
  });

  if (countDisplay) countDisplay.textContent = filteredCards.length;

  renderPagination(filteredCards);
}

// ページネーション描画
function renderPagination(filteredCards) {
  if (!paginationEl) return;
  const totalPages = Math.ceil(filteredCards.length / PAGE_LIMIT);
  paginationEl.innerHTML = '';
  if (totalPages <= 1) return;

  for (let i = 0; i < totalPages; i++) {
    const btn = document.createElement('button');
    btn.className = 'page-btn' + (i === currentPage ? ' active' : '');
    btn.textContent = i + 1;
    btn.addEventListener('click', () => {
      showPage(i, filteredCards);
      window.scrollTo({ top: document.getElementById('articles').offsetTop - 80, behavior: 'smooth' });
    });
    paginationEl.appendChild(btn);
  }
}

// カテゴリータブ
const catTabs = document.querySelectorAll('.cat-tab');
catTabs.forEach(tab => {
  tab.addEventListener('click', () => {
    currentCat = tab.dataset.cat;
    catTabs.forEach(t => t.classList.remove('active'));
    tab.classList.add('active');
    applyFilters();
  });
});

// キーワード検索
const searchInput = document.querySelector('.search-input');
if (searchInput) {
  searchInput.addEventListener('input', () => {
    currentKeyword = searchInput.value.trim().toLowerCase();
    applyFilters();
  });
}

// 初期表示
applyFilters();

// カードクリックでページ遷移
cards.forEach(card => {
  const link = card.querySelector('.card-link');
  if (!link) return;
  card.addEventListener('click', () => {
    window.location.href = link.href;
  });
});

// スクロールアニメーション
const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('fade-in');
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.08 });

cards.forEach(card => observer.observe(card));

