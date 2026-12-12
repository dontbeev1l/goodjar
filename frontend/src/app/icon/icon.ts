import { HttpClient, httpResource } from '@angular/common/http';
import { Component, effect, ElementRef, inject, input, resource } from '@angular/core';
import { toObservable, toSignal } from '@angular/core/rxjs-interop';
import { filter, switchMap } from 'rxjs';

// https://www.streamlinehq.com/icons/pixel

@Component({
  standalone: true,
  selector: 'app-icon',
  template: ``,
  styles: [`
    :host { display: inline-block; font-size: 0; width: 32px; height: 32px; }
  `]
})
export class Icon {
  name = input.required<string>();

  #http = inject(HttpClient);;

  #svg = toSignal(toObservable(this.name).pipe(
    filter(Boolean),
    switchMap((name) => this.#http.get(`/icons/${this.name()}.svg`, { responseType: 'text' }))
  ));

  #elementRef = inject(ElementRef);

  #e = effect(() => this.#elementRef.nativeElement.innerHTML = this.#svg()?.replaceAll('fill="#000000"', 'fill="#000000" class="svg-fill"'));
}
