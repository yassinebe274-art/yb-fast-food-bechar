// script.js — تفاعل عناصر الصفحة وإدارة localStorage
// نسخة نظيفة لإصلاح مشكلة عدم الاستجابة عند الضغط على أزرار إضافة/التحقق
document.addEventListener('DOMContentLoaded', function () {
  const PASSCODE = '8584786839';
  const STORAGE_KEY = 'yb_fast_food_restaurants_v1';

  const openAdd = document.getElementById('openAdd');
  const passModal = document.getElementById('passModal');
  const closeModal = document.getElementById('closeModal');
  const checkPass = document.getElementById('checkPass');
  const passInput = document.getElementById('passInput');
  const addForm = document.getElementById('addForm');
  const submitAdd = document.getElementById('submitAdd');
  const restaurantsList = document.getElementById('restaurantsList');
  const showRestaurants = document.getElementById('showRestaurants');
  const contactBtn = document.getElementById('contactBtn');
  const waLink = document.getElementById('waLink');

  function loadRestaurants() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return [];
      const parsed = JSON.parse(raw);
      return Array.isArray(parsed) ? parsed : [];
    } catch (e) {
      return [];
    }
  }
  function saveRestaurants(arr) {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(arr));
      return true;
    } catch (e) {
      alert('تعذّر حفظ المطعم على هذا الجهاز.');
      return false;
    }
  }

  function escapeHtml(text) {
    return String(text == null ? '' : text).replace(/[&<>"']/g, function (c) {
      return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c];
    });
  }

  function createWhatsAppLink(phone) {
    if (!phone) return (waLink && waLink.href) ? waLink.href : 'https://wa.me/213671361244';
    let cleaned = String(phone).replace(/\D/g, '');
    cleaned = cleaned.replace(/^0+/, '');
    if (cleaned.startsWith('213')) return 'https://wa.me/' + cleaned;
    if (!cleaned) return (waLink && waLink.href) ? waLink.href : 'https://wa.me/213671361244';
    return 'https://wa.me/213' + cleaned;
  }

  function renderRestaurants() {
    if (!restaurantsList) return;
    const arr = loadRestaurants();
    restaurantsList.innerHTML = '';
    if (!arr || arr.length === 0) {
      restaurantsList.innerHTML = '<p style="color:var(--muted-text)">لا توجد مطاعم مسجلة حالياً.</p>';
      return;
    }
    arr.forEach((r, idx) => {
      const div = document.createElement('div');
      div.className = 'restaurant';

      const info = document.createElement('div');
      info.className = 'info';
      const name = escapeHtml(r.name || '');
      const phone = escapeHtml(r.phone || '');
      const desc = escapeHtml(r.desc || '');
      info.innerHTML = `<div class="name">${name}</div><div class="phone">${phone}</div><div class="desc" style="margin-top:6px;color:var(--muted-text)">${desc}</div>`;

      const actions = document.createElement('div');
      actions.className = 'actions';

      const contact = document.createElement('a');
      contact.className = 'small-btn';
      contact.href = createWhatsAppLink(r.phone);
      contact.target = '_blank';
      contact.rel = 'noopener noreferrer';
      contact.textContent = 'واتساب';
      contact.style.background = '#25D366';
      contact.style.color = '#fff';

      const del = document.createElement('button');
      del.className = 'small-btn del-btn';
      del.textContent = 'حذف';
      del.addEventListener('click', () => {
        if (!confirm('هل أنت متأكد من حذف هذا المطعم؟')) return;
        const arr2 = loadRestaurants();
        arr2.splice(idx, 1);
        if (!saveRestaurants(arr2)) return;
        renderRestaurants();
      });

      actions.appendChild(contact);
      actions.appendChild(del);

      div.appendChild(info);
      div.appendChild(actions);
      restaurantsList.appendChild(div);
    });
  }

  // Bind events
  if (openAdd) {
    openAdd.addEventListener('click', () => {
      if (passInput) passInput.value = '';
      if (passModal) {
        passModal.style.display = 'flex';
        if (passInput) passInput.focus();
      }
    });
  }

  if (closeModal) closeModal.addEventListener('click', () => { if (passModal) passModal.style.display = 'none'; });

  function verifyPasscode() {
    if (!passInput) return;
    if (passInput.value.trim() === PASSCODE) {
      if (passModal) passModal.style.display = 'none';
      if (addForm) addForm.style.display = 'block';
      window.scrollTo({ top: document.body.scrollHeight, behavior: 'smooth' });
    } else {
      alert('مود باس خاطئ.');
      passInput.focus();
    }
  }

  if (checkPass) checkPass.addEventListener('click', verifyPasscode);
  if (passInput) passInput.addEventListener('keydown', (e) => {
    if (e.key === 'Enter') {
      e.preventDefault();
      verifyPasscode();
    }
  });

  if (passModal) passModal.addEventListener('click', (e) => {
    if (e.target === passModal) passModal.style.display = 'none';
  });

  if (submitAdd) submitAdd.addEventListener('click', () => {
    const name = (document.getElementById('rName') || {}).value?.trim?.() || '';
    const phone = (document.getElementById('rPhone') || {}).value?.trim?.() || '';
    const desc = (document.getElementById('rDesc') || {}).value?.trim?.() || '';
    if (!name) { alert('رجاءً أدخل اسم المطعم'); return; }
    const arr = loadRestaurants();
    arr.push({ name, phone, desc });
    if (!saveRestaurants(arr)) return;
    renderRestaurants();
    const rn = document.getElementById('rName'), rp = document.getElementById('rPhone'), rd = document.getElementById('rDesc');
    if (rn) rn.value = ''; if (rp) rp.value = ''; if (rd) rd.value = '';
    alert('تم إرسال طلب إضافة المطعم (محلياً).');
  });

  if (contactBtn) contactBtn.addEventListener('click', () => {
    const url = (waLink && waLink.href) ? waLink.href : 'https://wa.me/213671361244';
    window.open(url, '_blank');
  });

  if (showRestaurants) showRestaurants.addEventListener('click', () => {
    renderRestaurants();
    const content = document.querySelector('.content');
    if (content) window.scrollTo({ top: content.offsetTop, behavior: 'smooth' });
  });

  // initial render
  renderRestaurants();

  // close modal on Escape
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && passModal) passModal.style.display = 'none';
  });
});
