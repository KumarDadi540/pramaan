(self["webpackChunkhht"] = self["webpackChunkhht"] || []).push([["src_app_masters_stock-acceptance_stock-acceptance_module_ts"],{

/***/ 9331:
/*!*****************************************************************************!*\
  !*** ./src/app/masters/stock-acceptance/stock-acceptance-routing.module.ts ***!
  \*****************************************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "StockAcceptancePageRoutingModule": () => (/* binding */ StockAcceptancePageRoutingModule)
/* harmony export */ });
/* harmony import */ var tslib__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! tslib */ 64762);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @angular/core */ 37716);
/* harmony import */ var _angular_router__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @angular/router */ 39895);
/* harmony import */ var _stock_acceptance_page__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./stock-acceptance.page */ 67592);




const routes = [
    {
        path: '',
        component: _stock_acceptance_page__WEBPACK_IMPORTED_MODULE_0__.StockAcceptancePage
    }
];
let StockAcceptancePageRoutingModule = class StockAcceptancePageRoutingModule {
};
StockAcceptancePageRoutingModule = (0,tslib__WEBPACK_IMPORTED_MODULE_1__.__decorate)([
    (0,_angular_core__WEBPACK_IMPORTED_MODULE_2__.NgModule)({
        imports: [_angular_router__WEBPACK_IMPORTED_MODULE_3__.RouterModule.forChild(routes)],
        exports: [_angular_router__WEBPACK_IMPORTED_MODULE_3__.RouterModule],
    })
], StockAcceptancePageRoutingModule);



/***/ }),

/***/ 90730:
/*!*********************************************************************!*\
  !*** ./src/app/masters/stock-acceptance/stock-acceptance.module.ts ***!
  \*********************************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "StockAcceptancePageModule": () => (/* binding */ StockAcceptancePageModule)
/* harmony export */ });
/* harmony import */ var tslib__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! tslib */ 64762);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @angular/core */ 37716);
/* harmony import */ var _angular_common__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! @angular/common */ 38583);
/* harmony import */ var _angular_forms__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! @angular/forms */ 3679);
/* harmony import */ var _ionic_angular__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! @ionic/angular */ 80476);
/* harmony import */ var _stock_acceptance_routing_module__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./stock-acceptance-routing.module */ 9331);
/* harmony import */ var _stock_acceptance_page__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./stock-acceptance.page */ 67592);







let StockAcceptancePageModule = class StockAcceptancePageModule {
};
StockAcceptancePageModule = (0,tslib__WEBPACK_IMPORTED_MODULE_2__.__decorate)([
    (0,_angular_core__WEBPACK_IMPORTED_MODULE_3__.NgModule)({
        imports: [
            _angular_common__WEBPACK_IMPORTED_MODULE_4__.CommonModule,
            _angular_forms__WEBPACK_IMPORTED_MODULE_5__.FormsModule,
            _ionic_angular__WEBPACK_IMPORTED_MODULE_6__.IonicModule,
            _stock_acceptance_routing_module__WEBPACK_IMPORTED_MODULE_0__.StockAcceptancePageRoutingModule
        ],
        declarations: [_stock_acceptance_page__WEBPACK_IMPORTED_MODULE_1__.StockAcceptancePage]
    })
], StockAcceptancePageModule);



/***/ }),

/***/ 67592:
/*!*******************************************************************!*\
  !*** ./src/app/masters/stock-acceptance/stock-acceptance.page.ts ***!
  \*******************************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "StockAcceptancePage": () => (/* binding */ StockAcceptancePage)
/* harmony export */ });
/* harmony import */ var tslib__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! tslib */ 64762);
/* harmony import */ var _raw_loader_stock_acceptance_page_html__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! !raw-loader!./stock-acceptance.page.html */ 8303);
/* harmony import */ var _stock_acceptance_page_scss__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./stock-acceptance.page.scss */ 2498);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_9__ = __webpack_require__(/*! @angular/core */ 37716);
/* harmony import */ var _angular_router__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! @angular/router */ 39895);
/* harmony import */ var _ionic_native_network_ngx__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @ionic-native/network/ngx */ 75592);
/* harmony import */ var _services_sql_service__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ../../services/sql.service */ 24210);
/* harmony import */ var _services_hht_database_service__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ../../services/hht-database.service */ 95601);
/* harmony import */ var src_app_services_loadercontroller_service__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! src/app/services/loadercontroller.service */ 27359);
/* harmony import */ var _ionic_angular__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! @ionic/angular */ 80476);










