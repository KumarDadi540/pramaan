import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';

import { IonicModule } from '@ionic/angular';

import { AddpalletdetailsPageRoutingModule } from './addpalletdetails-routing.module';

import { AddpalletdetailsPage } from './addpalletdetails.page';
import { HideKeyboardModule } from 'hide-keyboard';

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    IonicModule,
    AddpalletdetailsPageRoutingModule,
    ReactiveFormsModule,
    HideKeyboardModule
  ],
  declarations: [AddpalletdetailsPage]
})
export class AddpalletdetailsPageModule {}
