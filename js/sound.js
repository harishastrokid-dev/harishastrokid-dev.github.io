/**
 * Lightweight Web Audio API sound effects (zero external assets).
 */
window.QuizSound = (() => {
  let ctx = null;
  let enabled = true;

  function ensureContext() {
    if (!enabled) return null;
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtx) return null;
    if (!ctx) {
      ctx = new AudioCtx();
    }
    if (ctx.state === 'suspended') {
      ctx.resume().catch(() => {});
    }
    return ctx;
  }

  function playTone({ freq, type = 'sine', duration = 0.14, gain = 0.08, delay = 0, slideTo = null }) {
    const audio = ensureContext();
    if (!audio) return;

    const now = audio.currentTime + delay;
    const osc = audio.createOscillator();
    const amp = audio.createGain();

    osc.type = type;
    osc.frequency.setValueAtTime(freq, now);
    if (slideTo) {
      osc.frequency.exponentialRampToValueAtTime(slideTo, now + duration);
    }

    amp.gain.setValueAtTime(0.0001, now);
    amp.gain.exponentialRampToValueAtTime(gain, now + 0.015);
    amp.gain.exponentialRampToValueAtTime(0.0001, now + duration);

    osc.connect(amp);
    amp.connect(audio.destination);
    osc.start(now);
    osc.stop(now + duration + 0.02);
  }

  return {
    setEnabled(val) {
      enabled = Boolean(val);
    },
    isEnabled() {
      return enabled;
    },
    playCorrect() {
      playTone({ freq: 523.25, type: 'triangle', duration: 0.12, gain: 0.09, delay: 0 });
      playTone({ freq: 659.25, type: 'triangle', duration: 0.18, gain: 0.09, delay: 0.08 });
    },
    playWrong() {
      playTone({ freq: 240, type: 'sawtooth', duration: 0.16, gain: 0.05, delay: 0, slideTo: 185 });
      playTone({ freq: 180, type: 'sawtooth', duration: 0.2, gain: 0.04, delay: 0.11, slideTo: 145 });
    },
    playTick() {
      playTone({ freq: 880, type: 'sine', duration: 0.045, gain: 0.03 });
    },
    playClick() {
      playTone({ freq: 420, type: 'sine', duration: 0.04, gain: 0.035 });
    },
    playFanfare() {
      const notes = [523.25, 659.25, 783.99, 1046.5];
      notes.forEach((freq, i) => {
        playTone({ freq, type: 'triangle', duration: 0.24, gain: 0.08, delay: i * 0.09 });
      });
    },
    playAchievement() {
      playTone({ freq: 587.33, type: 'sine', duration: 0.12, gain: 0.07, delay: 0 });
      playTone({ freq: 880, type: 'sine', duration: 0.22, gain: 0.08, delay: 0.09 });
    },
  };
})();
