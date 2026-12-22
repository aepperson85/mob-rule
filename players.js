// ===== Players: the shared "who is playing" layer for phone games =====
// Used by every game that has people join on their phones (play.html, host.html,
// display.html, and games we add later). It keeps three things:
//   * the Firebase connection (the settings live here once, for the new pages)
//   * the player list: each phone picks a nickname once and gets saved to  players/list/<id>
//   * the event "session": starting a NEW EVENT changes the session id and clears the player list,
//     which sends every phone back to the join screen. That is how you kick everyone off.
//
// Each game keeps its own scores under its own name (for example vote/scores/<id>), so one
// nickname works for every game at the same event.

(function () {
  var firebaseConfig = {
    apiKey: "AIzaSyDHCUOL96pVa4F44OeOX5j6tgAm739XGeM",
    authDomain: "fandom-feud.firebaseapp.com",
    databaseURL: "https://fandom-feud-default-rtdb.firebaseio.com",
    projectId: "fandom-feud",
    storageBucket: "fandom-feud.firebasestorage.app",
    messagingSenderId: "355989427943",
    appId: "1:355989427943:web:6573493a3d273d326cf442"
  };
  if (!firebase.apps.length) firebase.initializeApp(firebaseConfig);
  var db = firebase.database();

  var KEY = 'ffPlayer'; // what this phone remembers: { pid, sid, name }

  function load() { try { return JSON.parse(localStorage.getItem(KEY) || 'null'); } catch (e) { return null; } }
  function save(p) { try { localStorage.setItem(KEY, JSON.stringify(p)); } catch (e) {} }
  function forget() { try { localStorage.removeItem(KEY); } catch (e) {} }
  function cleanName(n) { return String(n || '').replace(/\s+/g, ' ').trim().slice(0, 16); }
  function newId(prefix) { return prefix + Date.now().toString(36) + Math.random().toString(36).slice(2, 7); }

  function ensureSession() {
    return db.ref('players/session').once('value').then(function (s) {
      if (s.val()) return s.val();
      var sid = newId('s');
      return db.ref('players/session').set(sid).then(function () { return sid; });
    });
  }

  // Phone: join with a nickname. Resolves { ok, error?, me? }
  function join(name) {
    name = cleanName(name);
    if (!name) return Promise.resolve({ ok: false, error: 'Type a nickname first.' });
    return ensureSession().then(function (sid) {
      return db.ref('players/list').once('value').then(function (snap) {
        var list = snap.val() || {};
        var mine = load();
        var pid = (mine && mine.sid === sid && mine.pid) || newId('p');
        var lower = name.toLowerCase();
        for (var k in list) {
          if (k !== pid && String((list[k] || {}).name || '').toLowerCase() === lower) {
            return { ok: false, error: 'That nickname is taken. Try another.' };
          }
        }
        return db.ref('players/list/' + pid).set({ name: name, joinedAt: firebase.database.ServerValue.TIMESTAMP }).then(function () {
          var me = { pid: pid, sid: sid, name: name };
          save(me);
          return { ok: true, me: me };
        });
      });
    });
  }

  // Phone: on page load, find out if this phone is still part of the current event.
  // Resolves { status: 'in', me } | { status: 'new-event' } | { status: 'removed', name } | { status: 'none' }
  function resume() {
    var me = load();
    if (!me) return Promise.resolve({ status: 'none' });
    return db.ref('players/session').once('value').then(function (s) {
      if (s.val() !== me.sid) { forget(); return { status: 'new-event' }; }
      return db.ref('players/list/' + me.pid).once('value').then(function (p) {
        if (!p.exists()) { forget(); return { status: 'removed', name: me.name }; }
        return { status: 'in', me: me };
      });
    });
  }

  // Phone: tells you the moment this phone is removed or a new event starts.
  var watching = [];
  function watchMe(onGone) {
    stopWatching();
    var me = load();
    if (!me) return;
    var sRef = db.ref('players/session'), pRef = db.ref('players/list/' + me.pid);
    var sCb = sRef.on('value', function (s) {
      if (s.val() && s.val() !== me.sid) { forget(); stopWatching(); onGone('new-event'); }
    });
    var pCb = pRef.on('value', function (p) {
      if (!p.exists()) { forget(); stopWatching(); onGone('removed', me.name); }
    });
    watching = [[sRef, sCb], [pRef, pCb]];
  }
  function stopWatching() { watching.forEach(function (w) { w[0].off('value', w[1]); }); watching = []; }

  // Host: start a NEW EVENT. Everyone is removed and every phone goes back to the join screen.
  // extraUpdates lets a game clear its own scores in the same step, e.g. { 'vote/scores': null }
  function newSession(extraUpdates) {
    var u = {};
    for (var k in (extraUpdates || {})) u[k] = extraUpdates[k];
    u['players/session'] = newId('s');
    u['players/list'] = null;
    return db.ref().update(u);
  }

  function kick(pid) { return db.ref('players/list/' + pid).remove(); }

  window.FFPlayers = {
    db: db, load: load, forget: forget, cleanName: cleanName, newId: newId,
    ensureSession: ensureSession, join: join, resume: resume,
    watchMe: watchMe, stopWatching: stopWatching, newSession: newSession, kick: kick
  };
})();
