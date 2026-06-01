/* ROOM DISCOVERY SCREEN */
window.RoomDiscoveryScreen = {
  render() {
    const rooms = PulseroomState.rooms;
    return `
    <div id="screen-roomDiscovery" class="screen">
      <div class="screen-scroll">
        <div class="discovery-inner">
          <h1 class="discovery-title fade-in-up">Room Discovery</h1>
          
          <!-- Segment Control -->
          <div class="fade-in-up" style="display:flex;background:rgba(255,255,255,0.04);border-radius:12px;padding:4px;margin-bottom:20px;border:1px solid rgba(255,255,255,0.08);">
            <button style="flex:1;height:36px;border:none;border-radius:10px;background:rgba(255,255,255,0.08);color:white;font-weight:600;font-family:'Inter',sans-serif;font-size:14px;cursor:pointer;">Rooms</button>
            <button onclick="window.pulseroom.showScreen('trending')" style="flex:1;height:36px;border:none;border-radius:10px;background:none;color:rgba(255,255,255,0.4);font-weight:600;font-family:'Inter',sans-serif;font-size:14px;cursor:pointer;" onmouseover="this.style.color='white'" onmouseout="this.style.color='rgba(255,255,255,0.4)'">Trending</button>
          </div>

          <!-- Create Room card -->
          <div class="create-room-card fade-in-up" style="animation-delay:0.08s" onclick="AnimUtils.showToast('🌐 Room creation coming soon!')">
            <div class="create-room-icon">+</div>
            <div class="create-room-text">
              <h3>Create Your Own Room</h3>
              <p>Start a new Vibe and invite friends.</p>
            </div>
            <span class="create-room-arrow">›</span>
          </div>

          <!-- Room list -->
          ${rooms.map((r, i) => `
            <div class="room-card fade-in-up" style="animation-delay:${0.1 + i * 0.08}s" id="room-card-${r.id}">
              <div class="room-orb-thumb">
                <div style="
                  position:absolute;inset:0;
                  background:radial-gradient(circle at 50% 50%,${r.color}55,${r.color2}33,#000);
                  animation:hueRotate 6s linear infinite;
                "></div>
                <div style="
                  position:absolute;top:50%;left:50%;transform:translate(-50%,-50%);
                  width:50px;height:50px;border-radius:50%;
                  border:2px solid ${r.color}88;
                  box-shadow:inset 0 0 20px ${r.color}44, 0 0 20px ${r.color}44;
                  animation:breathe 3s ease-in-out infinite;
                "></div>
              </div>
              <div class="room-card-info">
                <div class="room-card-name">${r.name}</div>
                <div class="room-card-count">${r.count} Pulsing</div>
                <button class="join-btn"
                  style="color:${r.color};border-color:${r.color};"
                  onclick="RoomDiscoveryScreen.joinRoom('${r.id}')">
                  Join Room
                </button>
              </div>
            </div>
          `).join('')}
        </div>
      </div>
    </div>`;
  },

  joinRoom(roomId) {
    const room = PulseroomState.rooms.find(r => r.id === roomId);
    if (!room) return;

    const btn = document.querySelector(`#room-card-${roomId} .join-btn`);
    if (btn) {
      btn.style.background = room.color + '33';
      btn.style.transform = 'scale(1.05)';
      btn.textContent = 'Joining...';
    }

    setTimeout(() => {
      AnimUtils.showToast(`🎵 Joined ${room.name}!`);
      window.pulseroom.showScreen('liveroom');
    }, 700);
  },

  init() {}
};
