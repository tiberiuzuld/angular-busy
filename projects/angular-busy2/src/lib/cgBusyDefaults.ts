import { inject, Injectable, InjectionToken, TemplateRef } from '@angular/core';

export interface CgBusyOptions {
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  templateRef?: TemplateRef<any> | undefined | null;
  message?: string;
  wrapperClass?: string;
  backdrop?: boolean;
  delay?: number;
  minDuration?: number;
}

export const BUSY_OPTIONS = new InjectionToken<CgBusyOptions>('BUSY_OPTIONS');

@Injectable({ providedIn: 'root' })
export class CgBusyDefaults implements CgBusyOptions {
  delay: number;
  minDuration: number;
  backdrop: boolean;
  message: string;
  wrapperClass: string;
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  templateRef?: TemplateRef<any> | undefined | null;

  constructor() {
    const options = inject(BUSY_OPTIONS, { optional: true });
    this.delay = options?.delay ?? 0;
    this.minDuration = options?.minDuration ?? 0;
    this.backdrop = options?.backdrop ?? true;
    this.message = options?.message || 'Please Wait...';
    this.wrapperClass = options?.wrapperClass ?? '';
    this.templateRef = options?.templateRef;
  }
}
