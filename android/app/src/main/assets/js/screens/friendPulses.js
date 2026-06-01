/* FRIEND PULSES LIST SCREEN */
window.FriendPulsesScreen = {
  expandedFriend: null,

  render() {
    const friends = PulseroomState.friends;
    return `
    <div id="screen-friends" class="screen">
      <div style="position:absolute;inset:0;background:linear-gradient(200deg,rgba(60,30,150,0.25),transparent 50%);pointer-events:none;"></div>
      <div class="screen-scroll">
        <div class="friends-inner">
          <!-- Header -->
          <div class="inner-header fade-in-up">
            <button class="back-btn" onclick="window.pulseroom.showScreen('profile')">←</button>
            <div>
              <div class="inner-title">Friend Pulses List</div>
              <div class="inner-subtitle">Pulseroom: Shared Emotional Space</div>
            </div>
          </div>

          <!-- Search -->
          <div class="search-bar fade-in-up" style="animation-delay:0.08s">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="rgba(255,255,255,0.4)" stroke-width="2">
              <circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/>
            </svg>
            <input type="text" placeholder="Search friends..." id="friend-search"
              oninput="FriendPulsesScreen.filterFriends(this.value)">
          </div>

          <!-- Friend list -->
          <div id="friend-list">
            ${friends.map((f, i) => this.renderFriendRow(f, i)).join('')}
          </div>
        </div>
      </div>
    </div>`;
  },

  renderFriendRow(f, i) {
    return `
      <div class="friend-row fade-in-up" style="animation-delay:${0.1 + i * 0.08}s" id="friend-row-${i}"
        onclick="FriendPulsesScreen.toggleExpand(${i})">
        <div class="friend-avatar" style="border-color:${f.color};box-shadow:0 0 12px ${f.color}44;">
          ${f.emoji}
        </div>
        <span class="friend-name">${f.name}</span>
        <div class="waveform">
          ${[1,2,3].map(() => `
            <div class="wave-bar" style="background:${f.color};animation:waveAnim ${0.8+Math.random()*0.8}s ease-in-out infinite;animation-delay:${Math.random()*0.5}s;"></div>
          `).join('')}
        </div>
      </div>
      <div id="friend-expand-${i}" style="display:none;" class="friend-expand">
        <span style="font-size:28px">${f.emoji}</span>
        <span style="font-size:14px;color:rgba(255,255,255,0.7)">Feeling <strong style="color:${f.color}">${f.mood}</strong></span>
        <button class="send-pulse-btn" onclick="FriendPulsesScreen.sendPulse('${f.name}')">Send Pulse ⚡</button>
      </div>`;
  },

  toggleExpand(i) {
    const expand = document.getElementById(`friend-expand-${i}`);
    if (!expand) return;
    const isOpen = expand.style.display !== 'none';
    expand.style.display = isOpen ? 'none' : 'flex';
  },

  filterFriends(query) {
    const friends = PulseroomState.friends;
    const list = document.getElementById('friend-list');
    if (!list) return;
    const filtered = friends.filter(f => f.name.toLowerCase().includes(query.toLowerCase()));
    list.innerHTML = filtered.map((f, i) => this.renderFriendRow(f, i)).join('');
  },

  sendPulse(name) {
    AnimUtils.showToast(`⚡ Pulse sent to ${name}!`);
  },

  init() {}
};
