import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';

import { IonicModule } from '@ionic/angular';

import { InboundregisterPageRoutingModule } from './inboundregister-routing.module';

import { InboundregisterPage } from './inboundregister.page';

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    IonicModule,
    InboundregisterPageRoutingModule,
    ReactiveFormsModule
  ],
  declarations: [InboundregisterPage]
})
export class InboundregisterPageModule {}
