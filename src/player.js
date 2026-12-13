/* Home-page players. Muted autoplay only while a video is at least half in view. */
(() => {
  const frames = document.querySelectorAll(".stage-frame");
  if (!frames.length || !("IntersectionObserver" in window)) return;

  const videos = [];
  for (const frame of frames) {
    const video = frame.querySelector("video");
    if (video) videos.push(video);
  }
  if (!videos.length) return;

  const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
  const connection = navigator.connection;
  const visible = new Map();
  const held = new WeakSet();
  const soundOn = new WeakSet();
  const fromScript = new WeakSet();

  function autoplayBlocked() {
    return motion.matches || Boolean(connection && connection.saveData);
  }

  function label(button, video) {
    const on = !video.muted;
    button.textContent = on ? "Mute" : "Unmute";
    button.setAttribute("aria-pressed", on ? "true" : "false");
  }

  function pauseFromScript(video) {
    if (video.paused) return;
    fromScript.add(video);
    video.pause();
  }

  function playFromScript(video) {
    fromScript.add(video);
    const attempt = video.play();
    if (attempt && typeof attempt.catch === "function") {
      attempt.catch(() => {
        fromScript.delete(video);
        if (video.muted || !soundOn.has(video)) return;
        soundOn.delete(video);
        video.muted = true;
        playFromScript(video);
      });
    }
  }

  function reconcile() {
    if (autoplayBlocked() || document.hidden) {
      for (const video of videos) pauseFromScript(video);
      return;
    }
    let best = null;
    let bestRatio = 0;
    for (const [video, ratio] of visible) {
      if (held.has(video)) continue;
      if (ratio >= bestRatio) {
        best = video;
        bestRatio = ratio;
      }
    }
    for (const video of videos) {
      if (video !== best) pauseFromScript(video);
    }
    if (!best || !best.paused) return;
    const wantMuted = !soundOn.has(best);
    if (best.muted !== wantMuted) best.muted = wantMuted;
    playFromScript(best);
  }

  for (const video of videos) {
    const button = document.createElement("button");
    button.type = "button";
    button.className = "sound-toggle";
    if (video.id) button.setAttribute("aria-controls", video.id);
    label(button, video);
    video.before(button);

    button.addEventListener("click", () => {
      const nextMuted = !video.muted;
      if (nextMuted) soundOn.delete(video);
      else soundOn.add(video);
      video.muted = nextMuted;
      label(button, video);
      if (nextMuted) return;
      held.delete(video);
      for (const other of videos) {
        if (other !== video) pauseFromScript(other);
      }
      if (video.paused) playFromScript(video);
    });

    video.addEventListener("volumechange", () => {
      if (video.muted) soundOn.delete(video);
      else soundOn.add(video);
      label(button, video);
    });

    video.addEventListener("pause", () => {
      if (fromScript.has(video)) {
        fromScript.delete(video);
        return;
      }
      held.add(video);
    });

    video.addEventListener("play", () => {
      if (fromScript.has(video)) {
        fromScript.delete(video);
        return;
      }
      held.delete(video);
      for (const other of videos) {
        if (other !== video) pauseFromScript(other);
      }
    });
  }

  const playObserver = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (entry.isIntersecting && entry.intersectionRatio >= 0.5) {
          visible.set(entry.target, entry.intersectionRatio);
        } else {
          visible.delete(entry.target);
        }
      }
      reconcile();
    },
    { threshold: [0.5] },
  );

  const nearObserver = new IntersectionObserver(
    (entries, observer) => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        const video = entry.target;
        if (connection && connection.saveData) continue;
        if (video.getAttribute("preload") === "none") {
          video.preload = "metadata";
          if (video.networkState === HTMLMediaElement.NETWORK_EMPTY) video.load();
        }
        observer.unobserve(video);
      }
    },
    { rootMargin: "240px 0px", threshold: 0 },
  );

  for (const video of videos) {
    playObserver.observe(video);
    nearObserver.observe(video);
  }

  motion.addEventListener("change", reconcile);
  if (connection && typeof connection.addEventListener === "function") {
    connection.addEventListener("change", reconcile);
  }
  document.addEventListener("visibilitychange", reconcile);
})();
