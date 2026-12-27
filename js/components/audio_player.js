// Pronunciation Audio Engine for Tarksangrah
// Supports: Play Single Sutra [start, end] with Loop & Speed (0.75x/1x/1.25x), and Play Entire Prakarana

(function () {
  const audio = typeof Audio !== "undefined" ? new Audio() : null;
  let mode = "idle"; // "idle" | "sutra" | "track"
  let activeSutraId = null;
  let activeTrackId = null;
  let rangeStart = 0;
  let rangeEnd = 0;
  let loopSutra = false;
  let playbackRate = 1.0;
  let playToken = 0;
  let stopTimer = null;
  const listeners = new Set();

  function clearStopTimer() {
    if (stopTimer !== null) {
      clearInterval(stopTimer);
      stopTimer = null;
    }
  }

  function checkSutraBoundary() {
    if (!audio || mode !== "sutra" || rangeEnd <= rangeStart) return;
    if (audio.currentTime >= rangeEnd) {
      if (loopSutra) {
        audio.currentTime = rangeStart;
        audio.play().catch(() => {});
      } else {
        clearStopTimer();
        audio.pause();
        mode = "idle";
        activeSutraId = null;
        notify();
      }
    }
  }

  function startStopTimer() {
    clearStopTimer();
    if (typeof setInterval !== "undefined") {
      stopTimer = setInterval(checkSutraBoundary, 50);
    }
  }

  function notify() {
    const snap = getState();
    listeners.forEach(fn => {
      try { fn(snap); } catch (e) {}
    });
  }

  function getState() {
    return {
      mode,
      isPlaying: !!(audio && !audio.paused && !audio.ended),
      activeSutraId,
      activeTrackId,
      loopSutra,
      playbackRate,
      currentTime: audio ? audio.currentTime : 0,
      duration: audio && isFinite(audio.duration) ? audio.duration : 0,
      rangeStart,
      rangeEnd
    };
  }

  function fmtTime(sec) {
    if (!isFinite(sec) || sec < 0) return "0:00";
    const m = Math.floor(sec / 60);
    const s = Math.floor(sec % 60);
    return `${m}:${s < 10 ? "0" : ""}${s}`;
  }

  if (audio) {
    audio.preload = "metadata";
    audio.addEventListener("timeupdate", () => {
      checkSutraBoundary();
      notify();
    });
    audio.addEventListener("ended", () => {
      if (mode === "sutra" && loopSutra) {
        audio.currentTime = rangeStart;
        audio.play().catch(() => {});
      } else {
        clearStopTimer();
        mode = "idle";
        activeSutraId = null;
        activeTrackId = null;
      }
      notify();
    });
    audio.addEventListener("play", () => {
      if (mode === "sutra") startStopTimer();
      notify();
    });
    audio.addEventListener("pause", () => {
      clearStopTimer();
      notify();
    });
    audio.addEventListener("loadedmetadata", notify);
  }

  function loadAndSeek(src, startSec) {
    if (!audio) return;
    const token = ++playToken;
    const sameSrc = audio.getAttribute("data-src") === src;
    const playFrom = () => {
      if (token !== playToken) return;
      audio.playbackRate = playbackRate;
      try { audio.currentTime = Math.max(0, startSec); } catch (e) {}
      audio.play().catch(() => {});
    };
    if (sameSrc && audio.readyState >= 1) {
      playFrom();
    } else {
      audio.setAttribute("data-src", src);
      audio.src = src;
      audio.addEventListener("loadedmetadata", playFrom, { once: true });
      audio.load();
    }
  }

  window.NYAYA_AUDIO_PLAYER = {
    getState,
    fmtTime,
    subscribe(fn) {
      listeners.add(fn);
      return () => listeners.delete(fn);
    },
    getTracksForPrakarana(prakaranaId) {
      const tracks = (window.NYAYA_AUDIO && window.NYAYA_AUDIO.tracks) || [];
      return tracks.filter(t => t.prakaranaId === prakaranaId);
    },
    getSutraAudio(sutraId) {
      return window.NYAYA_AUDIO && window.NYAYA_AUDIO.sutras && window.NYAYA_AUDIO.sutras[String(sutraId)];
    },
    toggleSutra(sutraId) {
      const info = this.getSutraAudio(sutraId);
      if (!info || !audio) return;
      if (mode === "sutra" && activeSutraId === Number(sutraId) && !audio.paused) {
        this.stop();
        return;
      }
      mode = "sutra";
      activeSutraId = Number(sutraId);
      activeTrackId = info.trackId;
      rangeStart = info.start;
      rangeEnd = info.end;
      loadAndSeek(info.file, info.start);
      notify();
    },
    toggleTrack(trackId) {
      const tracks = (window.NYAYA_AUDIO && window.NYAYA_AUDIO.tracks) || [];
      const tr = tracks.find(t => t.id === trackId);
      if (!tr || !audio) return;
      if (mode === "track" && activeTrackId === trackId) {
        if (audio.paused) {
          audio.playbackRate = playbackRate;
          audio.play().catch(() => {});
        } else {
          audio.pause();
        }
        notify();
        return;
      }
      mode = "track";
      activeSutraId = null;
      activeTrackId = trackId;
      rangeStart = 0;
      rangeEnd = tr.duration;
      loadAndSeek(tr.file, 0);
      notify();
    },
    seekFraction(frac) {
      if (!audio || !isFinite(audio.duration) || audio.duration <= 0) return;
      const clamped = Math.max(0, Math.min(1, frac));
      audio.currentTime = clamped * audio.duration;
      notify();
    },
    setSpeed(rate) {
      playbackRate = Number(rate) || 1.0;
      if (audio) audio.playbackRate = playbackRate;
      notify();
    },
    toggleLoop() {
      loopSutra = !loopSutra;
      notify();
    },
    stop() {
      playToken++;
      clearStopTimer();
      if (audio) audio.pause();
      mode = "idle";
      activeSutraId = null;
      activeTrackId = null;
      notify();
    }
  };
})();
