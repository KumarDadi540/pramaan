import { Directive, ElementRef, HostListener } from '@angular/core';
import { Platform } from '@ionic/angular';

@Directive({
  selector: '[appInputScroll]'
})
export class InputScrollDirective {
  private elementRef: ElementRef;

  @HostListener('ionFocus', ['$event.target']) onFocus(evt) {
    if (evt && this.elementRef) {
      setTimeout(() => {
        this.elementRef.nativeElement.scrollIntoView({behavior: 'smooth', block: 'center'});
      }, 300); // 300 is keyboard open time
    }
  }

  constructor(elementRef: ElementRef, 
    private platform: Platform) {
    if (this.platform.is('android')) {
      this.elementRef = elementRef;
    }
  }
}