let StockAcceptancePage = class StockAcceptancePage {
    constructor(router, network, api, loaderservice, alertController, sqlservice) {
        this.router = router;
        this.network = network;
        this.api = api;
        this.loaderservice = loaderservice;
        this.alertController = alertController;
        this.sqlservice = sqlservice;
        this.searchvalue1 = '';
        this.searchvalue = '';
        this.checkdetails = [];
        this.stockacceptance1 = [];
        this.value1 = [];
        this.wait = true;
        this.caselength = [];
        this.number = 0;
        this.palletlength = [];
        this.number1 = 0;
        this.palletcount = 0;
        this.casecount = 0;
        this.selectdatapush = [];
        this.rtypedata = [];
        this.stockacceptance2 = [];
        this.stockacceptance3 = [];
        this.stockacceptance3P = [];
        this.mainInboundData = [];
        this.mainPalletData = [];
    }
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
        }
        else if (ev.detail.value == 'Lost') {
            this.stockacceptance3[i].RType = 2;
            // this.stockacceptance3[i].inboundDetails[0].RType=2;
            // console.log(this.stockacceptance3[i]);
        }
        else if (ev.detail.value == 'Damage') {
            this.stockacceptance3[i].RType = 1;
            // this.stockacceptance3[i].inboundDetails[0].RType=1;
            // console.log(this.stockacceptance3[i]);
        }
        else {
            this.stockacceptance3[i].RType = '';
            // this.stockacceptance3[i].inboundDetails[0].RType='';
            // console.log(this.stockacceptance3[i]);
        }
        if (this.stockacceptanceP.length > 0) {
            if (ev.detail.value == 'Excess') {
                this.stockacceptance3P[i].RType = 4;
            }
            else if (ev.detail.value == 'Lost') {
                this.stockacceptance3P[i].RType = 2;
            }
            else if (ev.detail.value == 'Damage') {
                this.stockacceptance3P[i].RType = 1;
            }
            else {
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
                    .subscribe((resstockAccep) => {
                    console.log(resstockAccep, 'bhavani');
                    if (resstockAccep == null || resstockAccep.status == 'fail' || resstockAccep.message == 'no data exist with this SapId in OutBound') {
                        this.loaderservice.dismiss();
                        alert('No Information Found.');
                        this.searchvalue1 = '';
                    }
                    else {
                        // if(resstockAccep.Data){
                        // if (resstockAccep.InboundData) {
                        if (resstockAccep) {
                            this.stockacceptance1 = resstockAccep;
                            console.log(resstockAccep, 'resstockAccepT                            ');
                            // this.stockacceptance=resstockAccep.Data;
                            //due to pallet getting data from inbound.
                            this.number = 0;
                            this.number1 = 0;
                            this.stockacceptance = resstockAccep.OutboundDetails;
                            // this.stockacceptance = resstockAccep.InboundData;
                            this.stockacceptanceP = resstockAccep.palletData;
                            if (this.stockacceptanceP.length > 0) {
                                // for (let i = 0; i < this.stockacceptanceP.length; i++) {
                                //   this.stockacceptance.push(this.stockacceptanceP[i]);
                                // }
                                console.log(this.stockacceptance, 'case+pallet');
                                for (let i = 0; i < resstockAccep.palletData.length; i++) {
                                    this.number1++;
                                    this.palletlength.push(this.number1);
                                    this.palletcount = this.number1;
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
                        }
                        else if (resstockAccep.message == 'already accepted') {
                            this.loaderservice.dismiss();
                            alert('already accepted...!');
                            this.searchvalue1 = '';
                        }
                        else {
                            this.loaderservice.dismiss();
                            alert('No Information Found');
                            // alert("no data exist with this SapId in OutBound.");
                            this.searchvalue1 = '';
                        }
                    }
                }, (err) => {
                    this.loaderservice.dismiss();
                    alert('Please Try Again.');
                });
            }
            else {
                this.loaderservice.dismiss();
                alert('you are in offline mode.');
            }
        }
        else {
            alert('Please Enter SAPId.');
        }
    }
    ionViewWillEnter() {
        this.warehousedetails = JSON.parse(localStorage.getItem('warehouse'));
        //  debugger;
        // console.log(this.warehousedetails, this.warehousedetails.Wid);
        this.sqlservice
            .gettblCodePrefixeswid(this.warehousedetails.Wid)
            .then((warehousedata) => {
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
    someFunction(resstockAccep) {
        return (0,tslib__WEBPACK_IMPORTED_MODULE_6__.__awaiter)(this, void 0, void 0, function* () {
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
                    console.log(y, "yyyy");
                    console.log(resstockAccep.InboundData, "yyyyData");
                    for (let i = 0; i < y; i++) {
                        let headernew = this.Header;
                        headernew = headernew + i;
                        // console.log(headernew);
                        this.header = this.HeaderPrefix + headernew;
                        // let lengthofarray = i + 1;
                        let lengthofarray = i;
                        let ln = lengthofarray;
                        if ((yield resstockAccep.InboundData.length) != 0) {
                            this.value1 = [];
                            let data = resstockAccep.InboundData;
                            // console.log(data);
                            this.warehousedetails = JSON.parse(localStorage.getItem('warehouse'));
                            this.userlogindetails = JSON.parse(localStorage.getItem('warehouseloginDetails'));
                            // console.log(ln, 'ln');
                            console.log(data[ln].inboundDetails[0].InnerId, 'data[ln].inboundDetails[0].InnerId');
                            let innerid = data[ln].inboundDetails[0].InnerId;
                            let outerid = data[ln].OuterId;
                            let itemid = data[ln].ItemId;
                            var today = new Date();
                            var date = today.getFullYear() +
                                '-' +
                                (today.getMonth() + 1) +
                                '-' +
                                today.getDate();
                            var time = today.getHours() +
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
                            }
                            else {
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
                        if ((i + 1) == y) {
                            if (resstockAccep.InboundData.length != 0) {
                                headernew = headernew + 1;
                                console.log(headernew, 'headernew-in');
                                this.sqlservice.updatecompanies(headernew, this.warehousedetails.Wid);
                            }
                        }
                    }
                    // frrrrrrr-mainInboundData-end
                    ///
                    console.log(this.mainInboundData, 'mainInboundData-if');
                    this.api.uploadinboundmain(this.mainInboundData).subscribe((resfromserver) => {
                        console.log(resfromserver, 'resfrpomserver');
                        // debugger;
                        this.warehousedetails = JSON.parse(localStorage.getItem('warehouse'));
                        // let ltrow =this.mainInboundData.length - 1
                        // let lastHeader = this.mainInboundData[ltrow].Header;
                        // console.log(lastHeader,'lastHeader-in')
                        // console.log(lastHeader + 1,'lastHeader-in1')
                        // this.sqlservice.updatecompanies(lastHeader + 1,this.warehousedetails.Wid);
                    }, (err) => {
                        console.log(err);
                    });
                }
                if (resstockAccep.palletData.length != 0) {
                    ///
                    const j = resstockAccep.palletData.length;
                    console.log(j, "jjjjj");
                    for (let i = 0; i < j; i++) {
                        let headernew = this.Header;
                        headernew = headernew + i;
                        // console.log(headernew);
                        this.header = this.HeaderPrefix + headernew;
                        // let lengthofarray = i + 1;
                        let lengthofarray = i;
                        let ln = lengthofarray;
                        //////palletData/////
                        if ((yield resstockAccep.palletData.length) != 0) {
                            // for (let k = 0; k < resstockAccep.palletData.length; k++) {
                            this.value1 = [];
                            // this.value1.push(resstockAccep.palletData[k].palletDetails[0].OuterId);
                            for (let a = 0; a < resstockAccep.palletData[ln].palletDetails.length; a++) {
                                this.value1.push({ OuterId: resstockAccep.palletData[ln].palletDetails[a].OuterId });
                            }
                            // if (k + 1 == resstockAccep.palletData.length) {
                            let data = resstockAccep.palletData;
                            this.warehousedetails = JSON.parse(localStorage.getItem('warehouse'));
                            this.userlogindetails = JSON.parse(localStorage.getItem('warehouseloginDetails'));
                            var today = new Date();
                            var date = today.getFullYear() +
                                '-' +
                                (today.getMonth() + 1) +
                                '-' +
                                today.getDate();
                            var time = today.getHours() +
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
                                    RType: this.stockacceptance3P[i].RType ? this.stockacceptance3P[i].RType : '',
                                    StoreLocation: this.warehousedetails.StoreLocation,
                                };
                                this.mainPalletData.push(dataserver);
                            }
                            else {
                                let dataserver = {
                                    Header: this.header,
                                    // OuterId: this.value1,
                                    Itemid: this.header,
                                    OuterId: this.value1,
                                    PalletId: data.Main[0].PalletId,
                                    PickDateTime: this.createdon,
                                    UserName: this.userlogindetails.UserName,
                                    WareHouseId: this.warehousedetails.Wid,
                                    RType: this.stockacceptance3P[i].RType ? this.stockacceptance3P[i].RType : '',
                                    StoreLocation: this.warehousedetails.StoreLocation,
                                };
                                this.mainPalletData.push(dataserver);
                            }
                            // }
                            // }
                        }
                        if ((i + 1) == j) {
                            if (resstockAccep.palletData.length != 0) {
                                headernew = headernew + 1;
                                console.log(headernew, 'headernew-plt');
                                this.sqlservice.updatecompanies(headernew, this.warehousedetails.Wid);
                            }
                        }
                    }
                    // frrrrr - mainPalletData -end
                    console.log(this.mainPalletData, 'mainPalletData-if');
                    this.api.uploadpallet(this.mainPalletData).subscribe((resfinal) => {
                        console.log(resfinal, 'resfinal');
                        // let ltrow =this.mainPalletData.length - 1
                        // let lastHeader = this.mainPalletData[ltrow].Header;
                        // console.log(lastHeader,'lastHeader-pl')
                        // console.log(lastHeader + 1,'lastHeader-pl1')
                        // this.sqlservice.updatecompanies(lastHeader + 1,this.warehousedetails.Wid);
                    }, (err) => {
                        console.log(err);
                    });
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
                    .subscribe((res) => {
                    if (res.message == 'Data Updated.') {
                        this.stockacceptance = [];
                        this.stockacceptance1 = [];
                        this.stockacceptanceP = [];
                        this.searchvalue1 = '';
                        alert('data submitted!.');
                    }
                    else {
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
            }
            else {
                this.loaderservice.dismiss();
                alert('Data Not Found.');
            }
        });
    }
    // step 4 alert controller
    btnsubmit(resstockAccep) {
        return (0,tslib__WEBPACK_IMPORTED_MODULE_6__.__awaiter)(this, void 0, void 0, function* () {
            if (this.stockacceptance1.length != 0) {
                const alert = yield this.alertController.create({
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
                yield alert.present();
            }
            else {
                alert('Data Not Found.');
            }
        });
    }
};
StockAcceptancePage.ctorParameters = () => [
    { type: _angular_router__WEBPACK_IMPORTED_MODULE_7__.Router },
    { type: _ionic_native_network_ngx__WEBPACK_IMPORTED_MODULE_2__.Network },
    { type: _services_hht_database_service__WEBPACK_IMPORTED_MODULE_4__.HhtDatabaseService },
    { type: src_app_services_loadercontroller_service__WEBPACK_IMPORTED_MODULE_5__.LoadercontrollerService },
    { type: _ionic_angular__WEBPACK_IMPORTED_MODULE_8__.AlertController },
    { type: _services_sql_service__WEBPACK_IMPORTED_MODULE_3__.SqlService }
];
StockAcceptancePage.propDecorators = {
    txt1Input: [{ type: _angular_core__WEBPACK_IMPORTED_MODULE_9__.ViewChild, args: ['txt1',] }]
};
StockAcceptancePage = (0,tslib__WEBPACK_IMPORTED_MODULE_6__.__decorate)([
    (0,_angular_core__WEBPACK_IMPORTED_MODULE_9__.Component)({
        selector: 'app-stock-acceptance',
        template: _raw_loader_stock_acceptance_page_html__WEBPACK_IMPORTED_MODULE_0__.default,
        styles: [_stock_acceptance_page_scss__WEBPACK_IMPORTED_MODULE_1__.default]
    })
], StockAcceptancePage);



/***/ }),

/***/ 27359:
/*!******************************************************!*\
  !*** ./src/app/services/loadercontroller.service.ts ***!
  \******************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "LoadercontrollerService": () => (/* binding */ LoadercontrollerService)
/* harmony export */ });
/* harmony import */ var tslib__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! tslib */ 64762);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @angular/core */ 37716);
/* harmony import */ var _ionic_angular__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @ionic/angular */ 80476);



