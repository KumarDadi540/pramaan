import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';

import { IonicModule } from '@ionic/angular';

import { OutbounddetailsPageRoutingModule } from './outbounddetails-routing.module';

import { OutbounddetailsPage } from './outbounddetails.page';
import { HideKeyboardModule } from 'hide-keyboard';

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    IonicModule,
    OutbounddetailsPageRoutingModule,
    ReactiveFormsModule,
    HideKeyboardModule
  ],
  declarations: [OutbounddetailsPage]
})
export class OutbounddetailsPageModule {}
