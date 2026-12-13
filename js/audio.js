/**
 * TR4NSFORM v2 — Procedural Micro-Tactility Audio + Haptics
 * ------------------------------------------------------------------
 * Zero-KB synthesized sound. Muted by default; every sound is a crisp,
 * low-gain mechanical transient. Never throws if AudioContext is
 * blocked or unavailable.
 *
 * `Audio.haptic(kind)` uses the Vibration API for real hardware feedback
 * on Android (silently no-ops on iOS/desktop), and is intentionally
 * independent of the Web Audio `enabled` flag so tactile press always
 * feels alive.
 */

const Audio = (() => {
  let ctx = null;
  let master = null;
  let enabled = false;

  // Vibration patterns (ms) — Android-only, safe no-op elsewhere.
  const HAPTICS = {
    tap: 8,
    snap: [10, 22, 12],
    tick: 4,
    success: [12, 28, 16],
  };

  function haptic(kind) {
    try {
      const v = navigator.vibrate;
      if (typeof v === "function") {
        v(HAPTICS[kind] || 0);
      }
    } catch (e) {
      /* noop — never throw on iOS/desktop */
    }
  }

  function ensure() {
    if (ctx) return true;
    try {
      const AC = window.AudioContext || window.webkitAudioContext;
      if (!AC) return false;
      ctx = new AC();
      master = ctx.createGain();
      master.gain.value = 0.16;
      master.connect(ctx.destination);
      return true;
    } catch (e) {
      ctx = null;
      return false;
    }
  }

  function resume() {
    if (ctx && ctx.state === "suspended") {
      ctx.resume().catch(() => {});
    }
  }

  // A single click/transient. `type` is oscillator type, `t` start time
  // offset (sec), `freq` start Hz, `freqEnd` end Hz, `dur` seconds, `vol` gain.
  function blip(type, t, freq, freqEnd, dur, vol) {
    if (!ctx) return;
    try {
      const o = ctx.createOscillator();
      const g = ctx.createGain();
      o.type = type;
      o.frequency.setValueAtTime(freq, ctx.currentTime + t);
      if (freqEnd && freqEnd !== freq) {
        o.frequency.exponentialRampToValueAtTime(Math.max(freqEnd, 1), ctx.currentTime + t + dur);
      }
      g.gain.setValueAtTime(0.0001, ctx.currentTime + t);
      g.gain.linearRampToValueAtTime(vol, ctx.currentTime + t + 0.006);
      g.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + t + dur);
      o.connect(g);
      g.connect(master);
      o.start(ctx.currentTime + t);
      o.stop(ctx.currentTime + t + dur + 0.02);
    } catch (e) {
      /* noop */
    }
  }

  function noiseBurst(t, dur, vol, hpFreq) {
    if (!ctx) return;
    try {
      const len = Math.max(1, Math.floor(ctx.sampleRate * dur));
      const buf = ctx.createBuffer(1, len, ctx.sampleRate);
      const data = buf.getChannelData(0);
      for (let i = 0; i < len; i++) {
        data[i] = (Math.random() * 2 - 1) * (1 - i / len);
      }
      const src = ctx.createBufferSource();
      src.buffer = buf;
      const filter = ctx.createBiquadFilter();
      filter.type = "highpass";
      filter.frequency.value = hpFreq || 600;
      const g = ctx.createGain();
      g.gain.setValueAtTime(vol, ctx.currentTime + t);
      g.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + t + dur);
      src.connect(filter);
      filter.connect(g);
      g.connect(master);
      src.start(ctx.currentTime + t);
    } catch (e) {
      /* noop */
    }
  }

  // --- public sound primitives ------------------------------------

  // Mechanical click — layer select, node select, palette selection.
  function click() {
    if (!enabled) return;
    if (!ensure()) return;
    resume();
    blip("square", 0, 1900, 900, 0.035, 0.18);
    noiseBurst(0, 0.02, 0.06, 2400);
  }

  // Detent — node hover, CMD+K focus.
  function detent() {
    if (!enabled) return;
    if (!ensure()) return;
    resume();
    blip("sine", 0, 620, 540, 0.045, 0.07);
  }

  // Explode / collapse — subtle harmonic sweep.
  function explode() {
    if (!enabled) return;
    if (!ensure()) return;
    resume();
    blip("sine", 0, 260, 620, 0.18, 0.14);
    blip("triangle", 0.02, 390, 720, 0.16, 0.06);
    noiseBurst(0, 0.09, 0.05, 900);
  }

  function collapse() {
    if (!enabled) return;
    if (!ensure()) return;
    resume();
    blip("sine", 0, 620, 240, 0.18, 0.14);
    blip("triangle", 0.02, 720, 380, 0.16, 0.06);
    noiseBurst(0, 0.08, 0.05, 700);
  }

  // Simulation tick — used sparingly in the blueprint installer.
  function tick() {
    if (!enabled) return;
    if (!ensure()) return;
    resume();
    blip("square", 0, 1200, 800, 0.02, 0.05);
  }

  function success() {
    if (!enabled) return;
    if (!ensure()) return;
    resume();
    blip("sine", 0, 520, 660, 0.1, 0.1);
    blip("sine", 0.09, 660, 880, 0.12, 0.08);
  }

  function setEnabled(v) {
    enabled = !!v;
    if (enabled) {
      ensure();
      resume();
      click();
    }
    return enabled;
  }

  function isEnabled() {
    return enabled;
  }

  function toggle() {
    return setEnabled(!enabled);
  }

  return {
    setEnabled,
    isEnabled,
    toggle,
    click,
    detent,
    explode,
    collapse,
    tick,
    success,
    haptic,
  };
})();

// Expose for the CMD+K palette "Audio toggle" command.
window.TR4NSFORM_AUDIO = Audio;

export default Audio;
