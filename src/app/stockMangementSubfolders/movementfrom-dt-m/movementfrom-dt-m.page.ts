import { Component, OnInit } from '@angular/core';
import { HhtDatabaseService } from '../../services/hht-database.service';
import { Router } from '@angular/router';
import { AlertDtoMainPage } from '../alert-dto-main/alert-dto-main.page';
import { ModalController } from '@ionic/angular';
import { LoadercontrollerService } from '../../services/loadercontroller.service';

@Component({
  selector: 'app-movementfrom-dt-m',
  templateUrl: './movementfrom-dt-m.page.html',
  styleUrls: ['./movementfrom-dt-m.page.scss'],
})
export class MovementfromDtMPage implements OnInit {
  myDate: string;
  movementDtoMain: any;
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
    this.movementDtoMain=JSON.parse(localStorage.getItem("movementDtoMain"));
    
  }
 async btnAdd(){
    const modal = await this.Modal.create({
      component:AlertDtoMainPage,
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
      const items = JSON.parse(localStorage.getItem('movementDtoMain'));
      const filtered = items.filter(item => item.OuterId !== this.removeouterid);
      localStorage.setItem('movementDtoMain', JSON.stringify(filtered));
      this.movementDtoMain=JSON.parse(localStorage.getItem("movementDtoMain"));
 
    }else{
      alert("Please Select The Data.");
    }
  }
  btnNew(){
  localStorage.removeItem("movementDtoMain"); 
  this.movementDtoMain=JSON.parse(localStorage.getItem("movementDtoMain"));
  }
  btnSave(){
    this.loadingservice.present();
    this.movementDtoMain=JSON.parse(localStorage.getItem("movementDtoMain"));
    if(this.movementDtoMain==''||this.movementDtoMain==null||this.movementDtoMain==undefined){
      alert("Please Add OuterId's.");
      this.loadingservice.dismiss();
    }else{
      for(let i=0;i<this.movementDtoMain.length;i++){
        if(this.movementDtoMain[i].tablename=="tblInBoundMain"){

        this.api.updateDtoMainInbound({
        Header:this.movementDtoMain[i].header
        }).subscribe((res:any)=>{
          console.log(res);
        })

        }else if(this.movementDtoMain[i].tablename=="tblPalletMain"){

          this.api.updateDtoMainPallet({
            Header:this.movementDtoMain[i].header
            }).subscribe((res:any)=>{
              console.log(res);
            })
        }
        if((i+1)==this.movementDtoMain.length){
          this.loadingservice.dismiss();
          alert("Data Updated Successfully.");
          localStorage.removeItem("movementDtoMain");
          this.movementDtoMain=JSON.parse(localStorage.getItem("movementDtoMain"));
        }
      }
    }


  }
  btnExit(){
    this.route.navigate(["/stock-management"]);
  }
  selectinnerid(data){
    console.log(data);
    this.movementDtoMain.map(e=>{   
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
