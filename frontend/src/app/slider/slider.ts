import { Component, computed, input, model, signal } from '@angular/core';

@Component({
  selector: 'app-slider',
  template: `
    <div class="slider">
      <div class="progress" [style.width]="rangeWidth() + '%'"></div>
      <input type="range" class="input" #input [min]="min()" [max]="max()"  [value]="value()"(input)="value.set(+$event.target.value)">
    </div>
  `,
  styles: [
    `
      .slider {
        position: relative;
        box-sizing: border-box;
        height: 36px;
        width: 100%;
        display: flex;
        border-radius: 4px;
        border: 2px solid var(--action);
        gap: 3px;
      }

      .progress {
        background-image: radial-gradient(var(--action) 1.5px, transparent 0);
        background-size: 6px 6px;
        width: 50%;
        height: 100%;
        position: relative;

        &:after {
          content: '';
          display: block;
          position: absolute;
          width: 6px;
          height: calc(100% + 12px);
          border-radius: 3px;
          background: var(--action);
          right: -3px;
          top: -6px;
        }
      }

      .input {
        position: absolute;
        width: calc(100% + 8px);
        height: 100%;
        left: -8px;
        top: 0;
        margin: 0;
        padding: 0;
        opacity: 0;
      }

    `
  ]
})
export class Slider {
  value = model(20);
  max = input(100);
  min = input(0);


  rangeWidth = computed(() => 100 * (this.value() - this.min()) / (this.max() - this.min()))
}
