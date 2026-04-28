import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { SqlService } from '../services/sql.service';
import { HhtDatabaseService } from '../services/hht-database.service';
import { Network } from '@ionic-native/network/ngx';
import { LoadercontrollerService } from '../services/loadercontroller.service';


@Component({
  selector: 'app-server-upload',
  templateUrl: './server-upload.page.html',
  styleUrls: ['./server-upload.page.scss'],
})
export class ServerUploadPage implements OnInit {
  inboundmaincount: any;
  inboundmaincount1: number=0;
  palletmaincount: any;
  palletmaincount1: number=0;
  outboundmaincount: any;
  outboundmaincount1: number=0;
  // inneriddata: any=[]; 
  finalserveruploadinBMain: any;
  finalserveruploadpalletmain: any;
  warehousedetails: any;
  checkdetails: any=[];
  detailscodeprefix: any;
  NetworkMode: any;
  finalserveruploadOutboundmain: any;
  constructor(public router:Router,
    public network:Network,
    public sqlservice:SqlService,
    public loder:LoadercontrollerService,
    public api:HhtDatabaseService) { }

  ngOnInit() {
  }
  btnUpload(){   
    if(this.network.type!="none"){
      this.loder.present();
         this.finalserveruploadinBMain=JSON.parse(localStorage.getItem("finalserveruploadinBMain"));
         console.log(this.finalserveruploadinBMain);
         if(this.finalserveruploadinBMain==null){
          this.palletupload();
         }else{
            //  console.log(this.finalserveruploadinBMain.length)
            //debugger;
            // innerid data upload to serve
          for(let i=0;i< this.finalserveruploadinBMain.length;i++){
              let inneridarray=[];
              console.log(this.finalserveruploadinBMain[i].inneriddata,"checking")
              for(let k=0;k<this.finalserveruploadinBMain[i].inneriddata.length;k++){
                inneridarray.push(this.finalserveruploadinBMain[i].inneriddata[k].innerid);
                  if((k+1)==this.finalserveruploadinBMain[i].inneriddata.length){
                    let dataserver={
                      Header:this.finalserveruploadinBMain[i].inboundmain.Header,
                      Itemid:this.finalserveruploadinBMain[i].inboundmain.ItemId,
                      PickDate:this.finalserveruploadinBMain[i].inboundmain.PickDate,
                      OuterId:this.finalserveruploadinBMain[i].inboundmain.OuterId,
                      UserName:this.finalserveruploadinBMain[i].inboundmain.UserName,
                      WareHouseId:this.finalserveruploadinBMain[i].inboundmain.WareHouseId,
                      StoreLocation:this.finalserveruploadinBMain[i].inboundmain.StoreLocation,
                      InnerId:inneridarray
                      };
                      console.log(dataserver,"dataserver");
                      this.api.checkinboundmain(dataserver).subscribe((resfromserver)=>{
                      console.log(resfromserver);
                      this.sqlservice.updateInboundMainonebyone(this.warehousedetails.Wid,this.finalserveruploadinBMain[i].inboundmain.Header);
                  
                      //debugger;
                      })      
                  }
            }
            if((i+1)==this.finalserveruploadinBMain.length){
                  this.sqlservice.updateInboundMain(this.warehousedetails.Wid);
                    this.palletupload();
                    console.log("updated");
               
            }
            
          }
        }
     
     
    } else{
      alert("Internet not connected.Please try again.")
    }
  }