let LoadercontrollerService = class LoadercontrollerService {
    constructor(loadingController) {
        this.loadingController = loadingController;
    }
    present() {
        return (0,tslib__WEBPACK_IMPORTED_MODULE_0__.__awaiter)(this, void 0, void 0, function* () {
            this.isLoading = true;
            return yield this.loadingController.create({
                message: "please wait.",
                cssClass: 'SasiLoader'
            }).then(a => {
                a.present().then(() => {
                    console.log('presented');
                    if (!this.isLoading) {
                        a.dismiss().then(() => console.log('abort presenting'));
                    }
                });
            });
        });
    }
    dismiss() {
        return (0,tslib__WEBPACK_IMPORTED_MODULE_0__.__awaiter)(this, void 0, void 0, function* () {
            this.isLoading = false;
            return yield this.loadingController.dismiss().then(() => console.log('dismissed'));
        });
    }
};
LoadercontrollerService.ctorParameters = () => [
    { type: _ionic_angular__WEBPACK_IMPORTED_MODULE_1__.LoadingController }
];
LoadercontrollerService = (0,tslib__WEBPACK_IMPORTED_MODULE_0__.__decorate)([
    (0,_angular_core__WEBPACK_IMPORTED_MODULE_2__.Injectable)({
        providedIn: 'root'
    })
], LoadercontrollerService);



