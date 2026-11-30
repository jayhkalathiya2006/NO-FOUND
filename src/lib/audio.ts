'use client';

/**
 * Procedural Luxury Audio Engine for NO FOUND®.
 *
 * Designed with high-end creative agency aesthetics (Unseen / Lusion / Apple):
 * - Organic Ethereal Generative Ambient Soundscape (Warm A-Major / F#-Minor acoustic chord)
 * - Real-time Algorithmic Acoustic Space (Synthetic Convolution Reverb Bus with lowpass damping)
 * - Dual-voice Binaural Spatial Panning and organic ultra-slow LFO breathing
 * - Gentle Generative Celestial Chimes that softly drift across the stereo field
 * - Tactile, Velvety Micro-Sounds (zero harsh clicks or high-frequency beeps)
 * - Cinematic Smooth Enter Swell & Organic Heartbeat Pulses
 * - Master Dynamics Compressor protecting against clipping or distortion
 * - Completely smooth linear & exponential volume ramps (zero pops or crackles)
 */
class SoundEngine {
  private ctx: AudioContext | null = null;
  private masterGain: GainNode | null = null;
  private compressor: DynamicsCompressorNode | null = null;
  private reverbNode: ConvolverNode | null = null;
  private reverbFilter: BiquadFilterNode | null = null;
  private reverbGain: GainNode | null = null;
  private dryGain: GainNode | null = null;

  private padOscs: OscillatorNode[] = [];
  private padGainNodes: GainNode[] = [];
  private padFilter: BiquadFilterNode | null = null;
  private lfo1: OscillatorNode | null = null;
  private lfo2: OscillatorNode | null = null;

  private chimeTimer: number | null = null;
  private enabled = false;
  private lastHoverTime = 0;

  public isEnabled(): boolean {
    return this.enabled;
  }

  /**
   * Initializes AudioContext safely on user gesture.
   */
  private ensureContext(): AudioContext | null {
    if (typeof window === 'undefined') return null;
    if (!this.ctx) {
      const AudioCtx =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
      if (!AudioCtx) return null;

      this.ctx = new AudioCtx();

      // Master Dynamics Compressor prevents any possible clipping or distortion
      this.compressor = this.ctx.createDynamicsCompressor();
      this.compressor.threshold.value = -18;
      this.compressor.knee.value = 14;
      this.compressor.ratio.value = 3.5;
      this.compressor.attack.value = 0.015;
      this.compressor.release.value = 0.25;
      this.compressor.connect(this.ctx.destination);

      // Master Output Gain
      this.masterGain = this.ctx.createGain();
      this.masterGain.gain.value = 0;
      this.masterGain.connect(this.compressor);

      // Dry Signal Bus
      this.dryGain = this.ctx.createGain();
      this.dryGain.gain.value = 0.85;
      this.dryGain.connect(this.masterGain);

      // Algorithmic Acoustic Reverb Bus (Silky 3.2s diffuse space)
      const impulseBuffer = this.createImpulseResponse(3.2, 2.5);
      if (impulseBuffer) {
        this.reverbNode = this.ctx.createConvolver();
        this.reverbNode.buffer = impulseBuffer;

        // Warm Reverb Damping (cuts harsh reflections > 2200Hz)
        this.reverbFilter = this.ctx.createBiquadFilter();
        this.reverbFilter.type = 'lowpass';
        this.reverbFilter.frequency.value = 2200;
        this.reverbFilter.Q.value = 0.7;

        this.reverbGain = this.ctx.createGain();
        this.reverbGain.gain.value = 0.28;

        this.reverbNode.connect(this.reverbFilter);
        this.reverbFilter.connect(this.reverbGain);
        this.reverbGain.connect(this.masterGain);
      }
    }

    if (this.ctx.state === 'suspended') {
      void this.ctx.resume();
    }
    return this.ctx;
  }

