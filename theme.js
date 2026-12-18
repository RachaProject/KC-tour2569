/* ใส่รถบัสวิ่งในหน้ารอโหลด (#busy หน้าครู · #overlay หน้านักเรียน) · ข้อความเปลี่ยนผ่าน busyText() */
(function () {
  const BUS = '<div class="kcBus"><span class="cl">☁️</span><span class="cl b">☁️</span><svg viewBox="0 0 120 64"><rect x="4" y="8" width="104" height="40" rx="9" fill="#ffb703"/><rect x="4" y="34" width="104" height="6" fill="#fb8500"/><rect x="96" y="14" width="14" height="18" rx="4" fill="#bde0fe"/><g fill="#bde0fe"><rect x="12" y="14" width="16" height="14" rx="3"/><rect x="32" y="14" width="16" height="14" rx="3"/><rect x="52" y="14" width="16" height="14" rx="3"/><rect x="72" y="14" width="16" height="14" rx="3"/></g><circle cx="109" cy="40" r="3" fill="#fff3b0"/><g class="wh"><circle cx="28" cy="50" r="8" fill="#22223b"/><circle cx="28" cy="50" r="3" fill="#e5e5e5"/><rect x="27" y="43" width="2" height="14" fill="#e5e5e5"/></g><g class="wh"><circle cx="86" cy="50" r="8" fill="#22223b"/><circle cx="86" cy="50" r="3" fill="#e5e5e5"/><rect x="85" y="43" width="2" height="14" fill="#e5e5e5"/></g></svg><div class="road"></div></div>';
  function init() {
    const b = document.getElementById('busy');
    if (b && !b.querySelector('.kcBus')) { const t = b.textContent.trim() || 'กำลังโหลด...'; b.innerHTML = BUS + '<div class="kcTxt" id="busyT"></div>'; document.getElementById('busyT').textContent = t; }
    const o = document.getElementById('ovText');
    if (o && !document.querySelector('#overlay .kcBus')) o.insertAdjacentHTML('beforebegin', BUS);
  }
  window.busyText = t => { init(); const e = document.getElementById('busyT'); if (e) e.textContent = t; };
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init); else init();
})();

/* กันฉีกคำไทยบนมือถือ: ห่อคำประสมที่ใช้บ่อยด้วย <span class="kcw"> (ห้ามตัดกลางคำ) และเว้นวรรคแบบไม่ตัด (NBSP) ระหว่างคำกับตัวเลข
   ทำเฉพาะข้อความที่แสดงผล ไม่แตะช่องกรอก (input/textarea) และข้อความที่คัดลอกไป LINE (สร้างจากโค้ด ไม่ได้อ่านจากหน้าจอ) */
