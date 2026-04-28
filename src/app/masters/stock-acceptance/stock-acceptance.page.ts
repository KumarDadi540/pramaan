import { Component, ElementRef, OnInit, ViewChild } from '@angular/core';
import { Router } from '@angular/router';
import { Network } from '@ionic-native/network/ngx';
import { SqlService } from '../../services/sql.service';
import { HhtDatabaseService } from '../../services/hht-database.service';
import { LoadercontrollerService } from 'src/app/services/loadercontroller.service';
import { AlertController } from '@ionic/angular';
import { InboundPage } from '../../transactions/inbound/inbound.page';

@Component({
  selector: 'app-stock-acceptance',
  templateUrl: './stock-acceptance.page.html',
  styleUrls: ['./stock-acceptance.page.scss'],
})
export class StockAcceptancePage implements OnInit {
  @ViewChild('txt1') txt1Input: ElementRef | any;
  searchvalue1: string = '';
  searchvalue: string = '';
  detailscodeprefix: any;
  checkdetails: any = [];
  NetworkMode: any;
  warehousedetails: any;
  stockacceptance: any;
  stockacceptanceP: any;
  stockacceptance1: any = [];
  OutBoundDetailsData: any;
  FtpDetailsData: any;
  InBoundMainData: any;
  createdon: string;
  userlogindetails: any;
  HeaderPrefix: any;
  Header: any;
  header: any;
  value1: any = [];
  Header1: any;
  header1: any;
  Header2: any;
  header2: any;
  header3: any;
  wait: boolean = true;
  caselength: any = [];
  number: number = 0;
  palletlength: any = [];
  number1: number = 0;
  palletcount: number = 0;
  casecount: number = 0;
  productquantity: any;
  productquantity2: any;
  outboundheader: any;
  test: any;
  selectdatapush: any = [];
  rtypedata: any = [];
  stockacceptance2: any = [];
  stockacceptance3: any = [];
  stockacceptance3P: any = [];
  constructor(
    public router: Router,
    public network: Network,
    public api: HhtDatabaseService,
    public loaderservice: LoadercontrollerService,
    public alertController: AlertController,
    public sqlservice: SqlService
  ) {}

