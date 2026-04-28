import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { ModalController, AlertController } from '@ionic/angular';
import { HhtDatabaseService } from 'src/app/services/hht-database.service';
import { CreateWarehouseAlertPage } from '../alerts/create-warehouse-alert/create-warehouse-alert.page';
import { CreateWarehousePage } from '../create-warehouse/create-warehouse.page';
import { SqlService } from '../../services/sql.service';

@Component({
  selector: 'app-warehouse-selection',
  templateUrl: './warehouse-selection.page.html',
  styleUrls: ['./warehouse-selection.page.scss'],
})
export class WarehouseSelectionPage implements OnInit {
  warehoseCode:any
  warehouseName:any
  errorMsg='';
  warehousedetails: any=[];
  warehousedisplaydetails: any=[];
  warehouse: any;
  warehouse1: any;
  constructor(
    public sqlservice:SqlService,
    public router:Router,
    public modal:ModalController, 
    public alertController:AlertController
    ) { 
    
  }

  ngOnInit() {
  }
  
  async newWarehouse(){
    const newWH = await this.modal.create({
      component: CreateWarehouseAlertPage,//CreateWarehousePage,
      cssClass: 'createWHAlert'//'my-custom-class'
    })
    let dataReturned;
    //ondismiss parent page refresh  
    newWH.onDidDismiss().then((modalData) => {
        this.ionViewWillEnter();
    })    
    return await newWH.present();
  }
  btnClick(){
   this.warehouse1=JSON.parse(localStorage.getItem('warehouse'));
    if(this.warehouse1==""||this.warehouse1==null||this.warehouse1==undefined){
     alert("Please Select WareHouse.");
    }else{
      console.log(this.warehouse.length);
      console.log(this.warehouse); 
      // localStorage.setItem('warehouse',JSON.stringify(this.warehouse))
      this.router.navigateByUrl('/login-warehouse',{ replaceUrl: true})
    }
  }
  ionViewWillEnter(){
    localStorage.removeItem('warehouse');
     this.sqlservice.getallcompaniesdeatils().then((res:any)=>{
      console.log(res);
      if(res.rows.length=="0"){
        this.warehousedetails=[];
      }else{
        this.warehousedetails=[];
        for(var i=0;i<res.rows.length;i++){
          console.log(res.rows.item(i));
          this.warehousedetails.push(res.rows.item(i));
          if((i+1)==res.rows.length){
            this.warehousedisplaydetails =this.warehousedetails;
          }
        }    
      }
    })
  }
  selectwarehouse(details){
    this.warehouse=details;
    localStorage.setItem('warehouse',JSON.stringify(this.warehouse))
    this.router.navigateByUrl('/login-warehouse',{ replaceUrl: true})
  
    // this.warehousedisplaydetails.map(e=>{    
    //   if(e.Wid==details.Wid){
    //     // alert("true");
    //      if(e.selected==true){
    //       e.selected=false; 
    //       this.warehouse="";
    //     }
    //     else{ 
    //       e.selected=true; 
    //       this.warehouse=e;
    //       console.log(this.warehouse);
    //       localStorage.setItem('warehouse',JSON.stringify(this.warehouse))

    //     }
    //   }
    //   else{ 
    //     e.selected=false; 
    //     this.warehouse="";
    //   }
    // })

  }
  btnExt(){
    // this.sqlservice.destoryDatabase();
    // setTimeout(() => {
    //    this.sqlservice.createDatabase();
    // }, 1000);   
    this.presentAlertConfirm();
  }
  async presentAlertConfirm(){
    const alert = await this.alertController.create({
      header: 'Quit?',
      buttons: [
         {
           text: 'Cancel',
           role: 'cancel',
           cssClass: 'secondary',
           handler: (blah) => {
              console.log('Confirm Cancel: blah');
           }
          },
          {
          text: 'Okay',
          handler: () => {
            navigator['app'].exitApp();
          }
         }
        ] 
      });
    await alert.present();
  }
}
