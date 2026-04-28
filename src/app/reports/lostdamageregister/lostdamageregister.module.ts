import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';

import { IonicModule } from '@ionic/angular';

import { LostdamageregisterPageRoutingModule } from './lostdamageregister-routing.module';

import { LostdamageregisterPage } from './lostdamageregister.page';

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    IonicModule,
    LostdamageregisterPageRoutingModule,
    ReactiveFormsModule
  ],
  declarations: [LostdamageregisterPage]
})
export class LostdamageregisterPageModule {}
