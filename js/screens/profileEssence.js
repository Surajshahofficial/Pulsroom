/* PROFILE ESSENCE SCREEN */
window.ProfileEssenceScreen = {
  render() {
    const tags = [
      { label: 'Joy',       top: '35%', left: '12%', anim: 'tagFloat1 5s ease-in-out infinite' },
      { label: 'Calm',      top: '20%', left: '65%', anim: 'tagFloat2 6s ease-in-out infinite' },
      { label: 'Calm',      top: '62%', left: '15%', anim: 'tagFloat3 4.5s ease-in-out infinite' },
      { label: 'Curiosity', top: '60%', left: '60%', anim: 'tagFloat4 5.5s ease-in-out infinite' },
    ];

    return `
    <div id="screen-essence" class="screen">
      <div style="position:absolute;inset:0;background:linear-gradient(160deg,rgba(100,60,180,0.2),transparent 60%);pointer-events:none;"></div>
      <div class="screen-scroll">
        <div class="essence-inner">
          <!-- Header -->
          <div class="inner-header fade-in-up">
            <button class="back-btn" onclick="window.pulseroom.showScreen('profile')">←</button>
            <div>
              <div class="inner-title" style="font-size:22px">Profile Essence</div>
              <div class="inner-subtitle">Pulseroom: Shared Emotional Space</div>
            </div>
          </div>

          <!-- Rainbow avatar -->
          <div class="essence-avatar-wrap fade-in-up" style="animation-delay:0.05s">
            <div class="rainbow-ring" style="width:106px;height:106px;">
              <div class="rainbow-ring-inner" style="display:flex;align-items:center;justify-content:center;font-size:48px;">🌟</div>
            </div>
          </div>

          <!-- Your Essence Card -->
          <div class="essence-card fade-in-up" style="animation-delay:0.1s">
            <div class="essence-card-title">Your Essence</div>
            <div class="essence-card-sub">Frequent moods</div>
            <div class="essence-blob-wrap">
              <div class="essence-blob"></div>
              ${tags.map(t => `
                <div class="essence-tag" style="top:${t.top};left:${t.left};animation:${t.anim}">
                  ${t.label}
                </div>
              `).join('')}
            </div>
          </div>

          <!-- Stat Cards -->
          <div class="stat-cards fade-in-up" style="animation-delay:0.15s">
            <div class="stat-card">
              <div class="stat-card-label" style="font-size:14px;color:rgba(255,255,255,0.5)">Friends</div>
              <div style="font-size:36px;font-weight:800;color:white;margin-top:8px">${PulseroomState.currentUser.friends}</div>
            </div>
            <div class="stat-card">
              <div class="stat-card-label" style="font-size:14px;color:rgba(255,255,255,0.5)">Moments Created</div>
              <div style="font-size:36px;font-weight:800;color:white;margin-top:8px">${PulseroomState.currentUser.momentsCreated}</div>
            </div>
          </div>

          <!-- Recent Pulses -->
          <div style="margin-top:8px;" class="fade-in-up" style="animation-delay:0.2s">
            <div class="section-title" style="margin-bottom:14px">Recent Pulses</div>
            <div class="h-scroll">
              ${[
                { title: 'Blood Mood Art',  date: 'Jun 18, 2023', colors: ['#FF3333','#FF00FF','#8B5CF6'] },
                { title: 'Curiosity Art',   date: 'Jun 11, 2023', colors: ['#00F2FF','#22c55e','#FFD700'] },
                { title: 'Recent Pulses',   date: 'Jun 16, 2023', colors: ['#8B5CF6','#00F2FF','#FF00FF'] },
                { title: 'Chill Art',       date: 'Jun 9, 2023',  colors: ['#4488FF','#00F2FF','#22c55e'] },
              ].map(p => `
                <div style="min-width:90px;cursor:pointer;" onclick="AnimUtils.showToast('🎨 Opening moment...')">
                  <div style="
                    width:90px;height:90px;border-radius:14px;overflow:hidden;margin-bottom:6px;
                    background:conic-gradient(from 0deg, ${p.colors[0]}, ${p.colors[1]}, ${p.colors[2]}, ${p.colors[0]});
                    animation:hueRotate 8s linear infinite;
                  "></div>
                  <div style="font-size:11px;color:white;font-weight:600">${p.title}</div>
                  <div style="font-size:10px;color:rgba(255,255,255,0.4);margin-top:2px">${p.date}</div>
                </div>
              `).join('')}
            </div>
          </div>
        </div>
      </div>
    </div>`;
  },

  init() {}
};