  ngOnInit() {
    // this.api.stockledger({
    //   procedure_params:['2','2021-11-26','2012-12-03','A200','Kodad']
    // }).subscribe((res:any)=>{
    //   console.log(res);
    // })
    // this.txt1Input.nativeElement.focus();
  }
  btnExit() {
    this.router.navigate(['/dashboard']);
  }
  // step3 here we are updating Rtype to respctive records
  selectdataofoption(ev, i, data) {
    // console.log(ev);
    // console.log(i);
    // console.log(data);
    // console.log(this.stockacceptance3);
    let index = i;
    if (ev.detail.value == 'Excess') {
      this.stockacceptance3[i].RType = 4;
      // this.stockacceptance3[i].inboundDetails[0].RType=4;
      // console.log(this.stockacceptance3[i]);
    } else if (ev.detail.value == 'Lost') {
      this.stockacceptance3[i].RType = 2;
      // this.stockacceptance3[i].inboundDetails[0].RType=2;
      // console.log(this.stockacceptance3[i]);
    } else if (ev.detail.value == 'Damage') {
      this.stockacceptance3[i].RType = 1;
      // this.stockacceptance3[i].inboundDetails[0].RType=1;
      // console.log(this.stockacceptance3[i]);
    } else {
      this.stockacceptance3[i].RType = '';
      // this.stockacceptance3[i].inboundDetails[0].RType='';
      // console.log(this.stockacceptance3[i]);
    }
    if(this.stockacceptanceP.length > 0){
      if (ev.detail.value == 'Excess') {
        this.stockacceptance3P[i].RType = 4;
      } else if (ev.detail.value == 'Lost') {
        this.stockacceptance3P[i].RType = 2;
      } else if (ev.detail.value == 'Damage') {
        this.stockacceptance3P[i].RType = 1;
      } else {
        this.stockacceptance3P[i].RType = '';
      }
    }


  }
  // step 1 checking sapid available in FTpDetails or Not
  checkacceptence() {
    this.selectdatapush = [];
    this.searchvalue1 = this.searchvalue;
    // console.log(this.searchvalue1);
    if (this.searchvalue1 != '') {
      this.loaderservice.present();
      if (this.network.type != 'none') {
        this.api
          .stockacceptance({
            SapId: this.searchvalue1,
            // WareHouseId:"Y103"
            WareHouseId: this.warehousedetails.Wid,
          })
          .subscribe(
            (resstockAccep: any) => {
              console.log(resstockAccep, 'bhavani');
              if (resstockAccep == null || resstockAccep.status == 'fail' || resstockAccep.message == 'no data exist with this SapId in OutBound') {
                this.loaderservice.dismiss();
                alert('No Information Found.');
                this.searchvalue1 = '';
              } else {
                // if(resstockAccep.Data){
                  // if (resstockAccep.InboundData) {
                  if (resstockAccep) {
                  this.stockacceptance1 = resstockAccep;
                  console.log(resstockAccep,'resstockAccepT                            ')
                  // this.stockacceptance=resstockAccep.Data;
                  //due to pallet getting data from inbound.
                  
                  this.number = 0;
                  this.number1 = 0;

                  this.stockacceptance = resstockAccep.OutboundDetails;
                  // this.stockacceptance = resstockAccep.InboundData;
                  this.stockacceptanceP = resstockAccep.palletData;
                  if(this.stockacceptanceP.length > 0){
                    // for (let i = 0; i < this.stockacceptanceP.length; i++) {
                    //   this.stockacceptance.push(this.stockacceptanceP[i]);
                    // }
                    console.log(this.stockacceptance,'case+pallet');
                    for (let i = 0; i < resstockAccep.palletData.length; i++) {
                        this.number1++;
                        this.palletlength.push(this.number1);
                        this.palletcount=this.number1;
                    }

                  }
                  // this.outboundheader=resstockAccep.Data[0].outbound.OutBoundMainData.Header;
                  this.outboundheader = resstockAccep.OutboundDetails[0].Header;
                  console.log(this.outboundheader, 'this.outboundheader');
                  // this.stockacceptance1 = resstockAccep;
                  // this.stockacceptance2=resstockAccep.Data;
                  this.stockacceptance2 = resstockAccep;
                  console.log(this.stockacceptance1, 'this.stockacceptance1');
                  this.productquantity = this.stockacceptance.length;
                  // this.productquantity2=this.stockacceptance[0].FtpDetailsData.ProductQty;
                  this.productquantity2 = this.stockacceptance1.FTPDetails[0].ProductQty;
                  // console.log(this.productquantity2);
                  // for (let data of this.stockacceptance2){
                  for (let data of this.stockacceptance2.InboundData) {
                    // data["RType"]='';
                    this.stockacceptance3.push(data.inboundDetails);
                    console.log(this.stockacceptance3, 'stockacceptance3');
                  }
                  for (let data of this.stockacceptance2.palletData) {
                    // data["RType"]='';
                    this.stockacceptance3P.push(data.palletDetails);
                    console.log(this.stockacceptance3P, 'stockacceptance3P');
                  }
                  
                  for (let i = 0; i < resstockAccep.InboundData.length; i++) {
                    this.number++;
                    this.caselength.push(this.number);
                    // console.log(this.caselength);
                    this.casecount = this.number;
                    // if(this.stockacceptance[i].TableName=="tblPalletMain"){
                    //   this.number1++;
                    //   this.palletlength.push(this.number1);
                    //   this.palletcount=this.number1;
                    //   console.log(this.palletlength);
                    // }else if(this.stockacceptance[i].TableName=="tblPalletDetail"){
                    //   this.number++;
                    //   this.caselength.push(this.number);
                    //   console.log(this.caselength);
                    //   this.casecount=this.number;
                    // }else if(this.stockacceptance[i].TableName=="tblInBoundMain"){
                    //   this.number++;
                    //   this.caselength.push(this.number);
                    //   console.log(this.caselength);
                    //   this.casecount=this.number;
                    // }else if(this.stockacceptance[i].TableName=="tblInBoundDetail"){
                    //   this.number++;
                    //   this.caselength.push(this.number);
                    //   console.log(this.caselength);
                    //   this.casecount=this.number;
                    // }
                  }
                  this.loaderservice.dismiss();
                } else if (resstockAccep.message == 'already accepted') {
                  this.loaderservice.dismiss();
                  alert('already accepted...!');
                  this.searchvalue1 = '';
                } else {
                  this.loaderservice.dismiss();
                  alert('No Information Found');
                  // alert("no data exist with this SapId in OutBound.");
                  this.searchvalue1 = '';
                }
              }
            },
            (err) => {
              this.loaderservice.dismiss();
              alert('Please Try Again.');
            }
          );
      } else {
        this.loaderservice.dismiss();
        alert('you are in offline mode.');
      }
    } else {
      alert('Please Enter SAPId.');
    }
  }
  ionViewWillEnter() {
    this.warehousedetails = JSON.parse(localStorage.getItem('warehouse'));
    //  debugger;
    // console.log(this.warehousedetails, this.warehousedetails.Wid);
    this.sqlservice
      .gettblCodePrefixeswid(this.warehousedetails.Wid)
      .then((warehousedata: any) => {
        // debugger;
        console.log(warehousedata.rows.item(0), 'warehousedata.rows.item(0)');

        this.HeaderPrefix = warehousedata.rows.item(0).HeaderPrefix;
        this.Header = warehousedata.rows.item(0).Header;
        this.header = this.HeaderPrefix + this.Header;
        // console.log(this.Header, this.header);
        // alert(this.header);
        // debugger;
        // console.log(warehousedata.rows.item(0));
      });
  }

  //old code

  // async someFunction(resstockAccep) {
  //   if(this.stockacceptance1.length!=0){
  //     this.loaderservice.present();
  //     console.log(this.stockacceptance3);
  //     const j = resstockAccep.Data.length;
  //     for (let i = 0; i < j; i++) {
  //       let headernew= this.Header;
  //       headernew=headernew+i;
  //       console.log(headernew);
  //       this.header=this.HeaderPrefix+headernew;
  //       console.log(this.header);
  //       await this.btnUpload1(resstockAccep,resstockAccep.Data[i],this.header,i+1,this.stockacceptance3[i].RType);

