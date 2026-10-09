import { ChangeDetectorRef, Component, computed, DestroyRef, inject, signal } from '@angular/core';
import { Slider } from '../slider/slider';
import { Icon } from '../icon/icon';
import { State } from '../state';
import { PiecewiseLinearTimer } from './picewise-linear-timer';
import { storageSignal } from '../utils/storage-signal';

@Component({
  selector: 'page-manual',
  imports: [Slider, Icon],
  template: `
    <div class="content">

      <div class="row">
        <app-icon name="temperature"></app-icon>
        <div class="row-control">
          <div>Температура: {{ temp() }}°C</div>
          <app-slider [min]="20" [max]="140" [value]="temp()" (valueChange)="temp.set($event)"></app-slider>
        </div>
      </div>


      <div class="on-off-container">
        @for (onoff of onOffItems; track onoff.name) {
          <div class="on-off"  [class.active]="onoff.get()" (touchstart)="onoff.set(!onoff.get())">
            <app-icon [name]="onoff.icon || 'temperature'"></app-icon>
            {{ onoff.name }}
          </div>
        }
      </div>

      <div class="row">
        <app-icon name="timer"></app-icon>
        <div class="row-control">
          <div>Таймер: {{ plt.getDisplayValue() }} </div>
          <app-slider [min]="0" [max]="plt.maxV" [value]="plt.getValue()" (valueChange)="onTimerChange($event)"></app-slider>
        </div>
      </div>
    </div>
  `,
  styles: [
    `
      .content {
        padding: 16px;
        box-sizing: border-box;
        display: flex;
        flex-direction: column;
        gap: 32px;
      }

      .row {
        display: flex;
        gap: 12px;
        align-items: flex-end;
        padding-right: 12px;
        font-size: 20px;

        app-icon {
          margin-bottom: 6px;
          display: block;
        }

        app-slider {
          display: block;
          margin-top: 4px;
        }
      }

      .row-control {
        flex-grow: 1;
      }

      .on-off-container {
        display: grid;
        grid-template-columns: repeat(4, 1fr);
        gap: 12px;
        padding: 0 12px 0 46px;
      }

      .on-off {
        flex-grow: 1;
        display: flex;
        flex-direction: column;
        align-items: center;
        padding: 8px 0;
        background: var(--neutral-tint);

        border: 2px solid transparent;

        &.active {
          border: 2px solid var(--action);
        }

        border-radius: 4px;

        app-icon {
          margin-bottom: 8px;
        }
      }
    `
  ]
})
export class PageManual {

  state = inject(State);


  temp = this.state.targetTCamera;

  // Зберігаємо залишок (ms), а не мітку часу: на Pi без RTC/NTP системний час може стрибати
  timerRemaining = storageSignal('timerRemaining', 0);

  plt = new PiecewiseLinearTimer(7_200_000, 43_200_000, this.timerRemaining());

  #cdr = inject(ChangeDetectorRef);

  #deatroyRef = inject(DestroyRef);


  constructor() {
    // Пишемо у localStorage (флеш) не частіше ніж раз на 2 хвилини і лише якщо значення змінилось.
    // При втраті живлення втрачаємо максимум ~2 хв відліку.
    const SAVE_EVERY_MS = 120_000;
    let lastSaveAt = Date.now();
    const interval = setInterval(() => {
      const now = Date.now();
      if (now - lastSaveAt >= SAVE_EVERY_MS) {
        lastSaveAt = now;
        const ms = this.plt.getMiliseconds();
        if (ms !== this.timerRemaining()) this.timerRemaining.set(ms);
      }
      try {
        this.#cdr.markForCheck();
      } catch (e) { }
    }, 1000);

    this.#deatroyRef.onDestroy(() => {
      clearInterval(interval);
      this.timerRemaining.set(this.plt.getMiliseconds());
    })
  }

  onTimerChange(value: number) {
    this.plt.setValue(value);
    this.timerRemaining.set(this.plt.getMiliseconds());
  }

  onOffItems = [
    { name: 'Тен 1', icon: 'heater', get: () => this.state.targetH1Enabled(), set: (v: any) => this.state.targetH1Enabled.set(v) },
    { name: 'Тен 2', icon: 'heater', get: () => this.state.targetH2Enabled(), set: (v: any) => this.state.targetH2Enabled.set(v) },
    { name: 'Обдув', icon: 'fan', get: () => this.state.targetFunEnabled(), set: (v: any) => this.state.targetFunEnabled.set(v) },
    { name: 'Пар', icon: 'fan', get: () => this.state.targetSteamEnabled(), set: (v: any) => this.state.targetSteamEnabled.set(v) },
  ]
}

