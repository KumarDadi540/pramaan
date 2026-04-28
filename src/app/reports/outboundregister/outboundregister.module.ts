import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';

import { IonicModule } from '@ionic/angular';

import { OutboundregisterPageRoutingModule } from './outboundregister-routing.module';

import { OutboundregisterPage } from './outboundregister.page';

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    IonicModule,
    OutboundregisterPageRoutingModule,
    ReactiveFormsModule
  ],
  declarations: [OutboundregisterPage]
})
export class OutboundregisterPageModule {}