  //       console.log(i);
  //         if((i+1)==j){
  //           this.loaderservice.dismiss();
  //           //step4 E) we can update the Header in Update Companies with new Header Value in LocalDatabase.
  //           this.sqlservice.updatecompanies(headernew+1,this.warehousedetails.Wid);
  //          //step4 C) loop is completed we can update the Outbound Main IsAccepted=’1’ where sapid is our entered sapid.
  //           this.api.UpdateIsaccepted({
  //             SapId:this.searchvalue1
  //           }).subscribe((res:any)=>{
  //             if(res.message=="Data Updated."){
  //               this.stockacceptance=[];
  //               this.stockacceptance1=[];
  //               this.searchvalue1='';
  //               alert("data submitted!.");
  //             }else{
  //               alert("Error Updating Data In OutBound.")
  //             }

  //           });
  //           //step4 D) we can update the DestinationWHID in OutBoundMain table with login warehouseId.
  //           this.api.updateDestinationWHID({
  //             Header:this.outboundheader,
  //             Destinationwhid:this.warehousedetails.Wid
  //           }).subscribe((res:any)=>{
  //             console.log(res);
  //           })
  //           this.casecount=0;
  //           this.palletcount=0;
  //           this.searchvalue='';
  //           this.ionViewWillEnter();
  //         }
  //     }
  //   }else{
  //     alert("Data Not Found.");
  //   }

  // }

  // async btnUpload1(resstockAccep,resi,header,lengthofarray,rtype){
  //   console.log(header,rtype);
  //   console.log(this.productquantity2,lengthofarray);
  //   console.log(this.productquantity2>=lengthofarray);
  // //   step4 B)if it is Pallet Main we are checking Product Quantity with OutBound Details Length
  // //  debugger;
  //   if(await resi.TableName=="tblPalletMain"){
  //     this.value1=[];

  //     for(let k=0;k<resi.Details.length;k++){
  //       this.value1.push(resi.Details[k].OuterId);

  //       if((k+1)==resi.Details.length){
  //         let data=resi;

  //         this.warehousedetails=JSON.parse(localStorage.getItem("warehouse"));
  //          this.userlogindetails=JSON.parse(localStorage.getItem("warehouseloginDetails"));
  //           var today = new Date();
  //           var date = today.getFullYear()+'-'+(today.getMonth()+1)+'-'+today.getDate();
  //           var time = today.getHours()+':'+today.getMinutes()+':'+today.getSeconds();
  //           console.log(date + ' '+ time);
  //           this.createdon=date + ' '+ time;
  //           if(this.productquantity2>= lengthofarray){
  //             let dataserver={
  //               Header:header,
  //               OuterId:this.value1,
  //               PalletId:data.Main[0].PalletId,
  //               PickDateTime:this.createdon,
  //               UserName:this.userlogindetails.UserName,
  //               WareHouseId:this.warehousedetails.Wid,
  //               RType:rtype,
  //               StoreLocation:this.warehousedetails.StoreLocation
  //             }
  //             this.api.uploadpallet(dataserver).subscribe((resfinal:any)=>{
  //               console.log(resfinal,"resfinal");
  //             },err=>{
  //               console.log(err);
  //             })
  //           }else{

  //             let dataserver={
  //               Header:header,
  //               OuterId:this.value1,
  //               PalletId:data.Main[0].PalletId,
  //               PickDateTime:this.createdon,
  //               UserName:this.userlogindetails.UserName,
  //               WareHouseId:this.warehousedetails.Wid,
  //               RType:"4",
  //               StoreLocation:this.warehousedetails.StoreLocation
  //             }
  //             this.api.uploadpallet(dataserver).subscribe((resfinal:any)=>{
  //               console.log(resfinal,"resfinal");
  //             },err=>{
  //               console.log(err);
  //             })
  //           }
  //         }
  //     }
  //   }
  //   else if(await resi.TableName=="tblPalletDetail"){
  //     this.value1=[];

  //     for(let k=0;k<resi.Details.length;k++){
  //       this.value1.push(resi.Details[k].OuterId);

  //       if((k+1)==resi.Details.length){
  //         let data=resi;
  //         this.warehousedetails=JSON.parse(localStorage.getItem("warehouse"));
  //          this.userlogindetails=JSON.parse(localStorage.getItem("warehouseloginDetails"));
  //           var today = new Date();
  //           var date = today.getFullYear()+'-'+(today.getMonth()+1)+'-'+today.getDate();
  //           var time = today.getHours()+':'+today.getMinutes()+':'+today.getSeconds();
  //           console.log(date + ' '+ time);
  //           this.createdon=date + ' '+ time;
  //           if(this.productquantity2>= lengthofarray){
  //             let dataserver={
  //               Header:header,
  //               OuterId:this.value1,
  //               PalletId:data.Main[0].PalletId,
  //               PickDateTime:this.createdon,
  //               UserName:this.userlogindetails.UserName,
  //               WareHouseId:this.warehousedetails.Wid,
  //               RType:rtype,
  //               StoreLocation:this.warehousedetails.StoreLocation
  //             }
  //             this.api.uploadpallet(dataserver).subscribe((resfinal:any)=>{
  //               console.log(resfinal,"resfinal");
  //             },err=>{
  //               console.log(err);
  //             })
  //           }else{

