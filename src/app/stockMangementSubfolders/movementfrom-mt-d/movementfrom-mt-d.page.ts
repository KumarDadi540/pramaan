import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { ModalController } from '@ionic/angular';
import { HhtDatabaseService } from 'src/app/services/hht-database.service';
import { AlertMaintoDPage } from '../alert-mainto-d/alert-mainto-d.page';
import { LoadercontrollerService } from '../../services/loadercontroller.service';

@Component({
  selector: 'app-movementfrom-mt-d',
  templateUrl: './movementfrom-mt-d.page.html',
  styleUrls: ['./movementfrom-mt-d.page.scss'],
})
export class MovementfromMtDPage implements OnInit {
  myDate: string;
  movementMaintoD: any;
  removeouterid: string='';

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
    this.movementMaintoD=JSON.parse(localStorage.getItem("movementMaintoD"));
    
  }
 async btnAdd(){
    const modal = await this.Modal.create({
      component:AlertMaintoDPage,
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
      const items = JSON.parse(localStorage.getItem('movementMaintoD'));
      const filtered = items.filter(item => item.OuterId !== this.removeouterid);
      localStorage.setItem('movementMaintoD', JSON.stringify(filtered));
      this.movementMaintoD=JSON.parse(localStorage.getItem("movementMaintoD"));
 
    }else{
      alert("Please Select The Data.");
    }
  }
  btnNew(){
  localStorage.removeItem("movementMaintoD"); 
  this.movementMaintoD=JSON.parse(localStorage.getItem("movementMaintoD"));
  }
  btnSave(){
    this.loadingservice.present();
    this.movementMaintoD=JSON.parse(localStorage.getItem("movementMaintoD"));
    if(this.movementMaintoD==''||this.movementMaintoD==null||this.movementMaintoD==undefined){
      this.loadingservice.dismiss();
      alert("Please Add OuterId's.");
    }else{
      for(let i=0;i<this.movementMaintoD.length;i++){
        if(this.movementMaintoD[i].tablename=="tblInBoundMain"){

        this.api.updateMaintoDinbound({
        Header:this.movementMaintoD[i].header
        }).subscribe((res:any)=>{
          console.log(res);
        })

        }else if(this.movementMaintoD[i].tablename=="tblPalletMain"){

          this.api.updateMaintoDpallet({
            Header:this.movementMaintoD[i].header
            }).subscribe((res:any)=>{
              console.log(res);
            })
        }
        if((i+1)==this.movementMaintoD.length){
          this.loadingservice.dismiss();
          alert("Data Updated Successfully.");
          localStorage.removeItem("movementMaintoD");
          this.movementMaintoD=JSON.parse(localStorage.getItem("movementMaintoD"));
        }
      }
    }

  }
  btnExit(){
    this.route.navigate(["/stock-management"]);
  }
  selectinnerid(data){
    console.log(data);
    this.movementMaintoD.map(e=>{   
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