  palletupload(){
    this.finalserveruploadpalletmain=JSON.parse(localStorage.getItem("finalserveruploadpalletMain"));
    console.log(this.finalserveruploadpalletmain);
    // console.log(this.finalserveruploadpalletmain.length);
    if(this.finalserveruploadpalletmain==null){
      this.outboundupload();
    }else{
      //pallet data upload to server
      for(let i=0;i< this.finalserveruploadpalletmain.length;i++){
        let palletiddataarray=[];
        for(let k=0;k<this.finalserveruploadpalletmain[i].palletiddata.length;k++){
          console.log(this.finalserveruploadpalletmain[i].palletiddata[k].OuterId);
         palletiddataarray.push(this.finalserveruploadpalletmain[i].palletiddata[k].OuterId);
       if((k+1)==this.finalserveruploadpalletmain[i].palletiddata.length){
        let dataserver={
          Header:this.finalserveruploadpalletmain[i].palletmain.Header,
          PickDateTime:this.finalserveruploadpalletmain[i].palletmain.PickTEXT,
          PalletId:this.finalserveruploadpalletmain[i].palletmain.PalletId,
          UserName:this.finalserveruploadpalletmain[i].palletmain.UserName,
          WareHouseId:this.finalserveruploadpalletmain[i].palletmain.WareHouseId,
          StoreLocation:this.finalserveruploadpalletmain[i].palletmain.StoreLocation,
          OuterId:palletiddataarray
          };
          console.log(dataserver,"dataserverpallet");
          this.api.saveprocesspalletmain(dataserver).subscribe((resfromserver)=>{
          console.log(resfromserver);
          this.sqlservice.updatePalletMainonebyone(this.warehousedetails.Wid,this.finalserveruploadpalletmain[i].palletmain.Header);
          
          }) 
       }
        }
      if((i+1)==this.finalserveruploadpalletmain.length){
       

          this.sqlservice.updatePalletMain(this.warehousedetails.Wid);
          this.outboundupload();
      
      }
      }
    }
   
  }
  outboundupload(){
     

      //oubound data upload to server
      this.finalserveruploadOutboundmain=JSON.parse(localStorage.getItem("finalserveruploadoutboundmain"));
      console.log(this.finalserveruploadOutboundmain);
      // console.log(this.finalserveruploadOutboundmain.length);
    if(this.finalserveruploadOutboundmain==null){
      this.loder.dismiss();
      this.ionViewWillEnter();
    }else{
   
      for(let i=0;i< this.finalserveruploadOutboundmain.length;i++){
        let outboundddataarray=[];
        for(let k=0;k<this.finalserveruploadOutboundmain[i].outeriddata.length;k++){
          console.log(this.finalserveruploadOutboundmain[i].outeriddata[k].outerId)
          outboundddataarray.push({OuterId:this.finalserveruploadOutboundmain[i].outeriddata[k].outerId,OuterIdType:this.finalserveruploadOutboundmain[i].outeriddata[k].OuterIdType});
          console.log(outboundddataarray);
          console.log(this.finalserveruploadOutboundmain[i].outeriddata.length);
          if((k+1)==this.finalserveruploadOutboundmain[i].outeriddata.length){
         console.log(this.finalserveruploadOutboundmain[i]);
         console.log(this.finalserveruploadOutboundmain[i].outboundmain);
         debugger;
         let dataserver={

          Header:this.finalserveruploadOutboundmain[i].outboundmain.Header,         
          PickDateTime:this.finalserveruploadOutboundmain[i].outboundmain.PickTEXT,
          SapId:this.finalserveruploadOutboundmain[i].outboundmain.SapId,
          UserName:this.finalserveruploadOutboundmain[i].outboundmain.UserName,
          TotalItems:this.finalserveruploadOutboundmain[i].outboundmain.TotalItems,
          WareHouseId:this.finalserveruploadOutboundmain[i].outboundmain.WareHouseId,
          StoreLocation:this.finalserveruploadOutboundmain[i].outboundmain.StoreLocation,
          OuterDetail:outboundddataarray,
          TotalPallets:this.finalserveruploadOutboundmain[i].outboundmain.TotalPallets,
          TotalPackets:this.finalserveruploadOutboundmain[i].outboundmain.TotalPackets,
          };
          console.log(dataserver,"dataserverpallet"); 
          this.api.saveoutbound(dataserver).subscribe((resfromserver)=>{
          console.log(resfromserver);
          this.sqlservice.updateOutBoundMainonebyone(this.warehousedetails.Wid,this.finalserveruploadOutboundmain[i].outboundmain.Header);
         
          }) 
          }
        }
       if((i+1)==this.finalserveruploadOutboundmain.length){
       
          this.sqlservice.updateOutBoundMain(this.warehousedetails.Wid);
          this.loder.dismiss();
          this.ionViewWillEnter();
          alert("Data Uploaded.");
       
       }
      }
         
    }
  }
  btnExit(){
   this.router.navigate(['/dashboard']);
  }
  ionViewWillEnter(){
    console.log("IONVIEWWILLENTER");
    this.warehousedetails=JSON.parse(localStorage.getItem("warehouse"));
    
    this.sqlservice.getcountofserveruploadinboundmain(this.warehousedetails.Wid).then((inboundmaincount:any)=>{
      this.inboundmaincount=inboundmaincount.rows.item(0).count;
      console.log(inboundmaincount.rows.item(0).count);
     //debugger;
      if(this.inboundmaincount==0){
        this.inboundmaincount1=0;
      }else{
        this.inboundmaincount1=this.inboundmaincount;
      }
    })
     this.sqlservice.getcountofserveruploadpalletdmain(this.warehousedetails.Wid).then((palletmaincount:any)=>{
      this.palletmaincount=palletmaincount.rows.item(0).count;
      if(this.palletmaincount==0){
        this.palletmaincount1=0;
      }else{
        this.palletmaincount1= this.palletmaincount;
      }
    }) 
    this.sqlservice.getcountofserveruploadoutboundmain(this.warehousedetails.Wid).then((outboundmaincount:any)=>{
      this.outboundmaincount=outboundmaincount.rows.item(0).count;
      if(this.outboundmaincount==0){
        this.outboundmaincount1=0;
      }else{
        this.outboundmaincount1=this.outboundmaincount;
      }
    })
    this.sqlservice.getdatafrominboundmainanddetails(this.warehousedetails.Wid).then((inboundmain:any)=>{
      console.log(inboundmain);
      if(inboundmain.rows.length=="0"){

      }else{
        let sampleArr=[];
        for(let i=0;i<inboundmain.rows.length;i++){
          console.log(inboundmain.rows.item(i),"bhavaniresserver");
          this.sqlservice.getdatafrominboundmainanddetails1(inboundmain.rows.item(i).Header).then((inboundheaderres:any)=>{
             //debugger;
             let inneriddata=[]
            for(let k=0;k<inboundheaderres.rows.length;k++){
              let innerid={
                innerid:inboundheaderres.rows.item(k).InnerId
              }
              inneriddata.push(innerid);
              console.log(inneriddata);
             
            }
           let sampleData ={
             "inboundmain":inboundmain.rows.item(i),
             "inneriddata":inneriddata
           }
          sampleArr.push(sampleData)
          console.log(sampleArr);
          localStorage.setItem("finalserveruploadinBMain",JSON.stringify(sampleArr));          })
          if((i+1)==inboundmain.rows.length){
            this.finalserveruploadinBMain=JSON.parse(localStorage.getItem("finalserveruploadinBMain"));
           console.log(this.finalserveruploadinBMain);
            
          }       
        }
        
      }
    })
    this.sqlservice.getdatafrompalletmainanddetails(this.warehousedetails.Wid).then((palletmain:any)=>{
      console.log(palletmain);
      if(palletmain.rows.length=="0"){

      }else{
        let sampleArr=[];
        for(let i=0;i<palletmain.rows.length;i++){
          console.log(palletmain.rows.item(i).Header);
          this.sqlservice.getdatafrompalletmainanddetails1(palletmain.rows.item(i).Header).then((palletheaderres:any)=>{
             //debugger;
             let palletiddata=[]
            for(let k=0;k<palletheaderres.rows.length;k++){
              let OuterId={
                OuterId:palletheaderres.rows.item(k).OuterId
              }
              palletiddata.push(OuterId);
              console.log(palletiddata);
             
            }
           let sampleData ={
             "palletmain":palletmain.rows.item(i),
             "palletiddata":palletiddata
           }
          sampleArr.push(sampleData)
          console.log(sampleArr);
          localStorage.setItem("finalserveruploadpalletMain",JSON.stringify(sampleArr));          })
          if((i+1)==palletmain.rows.length){
            this.finalserveruploadpalletmain=JSON.parse(localStorage.getItem("finalserveruploadpalletMain"));
           console.log(this.finalserveruploadpalletmain)
          }       
        }
        
      }
    })
    this.sqlservice.getdatafromoutboundmainanddetails(this.warehousedetails.Wid).then((outboundmain:any)=>{
      console.log(outboundmain);
      debugger;
      console.log(outboundmain.rows.length);
      if(outboundmain.rows.length=="0"){

      }else{
        console.log(outboundmain.rows.length);
        let sampleArr=[];
        for(let i=0;i<outboundmain.rows.length;i++){
          //debugger;
          console.log(outboundmain.rows.item(i));
          this.sqlservice.getdatafromoutboundmainanddetails1(outboundmain.rows.item(i).Header).then((outboundheaderres:any)=>{
             //debugger;
             let outeriddata=[]
            for(let k=0;k<outboundheaderres.rows.length;k++){
              let outerId={
                outerId:outboundheaderres.rows.item(k).OuterId,
                OuterIdType:outboundheaderres.rows.item(k).OuterIdType
              }
              outeriddata.push(outerId);
              console.log(outeriddata);
             
            }
           let sampleData ={
             "outboundmain":outboundmain.rows.item(i),
             "outeriddata":outeriddata
           }
          sampleArr.push(sampleData)
          console.log(sampleArr);
          localStorage.setItem("finalserveruploadoutboundmain",JSON.stringify(sampleArr));          })
          if((i+1)==outboundmain.rows.length){
            this.finalserveruploadinBMain=JSON.parse(localStorage.getItem("finalserveruploadinBMain"));
           console.log(this.finalserveruploadinBMain)
          }       
        }
        
      }
    })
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
  }
  
  
  
  
}
