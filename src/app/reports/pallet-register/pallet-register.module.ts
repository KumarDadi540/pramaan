import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';

import { IonicModule } from '@ionic/angular';

import { PalletRegisterPageRoutingModule } from './pallet-register-routing.module';

import { PalletRegisterPage } from './pallet-register.page';

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    IonicModule,
    PalletRegisterPageRoutingModule,
    ReactiveFormsModule
  ],
  declarations: [PalletRegisterPage]
})
export class PalletRegisterPageModule {}
