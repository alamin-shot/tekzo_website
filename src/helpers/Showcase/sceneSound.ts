export type SceneSound = "tape" | "open" | "motor" | "grip" | "win";

let audio: AudioContext | undefined;

/** Made in the browser, so there is no sound file to download. */
function hiss(context: AudioContext, seconds: number, from: number, to: number, loud: number) {
  const buffer = context.createBuffer(1, context.sampleRate * seconds, context.sampleRate);
  const samples = buffer.getChannelData(0);
  for (let i = 0; i < samples.length; i++) samples[i] = (Math.random() * 2 - 1) * (Math.random() < 0.4 ? 1 : 0.25);
  const [source, filter, gain] = [context.createBufferSource(), context.createBiquadFilter(), context.createGain()];
  source.buffer = buffer;
  filter.type = "bandpass";
  filter.frequency.setValueAtTime(from, context.currentTime);
  filter.frequency.exponentialRampToValueAtTime(to, context.currentTime + seconds);
  gain.gain.setValueAtTime(loud, context.currentTime);
  gain.gain.exponentialRampToValueAtTime(0.001, context.currentTime + seconds);
  source.connect(filter).connect(gain).connect(context.destination);
  source.start();
}

function tone(context: AudioContext, pitch: number, delay: number, seconds = 0.7, loud = 0.11, type: OscillatorType = "sine") {
  const [source, gain, at] = [context.createOscillator(), context.createGain(), context.currentTime + delay];
  source.type = type;
  source.frequency.value = pitch;
  gain.gain.setValueAtTime(0.0001, at);
  gain.gain.exponentialRampToValueAtTime(loud, at + 0.02);
  gain.gain.exponentialRampToValueAtTime(0.0001, at + seconds);
  source.connect(gain).connect(context.destination);
  source.start(at);
  source.stop(at + seconds + 0.05);
}

const PLAY: Record<SceneSound, (context: AudioContext) => void> = {
  tape: (context) => hiss(context, 0.8, 1400, 4200, 0.16),
  open: (context) => {
    hiss(context, 0.35, 500, 180, 0.3);
    [659, 880, 1319].forEach((pitch, i) => tone(context, pitch, 0.4 + i * 0.09));
  },
  motor: (context) => tone(context, 92, 0, 0.8, 0.05, "sawtooth"),
  grip: (context) => {
    hiss(context, 0.12, 2600, 900, 0.22);
    tone(context, 210, 0, 0.12, 0.1, "square");
  },
  win: (context) => [659, 880, 1319].forEach((pitch, i) => tone(context, pitch, i * 0.09)),
};

export function playSound(sound: SceneSound): void {
  audio ??= new AudioContext();
  void audio.resume();
  PLAY[sound](audio);
}
