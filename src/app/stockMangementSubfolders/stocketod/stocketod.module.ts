import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { IonicModule } from '@ionic/angular';

import { StocketodPageRoutingModule } from './stocketod-routing.module';

import { StocketodPage } from './stocketod.page';

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    IonicModule,
    StocketodPageRoutingModule
  ],
  declarations: [StocketodPage]
})
export class StocketodPageModule {}
