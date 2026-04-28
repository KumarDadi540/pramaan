import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';

import { IonicModule } from '@ionic/angular';

import { ReplacementsPageRoutingModule } from './replacements-routing.module';

import { ReplacementsPage } from './replacements.page';

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    IonicModule,
    ReplacementsPageRoutingModule,
    ReactiveFormsModule
  ],
  declarations: [ReplacementsPage]
})
export class ReplacementsPageModule {}
