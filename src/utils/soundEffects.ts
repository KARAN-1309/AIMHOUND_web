class TacticalSoundController {
  private ctx: AudioContext | null = null;
  public enabled = false;

  private ensureContext(): AudioContext | null {
    if (typeof window === 'undefined') return null;
    if (!this.ctx) {
      const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      if (AudioCtx) {
        this.ctx = new AudioCtx();
      }
    }
    if (this.ctx && this.ctx.state === 'suspended') {
      this.ctx.resume().catch(() => {});
    }
    return this.ctx;
  }

  public setEnabled(val: boolean): void {
    this.enabled = val;
    if (val) {
      this.ensureContext();
      this.playClick(680, 0.04);
    }
  }

  public playHoverTick(): void {
    if (!this.enabled) return;
    this.playClick(1200, 0.018, 0.03);
  }

  public playWeaponSwitch(): void {
    if (!this.enabled) return;
    this.playClick(320, 0.065, 0.08);
    setTimeout(() => this.playClick(840, 0.04, 0.05), 45);
  }

  public playUiSelect(): void {
    if (!this.enabled) return;
    this.playClick(540, 0.045, 0.06);
  }

  private playClick(freq: number, duration: number, gainPeak = 0.05): void {
    const ctx = this.ensureContext();
    if (!ctx) return;

    try {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(freq, ctx.currentTime);
      osc.frequency.exponentialRampToValueAtTime(freq * 0.45, ctx.currentTime + duration);

      gain.gain.setValueAtTime(gainPeak, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + duration);

      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start();
      osc.stop(ctx.currentTime + duration);
    } catch {
      // Ignore audio errors when autoplay is blocked
    }
  }
}

export const tacticalSound = new TacticalSoundController();
