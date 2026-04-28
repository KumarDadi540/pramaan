import { Component, OnInit } from '@angular/core';
import { HhtDatabaseService } from '../services/hht-database.service';
import { FormGroup, Validators, FormBuilder } from '@angular/forms';
import { Router } from '@angular/router';
import { SqlService } from '../services/sql.service';
import { Network } from '@ionic-native/network/ngx';
import { LoadercontrollerService } from '../services/loadercontroller.service';

@Component({
  selector: 'app-autooutbound',
  templateUrl: './autooutbound.page.html',
  styleUrls: ['./autooutbound.page.scss'],
})
export class AutooutboundPage implements OnInit {
  count:number=0;
  outboundform:FormGroup;
  submitted: boolean;
  data: any;
  warehousedetails: any;
  HeaderPrefix: any;
  Header: any;
  header: any;
  createdon: string;
  userlogindetails: any;
  values: any=[];
  values1: any;
  values2: any=[];
  values3: any;
  data1: any;
  checkdetails: any=[];
  detailscodeprefix: any;
  NetworkMode: any;
  constructor(public api:HhtDatabaseService,
    public formBuilder:FormBuilder,
    public sqlservice:SqlService,
    public Network:Network,
    public loaderservice:LoadercontrollerService,
    public router:Router) {
    this.outboundform = this.formBuilder.group({      
      OuterId: ['', Validators.required]
    })
   }

  ngOnInit() {
  }
  submit(){
    this.submitted=true;
    this.loaderservice.present();
    if(this.outboundform.valid){
    if(this.NetworkMode=='online'&&this.Network.type!='none'){
      this.api.autoacceptouteridchecking({
        Id:this.outboundform.value.OuterId,
        WareHouseId:this.warehousedetails.Wid
      }).subscribe((res1:any)=>{
        if(res1.status=="failed"){
         this.loaderservice.dismiss();
         alert(res1.message);
         this.outboundform.controls['OuterId'].reset();                 
        }else{
          this.api.autoaccept({
            OuterId:this.outboundform.value.OuterId
          }).subscribe((res:any)=>{
            console.log(res);
            if(res.status=="failed"){
              this.loaderservice.dismiss();
               alert("No Information About OuterId.");
               this.outboundform.controls['OuterId'].reset();
                 
            }else{
              this.data=res.Data[0]; 
              this.data1=res.Data[0].Details; 
              this.btnSave(); 
            }      
          })
        }
      })
    }else{
      alert("You Are In Offline.");
      this.outboundform.controls['OuterId'].reset();                
    
    }
      
     
    }else{
      alert("Please Enter Data.");
      this.loaderservice.dismiss();
    }
      
  }
  btnExit(){
    this.router.navigate(["/dashboard"]);
  }
  btnSave(){
    if(this.data!=''){
      this.values=[];
      this.values2=[];
    for(let i=0;i<this.data.Details.length;i++){
      this.values.push(this.data.Details[i].InnerId);
      if((i+1)==this.data.Details.length){
        // commented dec 6th
        // this.values2.push({OuterId:this.data.Main[0].OuterId,OuterIdType:'case'});
        this.values2.push({OuterId:this.data.Main[0].OuterId,OuterIdType:'1'});

        this.values1=this.values;
        this.values3=this.values2;
        
        console.log(this.header,"this.header");
           let itemid=this.data.Main[0].ItemId;
          var today = new Date();        
          var date = today.getFullYear()+'-'+(today.getMonth()+1)+'-'+today.getDate();
          var time = today.getHours()+':'+today.getMinutes()+':'+today.getSeconds();
          console.log(date + ' '+ time);
          this.createdon=date + ' '+ time;
          let dataserver={
          Header:this.header,
          Itemid:itemid,
          PickDate:this.createdon,
          OuterId:this.data.Main[0].OuterId,
          UserName:this.userlogindetails.UserName,
          WareHouseId:this.warehousedetails.Wid,
          StoreLocation:this.warehousedetails.StoreLocation,
          InnerId:this.values1
          }
          console.log(dataserver);
          this.api.checkinboundmain(dataserver).subscribe((resfromserver:any)=>{
            console.log(resfromserver);
            if(resfromserver.message=="Data inserted successfully!"){
              let sapid="-1";
              let header=this.Header+1;
              console.log(header,"header");
              let header1=this.HeaderPrefix+header;
              var today = new Date();
              var date = today.getFullYear()+'-'+(today.getMonth()+1)+'-'+today.getDate();
              var time = today.getHours()+':'+today.getMinutes()+':'+today.getSeconds();
              console.log(date + ' '+ time);
              this.createdon=date + ' '+ time;
              let data={
                Header: header1,
                SapId:sapid, 
                PickDateTime:this.createdon,
                TotalPallets:"0",
                TotalPackets:"1",
                TotalItems:"1", 
                UserName:this.userlogindetails.UserName,
                WareHouseId:this.data.Main[0].WareHouseId,
                StoreLocation:this.warehousedetails.StoreLocation,
                OuterDetail:this.values3,
                DestinationWHID:this.warehousedetails.Wid
              }
              this.api.saveoutbound1(data).subscribe((res:any)=>{
                console.log(res,"res");
                let headerupdate=header+1;
                console.log(headerupdate,"headerupdate");
                if(res.message=="Data saved successfully!"){
                 this.loaderservice.dismiss();
                  this.sqlservice.updatecompanies(headerupdate,this.warehousedetails.Wid);
                  this.data=[];
                  this.outboundform.controls['OuterId'].reset();
                  this.count++;
                  this.ionViewWillEnter();
                }else{
                  this.loaderservice.dismiss();
                  alert("Please try again.Issue with Data Insertion.")
                }

              })
            }else{
              this.loaderservice.dismiss();
              alert("Please Try Again.");
            }
           

          })  
        
      }
    }
     
    
  }else{
    this.loaderservice.dismiss();
    alert("Please Try Again.");
  }
   
  }
  btnNew(){
    this.data=[];
    this.outboundform.controls['OuterId'].reset();
  }
  ionViewWillEnter(){
    this.userlogindetails=JSON.parse(localStorage.getItem("warehouseloginDetails"));
    this.warehousedetails=JSON.parse(localStorage.getItem("warehouse"));
    this.sqlservice.gettblCodePrefixeswid(this.warehousedetails.Wid).then((warehousedata:any)=>{
      this.HeaderPrefix=warehousedata.rows.item(0).HeaderPrefix;
      this.Header=warehousedata.rows.item(0).Header;
      this.header=this.HeaderPrefix+this.Header;
    }) 
     this.sqlservice.gettblCodePrefixesbywarehouseid(this.warehousedetails.Wid).then((res:any)=>{
      console.log(res.rows.length);
      if(res.rows.length=="0"){  
        this.checkdetails=[];  
      }else{
        this.checkdetails=[];
        for(var i=0;i<res.rows.length;i++){
          console.log(res.rows.item(i));
          this.checkdetails.push(res.rows.item(i));
              if((i+1)==res.rows.length){
              this.detailscodeprefix=this.checkdetails[0];
              let e= this.detailscodeprefix; 
              this.NetworkMode=e.NetworkMode;      
              
          }
        }
      }
    }) 
  }
}
