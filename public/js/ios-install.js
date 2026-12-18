(function () {
  var ua = navigator.userAgent || '';
  var isIOS = /iPad|iPhone|iPod/.test(ua) ||
              (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
  var isStandalone = window.navigator.standalone === true ||
                     (window.matchMedia && matchMedia('(display-mode: standalone)').matches);
  if (!isIOS || isStandalone) return;
  try { if (localStorage.getItem('lunasIosInstallHidden') === '1') return; } catch (e) {}

  var btn = document.createElement('button');
  btn.textContent = 'Install app';
  btn.style.cssText = 'position:fixed;right:16px;bottom:16px;z-index:99999;background:#D9480F;color:#fff;border:0;border-radius:999px;padding:14px 22px;font:700 17px Arial,sans-serif;box-shadow:0 4px 14px rgba(0,0,0,.3)';

  var box = document.createElement('div');
  box.style.cssText = 'display:none;position:fixed;inset:0;z-index:100000;background:rgba(0,0,0,.55);align-items:center;justify-content:center;padding:20px';
  box.innerHTML =
    '<div style="background:#fff;border-radius:20px;max-width:420px;width:100%;padding:26px;font-family:Arial,sans-serif;color:#2B1A0B">' +
    '<h2 style="margin:0 0 14px;font-size:24px">Install Luna\'s POS</h2>' +
    '<ol style="margin:0 0 18px 22px;padding:0;font-size:19px;line-height:1.6">' +
    '<li>Tap the <b>Share</b> button (square with an arrow) in Safari.</li>' +
    '<li>Scroll down and tap <b>Add to Home Screen</b>.</li>' +
    '<li>Turn on <b>Open as Web App</b> if you see it.</li>' +
    '<li>Tap <b>Add</b>.</li></ol>' +
    '<button id="lunasIosClose" style="width:100%;background:#FFEC02;border:0;border-radius:12px;padding:14px;font:700 18px Arial,sans-serif;color:#2B1A0B">OK</button>' +
    '<button id="lunasIosHide" style="width:100%;background:none;border:0;padding:12px 0 0;font:16px Arial,sans-serif;color:#7A6650">Don\'t show this again</button>' +
    '</div>';

  function show() { box.style.display = 'flex'; }
  function hide() { box.style.display = 'none'; }
  btn.addEventListener('click', show);

  function init() {
    document.body.appendChild(btn);
    document.body.appendChild(box);
    box.querySelector('#lunasIosClose').addEventListener('click', hide);
    box.querySelector('#lunasIosHide').addEventListener('click', function () {
      try { localStorage.setItem('lunasIosInstallHidden', '1'); } catch (e) {}
      hide(); btn.remove();
    });
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init); else init();
})();
