const CHIME_PENTATONIC_HZ = [523.25, 587.33, 659.25, 783.99, 1046.5] as const;
const OVERTONE_RATIO = 2.756;
const CHIME_PEAK_GAIN = 0.055;
const CHIME_DECAY_SECONDS = 2.1;

interface WindowWithWebkitAudio extends Window {
  webkitAudioContext?: typeof AudioContext;
}

let sharedAudioContext: AudioContext | null = null;

function getAudioContext(): AudioContext | null {
  if (typeof window === 'undefined') return null;
  if (sharedAudioContext) return sharedAudioContext;

  const AudioCtx = window.AudioContext ?? (window as WindowWithWebkitAudio).webkitAudioContext;
  if (!AudioCtx) return null;

  sharedAudioContext = new AudioCtx();
  return sharedAudioContext;
}

function scheduleBellTone(ctx: AudioContext, freqHz: number, startTime: number, gainPeak: number) {
  const fundamental = ctx.createOscillator();
  const overtone = ctx.createOscillator();
  const envelope = ctx.createGain();
  const overtoneGain = ctx.createGain();

  fundamental.type = 'sine';
  fundamental.frequency.setValueAtTime(freqHz, startTime);

  overtone.type = 'sine';
  overtone.frequency.setValueAtTime(freqHz * OVERTONE_RATIO, startTime);
  overtoneGain.gain.setValueAtTime(0.22, startTime);

  envelope.gain.setValueAtTime(0.0001, startTime);
  envelope.gain.exponentialRampToValueAtTime(gainPeak, startTime + 0.014);
  envelope.gain.exponentialRampToValueAtTime(0.0001, startTime + CHIME_DECAY_SECONDS);

  fundamental.connect(envelope);
  overtone.connect(overtoneGain);
  overtoneGain.connect(envelope);
  envelope.connect(ctx.destination);

  fundamental.start(startTime);
  overtone.start(startTime);
  fundamental.stop(startTime + CHIME_DECAY_SECONDS + 0.05);
  overtone.stop(startTime + CHIME_DECAY_SECONDS + 0.05);
}

/**
 * Tạo hợp âm chuông gió ngũ cung (pentatonic) nhẹ nhàng bằng Web Audio API (0 KB asset).
 */
export function playWindChimeSound(): void {
  try {
    const ctx = getAudioContext();
    if (!ctx) return;

    if (ctx.state === 'suspended') {
      void ctx.resume();
    }

    const baseTime = ctx.currentTime + 0.01;
    const noteCount = 4;
    const startOffset = Math.floor(Math.random() * CHIME_PENTATONIC_HZ.length);

    for (let i = 0; i < noteCount; i++) {
      const idx = (startOffset + i) % CHIME_PENTATONIC_HZ.length;
      const detune = 1 + (Math.random() - 0.5) * 0.008;
      const delay = i * 0.095 + Math.random() * 0.03;
      const volume = CHIME_PEAK_GAIN * (1 - i * 0.14);
      scheduleBellTone(ctx, CHIME_PENTATONIC_HZ[idx] * detune, baseTime + delay, volume);
    }
  } catch {
    // Bỏ qua an toàn nếu trình duyệt chặn Web Audio API
  }
}