/***/ }),

/***/ 2498:
/*!*********************************************************************!*\
  !*** ./src/app/masters/stock-acceptance/stock-acceptance.page.scss ***!
  \*********************************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (__WEBPACK_DEFAULT_EXPORT__)
/* harmony export */ });
/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = (".ionbtn1 {\n  float: right;\n}\n\n.bgcolor {\n  background: white;\n}\n\n.replacementsBtn {\n  background: green;\n}\n\n.markDamage {\n  padding: 7px 10px;\n}\n\n.countBg {\n  background: blue;\n  padding: 9px;\n  min-width: 35px;\n  text-align: center;\n  margin: 0px;\n  color: white;\n  font-weight: bold;\n}\n\n.borderrightnew {\n  border-right: 1px solid #000;\n}\n/*# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbInN0b2NrLWFjY2VwdGFuY2UucGFnZS5zY3NzIl0sIm5hbWVzIjpbXSwibWFwcGluZ3MiOiJBQUdBO0VBQ0ksWUFBQTtBQUZKOztBQUlBO0VBQ0ksaUJBQUE7QUFESjs7QUFNQTtFQUNHLGlCQUFBO0FBSEg7O0FBS0E7RUFFRyxpQkFBQTtBQUhIOztBQUtBO0VBQ0ksZ0JBQUE7RUFDQSxZQUFBO0VBQ0EsZUFBQTtFQUNBLGtCQUFBO0VBQ0EsV0FBQTtFQUNBLFlBQUE7RUFDQSxpQkFBQTtBQUZKOztBQUlBO0VBQ0ksNEJBQUE7QUFESiIsImZpbGUiOiJzdG9jay1hY2NlcHRhbmNlLnBhZ2Uuc2NzcyIsInNvdXJjZXNDb250ZW50IjpbIi5jb250ZW50Ymd7XG4gICAgLy8gLS1iYWNrZ3JvdW5kOmFudGlxdWV3aGl0ZVxufVxuLmlvbmJ0bjF7XG4gICAgZmxvYXQ6IHJpZ2h0O1xufVxuLmJnY29sb3J7XG4gICAgYmFja2dyb3VuZDogd2hpdGU7XG59XG4uZm9vdGVyYmd7XG4gICAgLy8gYmFja2dyb3VuZDogYW50aXF1ZXdoaXRlO1xufSAgIFxuLnJlcGxhY2VtZW50c0J0bntcbiAgIGJhY2tncm91bmQgOiBncmVlblxufVxuLm1hcmtEYW1hZ2V7XG4vLyAgICBiYWNrZ3JvdW5kIDpyZWQ7XG4gICBwYWRkaW5nOiA3cHggMTBweDtcbn1cbi5jb3VudEJne1xuICAgIGJhY2tncm91bmQ6IGJsdWU7XG4gICAgcGFkZGluZzogOXB4O1xuICAgIG1pbi13aWR0aDogMzVweDtcbiAgICB0ZXh0LWFsaWduOiBjZW50ZXI7XG4gICAgbWFyZ2luOiAwcHg7XG4gICAgY29sb3I6IHdoaXRlO1xuICAgIGZvbnQtd2VpZ2h0OiBib2xkO1xufVxuLmJvcmRlcnJpZ2h0bmV3e1xuICAgIGJvcmRlci1yaWdodDogMXB4IHNvbGlkICMwMDA7XG59Il19 */");

