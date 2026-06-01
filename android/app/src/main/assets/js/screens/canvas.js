/* COLLECTIVE CANVAS SCREEN */
window.CanvasScreen = {
  descriptions: [
    "A whirlwind of shared anticipation mixed with creative bursts.",
    "A calm ocean of connected stillness.",
    "Chaotic energy bursting with creative sparks.",
    "Gentle harmony flowing between kindred souls."
  ],
  descIndex: 0,
  descInterval: null,

  render() {
    return `
    <div id="screen-canvas" class="screen">
      <!-- Animated vortex art canvas -->
      <div class="canvas-art" id="canvas-art-bg">
        ${[
          { color: '#00F2FF', color2: '#0033aa', size: 900, dir: 'CW',  speed: 20 },
          { color: '#FFD700', color2: '#FF8C00', size: 700, dir: 'CCW', speed: 30 },
          { color: '#8B5CF6', color2: '#FF00FF', size: 600, dir: 'CW',  speed: 15 },
          { color: '#FF3333', color2: '#FF00FF', size: 500, dir: 'CCW', speed: 25 },
          { color: '#00FF88', color2: '#00F2FF', size: 400, dir: 'CW',  speed: 35 },
        ].map((l, i) => `
          <div class="vortex-layer" style="
            width:${l.size}px;height:${l.size}px;
            margin-left:${-l.size/2}px;margin-top:${-l.size/2}px;
            background: conic-gradient(from ${i*72}deg, ${l.color}88, transparent, ${l.color2}66, transparent, ${l.color}88);
            animation:vortex${l.dir} ${l.speed}s linear infinite;
            opacity: 0.7;
          "></div>
        `).join('')}
        <div style="position:absolute;inset:0;background:radial-gradient(circle at 50% 50%,rgba(0,0,0,0.2),transparent);"></div>
      </div>

      <!-- Top overlay -->
      <div class="canvas-top-overlay">
        <h1 class="canvas-title">Collective Canvas</h1>
        <p class="canvas-feel-label">Right now your room feels like...</p>
        <p class="canvas-desc" id="canvas-desc">${this.descriptions[0]}</p>
      </div>

      <!-- Bottom overlay -->
      <div class="canvas-bottom-overlay">
        <div class="canvas-user-dots">
          ${['#4488FF','#FF3333','#22c55e','#FFD700','#8B5CF6','#FF8C00'].map(c =>
            `<div class="canvas-user-dot" style="background:${c};width:12px;height:12px;box-shadow:0 0 8px ${c};animation-delay:${Math.random()}s;"></div>`
          ).join('')}
        </div>
        <button class="save-btn" id="save-moment-btn" onclick="CanvasScreen.saveMoment()">
          ⬆ Save this moment
        </button>
      </div>
    </div>`;
  },

  saveMoment() {
    const btn = document.getElementById('save-moment-btn');
    if (btn) {
      AnimUtils.sparkle(btn);
      btn.textContent = 'Moment Saved! ✨';
      btn.style.borderColor = '#FFD700';
      btn.style.boxShadow = '0 0 20px rgba(255,215,0,0.5)';
    }
    AnimUtils.showToast('✨ Moment saved to your gallery!');
    setTimeout(() => {
      if (btn) {
        btn.textContent = '⬆ Save this moment';
        btn.style.borderColor = '';
        btn.style.boxShadow = '';
      }
    }, 2500);
  },

  startCycle() {
    this.descInterval = setInterval(() => {
      const desc = document.getElementById('canvas-desc');
      if (!desc) { clearInterval(this.descInterval); return; }
      desc.style.opacity = '0';
      setTimeout(() => {
        this.descIndex = (this.descIndex + 1) % this.descriptions.length;
        desc.textContent = this.descriptions[this.descIndex];
        desc.style.opacity = '1';
      }, 500);
    }, 5000);
  },

  init() {
    this.startCycle();
  },

  destroy() {
    if (this.descInterval) clearInterval(this.descInterval);
    this.descInterval = null;
  }
};
