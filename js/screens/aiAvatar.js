/* AI AVATAR GENERATION SCREEN */
window.AIAvatarScreen = {
  activeVibe: 'electric',

  vibes: [
    { id: 'ethereal', label: 'Ethereal', icon: '🌸', cls: 'vibe-ethereal' },
    { id: 'electric', label: 'Electric', icon: '⚡', cls: 'vibe-electric' },
    { id: 'minimal',  label: 'Minimal',  icon: '○',  cls: 'vibe-minimal' },
  ],

  render() {
    return `
    <div id="screen-aiAvatar" class="screen">
      <div class="avatar-gen-bg"></div>
      <div class="screen-scroll">
        <div class="avatar-gen-inner">
          <!-- Back nav -->
          <div style="display:flex;width:100%;align-items:center;margin-bottom:24px;" class="fade-in-up">
            <button class="back-btn" onclick="window.pulseroom.showScreen('profile')">←</button>
            <span class="avatar-gen-title" style="margin:0 auto;padding-right:36px">AI Avatar Generation</span>
          </div>

          <!-- Avatar Preview -->
          <div class="avatar-preview-wrap fade-in-up" style="animation-delay:0.08s">
            <div class="avatar-ring-spin"></div>
            <div style="position:absolute;inset:4px;border-radius:50%;background:#0a0a1a;overflow:hidden;">
              <div id="avatar-display" class="avatar-illustration" style="width:100%;height:100%;border-radius:50%;">
                👤
              </div>
            </div>
          </div>

          <!-- Progress -->
          <div class="progress-area fade-in-up" style="animation-delay:0.12s">
            <div class="progress-labels">
              <span>Aura is refining your essence...</span>
              <span>85%</span>
            </div>
            <div class="progress-bar-wrap">
              <div class="progress-fill" style="width:85%;"></div>
            </div>
          </div>

          <!-- Vibe Variants -->
          <div style="width:100%;margin-bottom:8px;font-size:16px;font-weight:700;color:white;" class="fade-in-up" style="animation-delay:0.16s">Vibe Variants</div>
          <div class="vibe-variants fade-in-up" style="animation-delay:0.18s">
            ${this.vibes.map(v => `
              <button class="vibe-btn ${v.cls} ${this.activeVibe === v.id ? 'active' : ''}"
                id="vibe-${v.id}"
                onclick="AIAvatarScreen.selectVibe('${v.id}')">
                <div style="font-size:20px;margin-bottom:4px">${v.icon}</div>
                <div style="font-size:12px">${v.label}</div>
              </button>
            `).join('')}
          </div>

          <!-- Set Button -->
          <button class="set-pulse-btn fade-in-up" style="animation-delay:0.24s" onclick="AIAvatarScreen.setAsPulse()">
            Set as My Pulse
          </button>
        </div>
      </div>
    </div>`;
  },

  selectVibe(id) {
    this.activeVibe = id;
    document.querySelectorAll('.vibe-btn').forEach(b => b.classList.remove('active'));
    const btn = document.getElementById(`vibe-${id}`);
    if (btn) btn.classList.add('active');

    const display = document.getElementById('avatar-display');
    if (!display) return;

    display.style.opacity = '0';
    display.style.transition = 'opacity 0.4s ease';

    setTimeout(() => {
      const themes = {
        ethereal: 'radial-gradient(circle at 35% 35%, #e0d4ff, #c8b4ff, #a890ff)',
        electric: 'radial-gradient(circle at 35% 35%, #00F2FF, #0066FF, #8B5CF6)',
        minimal:  'radial-gradient(circle at 35% 35%, rgba(200,200,220,0.5), rgba(150,150,180,0.2))',
      };
      display.style.background = themes[id];
      display.textContent = '';
      display.style.fontSize = '60px';
      display.style.opacity = '1';
    }, 200);
  },

  setAsPulse() {
    AnimUtils.showToast('✨ Avatar set as your Pulse!');
    setTimeout(() => window.pulseroom.showScreen('profile'), 1200);
  },

  init() {}
};
