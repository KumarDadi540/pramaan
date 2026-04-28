import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';

import { IonicModule } from '@ionic/angular';

import { BreakageregisterPageRoutingModule } from './breakageregister-routing.module';

import { BreakageregisterPage } from './breakageregister.page';

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    IonicModule,
    BreakageregisterPageRoutingModule,
    ReactiveFormsModule
  ],
  declarations: [BreakageregisterPage]
})
export class BreakageregisterPageModule {}
