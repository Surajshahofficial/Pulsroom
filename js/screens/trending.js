/* TRENDING MOODS & TAGS SCREEN */
window.TrendingScreen = {
  pulseCards: [
    { tag: '#ElectricNight', count: '5.2k', colors: ['#00F2FF','#0044FF','#8B5CF6','#FF00FF'] },
    { tag: '#Serenity',      count: '3.8k', colors: ['#00F2FF','#22c55e','#00FF88','#0066FF'] },
    { tag: '#CalmWaves',     count: '2.1k', colors: ['#4488FF','#00F2FF','#8B5CF6','#00FF88'] },
  ],

  liveRooms: [
    { name: 'Neon Dreamscape', count: 245, color: '#00F2FF', showJoin: true },
    { name: 'Cosmic Flow',     count: 189, color: '#FF00FF', showJoin: false },
    { name: 'Urban Rhythms',   count: 112, color: '#FFD700', showJoin: false },
  ],

  render() {
    return `
    <div id="screen-trending" class="screen">
      <!-- Neon streaks -->
      ${[0,1,2].map((i) => `
        <div class="neon-streak" style="
          top:${20 + i * 30}%;
          background:linear-gradient(90deg, transparent, ${i%2===0?'#00F2FF':'#FF00FF'}, transparent);
          --dur:${7 + i * 2}s;
          --delay:${i * 2}s;
        "></div>
      `).join('')}

      <div class="screen-scroll">
        <div class="trending-inner">
          <h1 class="trending-title fade-in-up">Trending Moods</h1>
          
          <!-- Segment Control -->
          <div class="fade-in-up" style="display:flex;background:rgba(255,255,255,0.04);border-radius:12px;padding:4px;margin-bottom:20px;border:1px solid rgba(255,255,255,0.08);">
            <button onclick="window.pulseroom.showScreen('roomDiscovery')" style="flex:1;height:36px;border:none;border-radius:10px;background:none;color:rgba(255,255,255,0.4);font-weight:600;font-family:'Inter',sans-serif;font-size:14px;cursor:pointer;" onmouseover="this.style.color='white'" onmouseout="this.style.color='rgba(255,255,255,0.4)'">Rooms</button>
            <button style="flex:1;height:36px;border:none;border-radius:10px;background:rgba(255,255,255,0.08);color:white;font-weight:600;font-family:'Inter',sans-serif;font-size:14px;cursor:pointer;">Trending</button>
          </div>

          <!-- Trending Pulses -->
          <div class="section-header fade-in-up" style="animation-delay:0.08s">
            <span class="section-title" style="font-size:18px">Trending Pulses</span>
            <button class="section-link" onclick="AnimUtils.showToast('📊 View all coming soon!')">View All</button>
          </div>

          <div class="h-scroll fade-in-up" style="animation-delay:0.12s;margin-bottom:28px;">
            ${this.pulseCards.map(card => `
              <div class="trending-pulse-card" onclick="AnimUtils.showToast('🎨 Art gallery coming soon!')">
                <div class="pulse-card-mosaic">
                  ${card.colors.map(c => `
                    <div class="pulse-card-tile" style="background:radial-gradient(circle,${c}88,${c}22);"></div>
                  `).join('')}
                </div>
                <div class="pulse-card-info">
                  <div class="pulse-card-tag">${card.tag}</div>
                  <div class="pulse-card-count">${card.count} Pulses</div>
                  <button class="see-art-btn">See Art</button>
                </div>
              </div>
            `).join('')}
          </div>

          <!-- Live Now -->
          <div class="section-header fade-in-up" style="animation-delay:0.18s">
            <span class="section-title" style="font-size:18px">Live Now</span>
          </div>

          ${this.liveRooms.map((r, i) => `
            <div class="live-room-row fade-in-up" style="animation-delay:${0.2 + i*0.08}s"
              onclick="RoomDiscoveryScreen.joinRoom('${PulseroomState.rooms[i]?.id || 'chill'}')">
              <div class="live-pulse-icon">
                ${[8,16,12].map(h => `<div class="pulse-bar" style="height:${h}px;background:${r.color};animation:eq${(i%5)+1} 1s ease-in-out infinite;"></div>`).join('')}
              </div>
              <div class="live-room-info">
                <div class="live-room-name">${r.name}</div>
                <div class="live-soul-count">${r.count} Souls</div>
              </div>
              ${r.showJoin ? `<button class="join-badge" style="border-color:${r.color};color:${r.color};" onclick="event.stopPropagation();AnimUtils.showToast('🎵 Joining ${r.name}!')">Join</button>` : ''}
            </div>
          `).join('')}
        </div>
      </div>
    </div>`;
  },

  init() {}
};
