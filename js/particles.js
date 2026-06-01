/* =============================================
   PULSEROOM — PARTICLE SYSTEM
   ============================================= */

window.ParticleSystem = {
  canvas: null,
  ctx: null,
  particles: [],
  animFrame: null,

  init() {
    this.canvas = document.getElementById('particle-canvas');
    if (!this.canvas) return;
    this.ctx = this.canvas.getContext('2d');
    this.resize();
    window.addEventListener('resize', () => this.resize());
    this.createParticles();
    this.animate();
  },

  resize() {
    const wrapper = document.getElementById('mobile-wrapper');
    if (!wrapper || !this.canvas) return;
    this.canvas.width = wrapper.offsetWidth;
    this.canvas.height = wrapper.offsetHeight;
  },

  createParticles() {
    this.particles = [];
    const count = 18;
    for (let i = 0; i < count; i++) {
      this.particles.push(this.newParticle());
    }
  },

  newParticle() {
    const w = this.canvas ? this.canvas.width : 430;
    const h = this.canvas ? this.canvas.height : 932;
    return {
      x: Math.random() * w,
      y: h + Math.random() * 100,
      size: 2 + Math.random() * 4,
      speed: 0.3 + Math.random() * 0.7,
      drift: (Math.random() - 0.5) * 0.5,
      opacity: 0.15 + Math.random() * 0.15,
      hue: Math.random() * 60 + 200, // blue-purple range
    };
  },

  animate() {
    if (!this.ctx || !this.canvas) return;
    this.ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);

    for (let i = 0; i < this.particles.length; i++) {
      const p = this.particles[i];
      p.y -= p.speed;
      p.x += p.drift;

      this.ctx.beginPath();
      this.ctx.arc(p.x, p.y, p.size / 2, 0, Math.PI * 2);
      this.ctx.fillStyle = `hsla(${p.hue}, 80%, 70%, ${p.opacity})`;
      this.ctx.fill();

      if (p.y < -10) {
        this.particles[i] = this.newParticle();
      }
    }

    this.animFrame = requestAnimationFrame(() => this.animate());
  },

  stop() {
    if (this.animFrame) {
      cancelAnimationFrame(this.animFrame);
      this.animFrame = null;
    }
  }
};
