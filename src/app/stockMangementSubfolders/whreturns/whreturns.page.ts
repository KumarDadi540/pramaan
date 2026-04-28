import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { LoadercontrollerService } from 'src/app/services/loadercontroller.service';
import { HhtDatabaseService } from '../../services/hht-database.service';
import { SqlService } from '../../services/sql.service';

@Component({
  selector: 'app-whreturns',
  templateUrl: './whreturns.page.html',
  styleUrls: ['./whreturns.page.scss'],
})
export class WhreturnsPage implements OnInit {
  checked1:boolean=false;
  checksapidinput:any='';
  Data: any;
  Data1: any=[];
  Data2: any;
  warehousedetails: any;
  HeaderPrefix: any;
  Header: any;
  header: any;
  createdon: string;
  value: any=[];
  value1: any;
  userlogindetails: any;
  OutBounddata: any;
  OutBounddatadetails: any;
  STNnumber:any='';
  datachange: any=[];
  length: number=0;
  filtername:any;
  show: boolean=false;
  checked2: boolean=false;
  constructor(public router:Router,
    public sqlservice:SqlService,
    public loaderservice:LoadercontrollerService,
    public api:HhtDatabaseService) { }

  ngOnInit() {
    
  }
  btnNew(){
    this.OutBounddatadetails=[];
    this.STNnumber='';
    this.checksapidinput='';
    this.length=0;
  } 
  checkedalldata(){ 
      this.checked1!=this.checked1;
      this.checked2=true;
      if(this.OutBounddatadetails!=undefined){
        for(let i=0;i< this.OutBounddatadetails.length;i++){
          this.OutBounddatadetails[i].selected=true;
          // this.datachange.push(this.OutBounddatadetails[i]);
          // if((i+1)==this.OutBounddatadetails.length){
          //   this.OutBounddatadetails=this.datachange;
             
          // }
        }
      }
  }
  checksapidnew(){
    this.loaderservice.present();
    if(this.checksapidinput!=''){
      this.api.checksapinreturns({
        SapId:this.checksapidinput
      }).subscribe((res1:any)=>{
        console.log(res1)
        console.log(this.checksapidinput);
        if(res1.status=="success"){
          this.api.WHreturns({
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
  btnExt(){
    this.router.navigate(['/stock-management'])
  }
  async btnClick(){
    this.loaderservice.present();
    if(this.STNnumber!=''){
       
   const k=this.OutBounddatadetails.length;
   let ismatch=0;
    for(let j=0;j<k;j++){
      // let headernew= this.Header;
      // headernew=headernew+j;
      // console.log(headernew);
      // this.header=this.HeaderPrefix+headernew;
      this.header= this.Data[j].Main[0].Header;
      console.log(this.header);
    if(this.OutBounddatadetails[j].selected==true){
      console.log(this.OutBounddatadetails[j]);
      console.log(this.OutBounddatadetails[j].OuterId);
      await this.btnUpload(this.Data[j],this.Data[j].TableName,this.header);
      ismatch=1;
    }
    if((j+1)==k){
      if(ismatch==1){
        for(let y=0;y<this.OutBounddatadetails.length;y++){
          if(this.OutBounddatadetails[y].selected==true){
            this.value.push(this.OutBounddatadetails[y].OuterId);
          }
          if((y+1)==this.OutBounddatadetails.length){
            this.value1=this.value;
          }        
        }
        // this.sqlservice.updatecompanies(headernew+1,this.warehousedetails.Wid);
        var today = new Date();        
        var date = today.getFullYear()+'-'+(today.getMonth()+1)+'-'+today.getDate();
        var time = today.getHours()+':'+today.getMinutes()+':'+today.getSeconds();
        console.log(date + ' '+ time);
        this.createdon=date + ' '+ time;
        this.api.WHreturnsSave(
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
          this.STNnumber='';
          this.checksapidinput='';
          this.length=0;
        }) 
        this.loaderservice.dismiss();
      
      }else{
        this.loaderservice.dismiss();
        alert("Please select Data");
      }
    } 
    }
  }else{
    this.loaderservice.dismiss();
    alert("Please Enter STN Number.")
  }
   
  }
  btnUpload(Data,tablename,header){
    if(tablename=="tblInBoundMain" || tablename=="tblInBoundDetail"){
      this.api.updatestnininbound({
       STNNumber:this.STNnumber,
       Header:header,
       IsReturned:'1'
      }).subscribe((res:any)=>{
        console.log(res);
      })
    }else if(tablename=="tblPalletMain"||tablename=="tblPalletDetails"){
      this.api.updatestnnumberinpallet({
        STNNumber:this.STNnumber,
        Header:header,
        IsReturned:'1'
       }).subscribe((res:any)=>{
         console.log(res);
       })
    }
  }
   
  ionViewWillEnter(){
    this.warehousedetails=JSON.parse(localStorage.getItem("warehouse"));
    this.userlogindetails=JSON.parse(localStorage.getItem("warehouseloginDetails"));
    
    this.sqlservice.gettblCodePrefixeswid(this.warehousedetails.Wid).then((warehousedata:any)=>{
      // this.HeaderPrefix=warehousedata.rows.item(0).HeaderPrefix;
      // this.Header=warehousedata.rows.item(0).Header;
      // this.header=this.HeaderPrefix+this.Header;
   
    })
  }
  checked(ev,i,data){
    console.log(ev,i,data);
    if(this.OutBounddatadetails[i].selected==false){
      this.OutBounddatadetails[i].selected=true;
    }else{
      this.OutBounddatadetails[i].selected=false;
    }
    console.log(this.OutBounddatadetails);
  }
  clear(ev){
   if(ev.detail.value==''){
    this.show=false;
    this.OutBounddatadetails=[];
    this.length=0;
   }
  }
}
