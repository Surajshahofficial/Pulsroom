/* MY PULSE PROFILE SCREEN */
window.ProfileScreen = {
  render() {
    const mood = PulseroomState.currentMood;
    const weekMoods = PulseroomState.weeklyMoods;
    const days = ['Mon','Tue','Wed','Thu','Fri','Sat','Sun'];
    const W = 340, H = 80;
    const pts = weekMoods.map((c, i) => ({
      x: 20 + i * ((W - 40) / 6),
      y: 20 + Math.random() * 40,
      color: c
    }));
    const pathD = pts.map((p, i) => (i === 0 ? `M${p.x},${p.y}` : `L${p.x},${p.y}`)).join(' ');

    return `
    <div id="screen-profile" class="screen">
      <div class="profile-bg-fog"></div>
      <div class="screen-scroll">
        <div class="profile-inner">
          <!-- Header -->
          <div class="profile-header fade-in-up">
            <div class="profile-avatar-wrap">
              <div class="profile-avatar-ring"></div>
              <div class="profile-avatar-img">🌟</div>
            </div>
            <div class="profile-title-group">
              <h1>My Pulse Profile</h1>
              <p>Pulseroom: Shared Emotional Space</p>
            </div>
          </div>

          <!-- Aura Ring -->
          <div class="aura-ring-wrap fade-in-up" style="animation-delay:0.1s">
            <svg class="aura-ring-svg" viewBox="0 0 260 260" fill="none">
              <defs>
                <linearGradient id="auraGrad1" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stop-color="#00F2FF"/>
                  <stop offset="33%" stop-color="#8B5CF6"/>
                  <stop offset="66%" stop-color="#22c55e"/>
                  <stop offset="100%" stop-color="#4488FF"/>
                </linearGradient>
              </defs>
              ${[100,86,72,58].map((r, i) => `
                <circle cx="130" cy="130" r="${r}"
                  stroke="url(#auraGrad1)"
                  stroke-width="${4 - i * 0.5}"
                  fill="none"
                  opacity="${1 - i * 0.2}"
                  stroke-dasharray="${i % 2 === 0 ? 'none' : '4 4'}"
                />
              `).join('')}
            </svg>
          </div>

          <!-- Weekly Mood Chart -->
          <div class="mood-chart fade-in-up" style="animation-delay:0.15s">
            <svg class="mood-chart-svg" viewBox="0 0 ${W} ${H}" height="${H}">
              <defs>
                <linearGradient id="moodLine" x1="0" y1="0" x2="1" y2="0">
                  ${weekMoods.map((c, i) => `<stop offset="${(i/6)*100}%" stop-color="${c}"/>`).join('')}
                </linearGradient>
              </defs>
              <path d="${pathD}" stroke="url(#moodLine)" stroke-width="2.5" fill="none" stroke-linecap="round" stroke-linejoin="round"/>
              ${pts.map((p, i) => `
                <circle cx="${p.x}" cy="${p.y}" r="5" fill="${p.color}" filter="drop-shadow(0 0 4px ${p.color})"/>
                <text x="${p.x}" y="${H - 4}" text-anchor="middle" font-size="10" fill="rgba(255,255,255,0.4)" font-family="Inter">${days[i]}</text>
              `).join('')}
            </svg>
          </div>

          <!-- Stat Cards -->
          <div class="stat-cards fade-in-up" style="animation-delay:0.2s">
            <div class="stat-card">
              <div class="stat-card-label">Most felt emotion this week</div>
              <div class="stat-card-value">
                <div class="stat-icon" style="background:rgba(0,242,255,0.15);">😌</div>
                <span>Calm</span>
              </div>
            </div>
            <div class="stat-card">
              <div class="stat-card-label">Total pulses sent</div>
              <div class="stat-card-value">
                <div class="stat-icon" style="background:rgba(139,92,246,0.15);">〜</div>
                <span>${PulseroomState.currentUser.pulsesSent}</span>
              </div>
            </div>
          </div>

          <!-- Quick navigation -->
          <div style="display:flex;flex-direction:column;gap:10px;margin-top:8px;" class="fade-in-up" style="animation-delay:0.25s">
            ${[
              { label: '🧬 My Essence',       screen: 'essence' },
              { label: '📊 Mood Insights',     screen: 'insights' },
              { label: '👥 Friend Pulses',     screen: 'friends' },
              { label: '🖼 Saved Moments',    screen: 'gallery' },
              { label: '🤖 Aura AI',           screen: 'aura' },
              { label: '🎨 AI Avatar',         screen: 'aiAvatar' },
            ].map(item => `
              <button onclick="window.pulseroom.showScreen('${item.screen}')"
                style="width:100%;height:50px;background:rgba(255,255,255,0.04);border:1px solid rgba(255,255,255,0.08);border-radius:16px;color:white;font-size:15px;font-weight:600;cursor:pointer;font-family:'Inter',sans-serif;display:flex;align-items:center;padding:0 18px;gap:12px;transition:background 0.2s;"
                onmouseover="this.style.background='rgba(255,255,255,0.07)'"
                onmouseout="this.style.background='rgba(255,255,255,0.04)'">
                ${item.label}
                <span style="margin-left:auto;color:rgba(255,255,255,0.3)">›</span>
              </button>
            `).join('')}
          </div>
        </div>
      </div>
    </div>`;
  },

  init() {}
};
