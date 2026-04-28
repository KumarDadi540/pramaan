import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';

import { IonicModule } from '@ionic/angular';

import { AutooutboundPageRoutingModule } from './autooutbound-routing.module';

import { AutooutboundPage } from './autooutbound.page';

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    IonicModule,
    AutooutboundPageRoutingModule,
    ReactiveFormsModule
  ],
  declarations: [AutooutboundPage]
})
export class AutooutboundPageModule {}
