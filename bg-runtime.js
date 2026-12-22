// ===== Display background and colors for the phone-game screens =====
// Reads the same list (backgrounds.js) and the same Display Background choice that Fandom Feud uses,
// so one dropdown changes the look of every display. Used by display.html and future game displays.
//
// Needs on the page: backgrounds.js, effects.js (optional), the Firebase scripts and players.js.
//   FFBackground.init(displayElement, videoElement, logoElement)

(function () {
  var BACKGROUNDS = window.BACKGROUNDS || [{ id: 'black', label: 'Plain Black', color: '#000' }];
  var DEFAULT_BACKGROUND = window.DEFAULT_BACKGROUND || BACKGROUNDS[0].id;
  var applied = [];

  function apply(display, video, logo, id) {
    var opt = BACKGROUNDS.find(function (b) { return b.id === id; }) ||
              BACKGROUNDS.find(function (b) { return b.id === DEFAULT_BACKGROUND; }) || BACKGROUNDS[0];
    display.setAttribute('data-bg', opt.id);
    display.style.backgroundColor = opt.color || '#000';
    applied.forEach(function (n) { display.style.removeProperty(n); });
    applied = [];
    Object.keys(opt.theme || {}).forEach(function (key) {
      display.style.setProperty('--' + key, opt.theme[key]);
      applied.push('--' + key);
    });
    if (logo) {
      if (opt.logo) {
        if (logo.getAttribute('src') !== opt.logo) logo.setAttribute('src', opt.logo);
        logo.style.opacity = opt.logoOpacity != null ? opt.logoOpacity : 0.2;
        logo.style.display = 'block';
      } else { logo.style.display = 'none'; logo.removeAttribute('src'); }
    }
    if (window.FFEffects) FFEffects.set(opt.effect, display);
    display.style.backgroundImage = opt.image ? 'url("' + opt.image + '")' : 'none';
    display.style.backgroundSize = 'cover';
    display.style.backgroundPosition = 'center';
    if (video) {
      if (opt.video) {
        video.style.display = 'block';
        if (video.getAttribute('src') !== opt.video) {
          video.setAttribute('src', opt.video);
          var p = video.play(); if (p && p.catch) p.catch(function () {});
        }
      } else {
        video.style.display = 'none';
        if (video.getAttribute('src')) { video.pause(); video.removeAttribute('src'); video.load(); }
      }
    }
    try { localStorage.setItem('mrBackground', opt.id); } catch (e) {}
  }

  window.FFBackground = {
    init: function (display, video, logo) {
      try { var c = localStorage.getItem('mrBackground'); if (c) apply(display, video, logo, c); } catch (e) {}
      firebase.database().ref('mobrule/background').on('value', function (s) { apply(display, video, logo, s.val()); });
    }
  };
})();
