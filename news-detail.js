// ハンバーガーメニュー
const hamburger = document.getElementById('hamburger');
const nav = document.getElementById('nav');
hamburger.addEventListener('click', () => {
  const isOpen = hamburger.classList.toggle('open');
  nav.classList.toggle('open', isOpen);
  hamburger.setAttribute('aria-expanded', isOpen);
});

// URLパラメーターから記事IDを取得して表示
const params = new URLSearchParams(location.search);
const id = parseInt(params.get('id'), 10);
const item = NEWS.find(n => n.id === id);

if (item) {
  document.title = item.title + ' | お知らせ | みんなの調剤薬局';
  document.getElementById('breadcrumb-title').textContent = item.title;
  document.getElementById('news-date').textContent = item.dateLabel;
  document.getElementById('news-date').setAttribute('datetime', item.date);
  document.getElementById('news-title').textContent = item.title;
  document.getElementById('news-body').innerHTML = item.body;
} else {
  document.getElementById('news-article').innerHTML = `
    <p style="text-align:center; padding:48px 0; color:var(--color-muted);">
      記事が見つかりませんでした。<br>
      <a href="news.html" style="color:var(--color-primary);font-weight:bold;">一覧に戻る</a>
    </p>
  `;
}
