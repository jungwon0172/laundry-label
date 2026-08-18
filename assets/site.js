// site.js — shared across all pages: cookie consent banner
(function () {
  var STORAGE_KEY = 'labeldecoder_cookie_consent'; // 'accepted' | 'declined'

  function injectBanner() {
    var el = document.createElement('div');
    el.id = 'cookieBanner';
    el.innerHTML =
      '<span>이 사이트는 서비스 개선과 맞춤 광고 제공을 위해 쿠키를 사용해요. ' +
      '자세한 내용은 <a href="' + relPrefix() + 'privacy.html">개인정보처리방침</a>에서 확인하실 수 있어요.</span>' +
      '<span class="cb-actions">' +
      '<button id="cbDecline" type="button">거부</button>' +
      '<button id="cbAccept" type="button">동의</button>' +
      '</span>';
    document.body.appendChild(el);
    requestAnimationFrame(function () {
      el.classList.add('show');
    });

    document.getElementById('cbAccept').addEventListener('click', function () {
      localStorage.setItem(STORAGE_KEY, 'accepted');
      hideBanner(el);
    });
    document.getElementById('cbDecline').addEventListener('click', function () {
      localStorage.setItem(STORAGE_KEY, 'declined');
      hideBanner(el);
    });
  }

  function hideBanner(el) {
    el.classList.remove('show');
    setTimeout(function () {
      el.remove();
    }, 300);
  }

  // Detect whether this page lives in a subfolder to build a correct relative link.
  // All current pages are at site root, so this stays empty; kept for future subpages.
  function relPrefix() {
    return '';
  }

  document.addEventListener('DOMContentLoaded', function () {
    try {
      var consent = localStorage.getItem(STORAGE_KEY);
      if (!consent) injectBanner();
    } catch (e) {
      // localStorage unavailable (e.g. privacy mode) — skip banner silently.
    }
  });
})();
