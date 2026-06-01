/* MOOD SELECTION SCREEN */
window.MoodScreen = {
  render() {
    const moods = PulseroomState.moods;
    return `
    <div id="screen-mood" class="screen">
      <div class="mood-bg-tint" id="mood-bg-tint"></div>

      <!-- Floating particles -->
      ${Array.from({length:20}, (_,i) => {
        const x = Math.random() * 100;
        const y = Math.random() * 100;
        const size = 4 + Math.random() * 4;
        return `<div style="position:absolute;left:${x}%;top:${y}%;width:${size}px;height:${size}px;border-radius:50%;background:rgba(255,255,255,0.3);animation:particleRise ${5+Math.random()*5}s ${Math.random()*5}s ease-in-out infinite;pointer-events:none;z-index:1;--drift:${(Math.random()-0.5)*40}px;"></div>`;
      }).join('')}

      <div style="position:relative;z-index:2;">
        <h1 class="mood-title fade-in-up">How are you feeling right now?</h1>

        <div class="mood-grid">
          ${moods.map((mood, i) => `
            <button class="mood-btn fade-in-up stagger-${i+1}"
              id="mood-btn-${mood.id}"
              style="--color:${mood.color};"
              onclick="MoodScreen.selectMood('${mood.id}')">
              <span class="mood-emoji">${mood.emoji}</span>
              <span class="mood-name">${mood.name}</span>
            </button>
          `).join('')}
        </div>
      </div>

      <div class="mood-bottom-tabs">
        <div class="mood-tab active">
          <span style="font-size:20px">😊</span>
          <span style="font-size:10px">Moods</span>
        </div>
        <div class="mood-tab" onclick="window.pulseroom.showScreen('liveroom')">
          <span style="font-size:20px">👥</span>
          <span style="font-size:10px">Shared Space</span>
        </div>
        <div class="mood-tab" onclick="window.pulseroom.showScreen('profile')">
          <span style="font-size:20px">👤</span>
          <span style="font-size:10px">Profile</span>
        </div>
      </div>
    </div>`;
  },

  selectMood(moodId) {
    const mood = PulseroomState.moods.find(m => m.id === moodId);
    if (!mood) return;

    PulseroomState.setMood(mood);

    // Animate selected button
    const btn = document.getElementById(`mood-btn-${moodId}`);
    if (btn) {
      btn.classList.add('selected');
      btn.style.transform = 'scale(1.15)';
    }

    // Tint background
    const tint = document.getElementById('mood-bg-tint');
    if (tint) {
      tint.style.background = `radial-gradient(circle at 50% 50%, ${mood.color}25 0%, transparent 70%)`;
    }

    // Navigate to live room after delay
    setTimeout(() => {
      window.pulseroom.showScreen('liveroom');
      document.getElementById('bottom-nav')?.classList.remove('hidden');
    }, 600);
  },

  init() {}
};
