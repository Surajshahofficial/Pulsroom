/* SPLASH SCREEN */
window.SplashScreen = {
  render() {
    return `
    <div id="screen-splash" class="screen active">
      <div class="splash-bg-glow"></div>
      <div style="position:relative;z-index:2;display:flex;flex-direction:column;align-items:center;justify-content:center;height:100%;padding:40px 24px;">

        <div class="splash-orb-wrap" style="position:relative;width:200px;height:200px;display:flex;align-items:center;justify-content:center;margin-bottom:40px;">
          ${[1,2,3,4,5,6,7].map((i) => {
            const size = 30 + i * 24;
            const opacity = 1 - (i - 1) * 0.12;
            return `<div class="splash-ring" style="
              width:${size}px;height:${size}px;
              border-color:rgba(139,92,246,${opacity});
              box-shadow:0 0 ${i*4}px rgba(139,92,246,${opacity * 0.5});
              filter:blur(${i > 4 ? (i-4) : 0}px);
            "></div>`;
          }).join('')}
          <div style="position:absolute;top:50%;left:50%;transform:translate(-50%,-50%);width:30px;height:30px;border-radius:50%;background:radial-gradient(circle,#c084fc,#8B5CF6);box-shadow:0 0 20px #8B5CF6;"></div>
        </div>

        <h1 class="splash-title fade-in-up" style="animation-delay:0.1s">Pulseroom</h1>
        <p class="splash-subtitle fade-in-up" style="animation-delay:0.2s">your emotions, shared in real time</p>

        <button class="splash-btn fade-in-up" style="animation-delay:0.4s" onclick="window.pulseroom.showScreen('login')">
          Enter the Room
        </button>
      </div>
    </div>`;
  },

  init() {}
};
