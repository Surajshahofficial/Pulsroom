/* GLOBAL PULSE FEED SCREEN */
window.FeedScreen = {
  trendingTags: [
    { tag: '#EuphoricVibes', color: '#FFD700' },
    { tag: '#MidnightChill', color: '#8B5CF6' },
    { tag: '#SereneFlow',    color: '#00F2FF' },
    { tag: '#NeonDreams',    color: '#FF00FF' },
    { tag: '#CreativeSpark', color: '#FF8C00' },
  ],

  moments: [
    {
      caption: 'Feeling elevated under the city lights.',
      tags: '#EuphoricVibes #NightMode',
      pulses: 245, echoes: 48,
      gradient: 'linear-gradient(135deg, #1a0030, #4c1d95, #00F2FF, #FFD700)',
    },
    {
      caption: 'Lost in the rhythm of the cosmos.',
      tags: '#CosmicFlow #MidnightChill',
      pulses: 182, echoes: 31,
      gradient: 'linear-gradient(135deg, #000033, #8B5CF6, #FF00FF, #00F2FF)',
    },
    {
      caption: 'Creative sparks igniting everywhere.',
      tags: '#CreativeSpark #NeonDreams',
      pulses: 98, echoes: 19,
      gradient: 'linear-gradient(135deg, #0a0a00, #FF8C00, #FFD700, #00F2FF)',
    },
  ],

  render() {
    return `
    <div id="screen-feed" class="screen">
      <div style="position:absolute;inset:0;background:radial-gradient(ellipse at 80% 0%,rgba(0,242,255,0.08),transparent 60%),radial-gradient(ellipse at 20% 100%,rgba(139,92,246,0.1),transparent 60%);pointer-events:none;"></div>

      <div class="screen-scroll">
        <div class="feed-inner">
          <h1 class="feed-title fade-in-up">Global Pulse Community Feed</h1>

          <!-- Trending Tags -->
          <div style="margin-bottom:20px;" class="fade-in-up" style="animation-delay:0.05s">
            <div class="section-title" style="font-size:17px;margin-bottom:12px">Trending Tags</div>
            <div class="trending-tags-row">
              ${this.trendingTags.map(t => `
                <button class="trending-tag-pill"
                  style="border-color:${t.color};color:${t.color};"
                  onclick="AnimUtils.showToast('🔍 ${t.tag} trending!')">
                  ${t.tag}
                </button>
              `).join('')}
            </div>
          </div>

          <!-- Moments -->
          <div style="margin-bottom:16px;" class="fade-in-up" style="animation-delay:0.1s">
            <div class="section-title" style="font-size:17px;margin-bottom:16px">Moments</div>
            ${this.moments.map((m, i) => `
              <div class="moment-card fade-in-up" style="animation-delay:${0.12 + i * 0.1}s">
                <div class="moment-art">
                  <div style="
                    position:absolute;inset:0;
                    background:${m.gradient};
                    animation:hueRotate ${10 + i*3}s linear infinite;
                  "></div>
                  <!-- Flowing wave overlay -->
                  <div style="
                    position:absolute;inset:0;
                    background:repeating-linear-gradient(
                      ${45 + i * 20}deg,
                      transparent 0px,
                      transparent 20px,
                      rgba(255,255,255,0.03) 20px,
                      rgba(255,255,255,0.03) 40px
                    );
                  "></div>
                </div>
                <div class="moment-info">
                  <div class="moment-caption">${m.caption}</div>
                  <div class="moment-tags-text">${m.tags}</div>
                  <div class="moment-actions">
                    <button class="moment-action" onclick="FeedScreen.pulseAction(this, ${i})">
                      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                        <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/>
                      </svg>
                      <span>Pulse</span>
                      <span style="color:rgba(255,255,255,0.4)">${m.pulses}</span>
                    </button>
                    <button class="moment-action" onclick="FeedScreen.echoAction(this, ${i})">
                      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                        <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/>
                      </svg>
                      <span>Echo</span>
                      <span style="color:rgba(255,255,255,0.4)">${m.echoes}</span>
                    </button>
                    <button class="moment-action" onclick="AnimUtils.showToast('🌐 Radiating moment...')">
                      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                        <path d="M4 12v8a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-8"/><polyline points="16 6 12 2 8 6"/><line x1="12" y1="2" x2="12" y2="15"/>
                      </svg>
                      <span>Radiate</span>
                    </button>
                  </div>
                </div>
              </div>
            `).join('')}
          </div>
        </div>
      </div>
    </div>`;
  },

  pulseAction(btn, idx) {
    btn.style.color = '#FF6B9D';
    this.moments[idx].pulses++;
    AnimUtils.showToast('💗 Pulsed!');
  },

  echoAction(btn, idx) {
    btn.style.color = '#00F2FF';
    this.moments[idx].echoes++;
    setTimeout(() => {
      window.pulseroom.showScreen('discussion');
    }, 250);
  },

  init() {}
};
