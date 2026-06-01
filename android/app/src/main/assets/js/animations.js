/* =============================================
   PULSEROOM — ANIMATION UTILITIES
   ============================================= */

window.AnimUtils = {
  showToast(message, duration = 3000) {
    const toast = document.getElementById('toast');
    const content = document.getElementById('toast-content');
    if (!toast || !content) return;
    content.textContent = message;
    toast.classList.remove('hidden');
    setTimeout(() => toast.classList.add('show'), 10);
    setTimeout(() => {
      toast.classList.remove('show');
      setTimeout(() => toast.classList.add('hidden'), 400);
    }, duration);
  },

  createRipple(x, y, container, color = '#FFD700') {
    for (let i = 0; i < 3; i++) {
      const ring = document.createElement('div');
      ring.className = 'ripple-ring';
      ring.style.cssText = `
        width: 20px; height: 20px;
        margin-left: ${x - 10}px;
        margin-top: ${y - 10}px;
        border-color: ${color};
        animation-delay: ${i * 0.3}s;
      `;
      container.appendChild(ring);
      setTimeout(() => ring.remove(), 2000);
    }
  },

  sparkle(btn) {
    const rect = btn.getBoundingClientRect();
    const wrapper = document.getElementById('mobile-wrapper');
    const wRect = wrapper.getBoundingClientRect();
    const cx = rect.left - wRect.left + rect.width / 2;
    const cy = rect.top - wRect.top + rect.height / 2;

    for (let i = 0; i < 8; i++) {
      const s = document.createElement('div');
      const angle = (i / 8) * Math.PI * 2;
      const dist = 30 + Math.random() * 30;
      s.style.cssText = `
        position: absolute;
        left: ${cx}px; top: ${cy}px;
        width: 6px; height: 6px;
        border-radius: 50%;
        background: ${['#FFD700','#00F2FF','#FF00FF','#fff'][i % 4]};
        transform: translate(-50%, -50%);
        z-index: 9999;
        pointer-events: none;
        animation: none;
        transition: all 0.6s ease;
      `;
      wrapper.appendChild(s);
      requestAnimationFrame(() => {
        s.style.transform = `translate(calc(-50% + ${Math.cos(angle) * dist}px), calc(-50% + ${Math.sin(angle) * dist}px)) scale(0)`;
        s.style.opacity = '0';
      });
      setTimeout(() => s.remove(), 700);
    }
  },

  jiggleElement(el) {
    if (!el) return;
    el.style.animation = 'none';
    el.offsetHeight; // reflow
    el.style.animation = 'jiggle 0.4s ease both';
    setTimeout(() => { el.style.animation = ''; }, 500);
  },

  staggerFadeIn(elements, baseDelay = 80) {
    elements.forEach((el, i) => {
      el.style.opacity = '0';
      el.style.transform = 'translateY(20px)';
      el.style.transition = 'none';
      setTimeout(() => {
        el.style.transition = 'opacity 0.4s ease, transform 0.4s ease';
        el.style.opacity = '1';
        el.style.transform = 'translateY(0)';
      }, i * baseDelay + 50);
    });
  },

  updateStatusTime() {
    const el = document.getElementById('status-time');
    if (!el) return;
    const now = new Date();
    let h = now.getHours();
    const m = String(now.getMinutes()).padStart(2, '0');
    const ampm = h >= 12 ? 'PM' : 'AM';
    h = h % 12 || 12;
    el.textContent = `${h}:${m}`;
  }
};

// Update time every minute
setInterval(() => AnimUtils.updateStatusTime(), 10000);