  /**
   * Generates a warm, smooth diffuse impulse response buffer for spatial gallery reverb.
   */
  private createImpulseResponse(duration: number, decay: number): AudioBuffer | null {
    if (!this.ctx) return null;
    const sampleRate = this.ctx.sampleRate;
    const length = Math.floor(sampleRate * duration);
    const impulse = this.ctx.createBuffer(2, length, sampleRate);
    const left = impulse.getChannelData(0);
    const right = impulse.getChannelData(1);

    for (let i = 0; i < length; i++) {
      const t = i / length;
      const env = Math.pow(1 - t, decay);
      // Soft randomized diffuse stereo reflections
      left[i] = (Math.random() * 2 - 1) * env;
      right[i] = (Math.random() * 2 - 1) * env;
    }
    return impulse;
  }

  /**
   * Generates continuous smooth ambient soundscape:
   * Warm A-Major / Ethereal Lydian chord with stereo binaural staging and slow organic filter breathing.
   */
  private startAmbientPad() {
    if (!this.ctx || !this.dryGain || this.padOscs.length > 0) return;

    // Resonant Warm Master Filter for the pad
    this.padFilter = this.ctx.createBiquadFilter();
    this.padFilter.type = 'lowpass';
    this.padFilter.frequency.value = 400;
    this.padFilter.Q.value = 1.3;
    this.padFilter.connect(this.dryGain);

    if (this.reverbNode) {
      const padSend = this.ctx.createGain();
      padSend.gain.value = 0.35;
      this.padFilter.connect(padSend);
      padSend.connect(this.reverbNode);
    }

    // Lush Harmonic Frequencies:
    // A1 (55Hz Sub) | A2 (110Hz Warm Root) | E3 (164.81Hz Fifth) | C#4 (277.18Hz Major 3rd) | E4 (329.63Hz 9th)
    const voices: Array<{ freq: number; gain: number; pan: number; type: OscillatorType }> = [
      { freq: 55.0, gain: 0.22, pan: 0.0, type: 'sine' },       // Sub bass warmth
      { freq: 110.0, gain: 0.16, pan: -0.15, type: 'triangle' }, // Warm foundation
      { freq: 164.81, gain: 0.11, pan: 0.25, type: 'sine' },    // Fifth harmonic
      { freq: 220.0, gain: 0.08, pan: -0.3, type: 'sine' },     // Octave
      { freq: 277.18, gain: 0.06, pan: 0.35, type: 'sine' },    // Major third bloom
      { freq: 329.63, gain: 0.04, pan: 0.1, type: 'triangle' },  // Upper ethereal shimmer
    ];

    voices.forEach((v) => {
      if (!this.ctx || !this.padFilter) return;

      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      osc.type = v.type;
      osc.frequency.value = v.freq;
      osc.detune.value = (Math.random() - 0.5) * 6; // Organic microscopic detuning

      gain.gain.value = v.gain;

      // Stereo spatial placement
      if ('createStereoPanner' in this.ctx && typeof this.ctx.createStereoPanner === 'function') {
        const panner = this.ctx.createStereoPanner();
        panner.pan.value = v.pan;
        osc.connect(gain);
        gain.connect(panner);
        panner.connect(this.padFilter);
      } else {
        osc.connect(gain);
        gain.connect(this.padFilter);
      }

      osc.start();
      this.padOscs.push(osc);
      this.padGainNodes.push(gain);
    });

    // LFO 1: Slow breathing filter sweep (25-second sinusoidal cycle between 320Hz and 560Hz)
    this.lfo1 = this.ctx.createOscillator();
    const lfo1Gain = this.ctx.createGain();
    this.lfo1.frequency.value = 0.04;
    lfo1Gain.gain.value = 130;
    this.lfo1.connect(lfo1Gain);
    lfo1Gain.connect(this.padFilter.frequency);
    this.lfo1.start();

    // LFO 2: Ultra-slow harmonic detune shimmer (14-second cycle)
    this.lfo2 = this.ctx.createOscillator();
    const lfo2Gain = this.ctx.createGain();
    this.lfo2.frequency.value = 0.07;
    lfo2Gain.gain.value = 4.0;
    this.lfo2.connect(lfo2Gain);
    voices.slice(2).forEach((_, idx) => {
      const osc = this.padOscs[idx + 2];
      if (osc) lfo2Gain.connect(osc.detune);
    });
    this.lfo2.start();

    // Start background generative celestial chimes
    this.startChimeCycle();
  }

