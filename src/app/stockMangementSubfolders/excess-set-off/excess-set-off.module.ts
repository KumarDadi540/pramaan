import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { IonicModule } from '@ionic/angular';

import { ExcessSetOffPageRoutingModule } from './excess-set-off-routing.module';

import { ExcessSetOffPage } from './excess-set-off.page';

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    IonicModule,
    ExcessSetOffPageRoutingModule
  ],
  declarations: [ExcessSetOffPage]
})
export class ExcessSetOffPageModule {}
