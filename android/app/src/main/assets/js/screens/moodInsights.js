/* MOOD INSIGHTS SCREEN */
window.MoodInsightsScreen = {
  segments: [
    { label: 'Euphoric',   pct: 45, color: '#8B5CF6', offset: 0 },
    { label: 'Calm',       pct: 30, color: '#00F2FF', offset: 45 },
    { label: 'Energetic',  pct: 15, color: '#FFD700', offset: 75 },
    { label: 'Reflective', pct: 10, color: '#4488FF', offset: 90 },
  ],

  journalEntries: [
    { emoji: '🟣', color: '#8B5CF6', mood: 'Euphoric', moodColor: '#8B5CF6', date: 'Oct 26, 2023', note: 'Great day out with friends!' },
    { emoji: '💠', color: '#00F2FF', mood: 'Calm',     moodColor: '#00F2FF', date: 'Oct 25, 2023', note: 'Peaceful evening reading.' },
    { emoji: '⚡', color: '#FFD700', mood: 'Energetic', moodColor: '#FFD700', date: 'Oct 24, 2023', note: 'Completed a big project!' },
  ],

  render() {
    const R = 100, CX = 140, CY = 140;
    const total = 360;
    const strokeW = 30;

    const segs = this.segments.map(s => {
      const circ = 2 * Math.PI * R;
      const dashLen = (s.pct / 100) * circ;
      const gapLen = circ - dashLen;
      const rotate = -90 + (s.offset / 100) * 360;
      return `
        <circle cx="${CX}" cy="${CY}" r="${R}"
          fill="none"
          stroke="${s.color}"
          stroke-width="${strokeW}"
          stroke-dasharray="${dashLen.toFixed(2)} ${gapLen.toFixed(2)}"
          transform="rotate(${rotate}, ${CX}, ${CY})"
          filter="drop-shadow(0 0 8px ${s.color}88)"
          style="animation:donutSweep 1.2s ease both;stroke-dashoffset:${(2 * Math.PI * R).toFixed(2)};animation-fill-mode:forwards;"
        />`;
    });

    return `
    <div id="screen-insights" class="screen">
      <div style="position:absolute;inset:0;background:linear-gradient(160deg,rgba(60,20,180,0.25),transparent 50%);pointer-events:none;"></div>
      <div class="screen-scroll">
        <div class="insights-inner">
          <div class="inner-header fade-in-up">
            <button class="back-btn" onclick="window.pulseroom.showScreen('profile')">←</button>
            <div>
              <div class="inner-title" style="font-size:20px">Detailed Mood Insights</div>
              <div class="inner-subtitle">Pulseroom: Shared Emotional Space</div>
            </div>
          </div>

          <!-- Donut Chart -->
          <div class="donut-wrap fade-in-up" style="animation-delay:0.08s">
            <svg class="donut-svg" viewBox="0 0 280 280">
              <!-- Background circle -->
              <circle cx="${CX}" cy="${CY}" r="${R}" fill="none" stroke="rgba(255,255,255,0.05)" stroke-width="${strokeW}"/>
              ${segs.join('')}
            </svg>
            <div class="donut-center-label">Over last<br>month</div>

            <!-- Segment labels -->
            ${this.segments.map(s => {
              const rad = Math.PI * 2 * ((s.offset + s.pct / 2) / 100) - Math.PI / 2;
              const labelR = R + strokeW + 22;
              const lx = CX + Math.cos(rad) * labelR;
              const ly = CY + Math.sin(rad) * labelR;
              return `<div class="donut-segment-label" style="
                left:${(lx / 280 * 100)}%;
                top:${(ly / 280 * 100)}%;
                transform:translate(-50%,-50%);
                color:${s.color};
                text-shadow:0 0 8px ${s.color};
                font-size:12px;
                white-space:nowrap;
              ">${s.label}<br><span style="color:white;font-weight:700">${s.pct}%</span></div>`;
            }).join('')}
          </div>

          <!-- Mood Journal -->
          <div class="fade-in-up" style="animation-delay:0.15s">
            <div class="section-title" style="font-size:20px;margin-bottom:14px">Mood Journal</div>

            ${this.journalEntries.map((e, i) => `
              <div class="journal-card" style="animation-delay:${0.15 + i * 0.1}s">
                <div class="journal-icon" style="background:${e.color}22;">
                  ${e.emoji}
                </div>
                <div class="journal-text">
                  <div class="journal-date">${e.date}</div>
                  <div class="journal-mood" style="color:${e.moodColor}">${e.mood}: <span style="color:rgba(255,255,255,0.8);font-weight:400">${e.note}</span></div>
                </div>
              </div>
            `).join('')}
          </div>
        </div>
      </div>
    </div>`;
  },

  init() {}
};
