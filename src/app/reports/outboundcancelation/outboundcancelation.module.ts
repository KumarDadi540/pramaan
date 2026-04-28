import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { IonicModule } from '@ionic/angular';

import { OutboundcancelationPageRoutingModule } from './outboundcancelation-routing.module';

import { OutboundcancelationPage } from './outboundcancelation.page';

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    IonicModule,
    OutboundcancelationPageRoutingModule
  ],
  declarations: [OutboundcancelationPage]
})
export class OutboundcancelationPageModule {}