  /**
   * Generative Celestial Chimes:
   * Drifting, delicate glass harmonic tones (D, E, F#, A, B, C#) echoing softly into the space reverb.
   */
  private startChimeCycle() {
    this.stopChimeCycle();

    const scheduleNext = () => {
      if (!this.enabled) return;
      const delayMs = 7000 + Math.random() * 8000; // 7-15s intervals
      this.chimeTimer = window.setTimeout(() => {
        if (!this.enabled) return;
        const notes = [277.18, 329.63, 440.0, 554.37, 659.25, 880.0];
        const randomNote = notes[Math.floor(Math.random() * notes.length)];
        this.playChime(randomNote);
        scheduleNext();
      }, delayMs);
    };

    scheduleNext();
  }

  private stopChimeCycle() {
    if (this.chimeTimer !== null) {
      window.clearTimeout(this.chimeTimer);
      this.chimeTimer = null;
    }
  }

  /**
   * Enables audio with a velvety, smooth fade-in ramp.
   */
  public enable() {
    const ctx = this.ensureContext();
    if (!ctx || !this.masterGain) return;
    this.startAmbientPad();
    this.enabled = true;

    const now = ctx.currentTime;
    this.masterGain.gain.cancelScheduledValues(now);
    this.masterGain.gain.setValueAtTime(this.masterGain.gain.value, now);
    this.masterGain.gain.linearRampToValueAtTime(0.15, now + 1.2);
  }

  /**
   * Disables audio with a smooth, click-free fade-out.
   */
  public disable() {
    this.enabled = false;
    this.stopChimeCycle();
    if (!this.ctx || !this.masterGain) return;

    const now = this.ctx.currentTime;
    this.masterGain.gain.cancelScheduledValues(now);
    this.masterGain.gain.setValueAtTime(this.masterGain.gain.value, now);
    this.masterGain.gain.linearRampToValueAtTime(0, now + 0.6);
  }

  /**
   * Toggles audio state smoothly.
   */
  public toggle(): boolean {
    if (this.enabled) {
      this.disable();
    } else {
      this.enable();
      this.playPulse(440);
    }
    return this.enabled;
  }

  /**
   * Velvety Tactile UI Hover:
   * Soft, warm micro-tone (sine 440Hz -> 320Hz, 30ms, heavily damped).
   * Throttled to 35ms to avoid rapid clutter.
   */
  public playHover() {
    if (!this.enabled || !this.ctx || !this.dryGain) return;
    const now = this.ctx.currentTime;
    if (now - this.lastHoverTime < 0.035) return;
    this.lastHoverTime = now;

    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();
    const filter = this.ctx.createBiquadFilter();

    filter.type = 'lowpass';
    filter.frequency.setValueAtTime(1400, now);

    osc.type = 'sine';
    osc.frequency.setValueAtTime(460, now);
    osc.frequency.exponentialRampToValueAtTime(320, now + 0.028);

    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.linearRampToValueAtTime(0.024, now + 0.003);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.032);

    osc.connect(gain);
    gain.connect(filter);
    filter.connect(this.dryGain);

