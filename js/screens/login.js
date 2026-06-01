/* LOGIN SCREEN */
window.LoginScreen = {
  render() {
    return `
    <div id="screen-login" class="screen">
      <div class="login-bg">
        <div class="login-blob" style="width:300px;height:300px;background:#8B5CF6;top:-100px;left:-100px;"></div>
        <div class="login-blob" style="width:250px;height:250px;background:#00F2FF;bottom:-80px;right:-80px;"></div>
        <div class="login-blob" style="width:200px;height:200px;background:#FF00FF;top:40%;right:-60px;opacity:0.1;"></div>
      </div>

      <div class="login-content">
        <div class="login-logo-wrap fade-in-up">
          <div class="login-logo-orb"></div>
          <div class="login-app-name">Pulseroom</div>
          <div class="login-tagline">your emotions, shared in real time</div>
        </div>

        <div class="login-error" id="login-error">Incorrect email or password. Please try again.</div>

        <div class="login-form fade-in-up" style="animation-delay:0.1s">
          <div class="input-group">
            <label class="input-label">Email</label>
            <input class="input-field" id="login-email" type="email"
              placeholder="Pulseroom@gmail.com"
              value="Pulseroom@gmail.com" autocomplete="email">
            <span class="input-icon">✉️</span>
          </div>
          <div class="input-group">
            <label class="input-label">Password</label>
            <input class="input-field" id="login-password" type="password"
              placeholder="Enter your password"
              value="Pulsroom@123" autocomplete="current-password">
            <span class="input-icon" id="pw-toggle" onclick="LoginScreen.togglePassword()" style="cursor:pointer;">👁️</span>
          </div>
        </div>

        <div class="login-hint fade-in-up" style="animation-delay:0.15s">
          Demo: <span>Pulseroom@gmail.com</span> / <span>Pulsroom@123</span>
        </div>

        <button class="login-btn fade-in-up" style="animation-delay:0.2s;margin:16px 0;" id="login-submit-btn" onclick="LoginScreen.handleLogin()">
          <span id="login-btn-text">Enter Pulseroom</span>
        </button>

        <div class="login-divider fade-in-up" style="animation-delay:0.25s">
          <div class="login-divider-line"></div>
          <span class="login-divider-text">or continue with</span>
          <div class="login-divider-line"></div>
        </div>

        <div class="login-social fade-in-up" style="animation-delay:0.3s">
          <button class="login-social-btn" onclick="LoginScreen.socialLogin()">
            <svg width="20" height="20" viewBox="0 0 24 24"><path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4"/><path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"/><path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05"/><path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335"/></svg>
            Google
          </button>
          <button class="login-social-btn" onclick="LoginScreen.socialLogin()">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="white"><path d="M12.017 0C5.396 0 .029 5.367.029 11.987c0 5.079 3.158 9.417 7.618 11.162-.105-.949-.2-2.405.042-3.441.218-.937 1.407-5.965 1.407-5.965s-.359-.719-.359-1.782c0-1.668.967-2.914 2.171-2.914 1.023 0 1.518.769 1.518 1.69 0 1.029-.655 2.568-.994 3.995-.283 1.194.599 2.169 1.777 2.169 2.133 0 3.772-2.249 3.772-5.495 0-2.873-2.064-4.882-5.012-4.882-3.414 0-5.418 2.561-5.418 5.207 0 1.031.397 2.138.893 2.738a.36.36 0 01.083.345l-.333 1.36c-.053.22-.174.267-.402.161-1.499-.698-2.436-2.889-2.436-4.649 0-3.785 2.75-7.262 7.929-7.262 4.163 0 7.398 2.967 7.398 6.931 0 4.136-2.607 7.464-6.227 7.464-1.216 0-2.359-.632-2.75-1.378l-.748 2.853c-.271 1.043-1.002 2.35-1.492 3.146C9.57 23.812 10.763 24.009 12.017 24c6.624 0 11.99-5.367 11.99-11.988C24.007 5.367 18.641.001 12.017.001z"/></svg>
            Apple
          </button>
        </div>

        <div class="login-footer fade-in-up" style="animation-delay:0.35s">
          Don't have an account? <a onclick="LoginScreen.handleLogin()">Join Pulseroom</a>
        </div>
      </div>
    </div>`;
  },

  togglePassword() {
    const pw = document.getElementById('login-password');
    if (!pw) return;
    pw.type = pw.type === 'password' ? 'text' : 'password';
  },

  handleLogin() {
    const email = document.getElementById('login-email')?.value?.trim() || '';
    const password = document.getElementById('login-password')?.value || '';
    const error = document.getElementById('login-error');
    const btn = document.getElementById('login-submit-btn');
    const btnText = document.getElementById('login-btn-text');

    if (!email || !password) {
      if (error) { error.classList.add('show'); error.textContent = 'Please enter email and password.'; }
      return;
    }

    const validEmail = 'pulseroom@gmail.com';
    const validPass = 'Pulsroom@123';

    if (error) error.classList.remove('show');

    // Loading state
    if (btnText) btnText.textContent = 'Entering Pulseroom...';
    if (btn) btn.style.opacity = '0.7';

    setTimeout(() => {
      if (email.toLowerCase() === validEmail && password === validPass) {
        PulseroomState.isLoggedIn = true;
        PulseroomState.currentUser.email = email;
        if (btnText) btnText.textContent = '✓ Welcome!';
        setTimeout(() => window.pulseroom.showScreen('onboarding'), 600);
      } else {
        if (error) { error.classList.add('show'); error.textContent = 'Incorrect credentials. Try Pulseroom@gmail.com / Pulsroom@123'; }
        if (btnText) btnText.textContent = 'Enter Pulseroom';
        if (btn) btn.style.opacity = '1';
      }
    }, 1000);
  },

  socialLogin() {
    // Auto-login for demo
    PulseroomState.isLoggedIn = true;
    window.pulseroom.showScreen('onboarding');
  },

  init() {}
};
