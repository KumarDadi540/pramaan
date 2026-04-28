import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';

import { IonicModule } from '@ionic/angular';

import { PalletPageRoutingModule } from './pallet-routing.module';

import { PalletPage } from './pallet.page';
import { HideKeyboardModule } from 'hide-keyboard';

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    IonicModule,
    PalletPageRoutingModule,
    ReactiveFormsModule,
    HideKeyboardModule
  ],
  declarations: [PalletPage]
})
export class PalletPageModule {}
