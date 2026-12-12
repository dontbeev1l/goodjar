export const X = 10_000;

// 14 р = 50_400_000 ms

export class PiecewiseLinearTimer {

  maxV = X * 2;

  #ms = 0;

  constructor(private midMS: number, private maxMS: number, value: number) {
    this.#ms = value;

    let lastCall = Date.now();
    setInterval(() => {
      const newCall = Date.now();
      this.setMiliseconds(this.getMiliseconds() - (newCall - lastCall));
      lastCall = newCall;
    }, 1000);
  }

  getValue() {
    if (this.midMS > this.#ms) {
      return (this.#ms / this.midMS) * X;
    } else {
      return (this.#ms - this.midMS) / (this.maxMS - this.midMS) * X + X;
    }
  }

  setValue(v: number) {
    if (v > X) {
      this.#ms = this.midMS + (v - X) / X * (this.maxMS - this.midMS);
    } else {
      this.#ms = this.midMS * v / X;
    }
  }

  getMiliseconds(): number {
    return this.#ms;
  }

  setMiliseconds(ms: number) {
    if (ms < 0) ms = 0;
    this.#ms = ms;
  }

  getDisplayValue() {
    const totalSeconds = Math.floor(this.#ms / 1000);
    const hours = Math.floor(totalSeconds / 3600);
    const minutes = Math.floor((totalSeconds % 3600) / 60);
    const seconds = totalSeconds % 60;

    const mm = String(minutes).padStart(2, '0');
    const ss = String(seconds).padStart(2, '0');

    return `${hours} год, ${mm} хвилин, ${ss} секунд`;
  }
}
