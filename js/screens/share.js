/* SHARE YOUR MOMENT SCREEN */
window.ShareScreen = {
  activeMoodTag: 'energetic',
  privacyGlobal: true,
  animFrame: null,

  moodTags: [
    { id: 'energetic',  label: 'Energetic', bg: 'linear-gradient(135deg,#FF8C00,#FFD700)' },
    { id: 'calm',       label: 'Calm',      bg: 'linear-gradient(135deg,#4488FF,#00F2FF)' },
    { id: 'creative',   label: 'Creative',  bg: 'linear-gradient(135deg,#8B5CF6,#FF00FF)' },
    { id: 'melancholy', label: 'Melancholy',bg: 'linear-gradient(135deg,#4a1515,#8B3333)' },
  ],

  render() {
    return `
    <div id="screen-share" class="screen">
      <div class="share-bg-blobs">
        <div class="share-blob" style="width:250px;height:250px;background:#8B5CF6;top:-80px;left:-80px;"></div>
        <div class="share-blob" style="width:200px;height:200px;background:#00F2FF;bottom:-60px;right:-60px;"></div>
        <div class="share-blob" style="width:180px;height:180px;background:#FF8C00;top:40%;right:-80px;opacity:0.15;"></div>
      </div>
      <div class="screen-scroll">
        <div class="share-inner">
          <!-- Nav -->
          <div class="share-nav fade-in-up">
            <button class="share-back" onclick="window.pulseroom.back()">← Share Your Moment</button>
            <button class="post-btn-top" onclick="ShareScreen.post()">Post</button>
          </div>

          <!-- Art Preview -->
          <div class="share-preview fade-in-up" style="animation-delay:0.08s">
            <canvas class="lissajous-canvas" id="lissajous-canvas"></canvas>
          </div>

          <!-- Caption -->
          <textarea class="caption-input fade-in-up" id="share-caption" style="animation-delay:0.12s"
            placeholder="Add a caption to your vibe..."></textarea>

          <!-- Mood Tags -->
          <div style="margin-bottom:8px;font-size:14px;font-weight:600;color:rgba(255,255,255,0.7);" class="fade-in-up" style="animation-delay:0.15s">🤍 Mood Tags</div>
          <div class="mood-tags-scroll fade-in-up" style="animation-delay:0.18s">
            ${this.moodTags.map(t => `
              <div class="mood-orb-pill ${this.activeMoodTag === t.id ? 'active' : ''}"
                id="tag-pill-${t.id}"
                style="background:${t.bg};"
                onclick="ShareScreen.selectTag('${t.id}')">
                ${t.label}
              </div>
            `).join('')}
          </div>

          <!-- Privacy Toggle -->
          <div class="privacy-row fade-in-up" style="animation-delay:0.22s">
            <span style="font-size:18px">🌐</span>
            <span class="privacy-label">Share to Global Feed</span>
            <label class="toggle-switch" style="margin:0 8px">
              <input type="checkbox" id="privacy-toggle" ${this.privacyGlobal ? 'checked' : ''}>
              <span class="toggle-slider"></span>
            </label>
            <span class="privacy-label">Friends Only</span>
            <span style="font-size:18px">👥</span>
          </div>

          <!-- Post Button -->
          <button class="post-btn-full fade-in-up" style="animation-delay:0.26s" onclick="ShareScreen.post()" id="post-btn">
            Post
          </button>
        </div>
      </div>
    </div>`;
  },

  selectTag(id) {
    this.activeMoodTag = id;
    document.querySelectorAll('.mood-orb-pill').forEach(el => el.classList.remove('active'));
    const el = document.getElementById(`tag-pill-${id}`);
    if (el) el.classList.add('active');
  },

  post() {
    const btn = document.getElementById('post-btn');
    if (!btn) return;
    AnimUtils.sparkle(btn);

    const overlay = document.createElement('div');
    overlay.style.cssText = `
      position:absolute;inset:0;background:rgba(0,0,0,0.7);
      display:flex;align-items:center;justify-content:center;
      z-index:999;backdrop-filter:blur(10px);
      animation:fadeIn 0.3s ease both;
    `;
    overlay.innerHTML = `
      <div style="text-align:center;animation:fadeInUp 0.4s ease both;">
        <div style="font-size:48px;margin-bottom:12px">✨</div>
        <div style="font-size:22px;font-weight:700;color:white">Posted!</div>
        <div style="font-size:14px;color:rgba(255,255,255,0.5);margin-top:6px">Your vibe is now live</div>
      </div>`;
    document.getElementById('screen-share')?.appendChild(overlay);
    setTimeout(() => {
      overlay.remove();
      window.pulseroom.showScreen('feed');
    }, 1800);
  },

  drawLissajous() {
    const canvas = document.getElementById('lissajous-canvas');
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    const w = canvas.offsetWidth;
    const h = canvas.offsetHeight;
    canvas.width = w;
    canvas.height = h;

    let t = 0;
    const trails = [
      { a: 3, b: 2, d: Math.PI / 2, color: '#00F2FF' },
      { a: 5, b: 4, d: Math.PI / 4, color: '#FF6B9D' },
      { a: 2, b: 3, d: Math.PI / 3, color: '#22c55e' },
    ];

    const draw = () => {
      ctx.fillStyle = 'rgba(5,7,10,0.05)';
      ctx.fillRect(0, 0, w, h);

      trails.forEach(tr => {
        ctx.beginPath();
        for (let i = 0; i < 200; i++) {
          const angle = (t + i * 0.02) * 0.02;
          const x = w / 2 + (w * 0.4) * Math.sin(tr.a * angle + tr.d);
          const y = h / 2 + (h * 0.4) * Math.sin(tr.b * angle);
          if (i === 0) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
        }
        ctx.strokeStyle = tr.color;
        ctx.lineWidth = 2;
        ctx.shadowBlur = 12;
        ctx.shadowColor = tr.color;
        ctx.globalAlpha = 0.8;
        ctx.stroke();
        ctx.globalAlpha = 1;
      });
      t += 1;
      this.animFrame = requestAnimationFrame(draw);
    };

    if (this.animFrame) cancelAnimationFrame(this.animFrame);
    draw();
  },

  init() {
    setTimeout(() => this.drawLissajous(), 100);
  },

  destroy() {
    if (this.animFrame) cancelAnimationFrame(this.animFrame);
    this.animFrame = null;
  }
};