  //             let dataserver={
  //               Header:header,
  //               OuterId:this.value1,
  //               PalletId:data.Main[0].PalletId,
  //               PickDateTime:this.createdon,
  //               UserName:this.userlogindetails.UserName,
  //               WareHouseId:this.warehousedetails.Wid,
  //               RType:"4",
  //               StoreLocation:this.warehousedetails.StoreLocation
  //             }
  //             this.api.uploadpallet(dataserver).subscribe((resfinal:any)=>{
  //               console.log(resfinal,"resfinal");
  //             },err=>{
  //               console.log(err);
  //             })
  //           }
  //       }
  //     }

  //   }
  //   else if(await resi.TableName=="tblInBoundMain"){
  //     this.value1=[];

  //     for(let k=0;k<resi.Details.length;k++){
  //       this.value1.push(resi.Details[k].InnerId);

  //       if((k+1)==resi.Details.length){
  //         // debugger;

  //         //this.inbounddatasubmission(resstockAccep.Data[i],this.value1);
  //       let data=resi;

  //         console.log(data);
  //         this.warehousedetails=JSON.parse(localStorage.getItem("warehouse"));
  //         this.userlogindetails=JSON.parse(localStorage.getItem("warehouseloginDetails"));
  //           let outerid=data.Main[0].OuterId;
  //           let itemid=data.Main[0].ItemId;
  //           var today = new Date();
  //           var date = today.getFullYear()+'-'+(today.getMonth()+1)+'-'+today.getDate();
  //           var time = today.getHours()+':'+today.getMinutes()+':'+today.getSeconds();
  //           console.log(date + ' '+ time);
  //           this.createdon=date + ' '+ time;
  //           console.log(this.productquantity2>= lengthofarray);
  //           console.log(this.productquantity2, lengthofarray);
  //           if(this.productquantity2>= lengthofarray){
  //             console.log("if")
  //           let dataserver={
  //           Header:header,
  //           Itemid:itemid,
  //           PickDate:this.createdon,
  //           OuterId:outerid,
  //           UserName:this.userlogindetails.UserName,
  //           WareHouseId:this.warehousedetails.Wid,
  //           StoreLocation:this.warehousedetails.StoreLocation,
  //           InnerId:this.value1,
  //           RType:rtype,
  //           }
  //           console.log(dataserver);
  //           // debugger;
  //           this.api.uploadinboundmain(dataserver).subscribe((resfromserver)=>{
  //           console.log(resfromserver,"resfrpomserver");
  //           // debugger;
  //          this.warehousedetails=JSON.parse(localStorage.getItem("warehouse"));

  //         },err=>{
  //           console.log(err);
  //         })
  //           }else{

  //             let dataserver={
  //               Header:header,
  //               Itemid:itemid,
  //               PickDate:this.createdon,
  //               OuterId:outerid,
  //               UserName:this.userlogindetails.UserName,
  //               WareHouseId:this.warehousedetails.Wid,
  //               StoreLocation:this.warehousedetails.StoreLocation,
  //               InnerId:this.value1,
  //               RType:"4",
  //               }
  //               console.log(dataserver);
  //               // debugger;
  //               this.api.uploadinboundmain(dataserver).subscribe((resfromserver)=>{
  //               console.log(resfromserver,"resfrpomserver");
  //               // debugger;
  //                this.warehousedetails=JSON.parse(localStorage.getItem("warehouse"));

  //             },err=>{
  //               console.log(err);
  //             })
  //           }

  //       }
  //     }
  //   }
  //   else if(await resi.TableName=="tblInBoundDetail"){
  //     this.value1=[];

  //     for(let k=0;k<resi.Details.length;k++){
  //       this.value1.push(resi.Details[k].InnerId);
  //       if((k+1)==resi.Details.length){
  //         //this.inbounddatasubmission(resstockAccep.Data[i],this.value1);
  //       let data=resi;
  //         console.log(data);
  //         this.warehousedetails=JSON.parse(localStorage.getItem("warehouse"));
  //         this.userlogindetails=JSON.parse(localStorage.getItem("warehouseloginDetails"));
  //           let outerid=data.Main[0].OuterId;
  //           let itemid=data.Main[0].ItemId;
  //           var today = new Date();
  //           var date = today.getFullYear()+'-'+(today.getMonth()+1)+'-'+today.getDate();
  //           var time = today.getHours()+':'+today.getMinutes()+':'+today.getSeconds();
  //           console.log(date + ' '+ time);
  //           this.createdon=date + ' '+ time;
  //           if(this.productquantity2>=lengthofarray){
  //             let dataserver={
  //             Header:header,
  //             Itemid:itemid,
  //             PickDate:this.createdon,
  //             OuterId:outerid,
  //             UserName:this.userlogindetails.UserName,
  //             WareHouseId:this.warehousedetails.Wid,
  //             StoreLocation:this.warehousedetails.StoreLocation,
  //             InnerId:this.value1,
  //             RType:rtype,
  //             }
  //             console.log(dataserver);
  //             // debugger;
  //             this.api.uploadinboundmain(dataserver).subscribe((resfromserver)=>{
  //             console.log(resfromserver,"resfrpomserver");
  //             // debugger;
  //             this.warehousedetails=JSON.parse(localStorage.getItem("warehouse"));

