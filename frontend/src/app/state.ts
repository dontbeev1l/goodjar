import { effect, Injectable, signal, WritableSignal } from '@angular/core';

import { storageSignal } from './utils/storage-signal';


@Injectable({ providedIn: 'root' })
export class State {
  mode = storageSignal<'manual' | 'recipe'>('mode', 'manual');

  // Goodjarnya state

  #heatLock = false;

  targetFunEnabled = storageSignal<boolean>('targetFunEnabled', false);
  targetSteamEnabled = storageSignal<boolean>('targetSteamEnabled', false);

  targetTCamera = storageSignal<number>('targetTCamera', 44);
  // targetTFood = signal(28);

  phisTCamera = signal(44);
  phisTFood = signal(28);


  targetH1Enabled = storageSignal<boolean>('targetH1Enabled', false);
  targetH2Enabled = storageSignal<boolean>('targetH2Enabled', false);

  phisH1Enabled = signal(false);
  phisH2Enabled = signal(false);

  #attachTagetHeaterToPhis = effect(() => {
    if (this.#heatLock) {
      this.phisH1Enabled.set(false);
      this.phisH2Enabled.set(false);
    } else {
      if (this.phisTCamera() < this.targetTCamera()) {
        this.phisH1Enabled.set(this.targetH1Enabled());
        this.phisH2Enabled.set(this.targetH2Enabled());
      } else {
        this.#heatLock = true;
        setTimeout(() => {
          this.#heatLock = false;
        }, 5000);
      }
    }
  })

  constructor() {
    let value = 1;
    setInterval(() => {
      if (value < 0) value = 0;
      if (value < 10) {
        value += Math.random() * 3 - 1;
      } else {
        value += Math.random() * 2 - 1;
      }
      this.phisTCamera.set(44 + value);
      this.phisTFood.set(28 + value);
    }, 1000)
  }
}
