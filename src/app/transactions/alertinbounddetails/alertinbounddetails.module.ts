import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';

import { IonicModule } from '@ionic/angular';

import { AlertinbounddetailsPageRoutingModule } from './alertinbounddetails-routing.module';

import { AlertinbounddetailsPage } from './alertinbounddetails.page';
import { HideKeyboardModule } from 'hide-keyboard';

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    IonicModule,
    AlertinbounddetailsPageRoutingModule,
    ReactiveFormsModule,
    HideKeyboardModule
  ],
  declarations: [AlertinbounddetailsPage]
})
export class AlertinbounddetailsPageModule {}
