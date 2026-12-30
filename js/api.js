/* Menghubungkan tampilan ini dengan data di Google Apps Script. */
window.google = { script: {
  get run() {
    var ok = function () { }, no = function () { }, p = {};
    p.withSuccessHandler = function (f) { ok = f; return p; }; p.withFailureHandler = function (f) { no = f; return p; };
    ['getPublicData', 'getFlyers', 'getFlyer', 'getMedia', 'downloadDoctorPhotos', 'pingSync', 'chatAbe', 'siteLogin', 'siteNewPassword', 'siteCall'].forEach(function (k) {
      p[k] = function () {
        fetch(API_URL, { method: 'POST', credentials: 'omit', body: JSON.stringify([k, [].slice.call(arguments)]) })
          .then(function (r) { if (!r.ok) throw 0; return r.json(); }).catch(function () { return { e: 'Data belum dapat dimuat. Periksa koneksi internet, lalu coba lagi.' }; })
          .then(function (r) { if (r.e) no({ message: r.e }); else ok(r.v); });
      };
    });
    return p;
  },
  history: {
    push: function (s, q) { var t = new URLSearchParams(q).toString(); history.pushState(s, '', location.pathname + (t ? '?' + t : '')); },
    setChangeHandler: function (f) { addEventListener('popstate', function () { f({ location: { parameter: Object.fromEntries(new URLSearchParams(location.search)) } }); }); }
  }
} };
