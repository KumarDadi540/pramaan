import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';

import { IonicModule } from '@ionic/angular';

import { MovementfromMtDPageRoutingModule } from './movementfrom-mt-d-routing.module';

import { MovementfromMtDPage } from './movementfrom-mt-d.page';

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    IonicModule,
    MovementfromMtDPageRoutingModule,
    ReactiveFormsModule
  ],
  declarations: [MovementfromMtDPage]
})
export class MovementfromMtDPageModule {}
