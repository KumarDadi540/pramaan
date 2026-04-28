import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';

import { IonicModule } from '@ionic/angular';

import { ReplacedetailPageRoutingModule } from './replacedetail-routing.module';

import { ReplacedetailPage } from './replacedetail.page';

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    IonicModule,
    ReplacedetailPageRoutingModule,
    ReactiveFormsModule
  ],
  declarations: [ReplacedetailPage]
})
export class ReplacedetailPageModule {}
