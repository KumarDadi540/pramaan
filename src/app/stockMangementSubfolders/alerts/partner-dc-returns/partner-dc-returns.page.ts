import { Component, OnInit } from '@angular/core';
import { ModalController } from '@ionic/angular';

@Component({
  selector: 'app-partner-dc-returns',
  templateUrl: './partner-dc-returns.page.html',
  styleUrls: ['./partner-dc-returns.page.scss'],
})
export class PartnerDcReturnsPage implements OnInit {

  constructor(
    public modal:ModalController
  ) { }

  ngOnInit() {
  }
  btnOk(){
    this.modal.dismiss()
  }
}
