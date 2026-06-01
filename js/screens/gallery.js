/* SAVED MOMENTS GALLERY SCREEN */
window.GalleryScreen = {
  gradients: [
    ['#8B5CF6','#FF00FF','#00F2FF'], ['#FF3333','#FF00FF','#FFD700'], ['#00F2FF','#22c55e','#FFD700'],
    ['#8B5CF6','#4488FF','#00F2FF'], ['#FFD700','#FF8C00','#FF3333'], ['#00FF88','#00F2FF','#8B5CF6'],
    ['#FF00FF','#8B5CF6','#4488FF'], ['#FF8C00','#FFD700','#22c55e'], ['#4488FF','#00F2FF','#8B5CF6'],
    ['#22c55e','#00F2FF','#4488FF'], ['#FF3333','#FF8C00','#FFD700'], ['#8B5CF6','#FF00FF','#FF3333'],
  ],

  render() {
    return `
    <div id="screen-gallery" class="screen">
      <div style="position:absolute;inset:0;background:linear-gradient(180deg,rgba(60,30,120,0.3),transparent 40%);pointer-events:none;"></div>
      <div class="screen-scroll">
        <div class="gallery-inner">
          <!-- Header -->
          <div class="gallery-header fade-in-up">
            <button class="back-btn" onclick="window.pulseroom.showScreen('profile')">←</button>
            <div style="flex:1">
              <div style="font-size:22px;font-weight:800;color:white">Saved Moments Gallery</div>
              <div style="font-size:13px;color:rgba(255,255,255,0.4)">Pulseroom: Shared Emotional Space</div>
            </div>
          </div>

          <!-- Grid -->
          <div class="gallery-grid" id="gallery-grid">
            ${this.gradients.map((g, i) => `
              <div class="gallery-thumb fade-in-up" style="animation-delay:${i * 0.04}s"
                id="gallery-item-${i}"
                onclick="GalleryScreen.toggleSelect(${i})"
                oncontextmenu="event.preventDefault();GalleryScreen.longPress(${i})">
                <div style="
                  width:100%;height:100%;
                  background:conic-gradient(from ${i * 30}deg, ${g[0]}, ${g[1]}, ${g[2]}, ${g[0]});
                  animation:hueRotate ${8 + i % 5}s linear infinite;
                "></div>
              </div>
            `).join('')}
          </div>
        </div>
      </div>

      <!-- Bottom Action Bar -->
      <div class="gallery-bottom">
        <button class="gallery-action-btn share-btn-g" onclick="GalleryScreen.shareSelected()">⬆ Share</button>
        <button class="gallery-action-btn delete-btn-g" onclick="GalleryScreen.deleteSelected()">🗑 Delete</button>
      </div>
    </div>`;
  },

  toggleSelect(i) {
    const el = document.getElementById(`gallery-item-${i}`);
    if (!el) return;
    const selected = PulseroomState.selectedGalleryItems;
    if (selected.has(i)) {
      selected.delete(i);
      el.classList.remove('selected');
    } else {
      selected.add(i);
      el.classList.add('selected');
    }
  },

  longPress(i) {
    AnimUtils.showToast('🖼 Selection mode: tap to select items');
    this.toggleSelect(i);
  },

  shareSelected() {
    const count = PulseroomState.selectedGalleryItems.size;
    if (count === 0) {
      window.pulseroom.showScreen('share');
    } else {
      AnimUtils.showToast(`⬆ Sharing ${count} moment${count > 1 ? 's' : ''}!`);
      PulseroomState.selectedGalleryItems.clear();
      document.querySelectorAll('.gallery-thumb').forEach(el => el.classList.remove('selected'));
    }
  },

  deleteSelected() {
    const count = PulseroomState.selectedGalleryItems.size;
    if (count === 0) {
      AnimUtils.showToast('💡 Tap items to select them first');
    } else {
      PulseroomState.selectedGalleryItems.clear();
      document.querySelectorAll('.gallery-thumb').forEach(el => el.classList.remove('selected'));
      AnimUtils.showToast(`🗑 ${count} moment${count > 1 ? 's' : ''} deleted`);
    }
  },

  init() {}
};
