import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { ModalController } from '@ionic/angular';
import { PartnerDcReturnsPage } from '../alerts/partner-dc-returns/partner-dc-returns.page';
import { HhtDatabaseService } from '../../services/hht-database.service';
import { LoadercontrollerService } from '../../services/loadercontroller.service';
import { Network } from '@ionic-native/network/ngx';
import { SqlService } from '../../services/sql.service';
import { FormControl } from '@angular/forms';

@Component({
  selector: 'app-dc-or-idcreturns',
  templateUrl: './dc-or-idcreturns.page.html',
  styleUrls: ['./dc-or-idcreturns.page.scss'],
})
export class DcOrIdcreturnsPage implements OnInit {
  
  HeaderPrefix: any;
  Header: any;
  header: any;
  warehousedetails: any;
  length: any;
  show: boolean;
  OutBounddatadetails: any=[];
  checksapidinput: string;
  Data2: any;
  Data1: any=[];
  Data: any;
  OutBounddata: any;
  setoffcheck: any;
  returncheck: any;
  directsetoff: any;
  stnnumber:string='';
  setoffvalue:string='';
  private trueFormControl = new FormControl(false);
  private falseFormControl = new FormControl(false);
  private tfalseFormControl = new FormControl(false);
  truesetoff: FormControl;
  truereturn: FormControl;
  truedirectsetoff: FormControl;
  showsetoff: boolean;
  showreturn: boolean;
  createdon: string;
  value: any=[];
  value1: any;
  checked1: boolean;
  checked2: boolean;
  radiovalue: string='';
  constructor(
    public router:Router,
    public modal:ModalController,
    public api:HhtDatabaseService,
    public loaderservice:LoadercontrollerService,
    public network:Network,
    public sqlservice:SqlService
    ) { }

  ngOnInit() {
  }
  btnExt(){
    this.router.navigate(['/stock-management'])
  }
  btnClick(){
    if(this.OutBounddatadetails.length!=0){
    if(this.radiovalue!=''){
    if(this.radiovalue=="SO"){
      if(this.setoffvalue!=''){
        this.nextclick(this.setoffvalue,"setoff");
      }else{
        alert("Please Enter SetOff Value.");
      }
    }else if(this.radiovalue=="ReturnSetoff"){
      if(this.stnnumber!=''){
        this.nextclick(this.stnnumber,"stnnumber");
      }else{
        alert("Please Enter STN Number Value.");
      }
    }else{
      this.nextclick('',"directreturn");
    }
    }else{
      alert("Please Select RadioButton.");
    }
  }else{
    alert("No Data Found.");
  }
   
  }
  async nextclick(data,method){
    const k=this.OutBounddatadetails.length;
    this.loaderservice.present();
    for(let j=0;j<k;j++){
      this.header= this.Data[j].Main[0].Header;
      console.log(this.header);
      await this.btnUpload(this.Data[j],this.Data[j].TableName,this.header,method,data);
     if((j+1)==k){
      for(let y=0;y<this.OutBounddatadetails.length;y++){
        if(this.OutBounddatadetails[y].selected==true){
          this.value.push(this.OutBounddatadetails[y].OuterId);
        }
        if((y+1)==this.OutBounddatadetails.length){
          this.value1=this.value;

          var today = new Date();        
          var date = today.getFullYear()+'-'+(today.getMonth()+1)+'-'+today.getDate();
          var time = today.getHours()+':'+today.getMinutes()+':'+today.getSeconds();
          console.log(date + ' '+ time);
          this.createdon=date + ' '+ time;
          this.api.dcidcWHreturnsSave(
            { SapId:this.OutBounddata.OutBoundMainData.SapId,
              ReturnDate:this.createdon,
              SourceWHID:this.OutBounddata.OutBoundMainData.WareHouseID,
              DestinationWHID:this.warehousedetails.Wid,
              IsAccepted:"0",
              AcceptedDate:this.createdon, 
              OuterId:this.value1
            }
          ).subscribe((res:any)=>{
            console.log(res);
            this.OutBounddatadetails=[];
            this.stnnumber=''; 
            this.checksapidinput='';
            this.setoffvalue='';
            this.showsetoff=false;
            this.showreturn=false;
            this.length=0;
            this.loaderservice.dismiss();
          }) 
         
        }        
      }
     
     }
  }
  }
  btnUpload(Data,tablename,header,method,data){
    if(tablename=="tblInBoundMain" || tablename=="tblInBoundDetail"){
      if(method=="setoff"){
        this.api.dcidcupdatestnininbound({
          STNNumber:data,
          Header:header,
          IsReturned:'1'
         }).subscribe((res:any)=>{
           console.log(res);
         })
      }else if(method=="stnnumber"){
        this.api.dcidcupdatestnininbound({
          STNNumber:data,
          Header:header,
          IsReturned:'1'
         }).subscribe((res:any)=>{
           console.log(res);
         })
      }else{
        this.api.dcidc1updatestnininbound({  
          Header:header,
          IsReturned:'1'
         }).subscribe((res:any)=>{
           console.log(res);
         })
      }
      
    }else if(tablename=="tblPalletMain"||tablename=="tblPalletDetails"){
      if(method=="setoff"){
        this.api.deidcupdatestnnumberinpallet({
          STNNumber:data,
          Header:header,
          IsReturned:'1'
         }).subscribe((res:any)=>{
           console.log(res);
         })

      }else if(method=="stnnumber"){
        this.api.deidcupdatestnnumberinpallet({
          STNNumber:data,
          Header:header,
          IsReturned:'1'
         }).subscribe((res:any)=>{
           console.log(res);
         })
  
      }else{
        this.api.deidc1updatestnnumberinpallet({
          Header:header,
          IsReturned:'1'
         }).subscribe((res:any)=>{
           console.log(res);
         })
  
      }
    }
    

  }
  ionViewWillEnter(){
    this.warehousedetails=JSON.parse(localStorage.getItem("warehouse"));
  console.log(this.warehousedetails);
   this.sqlservice.gettblCodePrefixeswid(this.warehousedetails.Wid).then((warehousedata:any)=>{
    //  this.HeaderPrefix=warehousedata.rows.item(0).HeaderPrefix;
    //  this.Header=warehousedata.rows.item(0).Header;
    //  this.header=this.HeaderPrefix+this.Header;  
    //  console.log(this.Header,this.header); 
   })
 }
 clear(ev){
  if(ev.detail==''){
   this.show=false;
   this.OutBounddatadetails=[];
   this.length=0;
  }
 }

