import { Component, computed, inject, signal } from '@angular/core';
import { Slider } from '../slider/slider';
import { Icon } from '../icon/icon';
import { State } from '../state';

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
          <div>Таймер: @if (displayHours()) {{{ displayHours() }}год} {{displayMinutes()}}хв</div>
          <app-slider [min]="0" [max]="240" [value]="timer()" (valueChange)="timer.set($event)"></app-slider>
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
  items = new Array(20).fill(0).map((_, i) => i);

  state = inject(State);


  temp = this.state.targetTCamera;

  timer = signal(30);
  timerDislay = computed(() => {
    if (this.timer() < 120) {
      return this.timer();
    } else {
      return 120 + Math.round((this.timer() - 120) / 120 * 12 * 60)
    }
  })

  displayHours = computed(() => {
    if (this.timerDislay() < 60) return 0;
    return Math.floor(this.timerDislay() / 60);
  })

  displayMinutes = computed(() => {
    return `${this.timerDislay() % 60}`.padStart(2, '0');
  });


  onOffItems = [
    {name: 'Тен 1',  icon: 'heater', get: ()  =>  this.state.targetH1Enabled(), set: (v: any) => this.state.targetH1Enabled.set(v)},
    {name: 'Тен 2',  icon: 'heater', get: () => this.state.targetH2Enabled(), set: (v: any) => this.state.targetH2Enabled.set(v)},
    {name: 'Обдув', icon: 'fan', get: () => this.state.targetFunEnabled(), set: (v: any) => this.state.targetFunEnabled.set(v)},
    {name: 'Пар', icon: 'fan', get: () => this.state.targetSteamEnabled(), set: (v: any) => this.state.targetSteamEnabled.set(v)},
  ]
}