    osc.start(now);
    osc.stop(now + 0.036);
  }

  /**
   * Satisfying Luxury UI Click:
   * Damped tactile haptic click (warm 140Hz -> 45Hz sub-transient + soft high touch).
   */
  public playClick() {
    if (!this.enabled || !this.ctx || !this.dryGain) return;
    const now = this.ctx.currentTime;

    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();
    const filter = this.ctx.createBiquadFilter();

    filter.type = 'lowpass';
    filter.frequency.setValueAtTime(900, now);

    osc.type = 'triangle';
    osc.frequency.setValueAtTime(160, now);
    osc.frequency.exponentialRampToValueAtTime(50, now + 0.045);

    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.linearRampToValueAtTime(0.075, now + 0.002);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.05);

    osc.connect(gain);
    gain.connect(filter);
    filter.connect(this.dryGain);

    if (this.reverbNode) {
      const send = this.ctx.createGain();
      send.gain.value = 0.15;
      gain.connect(send);
      send.connect(this.reverbNode);
    }

    osc.start(now);
    osc.stop(now + 0.055);
  }

  /**
   * Resonant Warm UI Pulse / Pill Selection:
   */
  public playPulse(freq = 440) {
    if (!this.enabled || !this.ctx || !this.dryGain) return;
    const now = this.ctx.currentTime;

    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();

    osc.type = 'sine';
    osc.frequency.setValueAtTime(freq, now);
    osc.frequency.exponentialRampToValueAtTime(freq * 1.25, now + 0.22);

    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.linearRampToValueAtTime(0.065, now + 0.015);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.28);

    osc.connect(gain);
    gain.connect(this.dryGain);

    if (this.reverbNode) {
      const send = this.ctx.createGain();
      send.gain.value = 0.25;
      gain.connect(send);
      send.connect(this.reverbNode);
    }

    osc.start(now);
    osc.stop(now + 0.3);
  }

  /**
   * Smooth Organic Heartbeat Pulses:
   * Deep, visceral "lub-dub" warm sub-bass pulse (65Hz -> 46Hz) for the Sentinel Heart Eyes on hover.
   */
  public playHeartbeat() {
    const ctx = this.ensureContext();
    if (!ctx) return;
    const now = ctx.currentTime;

    // Pulse 1 ("Lub")
    const osc1 = ctx.createOscillator();
    const gain1 = ctx.createGain();
    osc1.type = 'sine';
    osc1.frequency.setValueAtTime(68, now);
    osc1.frequency.exponentialRampToValueAtTime(46, now + 0.07);

    gain1.gain.setValueAtTime(0.0001, now);
    gain1.gain.linearRampToValueAtTime(0.09, now + 0.01);
    gain1.gain.exponentialRampToValueAtTime(0.0001, now + 0.08);

    osc1.connect(gain1);
    gain1.connect(this.masterGain || ctx.destination);

    osc1.start(now);
    osc1.stop(now + 0.085);

    // Pulse 2 ("Dub") 100ms later
    const t2 = now + 0.11;
    const osc2 = ctx.createOscillator();
    const gain2 = ctx.createGain();
    osc2.type = 'sine';
    osc2.frequency.setValueAtTime(56, t2);
    osc2.frequency.exponentialRampToValueAtTime(40, t2 + 0.08);

    gain2.gain.setValueAtTime(0.0001, t2);
    gain2.gain.linearRampToValueAtTime(0.075, t2 + 0.01);
    gain2.gain.exponentialRampToValueAtTime(0.0001, t2 + 0.09);

    osc2.connect(gain2);
    gain2.connect(this.masterGain || ctx.destination);

    osc2.start(t2);
    osc2.stop(t2 + 0.095);
  }

  /**
   * Cinematic Entrance Reveal Swell:
   * Smooth, blooming chord sweep (55Hz sub bloom + rising ethereal A2/E3/C#4 harmonics)
   * accompanying the transition from the intro eyes into the website.
   */
  public playEnterReveal() {
    const ctx = this.ensureContext();
    if (!ctx) return;
    const now = ctx.currentTime;

    const freqs = [55.0, 110.0, 164.81, 277.18, 440.0];
    freqs.forEach((freq, i) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = i === 0 ? 'sine' : 'triangle';
      osc.frequency.setValueAtTime(freq * 0.96, now);
      osc.frequency.exponentialRampToValueAtTime(freq, now + 0.6);

      const peakGain = 0.045 / (i + 1);
      gain.gain.setValueAtTime(0.0001, now);
      gain.gain.linearRampToValueAtTime(peakGain, now + 0.35);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + 1.4);

      osc.connect(gain);
      gain.connect(this.masterGain || ctx.destination);

      if (this.reverbNode) {
        const send = ctx.createGain();
        send.gain.value = 0.4;
        gain.connect(send);
        send.connect(this.reverbNode);
      }

      osc.start(now);
      osc.stop(now + 1.5);
    });
  }

  /**
   * Ethereal Celestial Glass Chime:
   * Pure crystalline harmonic tone routed softly into the space reverb.
   */
  public playChime(noteFreq = 440) {
    if (!this.enabled || !this.ctx || !this.dryGain) return;
    const now = this.ctx.currentTime;

    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();

    osc.type = 'sine';
    osc.frequency.setValueAtTime(noteFreq, now);

    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.linearRampToValueAtTime(0.03, now + 0.015);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + 2.6);

    osc.connect(gain);
    gain.connect(this.dryGain);

    if (this.reverbNode) {
      const send = this.ctx.createGain();
      send.gain.value = 0.55;
      gain.connect(send);
      send.connect(this.reverbNode);
    }

    osc.start(now);
    osc.stop(now + 2.7);
  }

  /**
   * Smooth Section Transition Swell:
   * Delicate airy breath when switching views or opening modals.
   */
  public playTransition() {
    if (!this.enabled || !this.ctx || !this.dryGain) return;
    const now = this.ctx.currentTime;

    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();
    const filter = this.ctx.createBiquadFilter();

    filter.type = 'bandpass';
    filter.frequency.setValueAtTime(350, now);
    filter.frequency.exponentialRampToValueAtTime(680, now + 0.2);
    filter.frequency.exponentialRampToValueAtTime(320, now + 0.45);
    filter.Q.value = 1.2;

    osc.type = 'sine';
    osc.frequency.setValueAtTime(220, now);
    osc.frequency.linearRampToValueAtTime(330, now + 0.2);

    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.linearRampToValueAtTime(0.045, now + 0.12);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.48);

    osc.connect(gain);
    gain.connect(filter);
    filter.connect(this.dryGain);

    if (this.reverbNode) {
      const send = this.ctx.createGain();
      send.gain.value = 0.35;
      gain.connect(send);
      send.connect(this.reverbNode);
    }

    osc.start(now);
    osc.stop(now + 0.5);
  }

  /**
   * Dynamically modulates ambient filter frequency based on scroll/motion velocity:
   * Opens the acoustic space slightly during active scrolling (380Hz -> 680Hz).
   */
  public setEnergyIntensity(intensity: number) {
    if (!this.enabled || !this.ctx || !this.padFilter) return;
    const clamped = Math.max(0, Math.min(1, intensity));
    const targetFreq = 400 + clamped * 320;
    this.padFilter.frequency.setTargetAtTime(targetFreq, this.ctx.currentTime, 0.18);
  }

  /**
   * Comprehensive cleanup and resource disposal.
   */
  public dispose() {
    this.stopChimeCycle();
    this.padOscs.forEach((o) => {
      try {
        o.stop();
      } catch {}
    });
    this.padOscs = [];
    this.padGainNodes = [];

    if (this.lfo1) {
      try {
        this.lfo1.stop();
      } catch {}
      this.lfo1 = null;
    }
    if (this.lfo2) {
      try {
        this.lfo2.stop();
      } catch {}
      this.lfo2 = null;
    }
    if (this.ctx) {
      void this.ctx.close();
      this.ctx = null;
    }
    this.masterGain = null;
    this.compressor = null;
    this.reverbNode = null;
    this.reverbFilter = null;
    this.reverbGain = null;
    this.dryGain = null;
    this.padFilter = null;
    this.enabled = false;
  }
}

export const soundEngine = new SoundEngine();
