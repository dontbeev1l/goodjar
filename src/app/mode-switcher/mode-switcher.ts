import { Component, computed, effect, ElementRef, inject, signal, viewChild, viewChildren, ViewEncapsulation } from '@angular/core';
import { Icon } from '../icon/icon';
import { State } from '../state';

@Component({
  standalone: true,
  selector: 'mode-switcher',
  imports: [Icon],
  template: `
    <div class="mode-switcher-container  s-neutral-tint">
      <div class="pointer s-action" [style.width]="poinetPositions()[this.mode()]?.width() + 'px'" [style.left]="poinetPositions()[this.mode()]?.left() + 'px'"></div>
      <div class="mode-switcher">
        @for (modeItem of modes; track modeItem.mode ) {
          <div #modeElement class="mode" [class.mode-active]="mode() === modeItem.mode" (touchstart)="mode.set(modeItem.mode)">
            <app-icon [name]="modeItem.icon"></app-icon>
            {{ modeItem.text }}
          </div>
        }
      </div>
    </div>
  `,
  styles: [`
    .mode-switcher-container {
      bottom: 24px;
      position: absolute;
      border-radius: 42px;
      left: 24px;
    }

    .mode-switcher {
      position: relative;
      display: flex;
      align-items: center;
    }

    .mode {
      display: flex;
      flex-direction: column;
      box-sizing: border-box;
      gap: 8px;
      align-items: center;
      padding: 12px 24px;
      border-radius: 42px;
      transition: all ease 30ms;
    }

    .mode-active {
      color: var(--on-action);
        .svg-fill {
          fill: var(--on-action);
        }
    }

    .pointer {
      position: absolute;
      border-radius: 42px;
      height: 100%;
      width: 20px;
      transition: left ease 30ms;
    }
  `],
  encapsulation: ViewEncapsulation.None
})
export class ModeSwitcher {

  #state = inject(State);

  modes = [{ mode: 'manual', icon: 'cog-hand', text: 'Ручний' }, { mode: 'recipe', icon: 'notepad', text: 'Рецепт' }] as const;

  mode = signal(this.#state.mode());
  #reattach = effect(() => {
    this.#state.mode.set(this.mode());
  });

  modesContainer = viewChildren<ElementRef>('modeElement');

  poinetPositions = computed(() => {
    const modeElements = this.modesContainer().map(e => e.nativeElement);
    let res: any = {};
    let left = () => 0;
    for (let i = 0; i < modeElements.length; i++) {
      let width = () => (modeElements[i] as HTMLElement).offsetWidth;
      res[this.modes[i]!.mode] = { left, width: width };
      const _left = left;
      left = () => width() + _left();
    }
    return res;
  })
}
