import { Component, computed, inject } from '@angular/core';
import { Icon } from '../icon/icon';
import { State } from '../state';

@Component({
  selector: 'app-dashboard',
  imports: [Icon],
  template: `
    <div class="dashboard">
      @for (info of infoBlocks(); track $index) {
        <div class="info-block">
          <div class="info-title">
            <app-icon [name]="info.icon"/>
            {{ info.name }}
          </div>
          <div class="info-value">{{ info.value }}<span class="value-units">{{ info.valueUnits}}</span>  </div>
        </div>
      }
    </div>
  `,
  styles: [`

  .dashboard {
    display: flex;
    justify-content: space-around;
  }

  .info-block {
    display: flex;
    gap: 8px;
    align-items: center;
  }

  .info-title {
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 8px;
  }

  .value-units {
    font-size: 18px;
    vertical-align: middle;
  }

  .info-value {
    font-size: 72px;
  }
    `]
})
export class Dashboard {

  state = inject(State);

  infoBlocks = computed(() => [
    {
      icon: 'temperature',
      name: 'Камера',
      value: Math.round(this.state.phisTCamera()),
      valueUnits: '°C'
    },
    {
      icon: 'chicken',
      name: 'Продукт',
      value: Math.round(this.state.phisTFood()),
      valueUnits: '°C'
    }
  ]);
}
