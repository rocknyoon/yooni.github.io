(function () {
  var NAME = '조윤서 | Portfolio';
  var PDF_NAME = 'Choyoonseo_Portfolio'; // PDF 저장 시 기본 파일명
  var closed = [];

  // PDF 다운로드: 인쇄창을 열고 '대상 > PDF로 저장' 선택
  document.getElementById('pdf').addEventListener('click', function () { window.print(); });

  // 인쇄 직전: 접힌 토글 모두 펼치고, 파일명을 PDF_NAME으로
  window.addEventListener('beforeprint', function () {
    document.title = PDF_NAME;
    closed = [].filter.call(document.querySelectorAll('details'), function (d) { return !d.open; });
    closed.forEach(function (d) { d.open = true; });
  });
  window.addEventListener('afterprint', function () {
    document.title = NAME;
    closed.forEach(function (d) { d.open = false; });
    closed = [];
  });

  // 상단/우측 메뉴: 현재 위치 표시 (상단 메뉴는 아래 밑줄)
  var groups = [].slice.call(document.querySelectorAll('.top, .float'));
  function setActive(id) {
    groups.forEach(function (g) {
      [].forEach.call(g.querySelectorAll('a'), function (a) {
        a.classList.toggle('on', a.getAttribute('href') === '#' + id);
      });
    });
  }
  var ids = ['about', 'skills', 'experiences', 'projects'];
  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) { if (e.isIntersecting) setActive(e.target.id); });
    }, { rootMargin: '-40% 0px -55% 0px' });
    ids.forEach(function (id) { var t = document.getElementById(id); if (t) io.observe(t); });
  }

  // 맨 위로 버튼: 스크롤 내리면 나타나고, 누르면 맨 위로
  var topBtn = document.getElementById('to-top');
  if (topBtn) {
    var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    var toggleTop = function () { topBtn.classList.toggle('show', window.scrollY > 500); };
    window.addEventListener('scroll', toggleTop, { passive: true });
    toggleTop();
    topBtn.addEventListener('click', function () {
      window.scrollTo({ top: 0, behavior: reduce ? 'auto' : 'smooth' });
    });
  }
})();
