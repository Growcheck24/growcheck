function openModal(id) {
  const modal = document.getElementById(id);
  if (modal) modal.classList.add('open');
}

function closeModal(id) {
  const modal = document.getElementById(id);
  if (modal) modal.classList.remove('open');
}

function switchAuthTab(tab) {
  const auth = document.getElementById('authModal');
  if (!auth) return;

  const dataTabs = auth.querySelectorAll('.modal-tab[data-tab]');
  if (dataTabs.length) {
    dataTabs.forEach(t => t.classList.toggle('active', t.dataset.tab === tab));
    auth.querySelectorAll('.modal-tab-panel').forEach(panel => {
      panel.classList.toggle('active', panel.id === 'authPanel-' + tab);
    });
    return;
  }

  auth.querySelectorAll('.modal-tab').forEach((t, i) => {
    t.classList.toggle('active', i === (tab === 'login' ? 0 : 1));
  });
  const login = document.getElementById('authLogin');
  const register = document.getElementById('authRegister');
  if (login) login.classList.toggle('active', tab === 'login');
  if (register) register.classList.toggle('active', tab === 'register');
}

function fmtPrice(value) {
  return '€' + Number(value).toFixed(2).replace('.', ',');
}

function savePreiswecker() {
  const productInput = document.getElementById('pwProdukt');
  const emailInput = document.getElementById('pwEmail');
  const priceInput = document.getElementById('pwPrice') || document.getElementById('pwPreis');
  const produkt = productInput ? productInput.value.trim() : '';
  const email = emailInput ? emailInput.value.trim() : '';
  const price = priceInput ? priceInput.value.trim() : '';

  if (productInput && !produkt) {
    showToast('Bitte einen Produktnamen eingeben.', 'error');
    return;
  }
  if (!email || !email.includes('@')) {
    showToast('Bitte eine gültige E-Mail eingeben.', 'error');
    return;
  }
  if (!productInput && priceInput && !price) {
    showToast('Bitte E-Mail und Wunschpreis eingeben.', 'error');
    return;
  }

  closeModal('preisweckerModal');
  showToast(productInput ? '🔔 Preiswecker für "' + produkt + '" aktiviert!' : 'Preiswecker gesetzt! Du wirst benachrichtigt.');
}

function getWishlist() {
  try {
    return JSON.parse(localStorage.getItem('growcheck_wl') || '[]');
  } catch (e) {
    return [];
  }
}

function saveWishlist(wl) {
  localStorage.setItem('growcheck_wl', JSON.stringify(wl));
}

function addToWishlist(name, price) {
  const wl = getWishlist();
  if (!wl.find(i => i.name === name)) {
    wl.push({ name, price });
    saveWishlist(wl);
    updateWishlistBadge();
    showToast('Auf Merkzettel gespeichert ♡');
    return true;
  }
  showToast('Bereits auf dem Merkzettel ✓');
  return false;
}

function removeWishlistItem(name) {
  saveWishlist(getWishlist().filter(i => i.name !== name));
  renderMerkzettel();
  updateWishlistBadge();
}

function toggleWishlistBtn(btn, name, price) {
  const exists = getWishlist().find(i => i.name === name);
  if (exists) {
    saveWishlist(getWishlist().filter(i => i.name !== name));
    btn.textContent = '♡ Merken';
    btn.classList.remove('wl-active');
    updateWishlistBadge();
    showToast('Vom Merkzettel entfernt.');
  } else {
    addToWishlist(name, price);
    btn.textContent = '♥ Gemerkt';
    btn.classList.add('wl-active');
  }
}

function renderMerkzettel() {
  const el = document.getElementById('merkzettelList');
  if (!el) return;

  const wl = getWishlist();
  if (wl.length === 0) {
    el.innerHTML = '<div class="wishlist-empty"><div class="wl-icon">♡</div><p>Noch keine Produkte gespeichert.<br>Klicke auf das Herz-Symbol bei einem Produkt.</p></div>';
    return;
  }

  el.innerHTML = wl.map(item =>
    `<div class="wishlist-item"><span class="wishlist-item-name">${item.name}</span><span class="wishlist-item-price">${item.price}</span><button class="wishlist-remove" onclick="removeWishlistItem('${item.name.replace(/'/g, "&#39;")}')">✕</button></div>`
  ).join('');
}

function updateWishlistBadge() {
  const count = getWishlist().length;
  const lbl = document.getElementById('merkzettelLabel');
  if (lbl) lbl.textContent = count > 0 ? 'Merkzettel (' + count + ')' : 'Merkzettel';
}

function showToast(msg, type) {
  const t = document.createElement('div');
  t.className = 'toast' + (type === 'error' ? ' toast-error' : '');
  t.textContent = msg;
  document.body.appendChild(t);
  requestAnimationFrame(() => requestAnimationFrame(() => t.classList.add('show')));
  setTimeout(() => {
    t.classList.remove('show');
    setTimeout(() => t.remove(), 300);
  }, 3000);
}

function navSearch() {
  const input = document.getElementById('navSearchInput');
  const q = input ? input.value.trim() : '';
  location.href = q ? 'suche.html?q=' + encodeURIComponent(q) : 'suche.html';
}
