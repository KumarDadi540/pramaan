import { Component, OnInit } from '@angular/core';
import { ModalController } from '@ionic/angular';
import { CreateWarehousePage } from '../../create-warehouse/create-warehouse.page';
import { Router } from '@angular/router';
import { SqliteDbCopy } from '@ionic-native/sqlite-db-copy/ngx';

@Component({
  selector: 'app-create-warehouse-alert',
  templateUrl: './create-warehouse-alert.page.html',
  styleUrls: ['./create-warehouse-alert.page.scss'],
})
export class CreateWarehouseAlertPage implements OnInit {

  constructor(
    public createModal : ModalController,
    public modal :ModalController,
    public route:Router,
    public sqliteDbCopy:SqliteDbCopy
  ) { }

  ngOnInit() {
  }
  async btnYes(){
    this.route.navigate(["/create-warehouse"]);
    this.modal.dismiss();
    // const createWH = await this.createModal.create({
    //   component:CreateWarehousePage,
    //   cssClass: 'my-custom-class'
    // })
    // createWH.present()
    // this.modal.dismiss()
  }
  btnNo(){
    this.modal.dismiss();
    this.sqliteDbCopy.copy('HHT.db',2)
    .then((res: any) => console.log(res))
    .catch((error: any) => console.error(error));

  }

}