(function () {
  const W = ['ทัศนศึกษา','ปีการศึกษา','คัดลอก','ความพึงพอใจ','พึงพอใจ','ขออนุญาต','ใบอนุญาต','ไม่อนุญาต','ค้นคว้า','ออนไลน์','เช็กชื่อ','ขึ้นรถ',
    'สิ่งที่ได้เรียนรู้','ที่ได้เรียนรู้','เรียนรู้','ห้องของฉัน','ยังไม่ส่ง','ยังไม่ครบ','ส่งแล้ว','ส่งช้า','ส่งงาน','ส่งรูป','นักเรียน','ผู้ปกครอง','กำหนดส่ง',
    'วันเดินทาง','เดินทาง','รายชื่อ','ยืนยัน','แบบประเมิน','ประเมิน','ติดตาม','บันทึก','ครูที่ปรึกษา','ที่ปรึกษา','หัวหน้าระดับ','หัวหน้ากิจกรรม',
    'กิจกรรม','รหัสผ่าน','ภาพรวม','รายละเอียด','รายห้อง','ไม่ได้ไป','ขาดเรียนนาน','ไม่มีตัวตน','ออกกลางคัน','ย้ายโรงเรียน','โรงเรียน','กุดชุมวิทยาคม',
    'สถานที่','อินเทอร์เน็ต','รูปถ่าย','รูปรวม','ข้อความ','แดชบอร์ด','ครบแล้ว','ตรวจสอบ','เข้าระบบ','ออกจากระบบ','หน้าแรก','คันรถ','ใบลงทะเบียน',
    'ลงทะเบียน','เอกสาร','สรุปผล','แตะที่นี่','อย่างน้อย','รีเซ็ต','กำลังโหลด','กำลังส่ง','ตัวอักษร','ธันวาคม','พฤศจิกายน','วันจันทร์','วันอังคาร',
    'วันพุธ','วันพฤหัสบดี','วันศุกร์','วันเสาร์','วันอาทิตย์','ผู้ไป','ไม่ไป','ห้องเรียน','ล่วงหน้า','อัตโนมัติ','กลุ่มนี้','ค้างส่ง','ยอดค้างส่ง','ไม่ต้อง','ตามงาน','ทำงาน','ศึกษา','ระบบ','คุณครู','หัวหน้า','รายงาน','แยกคัน','หลายคัน','หลายวัน','วันที่','เลยกำหนด','ยังส่งได้','ส่งได้','ยืดเวลา','ครั้งแรก','หลังวันเดินทาง','ภายใน','เพื่อแจ้ง','ที่นี่','ตั้งเป็น','ไว้ก่อน','แล้วกด','ที่ไม่มา','ให้ไป','แทน','ขาด/ลา','ใบขออนุญาต','พร้อมรูป','สำหรับครู','ตอบได้','เลือกชื่อ','ป้าย','อาคาร','สิ่งที่จัดแสดง','จัดแสดง','ไม่จำเป็น','จำเป็นต้อง','เห็นหน้า','ตัวเอง','ถ้าไม่มี','รูปจริง','จริง ๆ','แตะเพื่อ','เลือกรูป','ตรวจรหัส','ไม่ใช่','ของเรา','อีกครั้ง','รวบรวม','สมัครใจ','ได้รับ','เห็นนักเรียน','ยกเลิก','หมายเหตุ','ข้อความติดตาม','กลับมาเรียน','ผู้ตอบ','โครงการ','คนนั้น','ท้ายรายการ','สมุดบันทึก','ส่งต่อ','ผู้ควบคุม','ครูผู้ควบคุม','ครูประจำรถ','เช็กลิสต์','หน้าเดียว','นำเสนอ','กำหนดการ','ยังไม่ได้รับ','ไม่อนุญาต','ผู้มีชื่อไป','ระดับชั้น','ประสงค์ไป','ไม่ประสงค์ไป','ศึกษาดูงาน','ดูงาน']
    .sort((a, b) => b.length - a.length);
  const RX = new RegExp('(' + W.join('|') + ')');
  const UNIT = /(\d[\d/.,%:]*) (คน|ห้อง|คัน|วัน|ครั้ง|ชม\.|นาที|ตัว|รูป|จาก|น\.|บาท)/g;
  const FLEX = '.lg,.st,.pill,.chip,.seg,.tot b,.ti,.zsbx,.kcBus';
  const SKIP = { INPUT: 1, TEXTAREA: 1, SCRIPT: 1, STYLE: 1, SELECT: 1, OPTION: 1, PRE: 1, CODE: 1 };
  function sp(s) {
    return s.replace(/ · /g, '\u00A0· ')                              // จุดคั่นติดคำหน้า ตัดหลังจุด
      .replace(/([^\s\d·|,(]) (?=\d)/g, '$1\u00A0')                  // คำ + ตัวเลข: "มา 25" "ส่ง 3/7"
      .replace(UNIT, '$1\u00A0$2')                                     // ตัวเลข + หน่วย: "3 คน" "1/3 ห้อง"
      .replace(/(\d) (จาก) (\d)/g, '$1\u00A0$2\u00A0$3')
      .replace(/(\p{Extended_Pictographic}\uFE0F?) /gu, '$1\u00A0');   // อีโมจิไม่อยู่บรรทัดเดี่ยว
  }
  function fixNode(n) {
    const p = n.parentNode;
    if (!p || SKIP[p.nodeName] || p.isContentEditable || (p.classList && p.classList.contains('kcw'))) return;
    if (!/[\u0E00-\u0E7F\d]/.test(n.data)) return;
    const t = sp(n.data); if (t !== n.data) n.data = t;
    const parts = t.split(RX); if (parts.length < 2) return;
    if (p.closest && p.closest(FLEX)) return;   // ป้าย/ปุ่มแบบ flex ไม่ต้องห่อ (เช็กจากคลาส ไม่คำนวณสไตล์ จะได้เร็ว)
    const f = document.createDocumentFragment();
    parts.forEach((x, i) => { if (!x) return; if (i % 2) { const e = document.createElement('span'); e.className = 'kcw'; e.textContent = x; f.appendChild(e); } else f.appendChild(document.createTextNode(x)); });
    p.replaceChild(f, n);
  }
  function walk(root) {
    if (!root) return;
    if (root.nodeType === 3) return fixNode(root);
    if (root.nodeType !== 1 || SKIP[root.nodeName]) return;
    const tw = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
    const list = []; while (tw.nextNode()) list.push(tw.currentNode);
    list.forEach(fixNode);
  }
  function start() {
    walk(document.body);
    let q = [], on = false;   // รวมการเปลี่ยนแปลงทั้งเฟรมแล้วจัดการทีเดียว
    const run = () => { on = false; const list = q; q = []; list.forEach(n => n.isConnected && walk(n)); };
    new MutationObserver(ms => { ms.forEach(m => { if (m.type === 'characterData') q.push(m.target); else m.addedNodes.forEach(n => q.push(n)); });
      if (!on && q.length) { on = true; requestAnimationFrame(run); } }).observe(document.body, { childList: true, subtree: true, characterData: true });
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start); else start();
})();
