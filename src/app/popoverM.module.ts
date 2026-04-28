import { NgModule, CUSTOM_ELEMENTS_SCHEMA} from '@angular/core';
import { CommonModule } from '@angular/common';
import { TabscomponentComponent } from './tabscomponent/tabscomponent.component';
import { IonicModule } from '@ionic/angular';
import { PopoverComponent } from './popover/popover.component';
import { Popover1Component } from './popover1/popover1.component';
import { Popover2Component } from './popover2/popover2.component';
 

@NgModule({
  declarations: [
    PopoverComponent,
    Popover1Component,
    Popover2Component
  ],
  imports: [
    CommonModule, 
    IonicModule    
  ],
  exports:[
    PopoverComponent,
    Popover1Component,
    Popover2Component
 ],
    schemas: [
      CUSTOM_ELEMENTS_SCHEMA 
    ]
})
export class SharedModuleNew { }
