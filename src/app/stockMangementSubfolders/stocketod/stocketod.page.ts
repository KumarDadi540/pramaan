import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { LoadercontrollerService } from 'src/app/services/loadercontroller.service';
import { HhtDatabaseService } from '../../services/hht-database.service';

@Component({
  selector: 'app-stocketod',
  templateUrl: './stocketod.page.html',
  styleUrls: ['./stocketod.page.scss'],
})
export class StocketodPage implements OnInit {
  myDate: string;
  Data: any;
  Data1: any;
  Data2: any;
  tablename: any;
  warehousedetails: any;

constructor(public route:Router,
  public loadingservice:LoadercontrollerService,  
  public api:HhtDatabaseService) { }

ngOnInit() {
}
ionViewWillEnter(){
  this.myDate = new Date().toString();
  this.warehousedetails=JSON.parse(localStorage.getItem("warehouse"));
 
  this.api.getPalletetod({
    WareHouseId: this.warehousedetails.Wid
  }).subscribe((res:any)=>{
    console.log(res,"res");
    this.tablename=res.tablename;
    if(res.status=="success"){
    this.Data1=res.Data;
    this.Data=res.Data;
    for(let i=0;i<this.Data.length;i++){
      this.api.checkoutboundetod({
        WareHouseId: this.warehousedetails.Wid,
        OuterId:this.Data[i].OuterId
      }).subscribe((res1:any)=>{
        console.log(res1,"res1");
      if(res1.status=="success"){       
        const items = this.Data1;
        const filtered = items.filter(item => item.OuterId !== this.Data[i].OuterId);
        console.log(filtered);
        this.Data1=filtered;
      }
      })
      if((i+1)==this.Data.length){
        console.log(this.Data1,"this.data1");
        this.Data2=this.Data1;
      }
    }
    
    }else{
      this.api.getinboundetod({
        WareHouseId: this.warehousedetails.Wid
      }).subscribe((res:any)=>{
        console.log(res,"res");
        if(res.status=="success"){
        this.Data1=res.Data;
        this.Data=res.Data;
        for(let i=0;i<this.Data.length;i++){
          this.api.checkoutboundetod({
            WareHouseId: this.warehousedetails.Wid,
            OuterId:this.Data[i].OuterId
          }).subscribe((res1:any)=>{
            if(res1.status=="success"){
              const items = this.Data1;
              const filtered = items.filter(item => item.OuterId !== this.Data[i].OuterId);
              console.log(filtered);
              this.Data1=filtered;
            }
      
          })
          if((i+1)==this.Data.length){
            console.log(this.Data1,"this.data1");
            this.Data2=this.Data1;
          }
        }
        
        }else{
         alert("No Data Found.");
        }
      });
    }
  }); 
}
btnSave(){
    this.loadingservice.present();
    if(this.Data2.length>0){
      for(let i=0;i<this.Data2.length;i++){
      if(this.tablename=="tblPalletMain"){
        this.api.updatepalletetod({
          OuterId:this.Data2[i].OuterId
        }).subscribe((res1:any)=>{
          console.log(res1,"updated");
        })
      }else{
        this.api.updateinboundetod({
          OuterId:this.Data2[i].OuterId
        }).subscribe((res1:any)=>{
          console.log(res1,"updated");
        })

      }
      if((i+1)==this.Data2.length){
        this.loadingservice.dismiss();
        alert("Data Updated Successfully.");
        this.Data=[];
        this.Data1=[];
        this.Data2=[];  
        this.ionViewWillEnter();
      }
      }
    }else{
      this.loadingservice.dismiss();
      alert("No Data Found.");
    }
}
btnExit(){
  this.route.navigate(["/stock-management"]);
}
selectinnerid(data){
  
}
}
