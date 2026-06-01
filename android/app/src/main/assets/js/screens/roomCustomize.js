/* ROOM CUSTOMIZATION SCREEN */
window.RoomCustomizeScreen = {
  animFrame: null,

  render() {
    const cfg = PulseroomState.roomCustomization;
    const stars = Array.from({length: 50}, (_, i) => {
      const x = Math.random() * 100;
      const y = Math.random() * 100;
      return `<div class="star-particle" style="left:${x}%;top:${y}%;opacity:${0.1+Math.random()*0.3};width:${1+Math.random()*2}px;height:${1+Math.random()*2}px;"></div>`;
    }).join('');

    return `
    <div id="screen-customize" class="screen">
      ${stars}
      <div class="screen-scroll">
        <div class="customize-inner">
          <!-- Header -->
          <div class="inner-header fade-in-up">
            <button class="back-btn" onclick="window.pulseroom.showScreen('liveroom')">←</button>
            <div>
              <div class="inner-title" style="font-size:20px">Room Customization</div>
              <div style="font-size:22px;font-weight:700;color:white;margin-top:4px">Tune the Vibe</div>
            </div>
          </div>

          <!-- Slider Cards -->
          ${[
            { label: 'Fluidity',   range: 'Low ← → High',    key: 'fluidity',   val: cfg.fluidity },
            { label: 'Brightness', range: 'Dim ← → Bright',  key: 'brightness', val: cfg.brightness },
            { label: 'Chaos',      range: 'Order ← → Wild',  key: 'chaos',      val: cfg.chaos },
          ].map((s, i) => `
            <div class="slider-card fade-in-up" style="animation-delay:${0.08 + i * 0.07}s">
              <div class="slider-header">
                <span class="slider-label">${s.label}</span>
                <span class="slider-value" id="val-${s.key}">${s.val}%</span>
              </div>
              <div class="slider-range">${s.range}</div>
              <input type="range" min="0" max="100" value="${s.val}"
                oninput="RoomCustomizeScreen.updateSlider('${s.key}', this.value)"
                style="background:linear-gradient(to right, var(--primary) ${s.val}%, rgba(255,255,255,0.15) ${s.val}%)">
            </div>
          `).join('')}

          <!-- Base Harmony -->
          <div class="harmony-section fade-in-up" style="animation-delay:0.28s">
            <div class="harmony-title">Base Harmony</div>
            <div class="harmony-row">
              <!-- Color wheel -->
              <div class="color-wheel-wrap">
                <svg class="color-wheel-svg" viewBox="0 0 200 200">
                  <defs>
                    <radialGradient id="cwRadial">
                      <stop offset="0%" stop-color="white" stop-opacity="1"/>
                      <stop offset="100%" stop-color="white" stop-opacity="0"/>
                    </radialGradient>
                    ${Array.from({length: 36}, (_, i) => {
                      const h = i * 10;
                      return `<stop offset="${(i/36*100).toFixed(1)}%" stop-color="hsl(${h},100%,50%)" stop-opacity="1"/>`;
                    }).join('')}
                  </defs>
                  <defs>
                    <linearGradient id="cwGrad" x1="0" y1="0" x2="1" y2="0" gradientUnits="userSpaceOnUse">
                      ${Array.from({length:36}, (_,i) => `<stop offset="${(i/36*100).toFixed(1)}%" stop-color="hsl(${i*10},100%,50%)"/>`).join('')}
                    </linearGradient>
                  </defs>
                  <circle cx="100" cy="100" r="90" fill="none" stroke="url(#cwGrad)" stroke-width="30"/>
                  <circle cx="100" cy="10" r="8" fill="white" stroke="rgba(0,0,0,0.5)" stroke-width="1.5"
                    id="cw-selector" style="cursor:pointer;filter:drop-shadow(0 0 4px white);"/>
                </svg>
              </div>

              <!-- Art preview -->
              <div class="art-preview-square" id="art-preview">
                <div style="
                  position:absolute;inset:0;
                  background:conic-gradient(from 0deg, #00F2FF, #8B5CF6, #FF00FF, #FFD700, #00F2FF);
                  animation:hueRotate 5s linear infinite;
                " id="art-preview-bg"></div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>`;
  },

  updateSlider(key, value) {
    PulseroomState.roomCustomization[key] = parseInt(value);
    const label = document.getElementById(`val-${key}`);
    if (label) label.textContent = `${value}%`;

    // Update slider gradient fill
    const sliders = document.querySelectorAll('input[type="range"]');
    sliders.forEach(s => {
      const v = s.value;
      s.style.background = `linear-gradient(to right, var(--primary) ${v}%, rgba(255,255,255,0.15) ${v}%)`;
    });

    // Update art preview
    const preview = document.getElementById('art-preview-bg');
    if (preview) {
      const chaos = PulseroomState.roomCustomization.chaos;
      const bright = PulseroomState.roomCustomization.brightness;
      preview.style.filter = `brightness(${0.5 + bright/100}) saturate(${0.5 + chaos/100 * 2})`;
    }
  },

  init() {}
};
