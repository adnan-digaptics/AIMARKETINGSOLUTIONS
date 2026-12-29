// A propeller engine made with Web Audio, so there is no sound file to load.
export function createEngine(onChange) {
  const ac = new (window.AudioContext || window.webkitAudioContext)();
  const out = ac.createGain(), pan = ac.createStereoPanner(), chop = ac.createGain(), tone = ac.createBiquadFilter();
  out.gain.value = 0;
  chop.gain.value = 0.7;
  tone.type = 'lowpass'; tone.frequency.value = 420;
  tone.connect(chop).connect(pan).connect(out).connect(ac.destination);

  // two slightly detuned saws give the engine drone
  const motors = [62, 93.5].map((hz) => {
    const o = ac.createOscillator(); o.type = 'sawtooth'; o.frequency.value = hz; o.connect(tone); o.start();
    return [o, hz];
  });
  // the blades cut the air about 21 times a second
  const blade = ac.createOscillator(), depth = ac.createGain();
  blade.frequency.value = 21; depth.gain.value = 0.3;
  blade.connect(depth).connect(chop.gain); blade.start();
  // a little wind noise
  const buffer = ac.createBuffer(1, ac.sampleRate * 2, ac.sampleRate);
  const data = buffer.getChannelData(0);
  for (let i = 0; i < data.length; i++) data[i] = Math.random() * 2 - 1;
  const wind = ac.createBufferSource(), band = ac.createBiquadFilter(), windGain = ac.createGain();
  wind.buffer = buffer; wind.loop = true; band.type = 'bandpass'; band.frequency.value = 700; windGain.gain.value = 0.25;
  wind.connect(band).connect(windGain).connect(chop); wind.start();

  let open = true;
  ac.onstatechange = () => { if (open) onChange(ac.state === 'running'); };

  const ease = (param, value) => param.setTargetAtTime(value, ac.currentTime, 0.15);
  return {
    // side: -1 (left) to 1 (right), climb: -1 to 1, level: 0 (silent) to 1,
    // rev: 0 (cruising) to 1 (full throttle)
    update(side, climb, level, rev) {
      ease(pan.pan, Math.max(-1, Math.min(1, side)));
      for (const [o, hz] of motors) ease(o.frequency, hz * (1 + climb * 0.08 + rev * 0.9));
      ease(blade.frequency, 21 + rev * 24);
      ease(tone.frequency, 420 + rev * 900);
      ease(windGain.gain, 0.25 + rev * 0.5);
      ease(out.gain, level * (0.22 + rev * 0.12));
    },
    resume: () => ac.resume(),
    suspend: () => ac.suspend(),
    close: () => { open = false; ac.close(); },
  };
}
