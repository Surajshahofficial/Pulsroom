/* APP SETTINGS SCREEN */
window.SettingsScreen = {
  toggles: {
    shaderComplexity: true,
    visibility: true,
    friendRequests: true,
  },

  render() {
    return `
    <div id="screen-settings" class="screen">
      <div class="screen-scroll">
        <div class="settings-inner">
          <!-- Header -->
          <div class="settings-header fade-in-up">
            <div style="width:50px;height:50px;border-radius:50%;background:linear-gradient(135deg,#8B5CF6,#00F2FF);display:flex;align-items:center;justify-content:center;font-size:24px;flex-shrink:0;">🌟</div>
            <div>
              <div class="settings-title">App Settings</div>
              <div style="font-size:13px;color:rgba(255,255,255,0.4)">Pulseroom: Shared Emotional Space</div>
            </div>
          </div>

          <!-- Card 1: Sensory Preferences -->
          <div class="settings-section-card fade-in-up" style="animation-delay:0.08s">
            <div class="settings-section-title">Sensory Preferences</div>
            <div class="settings-row">
              <span class="settings-row-label">Motion Intensity</span>
            </div>
            <div class="settings-slider-wrap">
              <input type="range" min="0" max="100" value="60"
                style="background:linear-gradient(to right,var(--primary) 60%,rgba(255,255,255,0.15) 60%)">
            </div>
            <div class="settings-row" style="margin-top:8px;padding-bottom:12px;">
              <span class="settings-row-label">Shader Complexity</span>
              <label class="toggle-switch">
                <input type="checkbox" id="toggle-shader" ${this.toggles.shaderComplexity ? 'checked' : ''}
                  onchange="SettingsScreen.toggleChange('shaderComplexity', this.checked)">
                <span class="toggle-slider"></span>
              </label>
            </div>
          </div>

          <!-- Card 2: Privacy & Soul -->
          <div class="settings-section-card fade-in-up" style="animation-delay:0.13s">
            <div class="settings-section-title">Privacy &amp; Soul</div>
            <div class="settings-row">
              <span class="settings-row-label">Visibility</span>
              <label class="toggle-switch">
                <input type="checkbox" id="toggle-visibility" ${this.toggles.visibility ? 'checked' : ''}
                  onchange="SettingsScreen.toggleChange('visibility', this.checked)">
                <span class="toggle-slider"></span>
              </label>
            </div>
            <div class="settings-row" style="padding-bottom:12px;">
              <span class="settings-row-label">Friend Requests</span>
              <label class="toggle-switch">
                <input type="checkbox" id="toggle-friends" ${this.toggles.friendRequests ? 'checked' : ''}
                  onchange="SettingsScreen.toggleChange('friendRequests', this.checked)">
                <span class="toggle-slider"></span>
              </label>
            </div>
          </div>

          <!-- Card 3: Account -->
          <div class="settings-section-card fade-in-up" style="animation-delay:0.18s">
            <div class="settings-section-title">Account</div>
            <div style="padding-top:8px;padding-bottom:12px;">
              <button class="settings-btn" onclick="AnimUtils.showToast('✏️ Profile editor coming soon!')">Edit Profile</button>
              <button class="settings-btn" onclick="SettingsScreen.logout()">Log Out</button>
            </div>
          </div>

          <!-- Additional navigation -->
          <div class="fade-in-up" style="animation-delay:0.23s;margin-top:8px;">
            ${[
              { label: '🎨 Room Customization', screen: 'customize' },
              { label: '🎨 Design System',      screen: 'designSystem' },
              { label: '🔍 Discover Rooms',     screen: 'roomDiscovery' },
            ].map(item => `
              <button onclick="window.pulseroom.showScreen('${item.screen}')"
                style="width:100%;height:50px;background:rgba(255,255,255,0.04);border:1px solid rgba(255,255,255,0.08);border-radius:16px;color:white;font-size:15px;font-weight:600;cursor:pointer;font-family:'Inter',sans-serif;display:flex;align-items:center;padding:0 18px;gap:12px;transition:background 0.2s;margin-bottom:10px;">
                ${item.label}
                <span style="margin-left:auto;color:rgba(255,255,255,0.3)">›</span>
              </button>
            `).join('')}
          </div>
        </div>
      </div>
    </div>`;
  },

  toggleChange(key, value) {
    this.toggles[key] = value;
    AnimUtils.showToast(`${value ? '✅' : '⭕'} ${key.replace(/([A-Z])/g, ' $1')} ${value ? 'enabled' : 'disabled'}`);
  },

  logout() {
    PulseroomState.isLoggedIn = false;
    document.getElementById('bottom-nav')?.classList.add('hidden');
    window.pulseroom.showScreen('splash');
    AnimUtils.showToast('👋 Signed out successfully');
  },

  init() {}
};
