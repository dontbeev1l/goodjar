import { effect, signal, WritableSignal } from "@angular/core";

export function storageSignal<T>(name: string, defaultValue: T): WritableSignal<T> {
  let s = signal(defaultValue);
  try {
    s.set(JSON.parse(localStorage.getItem(name) || 'error'))
  } catch(e) {
    alert('No value ' + name)
  }

  effect(() => {
    localStorage.setItem(name, JSON.stringify(s()));
  })
  return s;
}