 checksapidnew(){
  this.loaderservice.present();
  if(this.checksapidinput!=''){
    this.api.dcidcchecksapinreturns({
      SapId:this.checksapidinput
    }).subscribe((res1:any)=>{
      console.log(res1)
      console.log(this.checksapidinput);
      if(res1.status=="success"){
        this.api.dcidc({
          SapId:this.checksapidinput
         }).subscribe((res:any)=>{
           console.log(res,"res");
           this.Data=res.Data;
           console.log(this.Data);
           this.OutBounddata=this.Data[0].outbound;
           for(let data of this.Data[0].outbound.OutBoundDetailsData){
              data["selected"]=false;
           }
           this.OutBounddatadetails=this.Data[0].outbound.OutBoundDetailsData;
          this.length=this.OutBounddatadetails.length;
          this.show=true;
          console.log(this.OutBounddatadetails," this.OutBounddatadetails");
           this.Data1=[];
           for(let i=0;i<this.Data.length;i++){
             console.log(this.Data[i].Main[0]);
             this.Data1.push(this.Data[i].Main[0]);
             if((i+1)==this.Data.length){
              this.loaderservice.dismiss();
               this.Data2=this.Data1;
             }
           }
         })
      }else{
        this.loaderservice.dismiss();
        alert("This SAP Id already exists in tblReturnsMain .Please Enter Different SAPID.")
        this.checksapidinput='';
      }
    })
  }else{
    this.loaderservice.dismiss();
    alert("Please Enter SAP Id.");
  }
 
 
} 
// firstvaluecheck(ev){
//   console.log(ev);
//   if(ev.detail.checked==true){
//     this.showsetoff=true;
//     this.showreturn=false; 
//     this.checked1=true;
//     this.checked2=false;
//   }else{
//     this.checked1=false;
//     this.checked2=false;
//     this.showsetoff=false;
//     this.showreturn=false; 
//   }
//   // this.truesetoff=this.trueFormControl; 
//   this.falseFormControl.setValue(false);
//   this.tfalseFormControl.setValue(false);
//   // this.truereturn=this.falseFormControl;
//   // this.truedirectsetoff=this.tfalseFormControl;

// }
// firstvaluecheck1(ev){
//   console.log(ev);
//   if(ev.detail.checked==true){   
//     this.trueFormControl.setValue(false); 
//     this.tfalseFormControl.setValue(false);
//     this.showsetoff=false;
//     this.showreturn=true; 
//     this.checked2=true;
//     this.checked1=false;
//   }else{
//     this.checked2=false;
//     this.checked1=false;
//     this.showsetoff=false;
//     this.showreturn=false; 
//   }
 
//   // this.truesetoff=this.trueFormControl;
//   // this.truereturn=this.falseFormControl;
//   // this.truedirectsetoff=this.tfalseFormControl;
 

// }
// firstvaluecheck2(ev){
//   console.log(ev);
//   if(ev.detail.checked==true){
//     this.showsetoff=false;
//     this.showreturn=false; 
//   }else{
//     this.showsetoff=false;
//     this.showreturn=false; 
//   }
//   this.falseFormControl.setValue(false);
//   this.trueFormControl.setValue(false); 
//   // this.truesetoff=this.trueFormControl;
//   // this.truereturn=this.falseFormControl;
//   // this.truedirectsetoff=this.tfalseFormControl; 
// }
RadioChange(ev){
  console.log(ev);
  this.radiovalue=ev.detail.value;
  if(ev.detail.value=="SO"){
    this.showsetoff=true;
    this.showreturn=false; 
  }else if(ev.detail.value=="ReturnSetoff"){
    this.showsetoff=false;
    this.showreturn=true;
  }else{
    this.showsetoff=false;
    this.showreturn=false;
  }
}
}
