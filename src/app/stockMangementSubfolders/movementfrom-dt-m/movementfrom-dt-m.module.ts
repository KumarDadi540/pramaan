import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';

import { IonicModule } from '@ionic/angular';

import { MovementfromDtMPageRoutingModule } from './movementfrom-dt-m-routing.module';

import { MovementfromDtMPage } from './movementfrom-dt-m.page';

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    IonicModule,
    MovementfromDtMPageRoutingModule,
    ReactiveFormsModule
  ],
  declarations: [MovementfromDtMPage]
})
export class MovementfromDtMPageModule {}
