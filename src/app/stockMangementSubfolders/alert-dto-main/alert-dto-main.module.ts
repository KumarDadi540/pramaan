import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';

import { IonicModule } from '@ionic/angular';

import { AlertDtoMainPageRoutingModule } from './alert-dto-main-routing.module';

import { AlertDtoMainPage } from './alert-dto-main.page';

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    IonicModule,
    AlertDtoMainPageRoutingModule,
    ReactiveFormsModule
  ],
  declarations: [AlertDtoMainPage]
})
export class AlertDtoMainPageModule {}
