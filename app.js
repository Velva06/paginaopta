// =============================================
// MedLink MX — app.js
// =============================================

// ─── Date ─────────────────────────────────────
(function setDate() {
  const el = document.getElementById('todayDate');
  if (!el) return;
  const d = new Date();
  el.textContent = d.toLocaleDateString('es-MX', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' });
})();

// ─── Modal (pacientes page) ───────────────────
function openModal() {
  const overlay = document.getElementById('modalOverlay');
  if (overlay) { overlay.style.display = 'flex'; }
}
function closeModal() {
  const overlay = document.getElementById('modalOverlay');
  if (overlay) { overlay.style.display = 'none'; }
}

// ─── Forum modal ──────────────────────────────
function toggleThread() {
  const modal = document.getElementById('newThreadModal');
  if (!modal) return;
  modal.style.display = modal.style.display === 'flex' ? 'none' : 'flex';
}

// ─── Filter buttons ───────────────────────────
function setFilter(btn, status) {
  document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
  btn.classList.add('active');

  const cards = document.querySelectorAll('.patient-card');
  cards.forEach(card => {
    if (status === 'all' || card.classList.contains(status)) {
      card.style.display = '';
    } else {
      card.style.display = 'none';
    }
  });
}

// ─── Search filter (patients grid) ────────────
function filterCards() {
  const q = (document.getElementById('searchInput')?.value || '').toLowerCase();
  const cards = document.querySelectorAll('.patient-card');
  cards.forEach(card => {
    const text = card.textContent.toLowerCase();
    card.style.display = text.includes(q) ? '' : 'none';
  });
}

// ─── Tabs (historial page) ────────────────────
function showTab(tabId, btn) {
  // Hide all
  document.querySelectorAll('.tab-content').forEach(t => t.classList.remove('active'));
  document.querySelectorAll('.tab-btn').forEach(b => b.classList.remove('active'));
  // Show selected
  const target = document.getElementById('tab-' + tabId);
  if (target) target.classList.add('active');
  if (btn) btn.classList.add('active');
}

// ─── Add reply (foro) ─────────────────────────
function addReply() {
  const input = document.getElementById('replyInput');
  if (!input || !input.value.trim()) return;

  const repliesContainer = document.querySelector('.replies');
  const newReply = document.createElement('div');
  newReply.className = 'reply';
  newReply.innerHTML = `
    <div class="reply-author">
      <div class="net-avatar">DR</div>
      <div>
        <p class="net-name">Dr. Ramírez</p>
        <p class="net-role gen-mid">Medicina General · 5 años</p>
      </div>
      <span class="gen-tag mid">Generación media</span>
    </div>
    <p>${escapeHtml(input.value.trim())}</p>
    <div class="reply-meta">
      <span>ahora mismo</span>
      <button class="reply-like">👍 0</button>
    </div>
  `;

  // Insert before the new-reply form
  const newReplyForm = document.querySelector('.new-reply');
  repliesContainer.insertBefore(newReply, newReplyForm);
  input.value = '';

  // Animate in
  newReply.style.opacity = '0';
  newReply.style.transform = 'translateY(12px)';
  requestAnimationFrame(() => {
    newReply.style.transition = 'all .3s ease';
    newReply.style.opacity = '1';
    newReply.style.transform = 'translateY(0)';
  });

  // Like button behavior
  newReply.querySelector('.reply-like').addEventListener('click', toggleLike);
}

// ─── Like buttons ─────────────────────────────
document.addEventListener('click', function(e) {
  if (e.target.classList.contains('reply-like')) toggleLike.call(e.target);
});

function toggleLike() {
  const current = parseInt(this.textContent.replace(/[^0-9]/g, '')) || 0;
  const liked = this.dataset.liked === 'true';
  if (liked) {
    this.dataset.liked = 'false';
    this.textContent = `👍 ${current - 1}`;
    this.style.background = '';
  } else {
    this.dataset.liked = 'true';
    this.textContent = `👍 ${current + 1}`;
    this.style.background = 'var(--accent-light)';
    this.style.borderColor = 'var(--accent)';
  }
}

// ─── Helpers ──────────────────────────────────
function escapeHtml(str) {
  const d = document.createElement('div');
  d.textContent = str;
  return d.innerHTML;
}

// ─── Subtle card hover effect ─────────────────
document.querySelectorAll('.stat-card, .patient-card, .tl-card').forEach(card => {
  card.addEventListener('mouseenter', () => {
    card.style.transition = 'all .2s ease';
  });
});

// ─── Active nav highlight (auto) ──────────────
(function highlightNav() {
  const path = window.location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('.nav-item').forEach(link => {
    const href = link.getAttribute('href');
    if (href === path) {
      link.classList.add('active');
    } else {
      link.classList.remove('active');
    }
  });
})();
