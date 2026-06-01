/* =============================================
   PULSEROOM — GLOBAL STATE
   ============================================= */

window.PulseroomState = {
  isLoggedIn: false,
  currentUser: {
    name: 'Pulse User',
    email: '',
    avatar: '🌟',
    pulsesSent: 42,
    friends: 15,
    momentsCreated: 42,
  },
  currentMood: null,
  moodColor: '#8B5CF6',
  accentColor: '#00F2FF',
  currentScreen: 'splash',
  previousScreen: null,
  savedMoments: 12,
  weeklyMoods: ['#4488FF', '#00F2FF', '#00F2FF', '#FFD700', '#FFD700', '#FF6B9D', '#8B5CF6'],
  selectedGalleryItems: new Set(),
  auraTheme: 'teal',
  roomCustomization: { fluidity: 70, brightness: 50, chaos: 30 },

  moods: [
    { id: 'euphoric', name: 'Euphoric', emoji: '😊', color: '#FFD700' },
    { id: 'calm',     name: 'Calm',     emoji: '😌', color: '#00F2FF' },
    { id: 'anxious',  name: 'Anxious',  emoji: '😟', color: '#FFFF00' },
    { id: 'sad',      name: 'Sad',      emoji: '😢', color: '#4488FF' },
    { id: 'angry',    name: 'Angry',    emoji: '😡', color: '#FF3333' },
    { id: 'numb',     name: 'Numb',     emoji: '😐', color: '#888888' },
  ],

  rooms: [
    { id: 'chill',    name: 'Chill Beats',      count: 152, color: '#00F2FF', color2: '#4488FF' },
    { id: 'energy',   name: 'High Energy',       count: 345, color: '#FF8C00', color2: '#FF3333' },
    { id: 'focus',    name: 'Midnight Focus',    count: 98,  color: '#8B5CF6', color2: '#4c1d95' },
    { id: 'neon',     name: 'Neon Dreamscape',   count: 245, color: '#00F2FF', color2: '#0044FF' },
    { id: 'cosmic',   name: 'Cosmic Flow',       count: 189, color: '#FF00FF', color2: '#8B5CF6' },
  ],

  friends: [
    { name: 'Alex', color: '#4488FF',  emoji: '🧊', mood: 'Calm' },
    { name: 'Mia',  color: '#FF8C00',  emoji: '🌸', mood: 'Euphoric' },
    { name: 'Kai',  color: '#22c55e',  emoji: '🌿', mood: 'Energetic' },
    { name: 'Leo',  color: '#00F2FF',  emoji: '⚡', mood: 'Anxious' },
  ],

  setMood(mood) {
    this.currentMood = mood;
    this.moodColor = mood.color;
    document.documentElement.style.setProperty('--mood-color', mood.color);
  },

  setAuraTheme(color) {
    this.accentColor = color;
    document.documentElement.style.setProperty('--primary', color);
  }
};
