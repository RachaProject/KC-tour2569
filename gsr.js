/* แทน google.script.run ของ Apps Script: ส่งคำสั่งไปที่ Web app ด้วย fetch
   ใช้แบบเดิมได้ทุกอย่าง: google.script.run.withSuccessHandler(ok).withFailureHandler(fail).ชื่อคำสั่ง(...)
   ส่งแบบ text/plain เพื่อไม่ติด CORS preflight กับ Apps Script */
(function () {
  function post(fn, args) {
    var ctl = typeof AbortController !== 'undefined' ? new AbortController() : null;
    var t = ctl ? setTimeout(function () { ctl.abort(); }, 180000) : null;
    return fetch(window.TOUR_CONFIG.API_URL, {
      method: 'POST', body: JSON.stringify({ fn: fn, args: args }),
      headers: { 'Content-Type': 'text/plain;charset=utf-8' }, credentials: 'omit', redirect: 'follow', signal: ctl ? ctl.signal : undefined
    }).then(function (r) {
      if (!r.ok) throw new Error('เซิร์ฟเวอร์ตอบกลับผิดพลาด (' + r.status + ') ลองใหม่อีกครั้ง');
      return r.text();
    }).then(function (txt) {
      var j; try { j = JSON.parse(txt); } catch (e) { throw new Error('เซิร์ฟเวอร์ไม่ว่าง ลองใหม่อีกครั้ง'); }
      if (j.error) throw new Error(j.error);
      return j.r;
    }, function (e) {
      if (e && e.name === 'AbortError') throw new Error('ใช้เวลานานเกินไป ตรวจสอบอินเทอร์เน็ตแล้วลองใหม่');
      if (e && /fetch|network|Load failed/i.test(String(e.message))) throw new Error('เชื่อมต่อไม่ได้ ตรวจสอบอินเทอร์เน็ตแล้วลองใหม่');
      throw e;
    }).finally(function () { if (t) clearTimeout(t); });
  }
  function runner(ok, fail) {
    return new Proxy({}, {
      get: function (_, k) {
        if (k === 'withSuccessHandler') return function (f) { return runner(f, fail); };
        if (k === 'withFailureHandler') return function (f) { return runner(ok, f); };
        if (k === 'withUserObject') return function () { return runner(ok, fail); };
        return function () {
          var args = Array.prototype.slice.call(arguments);
          post(String(k), args).then(function (r) { if (ok) ok(r); }, function (e) { if (fail) fail(e); else console.error(e); });
        };
      }
    });
  }
  window.google = window.google || {};
  window.google.script = { run: runner(null, null) };
})();
