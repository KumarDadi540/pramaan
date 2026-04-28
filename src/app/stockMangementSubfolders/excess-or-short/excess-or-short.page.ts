import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { Network } from '@ionic-native/network/ngx';
import { SqlService } from '../../services/sql.service';
import { FormBuilder, Validators, FormGroup } from '@angular/forms';
import { HhtDatabaseService } from '../../services/hht-database.service';
import { LoadercontrollerService } from 'src/app/services/loadercontroller.service';

@Component({
  selector: 'app-excess-or-short',
  templateUrl: './excess-or-short.page.html',
  styleUrls: ['./excess-or-short.page.scss'],
})
export class ExcessOrShortPage implements OnInit {
  warehousedetails: any;
  datafinal: any=[];
  excessdata: any;
  newSL:FormGroup;
  submitted: boolean;
  datafinal1: any=[];
  onedataarray: any=[];
  onedataarray1: any;
  data: any;
  data1: any=[];
  constructor(
    public router:Router,
    public network:Network,
    public SqlService:SqlService,
    public formBuilder:FormBuilder,
    public api:HhtDatabaseService,
    public loaderservice:LoadercontrollerService
  ) {
    this.newSL = this.formBuilder.group({ 
      
      source:['', Validators.required] 
    });
   }

  ngOnInit() {
  }
  btnExit(){
    this.router.navigate(['/stock-management'])
  }
  btnManage(){
    this.loaderservice.present();
    if(this.newSL.value.source=="Device"){
      for(let i=0;i<this.datafinal.length;i++){
        if(this.datafinal[i].tableName=="InBoundDeatil"){
          this.SqlService.updateexcessinbound(this.datafinal[i].Data[0].Header).then((res:any)=>{
            console.log(res.rows.length);
          })
        }else if(this.datafinal[i].tableName=="PalletDeatil"){
          this.SqlService.updateexcessPallet(this.datafinal[i].Data[0].Header).then((res:any)=>{
            console.log(res.rows.length);
          })
        }
        if((i+1)==this.datafinal.length){
          this.btnExcessShort();
          this.onedataarray1=[];
          this.loaderservice.dismiss();
        }
      }
    }else if(this.newSL.value.source=="Server"){
      for(let i=0;i<this.data.length;i++){ 
        if(this.data[i].TableName=="tblInBoundDetail"){
        for(let j=0;j<this.data[i].Details.length;j++){
          console.log(this.data[i].Details[j].InnerId,"InnerId");
         
          this.api.excessshortupdateinbound({
            Header:this.data[i].Details[j].Header,
            InnerId:this.data[i].Details[j].InnerId
          }).subscribe((res:any)=>{
             console.log(res,"inbound");
          })
        }
        }
        else if(this.data[i].TableName=="tblPalletDetails"){
        for(let j=0;j<this.data[i].Details.length;j++){
          console.log(this.data[i].Details[j].OuterId,"OuterId");
          this.api.excessshortupdatepallet({
            Header:this.data[i].Details[j].Header,
            OuterId:this.data[i].Details[j].OuterId
          }).subscribe((res:any)=>{
  
          })
        }
        }
        if((i+1)==this.data.length){
          this.btnExcessShort();
          this.onedataarray1=[];
          this.loaderservice.dismiss();
        }
      }
    }
    else{
      alert("Please Select Device/Server.");
      this.loaderservice.dismiss();
    }
  
  }
  btnExcessShort(){
    this.submitted=true;
    this.loaderservice.present();
    if(this.newSL.valid){
      if(this.newSL.value.source=="Device"){
        this.SqlService.getexcessshortinbound(this.warehousedetails.Wid).then((res:any)=>{
          if(res.rows.length=="0"){
            this.getpalletdata();
           }else{
             console.log(res.rows.length);
            for(let j=0;j<res.rows.length;j++){
              console.log(res.rows.item(j).Header);
            this.SqlService.getexcessshortinbounddetails(res.rows.item(j).Header).then((res3:any)=>{
              if(res3.rows.length=="0"){
                console.log("error"); 
                
                     
              }else{
              console.log(res3.rows.length);
              this.datafinal1=[];
                 for(let i=0;i<res3.rows.length;i++){
                   let data=res3.rows.item(i);                   
                   this.datafinal1.push(data);  
                   if((i+1)==res3.rows.length){
                     let data1={
                      tableName:"InBoundDeatil",
                      Data: this.datafinal1
                     }
                    
                    this.datafinal.push(data1); 
                   }                 
                 }          
              }
            })
            if((j+1)==res.rows.length){
              this.getpalletdata();
            }
          }
          }
        }) 
      }else{
      this.api.excessshort({
        WareHouseId:this.warehousedetails.Wid
      }).subscribe((res:any)=>{
        if(res.status=="failed"){
         alert("No Data Exists.");
         this.loaderservice.dismiss();
        }else{
          console.log(res,"res");
          this.data=res.Data;
          this.data1=[];
          for(let i=0;i<this.data.length;i++){
            for(let j=0;j<this.data[i].Details.length;j++){
             this.data1.push(this.data[i].Details[j]);          
            }
            if((i+1)==this.data.length){
              console.log(this.data1);
              this.onedataarray1=this.data1;
              this.loaderservice.dismiss();
            }
          }
        }
       
      })
      }
    }else{
      alert("Please Select the Option.");
      this.loaderservice.dismiss();
      return false;
    }
   
  }
  getpalletdata(){
    alert("pallet")
    this.SqlService.getexcessshortpallet(this.warehousedetails.Wid).then((res1:any)=>{
      if(res1.rows.length=="0"){
        this.excessdata=this.datafinal;
        if(this.excessdata.length=="0"){
          alert("No Information Found.");
          this.loaderservice.dismiss();
        }
        console.log(this.excessdata);
        debugger;
        for(let g=0;g<this.excessdata.length;g++){
          console.log(g,this.excessdata[g].Data);
          for(let k=0;k<this.excessdata[g].Data.length;k++){
            console.log(this.excessdata[g].Data[k]);
            this.onedataarray.push(this.excessdata[g].Data[k]);

          }
          if((g+1)==this.excessdata.length){
            console.log(this.onedataarray); 
            this.onedataarray1=this.onedataarray; 
            this.loaderservice.dismiss();
          }
        }
      }else{
        for(let j=0;j<res1.rows.length;j++){
          this.SqlService.getexcessshortpalletdetails(res1.rows.item(j).Header).then((res2:any)=>{
          
            if(res2.rows.length=="0"){
              this.excessdata=this.datafinal; 
              this.loaderservice.dismiss();           
            }else{
              this.datafinal1=[];
              for(let i=0;i<res2.rows.length;i++){
                let data=res2.rows.item(i);                   
                this.datafinal1.push(data);  
                if((i+1)==res2.rows.length){
                  let data1={
                   tableName:"PalletDeatil",
                   Data: this.datafinal1
                  }                 
                 this.datafinal.push(data1); 
                }                 
              }          
                    
            }
          })
          if((j+1)==res1.rows.length){
            this.excessdata=this.datafinal;
            debugger;
            for(let g=0;g<this.excessdata.length;g++){
              console.log(g,this.excessdata[g].Data);
              for(let k=0;k<this.excessdata[g].Data.length;k++){
                console.log(this.excessdata[g].Data[k]);
                this.onedataarray.push(this.excessdata[g].Data[k]);
    
              }
              if((g+1)==this.excessdata.length){
                this.onedataarray1=this.onedataarray;
                console.log(this.onedataarray); 
                this.loaderservice.dismiss();
              }
            }
          }
        }       
      }
    })
  }
  ionViewWillEnter(){
    this.warehousedetails=JSON.parse(localStorage.getItem("warehouse"));
   
  }
}
