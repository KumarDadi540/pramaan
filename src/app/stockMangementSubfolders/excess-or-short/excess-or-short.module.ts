import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';

import { IonicModule } from '@ionic/angular';

import { ExcessOrShortPageRoutingModule } from './excess-or-short-routing.module';

import { ExcessOrShortPage } from './excess-or-short.page';

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    IonicModule,
    ExcessOrShortPageRoutingModule,
    ReactiveFormsModule
  ],
  declarations: [ExcessOrShortPage]
})
export class ExcessOrShortPageModule {}
