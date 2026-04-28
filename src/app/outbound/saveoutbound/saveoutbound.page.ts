import { Component, Input, OnInit } from '@angular/core';
import { ModalController } from '@ionic/angular';
import { Network } from '@ionic-native/network/ngx';
import { SqlService } from '../../services/sql.service';
import { HhtDatabaseService } from '../../services/hht-database.service';
import { LoadercontrollerService } from '../../services/loadercontroller.service';

@Component({
  selector: 'app-saveoutbound',
  templateUrl: './saveoutbound.page.html',
  styleUrls: ['./saveoutbound.page.scss'],
})
export class SaveoutboundPage implements OnInit {
  @Input() value: any;
  @Input() sapid: any;
  @Input() casecount:any;
  @Input() palletcount:any;
  detailscodeprefix: any;
  NetworkMode: any;
  checkdetails: any=[];
  warehousedetails: any;
  Outbounddata: any;
  length: any;
  value1: any=[];
  userlogindetails: any;
  createdon: string;
  HeaderPrefix: any;
  header: string="";
  txt: any;
  numb: any;
  Header: any;
  constructor(public modal:ModalController,
    public sqlservice:SqlService,
    public api:HhtDatabaseService,
    public loadingservice:LoadercontrollerService,
    public network:Network) { }

  ngOnInit() {
  }
  btnYes(){
    this.loadingservice.present();
    if(this.network.type!="none"&&this.NetworkMode=="online"){
      this.userlogindetails=JSON.parse(localStorage.getItem("warehouseloginDetails"));
      let sapid=this.sapid;
            var today = new Date();
            var date = today.getFullYear()+'-'+(today.getMonth()+1)+'-'+today.getDate();
            var time = today.getHours()+':'+today.getMinutes()+':'+today.getSeconds();
            console.log(date + ' '+ time);
            this.createdon=date + ' '+ time;
            let data={
              Header: this.header,
              SapId:sapid, 
              PickDateTime:this.createdon,
              TotalPallets:this.palletcount,
              TotalPackets:this.casecount,
              TotalItems:this.length, 
              UserName:this.userlogindetails.UserName,
              WareHouseId:this.warehousedetails.Wid,
              StoreLocation:this.warehousedetails.StoreLocation,
              OuterDetail:this.value1
            }
            this.api.saveoutbound(data).subscribe((res:any)=>{
              if(res.status=="success"){
                this.loadingservice.dismiss();
                alert("Data submitted.");
              }
              let IsUpdated=1;
              let sapid=this.sapid;
              var today = new Date();
              var date = today.getFullYear()+'-'+(today.getMonth()+1)+'-'+today.getDate();
              var time = today.getHours()+':'+today.getMinutes()+':'+today.getSeconds();
              console.log(date + ' '+ time);
              this.createdon=date + ' '+ time;
              let data={
                Header: this.header,
                SapId:sapid, 
                PickText:this.createdon,
                TotalPallets:this.palletcount,
                TotalPackets:this.casecount,
                TotalItems:this.length,
                IsUpdated:IsUpdated,
                UserName:this.userlogindetails.UserName,
                WareHouseId:this.warehousedetails.Wid,
                StoreLocation:this.warehousedetails.StoreLocation
              }
              console.log(data,"finaldata");
               this.sqlservice.inserttblOutBoundMain(data).then((res:any)=>{
                
                for(let i=0;i<this.value1.length;i++){
                  console.log(this.header,this.value1[i],(i+1));
                  this.sqlservice.inserttblOutboundDetail(this.header,this.value1[i].OuterId,this.value1[i].OuterIdType,(i+1)).then((res:any)=>{
                  }).catch((err:any)=>{
                    console.log(err)
                  })
                  if(this.value1.length==(i+1)){
                    this.loadingservice.dismiss();
                    this.sqlservice.updatecompanies(this.Header+1,this.warehousedetails.Wid);
                         
                    localStorage.removeItem("outbounddatasavedlocal");   
                   this.modal.dismiss({ 
                    'dismissed': true,
                    componentProps: { openaddbtn: "true" },
                  });
                }
                    
                  } 
                })
           
           },err=>{
            this.loadingservice.dismiss();
            alert("Please Try Again.");
          })
          
    
    }else{
      this.userlogindetails=JSON.parse(localStorage.getItem("warehouseloginDetails"));
      let IsUpdated=0;
      let sapid=this.sapid;
      var today = new Date();
      var date = today.getFullYear()+'-'+(today.getMonth()+1)+'-'+today.getDate();
      var time = today.getHours()+':'+today.getMinutes()+':'+today.getSeconds();
      console.log(date + ' '+ time);
      this.createdon=date + ' '+ time;
      let data={
        Header:this.header,
        SapId:sapid, 
        PickText:this.createdon,
        TotalPallets:this.palletcount,
        TotalPackets:this.casecount,
        TotalItems:this.length,
        IsUpdated:IsUpdated,
        UserName:this.userlogindetails.UserName,
        WareHouseId:this.warehousedetails.Wid,
        StoreLocation:this.warehousedetails.StoreLocation
      }
       this.sqlservice.inserttblOutBoundMain(data).then((res:any)=>{
        // let header=res.insertId;
        for(let i=0;i<this.value1.length;i++){
          console.log(this.value1[i],(i+1));
          this.sqlservice.inserttblOutboundDetail(this.header,this.value1[i].OuterId,this.value1[i].OuterIdType,(i+1)).then((res:any)=>{
          }).catch((err:any)=>{
            console.log(err)
          })
          if(this.value1.length==(i+1)){
            this.loadingservice.dismiss();
            this.sqlservice.updatecompanies(this.Header+1,this.warehousedetails.Wid);
                 
            localStorage.removeItem("outbounddatasavedlocal"); 
            localStorage.removeItem("headertabledata");
             this.modal.dismiss({ 
              'dismissed': true,
              componentProps: { openaddbtn: "true" },
            }); 
          }
        }
       })
    }

  }
  btnNo(){
    this.modal.dismiss({ 
      'dismissed': true
    }); 

  }
  ionViewWillEnter(){
    this.Outbounddata=JSON.parse(this.value);
    this.length=this.Outbounddata.length;
    let type=0;
    for(let i=0;i<this.length;i++){
      if(this.Outbounddata[i].type=='pallet'){
       type=0;
      }else if(this.Outbounddata[i].type=='case'){
       type=1;
      }
      this.value1.push({OuterId:this.Outbounddata[i].OutboundId,OuterIdType:type});
      // commented 6th dec
     // this.value1.push({OuterId:this.Outbounddata[i].OutboundId,OuterIdType:this.Outbounddata[i].type});
      console.log(this.value1);
    }
    this.warehousedetails=JSON.parse(localStorage.getItem("warehouse"));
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
    this.sqlservice.gettblCodePrefixeswid(this.warehousedetails.Wid).then((warehousedata:any)=>{
      this.HeaderPrefix=warehousedata.rows.item(0).HeaderPrefix;
      this.Header=warehousedata.rows.item(0).Header;
      this.header=this.HeaderPrefix+this.Header;
   
    })
  }
}
