import { ElementRef } from '@angular/core';
import { InputFormatDirective } from './input-format.directive';

describe('InputFormatDirective', () => {
  it('should create an instance', () => {
    const el = document.createElement('input');
    const ref = new ElementRef(el);
    const directive = new InputFormatDirective(ref);
    expect(directive).toBeTruthy();
  });

  it('should uppercase value on blur', () => {
    const el = document.createElement('input');
    el.value = 'angular';
    const ref = new ElementRef(el);
    const directive = new InputFormatDirective(ref);
    directive.onBlur();
    expect(el.value).toBe('ANGULAR');
  });
});