/***/ }),

/***/ 8303:
/*!***********************************************************************************************************!*\
  !*** ./node_modules/raw-loader/dist/cjs.js!./src/app/masters/stock-acceptance/stock-acceptance.page.html ***!
  \***********************************************************************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (__WEBPACK_DEFAULT_EXPORT__)
/* harmony export */ });
/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = ("<ion-header>\n  <ion-toolbar class=\"toolbarbg\">\n    <ion-title>Stock Acceptance</ion-title>\n  </ion-toolbar>\n  <ion-row>\n    <ion-col size=\"12\" style=\"padding: 10px 0px;\">\n      <ion-input [(ngModel)]=\"this.searchvalue\" placeholder=\"Enter SAPID\" (keyup.enter)=\"checkacceptence()\"\n        class=\"ionselectborder bgcolor\" type=\"text\" autofocus=\"true\" #txt1>\n      </ion-input>\n    </ion-col>\n  </ion-row>\n</ion-header>\n\n\n<ion-content class=\"contentbg\">\n\n  <div style=\"border:solid 1px\">\n    <div class=\"ionrowborder width100\">\n      <ion-row>\n        <!-- <ion-col size=\"2\" class=\"borderrightnew\">S.No</ion-col> -->\n        <ion-col size=\"3\" class=\"borderrightnew\">OuterId</ion-col>\n        <ion-col size=\"4\" class=\"borderrightnew\">OuterIdType</ion-col>\n        <ion-col size=\"3\">Select</ion-col>\n      </ion-row>\n    </div>\n    <div class=\"width100\">\n      <ion-row class=\"ionrowborder1\" *ngFor=\"let data of this.stockacceptance;let i=index;\">\n        <ion-col size=\"2\" class=\"ioncolborderleft borderrightnew\">{{i+1}}</ion-col>\n        <!-- <ion-col size=\"3\"   class=\"borderrightnew\" *ngIf=\"data.Main[0].OuterId\">{{data.Main[0].OuterId}}</ion-col>\n      <ion-col size=\"3\"  class=\"borderrightnew\" *ngIf=\"data.Main[0].InnerId\">{{data.Main[0].InnerId}}</ion-col>\n      <ion-col size=\"3\" class=\"borderrightnew\" *ngIf=\"data.Main[0].PalletId\">{{data.Main[0].PalletId}}</ion-col> -->\n        <ion-col size=\"3\" class=\"borderrightnew\">{{data.OuterId}}</ion-col>\n        <!-- <ion-col size=\"3\" class=\"borderrightnew\" *ngIf=\"data.PalletId\">{{data.PalletId}}</ion-col> -->\n\n        <!-- <ion-col size=\"4\" class=\"borderrightnew\" *ngIf=\"data.TableName=='tblInBoundMain'\">case</ion-col>\n      <ion-col size=\"4\" class=\"borderrightnew\" *ngIf=\"data.TableName=='tblInBoundDetail'\">case</ion-col>\n      <ion-col size=\"4\" class=\"borderrightnew\" *ngIf=\"data.TableName=='tblPalletMain'\">pallet</ion-col>\n      <ion-col size=\"4\" class=\"borderrightnew\" *ngIf=\"data.TableName=='tblPalletDetail'\">case</ion-col> -->\n        <ion-col size=\"4\" class=\"borderrightnew\"  *ngIf=\"data.OuterIdType != 0\">case</ion-col>\n        <ion-col size=\"4\" class=\"borderrightnew\"  *ngIf=\"data.OuterIdType == 0\">pallet</ion-col>\n\n        <ion-col size=\"3\">\n          <ion-select placeholder=\"select\" (ionChange)=\"selectdataofoption($event,i,data)\">\n\n            <ion-select-option value=\"Excess\">Excess</ion-select-option>\n            <ion-select-option value=\"Lost\">Lost</ion-select-option>\n            <ion-select-option value=\"Damage\">Damage</ion-select-option>\n            <ion-select-option value=\"None\">None</ion-select-option>\n\n          </ion-select>\n        </ion-col>\n      </ion-row>\n      \n      <!-- <ion-row class=\"ionrowborder1\" *ngFor=\"let data of this.stockacceptanceP;let i=index;\">\n        <ion-col size=\"3\" class=\"borderrightnew\" *ngIf=\"data.PalletId\">{{data.PalletId}}</ion-col>\n        <ion-col size=\"4\" class=\"borderrightnew\"  *ngIf=\"data.PalletId\">pallet</ion-col>\n\n        <ion-col size=\"3\">\n          <ion-select placeholder=\"select\" (ionChange)=\"selectdataofoption($event,i,data)\">\n            <ion-select-option value=\"Excess\">Excess</ion-select-option>\n            <ion-select-option value=\"Lost\">Lost</ion-select-option>\n            <ion-select-option value=\"Damage\">Damage</ion-select-option>\n            <ion-select-option value=\"None\">None</ion-select-option>\n          </ion-select>\n        </ion-col>\n      </ion-row> -->\n\n    </div>\n  </div>\n\n</ion-content>\n<ion-footer class=\"footerbg\">\n  <ion-row>\n    <ion-col class=\"boundTitles\"><p>Pallets: {{this.palletcount}}</p></ion-col>\n    <!-- <ion-col class=\"boundCount\"><p class=\"countBg\">{{this.palletcount}}</p></ion-col> -->\n    <ion-col class=\"boundTitles\">\n      <p class=\"textright\">Cases: {{this.casecount}}</p>\n    </ion-col>\n    <!-- <ion-col class=\"boundCount\"><p class=\"countBg\">{{this.casecount}}</p></ion-col> -->\n\n  </ion-row>\n  <div class=\"btn-group\" style=\"padding-right: 7px;\">\n    <ion-button class=\"iongreenbutton\" (click)=\"btnsubmit(this.stockacceptance1)\">\n      <ion-icon name=\"checkmark-outline\"></ion-icon>\n\n    </ion-button>\n    <ion-button (click)=\"btnExit()\" class=\"ionredbutton\" style=\"float: right;\">\n      <ion-icon name=\"close-outline\"></ion-icon>\n\n    </ion-button>\n  </div>\n</ion-footer>");

/***/ })

}]);
//# sourceMappingURL=src_app_masters_stock-acceptance_stock-acceptance_module_ts.js.map