/* DESIGN SYSTEM SCREEN */
window.DesignSystemScreen = {
  render() {
    return `
    <div id="screen-designSystem" class="screen">
      <div class="screen-scroll">
        <div class="design-inner">
          <div style="display:flex;align-items:center;gap:12px;margin-bottom:28px;" class="fade-in-up">
            <button class="back-btn" onclick="window.pulseroom.showScreen('settings')">←</button>
            <div class="design-title" style="margin:0">Design System &amp; Assets</div>
          </div>

          <!-- Pulse Orbs -->
          <div style="margin-bottom:24px;" class="fade-in-up" style="animation-delay:0.08s">
            <div class="section-title" style="margin-bottom:16px">Pulse Orbs</div>
            <div class="orb-row">
              ${[
                { label: 'Euphoric', colors: ['#ffe066','#FFD700','#FF8C00'], glow: '#FFD700' },
                { label: 'Calm',     colors: ['#a0ffff','#00F2FF','#0066FF'], glow: '#00F2FF' },
                { label: 'Energetic',colors: ['#ffb066','#FF8C00','#FF3333'], glow: '#FF8C00' },
                { label: 'Mystery',  colors: ['#c084fc','#8B5CF6','#4c1d95'], glow: '#8B5CF6' },
              ].map(o => `
                <div class="design-orb">
                  <div class="design-orb-circle" style="
                    background:radial-gradient(circle at 35% 35%, ${o.colors[0]}, ${o.colors[1]}, ${o.colors[2]});
                    box-shadow:0 0 20px ${o.glow}88;
                    animation:breathe 3s ease-in-out infinite;
                  "></div>
                  <div class="design-orb-label">${o.label}</div>
                </div>
              `).join('')}
            </div>
          </div>

          <!-- Glass Card Styles -->
          <div style="margin-bottom:24px;" class="fade-in-up" style="animation-delay:0.12s">
            <div class="section-title" style="margin-bottom:16px">Glass Card Styles</div>
            <div class="glass-cards-row">
              <div class="glass-card-sample" style="background:rgba(255,255,255,0.05);border:1px solid rgba(255,255,255,0.1);">Standard</div>
              <div class="glass-card-sample" style="background:rgba(0,242,255,0.08);border:1px solid rgba(0,242,255,0.2);">Featured</div>
              <div class="glass-card-sample" style="background:rgba(0,0,0,0.5);border:1px solid rgba(255,255,255,0.06);">Overlay</div>
            </div>
          </div>

          <!-- Typography Scale -->
          <div style="margin-bottom:24px;" class="type-section fade-in-up" style="animation-delay:0.16s">
            <div class="section-title" style="margin-bottom:16px">Typography Scale</div>
            <div class="type-h1" style="margin-bottom:8px">H1: Title — 32px bold</div>
            <div class="type-h2" style="margin-bottom:8px">H2: Headline — 24px bold</div>
            <div class="type-body" style="margin-bottom:8px">Body: Regular text — 16px</div>
            <div class="type-caption">Caption: Small details — 12px</div>
          </div>

          <!-- Functional Gradients -->
          <div style="margin-bottom:24px;" class="fade-in-up" style="animation-delay:0.2s">
            <div class="section-title" style="margin-bottom:16px">Functional Gradients</div>
            <div class="gradient-pills">
              ${[
                { label: 'Primary',   bg: 'linear-gradient(135deg,#8B5CF6,#4488FF)' },
                { label: 'Secondary', bg: 'linear-gradient(135deg,#00F2FF,#22c55e)' },
                { label: 'Accent',    bg: 'linear-gradient(135deg,#FF6B9D,#FF3333)' },
                { label: 'Warning',   bg: 'linear-gradient(135deg,#FF8C00,#FFD700)' },
                { label: 'Success',   bg: 'linear-gradient(135deg,#22c55e,#00F2FF)' },
              ].map(g => `
                <button class="gradient-pill" style="background:${g.bg};">${g.label}</button>
              `).join('')}
            </div>
          </div>

          <button class="view-guidelines-btn fade-in-up" style="animation-delay:0.24s"
            onclick="AnimUtils.showToast('📖 Full guidelines coming soon!')">
            View Full Guidelines
          </button>
        </div>
      </div>
    </div>`;
  },

  init() {}
};
