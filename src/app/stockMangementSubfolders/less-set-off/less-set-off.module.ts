import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { IonicModule } from '@ionic/angular';

import { LessSetOffPageRoutingModule } from './less-set-off-routing.module';

import { LessSetOffPage } from './less-set-off.page';

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    IonicModule,
    LessSetOffPageRoutingModule
  ],
  declarations: [LessSetOffPage]
})
export class LessSetOffPageModule {}
