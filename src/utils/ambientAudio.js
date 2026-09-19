// Gentle Ambient Soundscape generator using Web Audio API
// Generates soft, calming museum harp/celesta drones

let audioCtx = null;
let isPlaying = false;
let intervalId = null;

const pentatonicFreqs = [
  261.63, // C4
  293.66, // D4
  329.63, // E4
  392.00, // G4
  440.00, // A4
  523.25, // C5
  587.33, // D5
  659.25  // E5
];

export function toggleAmbientAudio(onStateChange) {
  if (isPlaying) {
    stopAmbientAudio();
    onStateChange(false);
  } else {
    startAmbientAudio();
    onStateChange(true);
  }
}

export function startAmbientAudio() {
  if (isPlaying) return;

  try {
    const AudioContext = window.AudioContext || window.webkitAudioContext;
    if (!AudioContext) return;

    if (!audioCtx) {
      audioCtx = new AudioContext();
    }

    if (audioCtx.state === 'suspended') {
      audioCtx.resume();
    }

    isPlaying = true;

    // Play a gentle bell/harp note every 2.5 - 4 seconds
    const playRandomNote = () => {
      if (!isPlaying || !audioCtx) return;

      const osc = audioCtx.createOscillator();
      const gainNode = audioCtx.createGain();

      const freq = pentatonicFreqs[Math.floor(Math.random() * pentatonicFreqs.length)];
      osc.type = 'sine';
      osc.frequency.setValueAtTime(freq, audioCtx.currentTime);

      // Soft envelope: slow attack, long gentle decay
      const now = audioCtx.currentTime;
      gainNode.gain.setValueAtTime(0.0001, now);
      gainNode.gain.linearRampToValueAtTime(0.04, now + 1.2);
      gainNode.gain.exponentialRampToValueAtTime(0.0001, now + 4.5);

      osc.connect(gainNode);
      gainNode.connect(audioCtx.destination);

      osc.start(now);
      osc.stop(now + 4.8);
    };

    // Play initial note
    playRandomNote();
    intervalId = setInterval(playRandomNote, 3200);
  } catch (err) {
    console.warn('Web Audio not allowed or error:', err);
    isPlaying = false;
  }
}

export function stopAmbientAudio() {
  isPlaying = false;
  if (intervalId) {
    clearInterval(intervalId);
    intervalId = null;
  }
}
