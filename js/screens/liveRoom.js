/* LIVE ROOM SCREEN */
window.LiveRoomScreen = {
  roomUsers: [
    { initials: 'JK', name: 'JK', color: '#FFD700', mood: 'Euphoric', emoji: '😊', top: '20%', left: '15%', dur: 4, delay: 0 },
    { initials: 'AM', name: 'AM', color: '#00F2FF', mood: 'Calm',     emoji: '😌', top: '18%', left: '68%', dur: 5, delay: 1 },
    { initials: 'LB', name: 'LB', color: '#4488FF', mood: 'Sad',      emoji: '😢', top: '44%', left: '42%', dur: 4.5, delay: 0.5 },
    { initials: 'SD', name: 'SD', color: '#FF3333', mood: 'Angry',    emoji: '😡', top: '64%', left: '12%', dur: 6, delay: 1.5 },
    { initials: 'TR', name: 'TR', color: '#888888', mood: 'Numb',     emoji: '😐', top: '62%', left: '68%', dur: 3.5, delay: 2 },
  ],

  render() {
    return `
    <div id="screen-liveroom" class="screen">
      <!-- Animated blob background -->
      <div class="room-bg" id="room-bg">
        ${[
          { color: '#00F2FF', color2: '#0066ff', x: '20%', y: '30%', size: 300 },
          { color: '#8B5CF6', color2: '#4c1d95', x: '70%', y: '20%', size: 250 },
          { color: '#FFD700', color2: '#FF8C00', x: '50%', y: '60%', size: 280 },
          { color: '#FF00FF', color2: '#FF3333', x: '10%', y: '65%', size: 220 },
          { color: '#00FF88', color2: '#00F2FF', x: '80%', y: '75%', size: 200 },
        ].map((b, i) => `
          <div class="room-blob" style="
            width:${b.size}px;height:${b.size}px;
            background:radial-gradient(circle,${b.color},${b.color2});
            left:${b.x};top:${b.y};
            transform:translate(-50%,-50%);
            animation:blobMove${i+1} ${8+i*2}s ease-in-out infinite;
          "></div>
        `).join('')}
      </div>

      <!-- Nav Bar -->
      <div class="room-nav">
        <button class="room-nav-btn" onclick="window.pulseroom.showScreen('mood')">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="white" stroke-width="2.5"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>
          <span>Close</span>
        </button>
        <span class="room-title">Pulseroom</span>
        <button class="room-nav-btn">
          <span style="font-size:18px;letter-spacing:2px">•••</span>
          <span>More</span>
        </button>
      </div>

      <!-- Online Badge -->
      <div class="online-badge">
        <div class="online-dot"></div>
        <span>5 souls online</span>
      </div>

      <!-- Floating user avatars -->
      ${this.roomUsers.map((u, i) => `
        <div class="room-avatar" id="room-user-${i}"
          style="top:${u.top};left:${u.left};animation-delay:${u.delay}s"
          onclick="LiveRoomScreen.tapUser(${i})">
          <div class="room-avatar-inner" style="
            border-color:${u.color};
            box-shadow:0 0 20px ${u.color}66;
            --dur:${u.dur}s;--delay:${u.delay}s;
            background:linear-gradient(135deg,${u.color}22,rgba(5,7,10,0.8));
          ">
            ${u.emoji}
          </div>
          <span class="room-avatar-name">${u.name}</span>
        </div>
      `).join('')}

      <!-- Room Dock -->
      <div class="room-dock">
        <div style="display:flex;align-items:flex-end;gap:8px;margin-bottom:8px;">
          <div class="equalizer">
            ${[1,2,3,4,5].map(i => `<div class="eq-bar" style="height:${8+i*4}px;"></div>`).join('')}
          </div>
          <span class="room-mood-label">Current Room Mood: Harmony &amp; Energy</span>
        </div>
        <div style="height:2px;background:linear-gradient(90deg,var(--primary),var(--purple),transparent);border-radius:1px;animation:shimmer 3s linear infinite;background-size:200%;"></div>
      </div>
    </div>`;
  },

  tapUser(index) {
    const user = this.roomUsers[index];
    const el = document.getElementById(`room-user-${index}`);
    const roomEl = document.getElementById('screen-liveroom');
    if (!el || !roomEl) return;

    const rect = el.getBoundingClientRect();
    const roomRect = roomEl.getBoundingClientRect();
    const cx = rect.left - roomRect.left + rect.width / 2;
    const cy = rect.top - roomRect.top + rect.height / 2;

    AnimUtils.createRipple(cx, cy, roomEl, user.color);

    // Jiggle other users
    this.roomUsers.forEach((_, i) => {
      if (i !== index) {
        setTimeout(() => {
          AnimUtils.jiggleElement(document.getElementById(`room-user-${i}`));
        }, 500 + i * 80);
      }
    });

    // Toast
    AnimUtils.showToast(`${user.emoji} ${user.name} is feeling ${user.mood}`);
  },

  init() {}
};
