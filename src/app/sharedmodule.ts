import { NgModule, CUSTOM_ELEMENTS_SCHEMA} from '@angular/core';
import { CommonModule } from '@angular/common';
import { TabscomponentComponent } from './tabscomponent/tabscomponent.component';
import { IonicModule } from '@ionic/angular';
  

@NgModule({
  declarations: [TabscomponentComponent],
  imports: [
    CommonModule, 
    IonicModule ,    
    // SharedModuleNew   
  ],
  exports:[
    TabscomponentComponent,
 ],
    schemas: [
      CUSTOM_ELEMENTS_SCHEMA 
    ]
})
export class SharedModule { }
