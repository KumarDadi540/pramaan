import { Component, OnInit } from '@angular/core';
import { FormGroup, FormBuilder, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { Network } from '@ionic-native/network/ngx';
import { LoadercontrollerService } from 'src/app/services/loadercontroller.service';
import { SqlService } from 'src/app/services/sql.service';
import { HhtDatabaseService } from '../../services/hht-database.service';

@Component({
  selector: 'app-outboundregister',
  templateUrl: './outboundregister.page.html',
  styleUrls: ['./outboundregister.page.scss'],
})
export class OutboundregisterPage implements OnInit {

  newSL: FormGroup;
  isSubmitted: boolean;
  inbounddata: any=[];
  inbounddata1: any;
  length: number=0;
  show: boolean;
  warehousedetails: any;
  constructor(
    public formBuilder:FormBuilder,
    public network:Network,
    public sqlservice:SqlService,
    public api:HhtDatabaseService,
    public loaderservice:LoadercontrollerService,
    public router:Router) {
    this.newSL = this.formBuilder.group({ 
      fromDate:['', Validators.required] ,
      toDate:['', Validators.required] ,
      source:['', Validators.required] 
    });
   }

  ngOnInit() {
  }
  btnDisplay(){
    this.loaderservice.present();
    this.isSubmitted=true;
    if(this.newSL.valid){
    
        var today = new Date(this.newSL.value.fromDate); 
        var date = today.getFullYear()+'-'+(today.getMonth()+1)+'-'+today.getDate();
        var time = today.getHours()+':'+today.getMinutes()+':'+today.getSeconds();
        let data1= date + ' '+ time;
        var today1 = new Date(this.newSL.value.toDate);
        var date1 = today1.getFullYear()+'-'+(today1.getMonth()+1)+'-'+today1.getDate();
        var time1 = today1.getHours()+':'+today1.getMinutes()+':'+today1.getSeconds();
        let data2= date1 + ' '+ time1;
        console.log(data1,data2)       
        if(this.newSL.value.source=="Device"){
          if(date==date1){
            let data3=date+" 00:00:00";
            let data4=date1+" 23:59:00";
            this.sqlservice.outBoundregister(data3,data4,this.warehousedetails.Wid).then((res:any)=>{
              console.log(res);
              if(res.rows.length=="0"){
              this.loaderservice.dismiss();
               alert("No Data Found.");
               this.inbounddata1='';
              }else{
                this.inbounddata=[];
                this.inbounddata1='';
               for(let i=0;i<res.rows.length;i++){             
                 this.inbounddata.push(res.rows.item(i));
                 if((i+1)==res.rows.length){
                   this.inbounddata1=this.inbounddata;
                   this.show=true;
                   this.length=this.inbounddata1.length;
                   this.loaderservice.dismiss();
                 }
               }
              }
            })
          }else{
            this.sqlservice.outBoundregister(data1,data2,this.warehousedetails.Wid).then((res:any)=>{
              console.log(res);
              if(res.rows.length=="0"){
                this.loaderservice.dismiss();
               alert("No Data Found.");
               this.inbounddata1='';
              }else{
                this.inbounddata=[];
                this.inbounddata1='';
               for(let i=0;i<res.rows.length;i++){             
                 this.inbounddata.push(res.rows.item(i));
                 if((i+1)==res.rows.length){
                   this.inbounddata1=this.inbounddata;
                   this.show=true;
                   this.length=this.inbounddata1.length;
                   this.loaderservice.dismiss();
                 }
               }
              }
            })
          }
          
        }else{
          // console.log({
          //   FromPickDate:data1,
          //   ToPickDate:data2, 
          //   WareHouseId:this.warehousedetails.Wid 
          // });
          if(this.network.type=="none"){
            this.loaderservice.dismiss();
            alert("Please Check Your Internet Connection.");
          }else{ 
          this.api.OutBoundmainregister({
            FromPickDate:data1,
            ToPickDate:data2, 
            WareHouseId:this.warehousedetails.Wid
          }).subscribe((res:any)=>{
            console.log(res);
            this.inbounddata1='';
            if(res.status=="success"){
              this.inbounddata1=res.tblOutBoundMainData;
              console.log(this.inbounddata1);
              this.show=true;
              this.length=this.inbounddata1.length;
              this.loaderservice.dismiss();
            }else{
              this.loaderservice.dismiss();
              alert("No Information Found.");
            }

          })
        }      
      }  
      }
    else{
      this.loaderservice.dismiss();
      alert("Please Enter Details.");
      return false;
    }
  
  }
  btnExit(){
    this.router.navigate(["/dashboard"]);

  }
  ionViewWillEnter(){
  this.warehousedetails=JSON.parse(localStorage.getItem("warehouse"));
  }
  changeFromDate(ev){

  }
  changeToDate(ev){
    
  }
  get errorControl(){
    return this.newSL.controls;
  }
}
