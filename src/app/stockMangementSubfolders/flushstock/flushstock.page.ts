import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { ModalController } from '@ionic/angular';
import { HhtDatabaseService } from 'src/app/services/hht-database.service';
import { FlushdetailsPage } from '../flushdetails/flushdetails.page';
import { LoadercontrollerService } from '../../services/loadercontroller.service';

@Component({
  selector: 'app-flushstock',
  templateUrl: './flushstock.page.html',
  styleUrls: ['./flushstock.page.scss'],
})
export class FlushstockPage implements OnInit {

  myDate: string;
  flushstock: any;
  removeouterid: string='';
  warehousedetails: any;

  constructor(
    public api:HhtDatabaseService,
    public route:Router,
    public Modal:ModalController,
    public loadingservice:LoadercontrollerService
  ) { }

  ngOnInit() {
  }
  ionViewWillEnter(){
    this.myDate = new Date().toString();
    this.flushstock=JSON.parse(localStorage.getItem("flushstock"));
    this.warehousedetails=JSON.parse(localStorage.getItem("warehouse"));
   
  }
 async btnAdd(){
    const modal = await this.Modal.create({
      component:FlushdetailsPage,
      cssClass:'alertpalletbounddetails', 
      backdropDismiss:false
    })
    let dataReturned;
    //ondismiss parent page refresh  
    modal.onDidDismiss().then((modalData:any) => {   
      console.log(modalData);
      dataReturned = modalData.data;        
      console.log(dataReturned.dismissed);            
      if(modalData.data.componentProps.notopen!="true"){        
          this.btnAdd();        
      }
      this.ionViewWillEnter();
      });
    modal.present();
  }
  btnRemove(){
    console.log(this.removeouterid);
    if(this.removeouterid!=''){
      console.log(this.removeouterid);
      const items = JSON.parse(localStorage.getItem('flushstock'));
      const filtered = items.filter(item => item.OuterId !== this.removeouterid);
      localStorage.setItem('flushstock', JSON.stringify(filtered));
      this.flushstock=JSON.parse(localStorage.getItem("flushstock"));
 
    }else{
      alert("Please Select The Data.");
    }
  }
  btnNew(){
  localStorage.removeItem("flushstock"); 
  this.flushstock=JSON.parse(localStorage.getItem("flushstock"));
  }
  btnSave(){
    this.loadingservice.present();
    this.flushstock=JSON.parse(localStorage.getItem("flushstock"));
    if(this.flushstock==''||this.flushstock==null||this.flushstock==undefined){
      this.loadingservice.dismiss();
      alert("Please Add OuterId's.");
    }else{
      for(let i=0;i<this.flushstock.length;i++){
        if(this.flushstock[i].tablename=="tblInBoundMain"){

        this.api.updateinboundflush({
        Header:this.flushstock[i].header,
        OuterId:this.flushstock[i].OuterId,
        WareHouseId:this.warehousedetails.Wid
        }).subscribe((res:any)=>{
          console.log(res);
        })

        }else if(this.flushstock[i].tablename=="tblPalletMain"){

          this.api.updatepalletflush({
            Header:this.flushstock[i].header,
            OuterId:this.flushstock[i].OuterId,
            WareHouseId:this.warehousedetails.Wid
            }).subscribe((res:any)=>{
              console.log(res);
            })
        }
        if((i+1)==this.flushstock.length){
          this.loadingservice.dismiss();
          alert("Data Updated Successfully.");
          localStorage.removeItem("flushstock");
          this.flushstock=JSON.parse(localStorage.getItem("flushstock"));
        }
      }
    }


  }
  btnExit(){
    this.route.navigate(["/stock-management"]);
  }
  selectinnerid(data){
    console.log(data);
    this.flushstock.map(e=>{   
      console.log(e); 
      if(e.OuterId==data.OuterId){ 
         if(e.selected==true){
          e.selected=false; 
          this.removeouterid="";
        }
        else{ 
          e.selected=true;  
          this.removeouterid=e.OuterId; 
          console.log(this.removeouterid);  
        }
      }
      else{ 
        e.selected=false; 
        this.removeouterid=""; 
      }
    })
  }

}