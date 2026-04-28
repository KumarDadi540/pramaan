import { CUSTOM_ELEMENTS_SCHEMA, NgModule, NO_ERRORS_SCHEMA } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { IonicModule } from '@ionic/angular';
import { InboundPageRoutingModule } from './inbound-routing.module';
import { InboundPage } from './inbound.page';
import { Ng2SearchPipeModule } from 'ng2-search-filter';
import { HideKeyboardModule } from 'hide-keyboard';
 

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    IonicModule,
    InboundPageRoutingModule,
    ReactiveFormsModule,    
    Ng2SearchPipeModule, 
    HideKeyboardModule
     
  ],
  declarations: [InboundPage],
  schemas: [
    CUSTOM_ELEMENTS_SCHEMA,
    NO_ERRORS_SCHEMA
  ]
})
export class InboundPageModule {}
