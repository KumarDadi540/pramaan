import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { IonicModule } from '@ionic/angular';

import { SavepalletdetailsPageRoutingModule } from './savepalletdetails-routing.module';

import { SavepalletdetailsPage } from './savepalletdetails.page';
import { HideKeyboardModule } from 'hide-keyboard';

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    IonicModule,
    SavepalletdetailsPageRoutingModule,
    HideKeyboardModule
  ],
  declarations: [SavepalletdetailsPage]
})
export class SavepalletdetailsPageModule {}
