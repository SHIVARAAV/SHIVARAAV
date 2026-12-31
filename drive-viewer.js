var base = document.currentScript.src;
var realOpen = window.open;
window.open = function (url) {
  var m = String(url).match(/drive\.google\.com\/(?:file\/d\/+|open\?id=|uc\?(?:[^#]*&)?id=)([\w-]+)/);
  if (!m) return realOpen.apply(window, arguments);
  location.href = new URL('viewer.html?id=' + m[1], base).href;
  return null;
};
