/* 앱 설치(홈 화면에 추가) 버튼 */
(function () {
  'use strict';
  var btn = document.getElementById('installBtn'), sheet = document.getElementById('sheet');
  var body = document.getElementById('sheetBody'), deferred = null;
  var ua = navigator.userAgent || '';
  var standalone = (window.matchMedia && window.matchMedia('(display-mode: standalone)').matches) || window.navigator.standalone === true;
  var isIOS = /iPad|iPhone|iPod/.test(ua) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
  var inApp = /KAKAOTALK|NAVER\(inapp|Instagram|FBAN|FBAV|Line\//i.test(ua);
  var isAndroid = /Android/i.test(ua);

  if ('serviceWorker' in navigator) {
    window.addEventListener('load', function () { navigator.serviceWorker.register('sw.js').catch(function () {}); });
  }
  if (standalone) return;

  function toast(msg) {
    var t = document.getElementById('toast'); t.textContent = msg; t.classList.add('show');
    setTimeout(function () { t.classList.remove('show'); }, 2600);
  }
  function guide(html) { body.innerHTML = html; sheet.hidden = false; }
  document.getElementById('sheetClose').addEventListener('click', function () { sheet.hidden = true; });
  sheet.addEventListener('click', function (e) { if (e.target === sheet) sheet.hidden = true; });

  window.addEventListener('beforeinstallprompt', function (e) { e.preventDefault(); deferred = e; btn.hidden = false; });
  window.addEventListener('appinstalled', function () { deferred = null; btn.hidden = true; toast('앱을 설치했어요! 홈 화면에서 열어 보세요.'); });

  /* 설치 창을 띄울 수 없는 환경에서도 방법을 안내하려고 버튼은 보여 준다 */
  if (isIOS || inApp || isAndroid) btn.hidden = false;

  btn.addEventListener('click', function () {
    if (deferred) {
      deferred.prompt();
      deferred.userChoice.then(function () { deferred = null; }).catch(function () {});
      return;
    }
    if (inApp) {
      guide('<ol><li>지금은 카카오톡 같은 앱 안의 화면이라 설치가 안 돼요.</li><li>오른쪽 위나 아래의 <b>점 세 개(⋮ 또는 ···)</b>를 눌러요.</li><li><b>다른 브라우저로 열기</b>를 눌러 크롬이나 사파리에서 열어요.</li><li>거기서 <b>앱 설치</b> 버튼을 다시 눌러요.</li></ol>');
    } else if (isIOS) {
      guide('<ol><li>사파리 화면 아래(또는 위)의 <b>공유 버튼</b>(네모에서 화살표가 올라가는 모양)을 눌러요.</li><li>목록을 내려 <b>홈 화면에 추가</b>를 눌러요.</li><li>오른쪽 위 <b>추가</b>를 누르면 홈 화면에 아이콘이 생겨요.</li></ol><p>아이폰은 사파리에서만 홈 화면에 추가할 수 있어요.</p>');
    } else {
      guide('<ol><li>크롬 오른쪽 위의 <b>점 세 개(⋮)</b>를 눌러요.</li><li><b>홈 화면에 추가</b> 또는 <b>앱 설치</b>를 눌러요.</li><li><b>설치</b>를 누르면 홈 화면에 아이콘이 생겨요.</li></ol><p>이미 설치했다면 홈 화면의 아이콘으로 열어 주세요.</p>');
    }
  });
})();
