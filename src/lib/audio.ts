/**
 * Silent audio stub — sound is disabled across the entire NO FOUND® experience.
 */
class SoundEngine {
  enable() {}
  disable() {}
  toggle(): boolean {
    return false;
  }
  get isEnabled(): boolean {
    return false;
  }
  playHover() {}
  playClick() {}
  playTransition() {}
  playEnterReveal() {}
  playHeartbeat() {}
  playPulse(...args: unknown[]) {
    void args;
  }
  dispose() {}
}

export const soundEngine = new SoundEngine();
