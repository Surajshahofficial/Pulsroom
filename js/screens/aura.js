/* AURA AI ASSISTANT SCREEN */
window.AuraScreen = {
  render() {
    return `
    <div id="screen-aura" class="screen">
      <!-- Corner glows -->
      <div class="aura-corner-glow" style="background:#00F2FF;top:-80px;right:-80px;"></div>
      <div class="aura-corner-glow" style="background:#8B5CF6;bottom:-80px;left:-80px;"></div>
      <div class="aura-corner-glow" style="background:#FFD700;top:-80px;left:-80px;opacity:0.2;"></div>
      <div class="aura-corner-glow" style="background:#FF6B9D;bottom:-80px;right:-80px;opacity:0.2;"></div>

      <div class="screen-scroll">
        <div class="aura-inner">
          <div style="display:flex;align-items:center;justify-content:space-between;width:100%;margin-bottom:8px;" class="fade-in-up">
            <button class="back-btn" onclick="window.pulseroom.showScreen('profile')">←</button>
            <span style="font-size:17px;font-weight:700;color:white">Aura AI</span>
            <div style="width:36px;"></div>
          </div>

          <!-- Message bubble -->
          <div class="aura-message-bubble fade-in-up" style="animation-delay:0.08s">
            <p class="aura-message-text" id="aura-message">
              I sense a calm energy in the room today. Would you like to shift the shader to Teal?
            </p>
          </div>

          <!-- Aura Orb -->
          <div class="aura-orb-wrap fade-in-up" style="animation-delay:0.15s">
            <div class="aura-orb-main"></div>
            <div class="aura-orb-spot" style="
              position:absolute;top:50%;left:50%;
              width:40px;height:40px;border-radius:50%;
              background:radial-gradient(circle,rgba(255,255,200,0.9),transparent);
              animation:orbSpot 4s linear infinite;
            "></div>
          </div>

          <!-- Action Buttons -->
          <div style="width:100%;" class="fade-in-up" style="animation-delay:0.2s">
            <button class="aura-btn" onclick="AuraScreen.changeTeal()">
              Yes, change it
            </button>
            <button class="aura-btn" onclick="AuraScreen.tellMore()">
              Tell me more about the mood
            </button>
            <button class="aura-btn" style="margin-top:4px;opacity:0.6;" onclick="window.pulseroom.showScreen('canvas')">
              View Collective Canvas
            </button>
          </div>
        </div>
      </div>
    </div>`;
  },

  changeTeal() {
    PulseroomState.setAuraTheme('#00F2FF');
    const msg = document.getElementById('aura-message');
    if (msg) {
      msg.style.opacity = '0';
      setTimeout(() => {
        msg.textContent = '✨ Done! The room now glows in Calm Teal. Your collective energy is in perfect harmony.';
        msg.style.opacity = '1';
      }, 300);
    }
    AnimUtils.showToast('🎨 Room shifted to Calm Teal!');
  },

  tellMore() {
    const messages = [
      "The room's energy is a blend of curiosity and calm. Your friends are feeling reflective tonight — perfect for deep conversation or creative flow.",
      "Aura detects 3 calm vibes and 2 euphoric sparks. The harmony index is at 87% — a beautiful balance of peace and joy.",
      "Your emotional signature tonight is 'Serene Explorer'. You're open, curious, and ready to connect on a deeper level.",
    ];
    const msg = document.getElementById('aura-message');
    if (msg) {
      msg.style.opacity = '0';
      setTimeout(() => {
        msg.textContent = messages[Math.floor(Math.random() * messages.length)];
        msg.style.opacity = '1';
      }, 300);
    }
  },

  init() {}
};
