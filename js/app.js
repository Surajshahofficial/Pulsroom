/* =============================================
   PULSEROOM — MAIN APP CONTROLLER
   ============================================= */

(function() {
  'use strict';

  // Screen registry
  const SCREENS = {
    splash:        SplashScreen,
    login:         LoginScreen,
    onboarding:    OnboardingScreen,
    mood:          MoodScreen,
    liveroom:      LiveRoomScreen,
    canvas:        CanvasScreen,
    roomDiscovery: RoomDiscoveryScreen,
    trending:      TrendingScreen,
    profile:       ProfileScreen,
    essence:       ProfileEssenceScreen,
    insights:      MoodInsightsScreen,
    friends:       FriendPulsesScreen,
    gallery:       GalleryScreen,
    share:         ShareScreen,
    aura:          AuraScreen,
    customize:     RoomCustomizeScreen,
    aiAvatar:      AIAvatarScreen,
    settings:      SettingsScreen,
    designSystem:  DesignSystemScreen,
    feed:          FeedScreen,
    discussion:    DiscussionScreen,
  };

  // Tab → screen mapping
  const TAB_SCREENS = {
    home:    'liveroom',
    pulses:  'feed',
    create:  'create',
    profile: 'profile',
    settings: 'settings',
  };

  // Screens that hide bottom nav
  const NAV_HIDDEN_SCREENS = new Set(['splash', 'login', 'onboarding', 'mood']);

  // Screens where nav appears
  const NAV_SHOWN_SCREENS = new Set(['liveroom','canvas','roomDiscovery','trending','profile','essence','insights','friends','gallery','share','aura','customize','aiAvatar','settings','designSystem','feed','discussion']);

  // Active tab mapping per screen
  const SCREEN_ACTIVE_TAB = {
    liveroom:      'home',
    canvas:        'home',
    roomDiscovery: 'home',
    trending:      'home',
    profile:       'profile',
    essence:       'profile',
    insights:      'profile',
    friends:       'profile',
    gallery:       'profile',
    aura:          'profile',
    aiAvatar:      'profile',
    settings:      'settings',
    designSystem:  'settings',
    feed:          'pulses',
    share:         'create',
    customize:     'home',
    discussion:    'pulses',
  };

  // Destroyed screen cleanup
  const destroyScreen = (name) => {
    const s = SCREENS[name];
    if (s && typeof s.destroy === 'function') {
      try { s.destroy(); } catch(e) {}
    }
  };

  // Current rendered screen
  let currentScreenName = null;

  const app = {
    showScreen(name) {
      if (!SCREENS[name]) {
        console.warn(`Screen not found: ${name}`);
        return;
      }

      const container = document.getElementById('screen-container');
      if (!container) return;

      // Destroy previous screen
      if (currentScreenName && currentScreenName !== name) {
        destroyScreen(currentScreenName);
      }

      // Clear container
      container.innerHTML = '';

      // Render new screen
      const screen = SCREENS[name];
      container.innerHTML = screen.render();

      currentScreenName = name;
      PulseroomState.previousScreen = PulseroomState.currentScreen;
      PulseroomState.currentScreen = name;

      // Toggle bottom nav
      const nav = document.getElementById('bottom-nav');
      if (nav) {
        if (NAV_HIDDEN_SCREENS.has(name)) {
          nav.classList.add('hidden');
        } else if (NAV_SHOWN_SCREENS.has(name)) {
          nav.classList.remove('hidden');
        }
      }

      // Update active tab
      const activeTab = SCREEN_ACTIVE_TAB[name];
      if (activeTab) {
        document.querySelectorAll('.nav-item').forEach(item => {
          item.classList.toggle('active', item.dataset.tab === activeTab);
        });
      }

      // Apply screen entrance animation
      const screenEl = container.querySelector('.screen');
      if (screenEl) {
        screenEl.style.animation = 'screenSlideIn 0.4s ease both';
        screenEl.classList.add('active');
      }

      // Init screen
      try {
        if (typeof screen.init === 'function') {
          screen.init();
        }
      } catch (e) {
        console.error(`Screen init error for ${name}:`, e);
      }

      // Scroll container to top
      setTimeout(() => {
        const scrollable = container.querySelector('.screen-scroll');
        if (scrollable) scrollable.scrollTop = 0;
      }, 50);

      // Stagger fade-in elements (only on screens with many items)
      setTimeout(() => {
        const fadeEls = container.querySelectorAll('.fade-in-up');
        // Let CSS handle small sets, stagger only larger lists
        if (fadeEls.length > 3) {
          AnimUtils.staggerFadeIn(Array.from(fadeEls), 65);
        }
      }, 80);
    },

    navigateTab(tab) {
      if (tab === 'create') {
        this.openCreateSheet();
        return;
      }
      const screen = TAB_SCREENS[tab];
      if (screen) {
        this.showScreen(screen);
        // Update active tab immediately
        document.querySelectorAll('.nav-item').forEach(item => {
          item.classList.toggle('active', item.dataset.tab === tab);
        });
      }
    },

    openCreateSheet() {
      const sheet = document.getElementById('create-sheet');
      if (!sheet) return;
      sheet.classList.remove('hidden');
      sheet.classList.add('show');
      setTimeout(() => {}, 10);
    },

    closeCreateSheet() {
      const sheet = document.getElementById('create-sheet');
      if (!sheet) return;
      sheet.classList.remove('show');
      setTimeout(() => sheet.classList.add('hidden'), 400);
    },

    back() {
      const prev = PulseroomState.previousScreen;
      if (prev && SCREENS[prev]) {
        this.showScreen(prev);
      }
    },

    setWebMode(mode) {
      const wrapper = document.getElementById('mobile-wrapper');
      const btnMobile = document.getElementById('btn-mode-mobile');
      const btnWeb = document.getElementById('btn-mode-web');
      
      if (!wrapper) return;
      
      if (mode === 'web') {
        wrapper.classList.add('fullscreen-web');
        if (btnMobile) btnMobile.classList.remove('active');
        if (btnWeb) btnWeb.classList.add('active');
      } else {
        wrapper.classList.remove('fullscreen-web');
        if (btnMobile) btnMobile.classList.add('active');
        if (btnWeb) btnWeb.classList.remove('active');
      }
      
      // Trigger canvas resize
      setTimeout(() => {
        window.dispatchEvent(new Event('resize'));
      }, 100);
    }
  };

  // Expose globally
  window.pulseroom = app;

  // Init on DOM ready
  document.addEventListener('DOMContentLoaded', () => {
    // Init particles
    ParticleSystem.init();

    // Update time
    AnimUtils.updateStatusTime();

    // Add swipe gesture support
    let touchStartX = 0;
    let touchStartY = 0;
    const wrapper = document.getElementById('mobile-wrapper');

    if (wrapper) {
      wrapper.addEventListener('touchstart', (e) => {
        touchStartX = e.touches[0].clientX;
        touchStartY = e.touches[0].clientY;
      }, { passive: true });

      wrapper.addEventListener('touchend', (e) => {
        const dx = e.changedTouches[0].clientX - touchStartX;
        const dy = Math.abs(e.changedTouches[0].clientY - touchStartY);

        // Swipe right (back gesture): dx > 80, mostly horizontal
        if (dx > 80 && dy < 60) {
          const skip = ['splash','login','onboarding','mood','liveroom','feed'];
          if (!skip.includes(PulseroomState.currentScreen) && PulseroomState.previousScreen) {
            app.back();
          }
        }
      }, { passive: true });
    }

    // Start with splash screen
    app.showScreen('splash');

    // Auto-advance splash (for UX flow demo)
    // Uncomment to auto-advance: setTimeout(() => app.showScreen('login'), 3000);
  });

})();
