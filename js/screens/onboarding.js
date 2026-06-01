/* ONBOARDING SCREEN */
window.OnboardingScreen = {
  render() {
    return `
    <div id="screen-onboarding" class="screen">
      <div class="onboarding-bg-glow"></div>
      <div class="onboarding-inner">
        <h1 class="onboarding-title fade-in-up">Pulse Concept Onboarding</h1>
        <p class="onboarding-sub fade-in-up" style="animation-delay:0.08s">Pulseroom: Shared Emotional Space</p>

        <div class="onboarding-hero fade-in-up" style="animation-delay:0.15s">
          <!-- Ripple rings -->
          ${[0,0.5,1].map((d,i) => `
            <div class="onboarding-ripple" style="--dur:${2.5 + i*0.5}s;--delay:${d}s;"></div>
          `).join('')}

          <!-- Hands SVG illustration -->
          ${[
            { angle: -90, color: '#4488FF', label: '💙' },
            { angle: -10, color: '#8B5CF6', label: '💜' },
            { angle: 70, color: '#00F2FF', label: '💎' },
            { angle: 150, color: '#FFD700', label: '💛' },
            { angle: 220, color: '#FF6B9D', label: '💗' },
          ].map(h => {
            const rad = (h.angle * Math.PI) / 180;
            const x = 140 + Math.cos(rad) * 100;
            const y = 140 + Math.sin(rad) * 100;
            return `<div style="position:absolute;left:${x}px;top:${y}px;font-size:28px;transform:translate(-50%,-50%) rotate(${h.angle + 90}deg);filter:drop-shadow(0 0 12px ${h.color});">${h.label}</div>`;
          }).join('')}

          <!-- Central orb -->
          <div class="onboarding-center-orb"></div>
        </div>

        <p class="onboarding-tagline fade-in-up" style="animation-delay:0.2s">
          "Every pulse you send shapes the world around you."
        </p>

        <button class="onboarding-btn fade-in-up" style="animation-delay:0.3s" onclick="window.pulseroom.showScreen('mood')">
          Continue
        </button>
      </div>
    </div>`;
  },

  init() {}
};