  //           },err=>{
  //             console.log(err);
  //           })
  //             }else{

  //               let dataserver={
  //                 Header:header,
  //                 Itemid:itemid,
  //                 PickDate:this.createdon,
  //                 OuterId:outerid,
  //                 UserName:this.userlogindetails.UserName,
  //                 WareHouseId:this.warehousedetails.Wid,
  //                 StoreLocation:this.warehousedetails.StoreLocation,
  //                 InnerId:this.value1,
  //                 RType:"4",
  //                 }
  //                 console.log(dataserver);
  //                 // debugger;
  //                 this.api.uploadinboundmain(dataserver).subscribe((resfromserver)=>{
  //                 console.log(resfromserver,"resfrpomserver");
  //                 // debugger;
  //                  this.warehousedetails=JSON.parse(localStorage.getItem("warehouse"));

  //               },err=>{
  //                 console.log(err);
  //               })
  //             }

  //       }
  //     }
  //   }
  // }
  ///////////////////////////////////////////
  
  async someFunction(resstockAccep) {
    this.mainInboundData = [];
    if (this.stockacceptance1.length != 0) {
      this.loaderservice.present();
      // console.log(this.stockacceptance3);
      // const j = resstockAccep.Data.length;
      // const j = resstockAccep.InboundData.length;
      // for (let i = 0; i < j; i++) {
      //   let headernew = this.Header;
      //   headernew = headernew + i;
      //   // console.log(headernew);
      //   this.header = this.HeaderPrefix + headernew;
      //   // console.log(this.header);
      //   // await this.btnUpload1(resstockAccep,resstockAccep.Data[i],this.header,i+1,this.stockacceptance3[i].RType);
      //   // await this.btnUpload1(resstockAccep,this.header,i + 1,this.stockacceptance3[i].RType);
      //   /////////////////////////////////////////////////////

      //   // let lengthofarray = i + 1;
      //   let lengthofarray = i;
      //   let ln = lengthofarray;
      //   if ((await resstockAccep.InboundData.length) != 0) {
      //     this.value1 = [];

      //     let data = resstockAccep.InboundData;

      //     // console.log(data);
      //     this.warehousedetails = JSON.parse(localStorage.getItem('warehouse'));
      //     this.userlogindetails = JSON.parse(
      //       localStorage.getItem('warehouseloginDetails')
      //     );
      //     // console.log(ln, 'ln');
      //     console.log(
      //       data[ln].inboundDetails[0].InnerId,
      //       'data[ln].inboundDetails[0].InnerId'
      //     );
      //     let innerid = data[ln].inboundDetails[0].InnerId;
      //     let outerid = data[ln].OuterId;
      //     let itemid = data[ln].ItemId;
      //     var today = new Date();
      //     var date =
      //       today.getFullYear() +
      //       '-' +
      //       (today.getMonth() + 1) +
      //       '-' +
      //       today.getDate();
      //     var time =
      //       today.getHours() +
      //       ':' +
      //       today.getMinutes() +
      //       ':' +
      //       today.getSeconds();
      //     // console.log(date + ' ' + time);
      //     this.createdon = date + ' ' + time;
      //     // console.log(this.productquantity2 >= lengthofarray);
      //     // console.log(this.productquantity2, lengthofarray);
      //     if (this.productquantity2 >= lengthofarray) {
      //       console.log('if');
      //       let dataserver = {
      //         Header: this.header,
      //         Itemid: itemid,
      //         PickDate: this.createdon,
      //         OuterId: outerid,
      //         UserName: this.userlogindetails.UserName,
      //         WareHouseId: this.warehousedetails.Wid,
      //         StoreLocation: this.warehousedetails.StoreLocation,
      //         InnerId: [{ InnerId: innerid }],
      //         RType: this.stockacceptance3[i].RType
      //           ? this.stockacceptance3[i].RType
      //           : '',
      //       };
      //       // console.log(dataserver);
      //       this.mainInboundData.push(dataserver);
      //       // console.log(this.mainInboundData, 'mainInboundData-if');
      //       // this.api.uploadinboundmain(this.mainInboundData).subscribe(
      //       //   (resfromserver) => {
      //       //     console.log(resfromserver, 'resfrpomserver');
      //       //     // debugger;
      //       //     this.warehousedetails = JSON.parse(
      //       //       localStorage.getItem('warehouse')
      //       //     );
      //       //   },
      //       //   (err) => {
      //       //     console.log(err);
      //       //   }
      //       // );
      //     } else {
      //       let dataserver = {
      //         Header: this.header,
      //         Itemid: itemid,
      //         PickDate: this.createdon,
      //         OuterId: outerid,
      //         UserName: this.userlogindetails.UserName,
      //         WareHouseId: this.warehousedetails.Wid,
      //         StoreLocation: this.warehousedetails.StoreLocation,
      //         // InnerId:this.value1,
      //         InnerId: [{ InnerId: innerid }],

      //         RType: this.stockacceptance3[i].RType
      //           ? this.stockacceptance3[i].RType
      //           : '',
      //       };
      //       // console.log(dataserver);
      //       this.mainInboundData.push(dataserver);
      //       // console.log(this.mainInboundData, 'mainInboundData-else');

      //       // debugger;
      //       // this.api.uploadinboundmain(this.mainInboundData).subscribe(
      //       //   (resfromserver) => {
      //       //     console.log(resfromserver, 'resfrpomserver');
      //       //     // debugger;
      //       //     this.warehousedetails = JSON.parse(
      //       //       localStorage.getItem('warehouse')
      //       //     );
      //       //   },
      //       //   (err) => {
      //       //     console.log(err);
      //       //   }
      //       // );
      //     }

      //     // }
      //     // }
      //   }
      //   //////palletData/////
      //   if ((await resstockAccep.palletData.length) != 0) {
      //     this.value1 = [];

      //     for (let k = 0; k < resstockAccep.palletData.length; k++) {
      //       this.value1.push(resstockAccep.palletData[k].OuterId);

      //       if (k + 1 == resstockAccep.palletData.length) {
      //         let data = resstockAccep.palletData;

      //         this.warehousedetails = JSON.parse(
      //           localStorage.getItem('warehouse')
      //         );
      //         this.userlogindetails = JSON.parse(
      //           localStorage.getItem('warehouseloginDetails')
      //         );
      //         var today = new Date();
      //         var date =
      //           today.getFullYear() +
      //           '-' +
      //           (today.getMonth() + 1) +
      //           '-' +
      //           today.getDate();
      //         var time =
      //           today.getHours() +
      //           ':' +
      //           today.getMinutes() +
      //           ':' +
      //           today.getSeconds();
      //         // console.log(date + ' ' + time);
      //         this.createdon = date + ' ' + time;
      //         if (this.productquantity2 >= lengthofarray) {
      //           let dataserver = {
      //             Header: this.header,
      //             // OuterId: this.value1,
      //             OuterId: [{OuterId: this.value1}],
      //             Itemid: null,
      //             PalletId: data[k].PalletId,
      //             PickDateTime: this.createdon,
      //             UserName: this.userlogindetails.UserName,
      //             WareHouseId: this.warehousedetails.Wid,
      //             RType: this.stockacceptance3[i].RType? this.stockacceptance3[i].RType: '',
      //             StoreLocation: this.warehousedetails.StoreLocation,
      //           };
      //           this.mainPalletData.push(dataserver);
      //           // console.log(this.mainPalletData, 'mainPalletData-if');
      //           // this.api.uploadpallet(this.mainPalletData).subscribe((resfinal: any) => {
      //           //         console.log(resfinal, 'resfinal');
      //           //       },
      //           //       (err) => {
      //           //         console.log(err);
      //           //       }
      //           //     );
      //         } else {
      //           let dataserver = {
      //             Header: this.header,
      //             // OuterId: this.value1,
      //             Itemid: null,
      //             OuterId: [{OuterId: this.value1}],
      //             PalletId: data.Main[0].PalletId,
      //             PickDateTime: this.createdon,
      //             UserName: this.userlogindetails.UserName,
      //             WareHouseId: this.warehousedetails.Wid,
      //             RType: this.stockacceptance3[i].RType? this.stockacceptance3[i].RType: '',
      //             StoreLocation: this.warehousedetails.StoreLocation,
      //           };

      //           this.mainPalletData.push(dataserver);
      //           // console.log(this.mainPalletData, 'mainPalletData-else');
      //           // this.api.uploadpallet(this.mainPalletData).subscribe(
      //           //   (resfinal: any) => {
      //           //     console.log(resfinal, 'resfinal');
      //           //   },
      //           //   (err) => {
      //           //     console.log(err);
      //           //   }
      //           // );
      //         }
      //       }
      //     }
      //   }

      //   /////////////////////////////////////////////////////

      //   // console.log(i);
      //   // if (i + 1 == j) {
      //   //   this.loaderservice.dismiss();
      //   //   //step4 E) we can update the Header in Update Companies with new Header Value in LocalDatabase.
      //   //   this.sqlservice.updatecompanies(
      //   //     headernew + 1,
      //   //     this.warehousedetails.Wid
      //   //   );
      //   //   //step4 C) loop is completed we can update the Outbound Main IsAccepted=’1’ where sapid is our entered sapid.
      //   //   this.api
      //   //     .UpdateIsaccepted({
      //   //       SapId: this.searchvalue1,
      //   //     })
      //   //     .subscribe((res: any) => {
      //   //       if (res.message == 'Data Updated.') {
      //   //         this.stockacceptance = [];
      //   //         this.stockacceptance1 = [];
      //   //         this.searchvalue1 = '';
      //   //         alert('data submitted!.');
      //   //       } else {
      //   //         alert('Error Updating Data In OutBound.');
      //   //       }
      //   //     });
      //   //   //step4 D) we can update the DestinationWHID in OutBoundMain table with login warehouseId.
      //   //   this.api.updateDestinationWHID({Header: this.outboundheader,Destinationwhid: this.warehousedetails.Wid,}).subscribe((res: any) => {
      //   //       console.log(res);
      //   //     });
      //   //   this.casecount = 0;
      //   //   this.palletcount = 0;
      //   //   this.searchvalue = '';
      //   //   this.ionViewWillEnter();
      //   // }
      //   // for (let i = 0; i < j; i++) {
      //   //   let headernew = this.Header;
      //   //   headernew = headernew + i;
      //   if((i+1)==j){
      //     if (resstockAccep.InboundData.length != 0) {
      //       headernew = headernew + 1;
      //       console.log(headernew,'headernew-in')
      //       this.sqlservice.updatecompanies(headernew,this.warehousedetails.Wid);
      //     }
      //     if (resstockAccep.palletData.length != 0) {
      //       headernew = headernew + 1;
      //       console.log(headernew,'headernew-plt')
      //       this.sqlservice.updatecompanies(headernew,this.warehousedetails.Wid);
      //     }

      //   }
        
      // }

      /////////--
      if (resstockAccep.InboundData.length != 0) {
        const y = resstockAccep.InboundData.length;
        console.log(y,"yyyy");
        console.log(resstockAccep.InboundData,"yyyyData");
        for (let i = 0; i < y; i++) {
          let headernew = this.Header;
          headernew = headernew + i;
          // console.log(headernew);
          this.header = this.HeaderPrefix + headernew;

          // let lengthofarray = i + 1;
          let lengthofarray = i;
          let ln = lengthofarray;
          if ((await resstockAccep.InboundData.length) != 0) {
            this.value1 = [];

            let data = resstockAccep.InboundData;

            // console.log(data);
            this.warehousedetails = JSON.parse(localStorage.getItem('warehouse'));
            this.userlogindetails = JSON.parse(
              localStorage.getItem('warehouseloginDetails')
            );
            // console.log(ln, 'ln');
            console.log(data[ln].inboundDetails[0].InnerId,'data[ln].inboundDetails[0].InnerId');
            let innerid = data[ln].inboundDetails[0].InnerId;
            let outerid = data[ln].OuterId;
            let itemid = data[ln].ItemId;
            var today = new Date();
            var date =
              today.getFullYear() +
              '-' +
              (today.getMonth() + 1) +
              '-' +
              today.getDate();
            var time =
              today.getHours() +
              ':' +
              today.getMinutes() +
              ':' +
              today.getSeconds();
            // console.log(date + ' ' + time);
            this.createdon = date + ' ' + time;
            if (this.productquantity2 >= lengthofarray) {
              console.log('if');
              let dataserver = {
                Header: this.header,
                Itemid: itemid,
                PickDate: this.createdon,
                OuterId: outerid,
                UserName: this.userlogindetails.UserName,
                WareHouseId: this.warehousedetails.Wid,
                StoreLocation: this.warehousedetails.StoreLocation,
                InnerId: [{ InnerId: innerid }],
                RType: this.stockacceptance3[i].RType
                  ? this.stockacceptance3[i].RType
                  : '',
              };
              // console.log(dataserver);
              this.mainInboundData.push(dataserver);
            } else {
              let dataserver = {
                Header: this.header,
                Itemid: itemid,
                PickDate: this.createdon,
                OuterId: outerid,
                UserName: this.userlogindetails.UserName,
                WareHouseId: this.warehousedetails.Wid,
                StoreLocation: this.warehousedetails.StoreLocation,
                // InnerId:this.value1,
                InnerId: [{ InnerId: innerid }],

                RType: this.stockacceptance3[i].RType
                  ? this.stockacceptance3[i].RType
                  : '',
              };
              this.mainInboundData.push(dataserver);
            }
          }
          if((i+1)==y){
            if (resstockAccep.InboundData.length != 0) {
              headernew = headernew + 1;
              console.log(headernew,'headernew-in')
              this.sqlservice.updatecompanies(headernew,this.warehousedetails.Wid);
            }

          }
          
        }
          // frrrrrrr-mainInboundData-end
///
        console.log(this.mainInboundData, 'mainInboundData-if');
        this.api.uploadinboundmain(this.mainInboundData).subscribe(
          (resfromserver) => {
            console.log(resfromserver, 'resfrpomserver');
            // debugger;
            this.warehousedetails = JSON.parse(
              localStorage.getItem('warehouse')
            );
            // let ltrow =this.mainInboundData.length - 1
            // let lastHeader = this.mainInboundData[ltrow].Header;
            // console.log(lastHeader,'lastHeader-in')
            // console.log(lastHeader + 1,'lastHeader-in1')

            // this.sqlservice.updatecompanies(lastHeader + 1,this.warehousedetails.Wid);
          },
          (err) => {
            console.log(err);
          }
        );
      }

      if (resstockAccep.palletData.length != 0) {
        ///
        const j = resstockAccep.palletData.length;
        console.log(j,"jjjjj");

        for (let i = 0; i < j; i++) {
          let headernew = this.Header;
          headernew = headernew + i;
          // console.log(headernew);
          this.header = this.HeaderPrefix + headernew;

          // let lengthofarray = i + 1;
          let lengthofarray = i;
          let ln = lengthofarray;
          //////palletData/////
          if ((await resstockAccep.palletData.length) != 0) {

            // for (let k = 0; k < resstockAccep.palletData.length; k++) {
              this.value1 = [];

              // this.value1.push(resstockAccep.palletData[k].palletDetails[0].OuterId);
              for (let a = 0; a < resstockAccep.palletData[ln].palletDetails.length; a++) {
                this.value1.push({OuterId: resstockAccep.palletData[ln].palletDetails[a].OuterId})
              }

              // if (k + 1 == resstockAccep.palletData.length) {
                let data = resstockAccep.palletData;

                this.warehousedetails = JSON.parse(
                  localStorage.getItem('warehouse')
                );
                this.userlogindetails = JSON.parse(
                  localStorage.getItem('warehouseloginDetails')
                );
                var today = new Date();
                var date =
                  today.getFullYear() +
                  '-' +
                  (today.getMonth() + 1) +
                  '-' +
                  today.getDate();
                var time =
                  today.getHours() +
                  ':' +
                  today.getMinutes() +
                  ':' +
                  today.getSeconds();
                // console.log(date + ' ' + time);
                this.createdon = date + ' ' + time;
                if (this.productquantity2 >= lengthofarray) {
                  let dataserver = {
                    Header: this.header,
                    // OuterId: this.value1,
                    OuterId: this.value1,

                    Itemid: this.header,
                    PalletId: data[ln].PalletId,
                    PickDateTime: this.createdon,
                    UserName: this.userlogindetails.UserName,
                    WareHouseId: this.warehousedetails.Wid,
                    RType: this.stockacceptance3P[i].RType? this.stockacceptance3P[i].RType: '',
                    StoreLocation: this.warehousedetails.StoreLocation,
                  };
                  this.mainPalletData.push(dataserver);
                } else {
                  let dataserver = {
                    Header: this.header,
                    // OuterId: this.value1,
                    Itemid: this.header,
                    OuterId: this.value1,
                    PalletId: data.Main[0].PalletId,
                    PickDateTime: this.createdon,
                    UserName: this.userlogindetails.UserName,
                    WareHouseId: this.warehousedetails.Wid,
                    RType: this.stockacceptance3P[i].RType? this.stockacceptance3P[i].RType: '',
                    StoreLocation: this.warehousedetails.StoreLocation,
                  };

                  this.mainPalletData.push(dataserver);
                }
              // }
            // }
          }
          if((i+1)==j){
            if (resstockAccep.palletData.length != 0) {
              headernew = headernew + 1;
              console.log(headernew,'headernew-plt')
              this.sqlservice.updatecompanies(headernew,this.warehousedetails.Wid);
            }

          }
          
        }
      // frrrrr - mainPalletData -end
        console.log(this.mainPalletData, 'mainPalletData-if');
        this.api.uploadpallet(this.mainPalletData).subscribe(
          (resfinal: any) => {
            console.log(resfinal, 'resfinal');
            
            // let ltrow =this.mainPalletData.length - 1
            // let lastHeader = this.mainPalletData[ltrow].Header;

            // console.log(lastHeader,'lastHeader-pl')
            // console.log(lastHeader + 1,'lastHeader-pl1')
            
            // this.sqlservice.updatecompanies(lastHeader + 1,this.warehousedetails.Wid);
          },
          (err) => {
            console.log(err);
          }
        );
      }
      // this.loaderservice.dismiss();

///update sapid

// console.log(i);
          this.loaderservice.dismiss();
          //step4 E) we can update the Header in Update Companies with new Header Value in LocalDatabase.
          //step4 C) loop is completed we can update the Outbound Main IsAccepted=’1’ where sapid is our entered sapid.
            
          this.api
            .UpdateIsaccepted({
              SapId: this.searchvalue1,
            })
            .subscribe((res: any) => {
              if (res.message == 'Data Updated.') {
                this.stockacceptance = [];
                this.stockacceptance1 = [];
                this.stockacceptanceP = [];
                this.searchvalue1 = '';
                alert('data submitted!.');
              } else {
                alert('Error Updating Data In OutBound.');
              }
            });
          //step4 D) we can update the DestinationWHID in OutBoundMain table with login warehouseId.
          // this.api.updateDestinationWHID({Header: this.outboundheader,Destinationwhid: this.warehousedetails.Wid,}).subscribe((res: any) => {
          //     console.log(res);
          //   });
          this.casecount = 0;
          this.palletcount = 0;
          this.searchvalue = '';
          this.ionViewWillEnter();
        // }


      /////////--
    } else {
      this.loaderservice.dismiss();
      alert('Data Not Found.');
    }
  }
  lastInboundHeader: any;
  mainInboundData: any = [];
  mainPalletData: any = [];

  // step 4 alert controller
  async btnsubmit(resstockAccep) {
    if (this.stockacceptance1.length != 0) {
      const alert = await this.alertController.create({
        header: 'Save?',
        buttons: [
          {
            text: 'cancel',
          },
          {
            text: 'ok',
            handler: () => {
              // If You click on Save, calling function
              this.someFunction(resstockAccep);
            },
          },
        ],
      });
      await alert.present();
    } else {
      alert('Data Not Found.');
    }
  }
}
