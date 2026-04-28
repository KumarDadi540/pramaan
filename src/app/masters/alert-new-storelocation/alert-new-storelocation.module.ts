import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { IonicModule } from '@ionic/angular';

import { AlertNewStorelocationPageRoutingModule } from './alert-new-storelocation-routing.module';

import { AlertNewStorelocationPage } from './alert-new-storelocation.page';

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    IonicModule,
    AlertNewStorelocationPageRoutingModule
  ],
  declarations: [AlertNewStorelocationPage]
})
export class AlertNewStorelocationPageModule {}
