document.addEventListener('DOMContentLoaded', () => {
  const header = document.querySelector('.site-header');
  const menuBtn = document.querySelector('.menu-btn');
  const nav = document.querySelector('.main-nav');
  const sticky = document.querySelector('.sticky-line');
  const hero = document.querySelector('.hero');
  const lineSection = document.querySelector('#line');

  // スマホのメニュー
  const closeMenu = () => { nav.classList.remove('open'); menuBtn.setAttribute('aria-expanded', 'false'); };
  menuBtn?.addEventListener('click', () => {
    const open = nav.classList.toggle('open');
    menuBtn.setAttribute('aria-expanded', String(open));
  });
  nav?.querySelectorAll('a').forEach((a) => a.addEventListener('click', closeMenu));
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape') closeMenu(); });

  // スクロールしたらヘッダーに影
  const onScroll = () => header.classList.toggle('scrolled', window.scrollY > 8);
  onScroll();
  window.addEventListener('scroll', onScroll, { passive: true });

  // ふわっと出てくる
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const targets = document.querySelectorAll('.reveal, .line-card');
  if (reduce || !('IntersectionObserver' in window)) {
    targets.forEach((el) => el.classList.add('in'));
  } else {
    const io = new IntersectionObserver((entries) => {
      entries.forEach((en) => {
        if (en.isIntersecting) { en.target.classList.add('in'); io.unobserve(en.target); }
      });
    }, { threshold: 0.15, rootMargin: '0px 0px -40px 0px' });
    targets.forEach((el) => io.observe(el));
  }

  // スマホの下のLINEボタン：ヒーローを過ぎたら出す。公式LINEの説明の中では隠す（ボタンが重ならないように）
  if (sticky && 'IntersectionObserver' in window) {
    let pastHero = false; let inLine = false;
    const update = () => sticky.classList.toggle('show', pastHero && !inLine);
    new IntersectionObserver(([en]) => { pastHero = !en.isIntersecting; update(); }, { threshold: 0.1 }).observe(hero);
    new IntersectionObserver(([en]) => { inLine = en.isIntersecting; update(); }, { threshold: 0.25 }).observe(lineSection);
  }
});
