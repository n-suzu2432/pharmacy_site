// ハンバーガーメニュー
const hamburger = document.getElementById('hamburger');
const nav = document.getElementById('nav');
hamburger.addEventListener('click', () => {
  const isOpen = hamburger.classList.toggle('open');
  nav.classList.toggle('open', isOpen);
  hamburger.setAttribute('aria-expanded', isOpen);
});

// URLパラメーターから記事IDを取得
const params = new URLSearchParams(location.search);
const id = parseInt(params.get('id'), 10);
const article = ARTICLES.find(a => a.id === id);

if (article) {
  // ページタイトル
  document.title = article.title + ' | ヘルシーライフ情報 | ふかせ調剤薬局';

  // パンくずリスト
  document.getElementById('breadcrumb-title').textContent = article.title;

  // バッジ
  const badge = document.getElementById('detail-badge');
  badge.textContent = article.badgeLabel;
  badge.className = 'card-badge detail-badge ' + article.badgeClass;

  // 日付・タイトル・画像・本文
  document.getElementById('detail-date').textContent = article.dateLabel;
  document.getElementById('detail-date').setAttribute('datetime', article.date);
  document.getElementById('detail-title').textContent = article.title;
  const img = document.getElementById('detail-img');
  img.src = article.img;
  img.alt = article.title;
  img.onerror = () => { img.src = 'images/placeholder.svg'; };
  document.getElementById('detail-body').innerHTML = article.body;

  // 関連記事（同カテゴリーの他記事 最大3件）
  const related = ARTICLES.filter(a => a.category === article.category && a.id !== article.id).slice(0, 3);
  const grid = document.getElementById('related-grid');
  if (related.length === 0) {
    grid.closest('.related').style.display = 'none';
  } else {
    grid.innerHTML = related.map(r => `
      <article class="card">
        <a href="detail.html?id=${r.id}" class="card-link">
          <div class="card-img-wrap">
            <img src="${r.img}" alt="${r.title}" class="card-img" loading="lazy"
                 onerror="this.src='images/placeholder.svg'">
            <span class="card-badge ${r.badgeClass}">${r.badgeLabel}</span>
          </div>
          <div class="card-body">
            <time class="card-date" datetime="${r.date}">${r.dateLabel}</time>
            <h2 class="card-title">${r.title}</h2>
            <p class="card-desc">${r.desc}</p>
            <span class="card-more">続きを読む →</span>
          </div>
        </a>
      </article>
    `).join('');
  }
} else {
  // 記事が見つからない場合
  document.getElementById('detail-article').innerHTML = `
    <p style="text-align:center; padding: 48px 0; color: var(--color-muted);">
      記事が見つかりませんでした。<br>
      <a href="index.html" style="color: var(--color-primary); font-weight: bold;">一覧に戻る</a>
    </p>
  `;
}
