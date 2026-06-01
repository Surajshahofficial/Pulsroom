/* POST DISCUSSION ECHOES SCREEN */
window.DiscussionScreen = {
  echoes: [
    { name: 'Alex', time: '2m ago', color: '#4488FF', text: 'This collaborative piece captures our mood perfectly! The energy is palpable.' },
    { name: 'Sarah', time: '30s ago', color: '#FF00FF', text: 'Agreed, the way it evolves is so fascinating.' },
    { name: 'Joyful', time: '4m ago', color: '#FFD700', text: 'Very clean saving details of the mood point.' },
    { name: 'Gavin', time: '5m ago', color: '#22c55e', text: 'This is a range in an amazing night.' },
    { name: 'Intense', time: '2m ago', color: '#FF3333', text: 'Agreed, the way it evolves is so fascinating.' },
  ],

  render() {
    return `
    <div id="screen-discussion" class="screen">
      <!-- Header -->
      <div class="inner-header">
        <button class="back-btn" onclick="window.pulseroom.showScreen('feed')">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><polyline points="15 18 9 12 15 6"/></svg>
        </button>
        <div class="inner-title">
          Post Discussion
          <div class="inner-subtitle">Echoes</div>
        </div>
      </div>

      <div class="screen-scroll" style="padding-top: 10px;">
        <div class="discussion-inner" style="padding: 0 20px;">
          <!-- Art preview card -->
          <div class="moment-card" style="margin-bottom: 24px; pointer-events: none;">
            <div class="moment-art" style="height: 140px;">
              <div style="position:absolute;inset:0;background:linear-gradient(135deg, #1a0030, #4c1d95, #00F2FF, #FFD700);"></div>
            </div>
            <div class="moment-info" style="padding: 12px;">
              <div class="moment-caption" style="font-size: 14px;">Feeling elevated under the city lights.</div>
              <div class="moment-tags-text" style="font-size: 11px;">#EuphoricVibes #NightMode</div>
            </div>
          </div>

          <!-- Echoes list -->
          <div class="echoes-list" id="discussion-echoes-list">
            ${this.echoes.map((e, i) => `
              <div class="echo-item" style="
                background: rgba(255,255,255,0.03);
                border: 1px solid rgba(255,255,255,0.06);
                border-radius: 16px;
                padding: 14px;
                margin-bottom: 12px;
                display: flex;
                flex-direction: column;
                gap: 6px;
                animation: fadeInUp 0.4s ease both;
                animation-delay: ${i * 0.08}s;
              ">
                <div style="display: flex; align-items: center; justify-content: space-between;">
                  <span style="font-weight: 700; color: ${e.color}; font-size: 14px;">${e.name}</span>
                  <span style="color: rgba(255,255,255,0.3); font-size: 11px;">${e.time}</span>
                </div>
                <div style="font-size: 13px; color: rgba(255,255,255,0.85); line-height: 1.4;">${e.text}</div>
              </div>
            `).join('')}
          </div>
        </div>
      </div>

      <!-- Add comment input dock -->
      <div style="
        position: absolute;
        bottom: 80px;
        left: 0; right: 0;
        padding: 12px 20px;
        background: rgba(5,7,10,0.8);
        backdrop-filter: blur(20px);
        border-top: 1px solid rgba(255,255,255,0.08);
        z-index: 10;
        display: flex;
        gap: 10px;
      ">
        <input type="text" id="new-echo-input" placeholder="Add your echo..." style="
          flex: 1;
          height: 44px;
          border-radius: 22px;
          border: 1px solid rgba(255,255,255,0.1);
          background: rgba(255,255,255,0.05);
          color: white;
          padding: 0 16px;
          font-size: 14px;
          outline: none;
        ">
        <button onclick="DiscussionScreen.addEcho()" style="
          width: 44px; height: 44px;
          border-radius: 50%;
          background: var(--primary);
          border: none;
          display: flex;
          align-items: center;
          justify-content: center;
          cursor: pointer;
        ">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="black" stroke-width="2.5"><line x1="22" y1="2" x2="11" y2="13"/><polygon points="22 2 15 22 11 13 2 9 22 2"/></svg>
        </button>
      </div>
    </div>`;
  },

  addEcho() {
    const input = document.getElementById('new-echo-input');
    if (!input || !input.value.trim()) return;
    const text = input.value.trim();
    
    // Add to state
    this.echoes.unshift({
      name: PulseroomState.currentUser.name || 'You',
      time: 'Just now',
      color: '#00F2FF',
      text: text
    });

    input.value = '';
    
    // Refresh list view dynamically
    const list = document.getElementById('discussion-echoes-list');
    if (list) {
      list.innerHTML = this.echoes.map((e, i) => `
        <div class="echo-item" style="
          background: rgba(255,255,255,0.03);
          border: 1px solid rgba(255,255,255,0.06);
          border-radius: 16px;
          padding: 14px;
          margin-bottom: 12px;
          display: flex;
          flex-direction: column;
          gap: 6px;
          animation: fadeInUp 0.4s ease both;
        ">
          <div style="display: flex; align-items: center; justify-content: space-between;">
            <span style="font-weight: 700; color: ${e.color}; font-size: 14px;">${e.name}</span>
            <span style="color: rgba(255,255,255,0.3); font-size: 11px;">${e.time}</span>
          </div>
          <div style="font-size: 13px; color: rgba(255,255,255,0.85); line-height: 1.4;">${e.text}</div>
        </div>
      `).join('');
    }

    AnimUtils.showToast('🔊 Echo added!');
  },

  init() {}
};
