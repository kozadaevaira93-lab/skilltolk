/* app.js — SkillTolk core: мульти-аккаунты, темы, GitHub JSON лента, офлайн SW */
(function () {
  'use strict';

  var GITHUB_JSON_URL = 'https://githubusercontent.com' + '/kozadaevaira93-lab/skilltolk/main/videos.json';

  var ACCOUNTS_KEY = 'skilltolk_accounts';
  var CURRENT_KEY = 'skilltolk_current_login';
  var OFFLINE_FEED_KEY = 'skilltolk_offline_feed';
  var SOUND_KEY = 'skilltolk_sound';

  var defaultProfile = {
    login: 'guest',
    password: '',
    name: 'Герой',
    topics: ['infosec', 'deepfake', 'passwords', 'links', 'facts'],
    xp: 0,
    completed: [],
    streak: { count: 0, lastDate: null },
    achievements: []
  };

  function getAllAccounts() {
    try { return JSON.parse(localStorage.getItem(ACCOUNTS_KEY) || '{}'); } catch (e) { return {}; }
  }

  function saveAllAccounts(accounts) {
    try { localStorage.setItem(ACCOUNTS_KEY, JSON.stringify(accounts)); } catch (e) {}
  }

  function getCurrentLogin() {
    return localStorage.getItem(CURRENT_KEY) || null;
  }

  function registerUser(login, password, nickname) {
    login = (login || '').trim().toLowerCase();
    nickname = (nickname || '').trim();
    if (!login || !password || !nickname) {
      return { ok: false, error: 'Заполните никнейм, логин и пароль' };
    }
    var accounts = getAllAccounts();
    if (accounts[login]) {
      return { ok: false, error: 'Этот логин уже занят' };
    }
    var newUser = Object.assign({}, defaultProfile, {
      login: login,
      password: password,
      name: nickname,
      topics: [],
      completed: [],
      achievements: [],
      streak: { count: 1, lastDate: new Date().toISOString().slice(0, 10) }
    });
    accounts[login] = newUser;
    saveAllAccounts(accounts);
    localStorage.setItem(CURRENT_KEY, login);
    return { ok: true, user: newUser };
  }

  function loginUser(login, password) {
    login = (login || '').trim().toLowerCase();
    var accounts = getAllAccounts();
    var user = accounts[login];
    if (!user) return { ok: false, error: 'Пользователь не найден' };
    if (user.password !== password) return { ok: false, error: 'Неверный пароль' };
    localStorage.setItem(CURRENT_KEY, login);
    return { ok: true, user: user };
  }

  function logoutUser() {
    localStorage.removeItem(CURRENT_KEY);
  }

  function loadUser() {
    var login = getCurrentLogin();
    var accounts = getAllAccounts();
    if (login && accounts[login]) {
      var u = Object.assign({}, defaultProfile, accounts[login]);
      if (!Array.isArray(u.completed)) u.completed = [];
      if (!Array.isArray(u.topics)) u.topics = [];
      if (!Array.isArray(u.achievements)) u.achievements = [];
      return u;
    }
    return Object.assign({}, defaultProfile);
  }

  function saveUser(u) {
    var login = u.login || getCurrentLogin();
    if (!login || login === 'guest') return;
    var accounts = getAllAccounts();
    accounts[login] = u;
    saveAllAccounts(accounts);
  }

  function setUserTopics(topicsList) {
    var u = loadUser();
    u.topics = Array.isArray(topicsList) && topicsList.length
      ? topicsList
      : ['infosec', 'deepfake', 'passwords', 'links', 'facts'];
    saveUser(u);
  }

  function resetUser() {
    var u = loadUser();
    u.xp = 0;
    u.completed = [];
    u.achievements = [];
    saveUser(u);
  }

  function addXp(amount) {
    var u = loadUser();
    u.xp = (u.xp || 0) + amount;
    saveUser(u);
    return u.xp;
  }

  function markCompleted(storyId) {
    var u = loadUser();
    if (u.completed.indexOf(storyId) === -1) {
      u.completed.push(storyId);
      saveUser(u);
      return true;
    }
    return false;
  }

  var audioCtx = null;
  function ensureAudio() {
    if (!audioCtx) {
      try { audioCtx = new (window.AudioContext || window.webkitAudioContext)(); } catch (e) { return null; }
    }
    if (audioCtx.state === 'suspended') audioCtx.resume();
    return audioCtx;
  }
  function isSoundOn() { return localStorage.getItem(SOUND_KEY) !== 'off'; }
  function setSound(on) { localStorage.setItem(SOUND_KEY, on ? 'on' : 'off'); }
  function beep(freq, dur, type, vol) {
    if (!isSoundOn()) return;
    var ctx = ensureAudio();
    if (!ctx) return;
    var o = ctx.createOscillator(), g = ctx.createGain();
    o.frequency.value = freq;
    o.type = type || 'sine';
    g.gain.setValueAtTime(vol || 0.08, ctx.currentTime);
    g.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + dur);
    o.connect(g); g.connect(ctx.destination);
    o.start(); o.stop(ctx.currentTime + dur);
  }
  var Sound = {
    success: function () { beep(523, 0.12); setTimeout(function () { beep(784, 0.18); }, 100); },
    error:   function () { beep(400, 0.12, 'sawtooth', 0.05); setTimeout(function () { beep(300, 0.18, 'sawtooth', 0.05); }, 100); },
    click:   function () { beep(1000, 0.04, 'square', 0.04); },
    notify:  function () { beep(880, 0.1); }
  };

  var STORIES = window.SKILLTOLK_STORIES || [];
  function getStories() { return STORIES; }
  function getFilteredStories() {
    var u = loadUser();
    if (!u.topics || !u.topics.length) return STORIES;
    var filtered = STORIES.filter(function (s) {
      return u.topics.indexOf(s.topic) !== -1;
    });
    return filtered.length ? filtered : STORIES;
  }

  async function fetchSmartFeed(limit, excludeIds) {
    limit = limit || 10;
    excludeIds = excludeIds || [];
    var u = loadUser();
    var topics = (u.topics && u.topics.length) ? u.topics : ['infosec', 'deepfake', 'passwords', 'links', 'facts'];

    try {
      var res = await fetch(GITHUB_JSON_URL + '?t=' + Date.now());
      if (!res.ok) throw new Error('No json yet');
      var rows = await res.json();

      var filtered = rows.filter(function (r) {
        return topics.indexOf(r.topic) !== -1 && excludeIds.indexOf(r.id) === -1;
      });
      var unseen = filtered.filter(function (r) {
        return u.completed.indexOf(r.id) === -1;
      });

      var batch = (unseen.length ? unseen : filtered).slice(0, limit);
      if (batch.length && excludeIds.length === 0) {
        try { localStorage.setItem(OFFLINE_FEED_KEY, JSON.stringify(batch)); } catch (e) {}
      }
      return batch.length ? batch : getFilteredStories();
    } catch (e) {
      if (excludeIds.length > 0) return [];
      try {
        var cached = JSON.parse(localStorage.getItem(OFFLINE_FEED_KEY) || '[]');
        if (cached.length) return cached;
      } catch (err) {}
      return getFilteredStories();
    }
  }

  function levelFromXp(xp) { return 1 + Math.floor(xp / 100); }

  if ('serviceWorker' in navigator) {
    navigator.serviceWorker.register('./sw.js').catch(function () {});
  }

  window.SkillTolk = {
    getAllAccounts: getAllAccounts,
    getCurrentLogin: getCurrentLogin,
    registerUser: registerUser,
    loginUser: loginUser,
    logoutUser: logoutUser,
    loadUser: loadUser,
    saveUser: saveUser,
    setUserTopics: setUserTopics,
    resetUser: resetUser,
    addXp: addXp,
    markCompleted: markCompleted,
    Sound: Sound,
    isSoundOn: isSoundOn,
    setSound: setSound,
    getStories: getStories,
    getFilteredStories: getFilteredStories,
    fetchSmartFeed: fetchSmartFeed,
    levelFromXp: levelFromXp
  };
})();
