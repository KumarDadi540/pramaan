import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { IonicModule } from '@ionic/angular';

import { SaveoutboundPageRoutingModule } from './saveoutbound-routing.module';

import { SaveoutboundPage } from './saveoutbound.page';

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    IonicModule,
    SaveoutboundPageRoutingModule
  ],
  declarations: [SaveoutboundPage]
})
export class SaveoutboundPageModule {}
