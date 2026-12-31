var base = document.currentScript.src;
document.addEventListener('click', function (e) {
  var a = e.target.closest('a[href]');
  if (!a || !a.href.includes('drive.google.com')) return;
  var m = a.href.match(/\/file\/d\/([\w-]+)/) || a.href.match(/[?&]id=([\w-]+)/);
  if (!m) return;
  e.preventDefault();
  location.href = new URL('viewer.html?id=' + m[1], base).href;
}, true);
