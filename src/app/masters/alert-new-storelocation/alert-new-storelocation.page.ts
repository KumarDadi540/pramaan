import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { ModalController } from '@ionic/angular';
import { NewStorelocationPage } from '../new-storelocation/new-storelocation.page';

@Component({
  selector: 'app-alert-new-storelocation',
  templateUrl: './alert-new-storelocation.page.html',
  styleUrls: ['./alert-new-storelocation.page.scss'],
})
export class AlertNewStorelocationPage implements OnInit {

  constructor(
    public route :Router,
    public modal:ModalController,
    public createModal:ModalController
  ) { }

  ngOnInit() {
  }
  async btnYes(){
    // this.route.navigate(["/create-warehouse"]);
    // this.modal.dismiss();
    const createWH = await this.createModal.create({
      component:NewStorelocationPage,
      cssClass: 'newStorelocation'
    })
    createWH.present()
    this.modal.dismiss()
  }
  btnNo(){
    this.modal.dismiss()
  }
}
