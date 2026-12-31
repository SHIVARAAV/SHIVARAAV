var base = document.currentScript.src;
var realOpen = window.open;
window.open = function (url) {
  var m = String(url).match(/drive\.google\.com\/(?:file\/d\/+|open\?id=|uc\?(?:[^#]*&)?id=)([\w-]+)/);
  if (!m) return realOpen.apply(window, arguments);
  location.href = new URL('viewer.html?id=' + m[1], base).href;
  return null;
};

// App download link: सिर्फ़ यहीं बदलना होता है
var APP_URL = 'https://github.com/SHIVARAAV/SHIVARAAV/releases/latest/download/shivaraav_apk.apk';
document.querySelectorAll('a[href*=".apk"]').forEach(function (a) {
  a.href = APP_URL;
});
