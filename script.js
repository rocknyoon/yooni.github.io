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

  // 우측 플로팅 메뉴: 현재 위치 표시
  var links = [].slice.call(document.querySelectorAll('.float a'));
  var targets = links.map(function (a) { return document.querySelector(a.getAttribute('href')); });
  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting) {
          var i = targets.indexOf(e.target);
          links.forEach(function (l, n) { l.classList.toggle('on', n === i); });
        }
      });
    }, { rootMargin: '-40% 0px -55% 0px' });
    targets.forEach(function (t) { if (t) io.observe(t); });
  }
})();
