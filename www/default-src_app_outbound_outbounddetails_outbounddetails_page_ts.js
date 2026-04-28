(self["webpackChunkhht"] = self["webpackChunkhht"] || []).push([["default-src_app_outbound_outbounddetails_outbounddetails_page_ts"],{

/***/ 6026:
/*!******************************************************************!*\
  !*** ./src/app/outbound/outbounddetails/outbounddetails.page.ts ***!
  \******************************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "OutbounddetailsPage": () => (/* binding */ OutbounddetailsPage)
/* harmony export */ });
/* harmony import */ var tslib__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! tslib */ 64762);
/* harmony import */ var _raw_loader_outbounddetails_page_html__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! !raw-loader!./outbounddetails.page.html */ 54048);
/* harmony import */ var _outbounddetails_page_scss__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./outbounddetails.page.scss */ 68773);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_9__ = __webpack_require__(/*! @angular/core */ 37716);
/* harmony import */ var _angular_forms__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! @angular/forms */ 3679);
/* harmony import */ var _ionic_angular__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! @ionic/angular */ 80476);
/* harmony import */ var _services_sql_service__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ../../services/sql.service */ 24210);
/* harmony import */ var _ionic_native_network_ngx__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @ionic-native/network/ngx */ 75592);
/* harmony import */ var _services_hht_database_service__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ../../services/hht-database.service */ 95601);
/* harmony import */ var src_app_services_events_service__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! src/app/services/events.service */ 80106);










let OutbounddetailsPage = class OutbounddetailsPage {
    constructor(formBuilder, sqlservice, network, api, alertController, Event, modal) {
        this.formBuilder = formBuilder;
        this.sqlservice = sqlservice;
        this.network = network;
        this.api = api;
        this.alertController = alertController;
        this.Event = Event;
        this.modal = modal;
        this.checkdetails = [];
        this.value = [];
        this.hideinput = true;
        this.headerpush = [];
        this.newheader = [];
        this.headerdatapush = [];
        this.headerdatapusho = [];
        this.palletiddata = '';
        this.palletbreakouterids = [];
        this.localData = [];
        this.outboundform = this.formBuilder.group({
            OuterId: ['', _angular_forms__WEBPACK_IMPORTED_MODULE_6__.Validators.required]
        });
    }
    ngOnInit() {
    }
    submit() {
        this.submitted = true;
        if (this.outboundform.valid) {
            if (this.network.type != "none" && this.NetworkMode == "online") {
                let OuterId = this.outboundform.value.OuterId;
                this.sqlservice.getOutBoundDetail(OuterId, this.warehousedetails.Wid).then((OutBoundres) => {
                    if (OutBoundres.rows.length == "0") {
                        //check Rtype=4 in inbound 
                        this.sqlservice.gettblInBoundMainandRtpe(OuterId, this.warehousedetails.Wid).then((InboundRtype) => {
                            if (InboundRtype.rows.length == "0") {
                                // check rtype=4 in pallet
                                this.sqlservice.gettblPalletMainandRtpe(OuterId, this.warehousedetails.Wid).then((Rtypefour) => {
                                    if (Rtypefour.rows.length == "0") {
                                        // Check that the scanned id is in breakage pallet in document 3 point
                                        this.sqlservice.getdatafromtablpalletanddetails(OuterId, this.warehousedetails.Wid).then((resbreakage1) => {
                                            //debugger;
                                            if (resbreakage1.rows.length == "0") {
                                                //debugger;
                                                //Check that the scanned id should not be in outer id in in bound brakages in documentation 4 point
                                                this.sqlservice.getdatafromtablinboundandinbounddetails(OuterId, this.warehousedetails.Wid).then((resinboundmain) => {
                                                    //debugger;
                                                    if (resinboundmain.rows.length == "0") {
                                                        //pallet rtype=2 or 4 checking api
                                                        this.api.checkbreakagepalletinOutbound({
                                                            tbInnerId: OuterId,
                                                            WareHouseId: this.warehousedetails.Wid
                                                        }).subscribe((res) => {
                                                            if (res.message == "No Records Found") {
                                                                //inbound rtype=2 or 4 checking api
                                                                this.api.checkbreakageinboundinOutbound({
                                                                    tbInnerId: OuterId,
                                                                    WareHouseId: this.warehousedetails.Wid
                                                                }).subscribe((res1) => {
                                                                    //// // console.log(res1);
                                                                    if (res1.message == "No Records Found.") {
                                                                        // checking sapid and id
                                                                        this.api.sapidcheckinginalltables({
                                                                            Id: OuterId,
                                                                            SapId: this.SapId
                                                                        }).subscribe((ressapid) => {
                                                                            //// // console.log(ressapid,"fromsapiddata");
                                                                            if (ressapid.message == "Data Exist") {
                                                                                let data = {
                                                                                    OuterId: OuterId,
                                                                                    WareHouseId: this.warehousedetails.Wid
                                                                                };
                                                                                // alert(OuterId);
                                                                                // alert(this.warehousedetails.Wid);
                                                                                //// // console.log(data,"data");
                                                                                this.api.newapiforoutbound({
                                                                                    OuterId: OuterId,
                                                                                    WareHouseId: this.warehousedetails.Wid
                                                                                }).subscribe((resnew) => {
                                                                                    // console.log(resnew,"resnew");
                                                                                    if (resnew == null) {
                                                                                        alert("No Information Found About OuterId.");
                                                                                        this.outboundform.controls['OuterId'].reset();
                                                                                    }
                                                                                    else {
                                                                                        if (resnew.status == "success") {
                                                                                            if (resnew.message == "can't break single child") {
                                                                                                alert("Can Not Break Single Child.");
                                                                                                this.outboundform.controls['OuterId'].reset();
                                                                                            }
                                                                                            else if (resnew.message == "Data Exist") {
                                                                                                alert("OuterId Already Exists in Outbound.Please Enter Different OuterId.");
                                                                                                this.outboundform.controls['OuterId'].reset();
                                                                                            }
                                                                                            else if (resnew.message == "This ID is waiting for Pending EXCESS Setoff.") {
                                                                                                alert("This ID is waiting for Pending EXCESS Setoff.");
                                                                                                this.outboundform.controls['OuterId'].reset();
                                                                                            }
                                                                                            else {
                                                                                                // if(resnew.tablename=="tblPalletDetails"){
                                                                                                //  this.onlinebreakchildcount(resnew,ressapid);
                                                                                                // }else if(resnew.tablename=="tblPalletMain"){
                                                                                                //     this.onlinenextlevelbreakchildcount(resnew,ressapid);
                                                                                                // }else if(resnew.tablename=="tblInBoundMain"){
                                                                                                //     this.onlinenextlevelbreakchildcount(resnew,ressapid);
                                                                                                // }else if(resnew.tablename=="tblInBoundDetail"){
                                                                                                //   this.onlinebreakchildcount(resnew,ressapid);
                                                                                                // }
                                                                                                // commented above code 8th nov
                                                                                                this.api.getdetailsforoutbound({
                                                                                                    Id: this.outboundform.value.OuterId,
                                                                                                    WareHouseId: this.warehousedetails.Wid
                                                                                                }).subscribe((res) => (0,tslib__WEBPACK_IMPORTED_MODULE_7__.__awaiter)(this, void 0, void 0, function* () {
                                                                                                    if (res.status == "failed" || res.status == "error") {
                                                                                                        if (res.status == "error") {
                                                                                                            alert("This OuterId Already OuteBounded.");
                                                                                                            this.outboundform.controls['OuterId'].reset();
                                                                                                        }
                                                                                                        else {
                                                                                                            alert("No Data Exists.");
                                                                                                            this.outboundform.controls['OuterId'].reset();
                                                                                                        }
                                                                                                    }
                                                                                                    else {
                                                                                                        // this.searchingalltabledata=JSON.parse(localStorage.getItem("headertabledata"));
                                                                                                        // // console.log(res.Data[0].TableName);
                                                                                                        // // console.log(res.Data[0],"res.Data[0]");
                                                                                                        // // console.log(res.Data[0].Data,"res.Data[0].Data");
                                                                                                        this.tablename = res.Data[0].TableName;
                                                                                                        this.Maindataofinsert = res.Data[0].Data;
                                                                                                        this.headerbhavani = this.Maindataofinsert[0].Header;
                                                                                                        let checkRecords = yield this.sqlservice.getlocalstoredata(this.SapId, this.outboundform.value.OuterId);
                                                                                                        // console.log(checkRecords,"checkRecords")
                                                                                                        if (checkRecords.rows.length == 0) {
                                                                                                            if (resnew.tablename == "tblPalletDetails") {
                                                                                                                this.onlinebreakchildcount(resnew, ressapid);
                                                                                                            }
                                                                                                            else if (resnew.tablename == "tblPalletMain") {
                                                                                                                this.onlinenextlevelbreakchildcount(resnew, ressapid);
                                                                                                            }
                                                                                                            else if (resnew.tablename == "tblInBoundMain") {
                                                                                                                this.onlinenextlevelbreakchildcount(resnew, ressapid);
                                                                                                            }
                                                                                                            else if (resnew.tablename == "tblInBoundDetail") {
                                                                                                                this.onlinebreakchildcount(resnew, ressapid);
                                                                                                            }
                                                                                                        }
                                                                                                        else {
                                                                                                            alert("This Id already Outbounded.");
                                                                                                            this.outboundform.controls['OuterId'].reset();
                                                                                                        }
                                                                                                        //   // console.log(this.Maindataofinsert.length,"length");
                                                                                                        //   this.headerbhavani=this.Maindataofinsert[0].Header
                                                                                                        //   if(this.searchingalltabledata==''||this.searchingalltabledata==null||this.searchingalltabledata==undefined){
                                                                                                        //     //debugger  
                                                                                                        //     // no need to check insertion
                                                                                                        //     this.searchingalltabledata=JSON.parse(localStorage.getItem("headertabledata"));
                                                                                                        //     // console.log(this.searchingalltabledata,"this.searchingalltabledata")
                                                                                                        //     if(this.searchingalltabledata==''||this.searchingalltabledata==null||this.searchingalltabledata==undefined||this.searchingalltabledata.length=='0'){
                                                                                                        //         let dataheader=this.Maindataofinsert;  
                                                                                                        //         localStorage.setItem("headertabledata",JSON.stringify(dataheader));
                                                                                                        //         if(resnew.tablename=="tblPalletDetails"){
                                                                                                        //           this.onlinebreakchildcount(resnew,ressapid);
                                                                                                        //           }
                                                                                                        //         else if(resnew.tablename=="tblPalletMain"){
                                                                                                        //           this.onlinenextlevelbreakchildcount(resnew,ressapid);
                                                                                                        //           }
                                                                                                        //         else if(resnew.tablename=="tblInBoundMain"){
                                                                                                        //           this.onlinenextlevelbreakchildcount(resnew,ressapid);
                                                                                                        //           }
                                                                                                        //         else if(resnew.tablename=="tblInBoundDetail"){
                                                                                                        //           this.onlinebreakchildcount(resnew,ressapid);
                                                                                                        //           }           
                                                                                                        //     }
                                                                                                        //     else{
                                                                                                        //       this.searchingalltabledata=JSON.parse(localStorage.getItem("headertabledata"));
                                                                                                        //       let newheaderarray:any=[];
                                                                                                        //       // console.log(this.searchingalltabledata.length);
                                                                                                        //       for(let k = 0; k<this.searchingalltabledata.length;k++){
                                                                                                        //       newheaderarray.push(this.searchingalltabledata[k]);
                                                                                                        //       // console.log(newheaderarray);
                                                                                                        //       } 
                                                                                                        //       let dataheader=this.Maindataofinsert;
                                                                                                        //       for(let u=0;u<dataheader.length;u++){
                                                                                                        //       newheaderarray.push(dataheader[u]);
                                                                                                        //       if((u+1)==dataheader.length){
                                                                                                        //         // console.log( newheaderarray); 
                                                                                                        //         localStorage.setItem("headertabledata",JSON.stringify(newheaderarray));
                                                                                                        //         if(resnew.tablename=="tblPalletDetails"){
                                                                                                        //           this.onlinebreakchildcount(resnew,ressapid);
                                                                                                        //         }else if(resnew.tablename=="tblPalletMain"){
                                                                                                        //             this.onlinenextlevelbreakchildcount(resnew,ressapid);
                                                                                                        //         }else if(resnew.tablename=="tblInBoundMain"){
                                                                                                        //             this.onlinenextlevelbreakchildcount(resnew,ressapid);
                                                                                                        //         }else if(resnew.tablename=="tblInBoundDetail"){
                                                                                                        //           this.onlinebreakchildcount(resnew,ressapid);
                                                                                                        //         }                 
                                                                                                        //       }
                                                                                                        //       }
                                                                                                        //         }
                                                                                                        // }else{ 
                                                                                                        //   let ismatch=0; 
                                                                                                        // //  debugger
                                                                                                        //   // console.log(this.Maindataofinsert.length);
                                                                                                        //   // for(let f=0;f<this.Maindataofinsert.length;f++){
                                                                                                        //   //   // console.log(this.Maindataofinsert[f]);
                                                                                                        //   // for(let r=0;r<this.searchingalltabledata.length;r++){
                                                                                                        //         // // console.log(this.searchingalltabledata[r],"this.headerdatapush[r]");
                                                                                                        //       // debugger;
                                                                                                        //     //  // console.log(this.searchingalltabledata[r].OuterId);
                                                                                                        //     //  // console.log(this.searchingalltabledata[r].InnerId);
                                                                                                        //     //  // console.log(this.searchingalltabledata[r].PalletId);
                                                                                                        //     //  // console.log(this.Maindataofinsert[f].OuterId);
                                                                                                        //     //  // console.log(this.Maindataofinsert[f].InnerId);
                                                                                                        //     //  // console.log(this.Maindataofinsert[f].PalletId);
                                                                                                        //     //  here change is required
                                                                                                        //     //    if(this.searchingalltabledata[r].OuterId==this.Maindataofinsert[f].OuterId){ 
                                                                                                        //     //     ismatch=1;
                                                                                                        //     //     }
                                                                                                        //     //     else if(this.searchingalltabledata[r].InnerId==this.Maindataofinsert[f].OuterId){ 
                                                                                                        //     //       ismatch=1;
                                                                                                        //     //       }
                                                                                                        //     //     else if(this.searchingalltabledata[r].PalletId==this.Maindataofinsert[f].OuterId){ 
                                                                                                        //     //     ismatch=1;
                                                                                                        //     //     }             
                                                                                                        //     // }
                                                                                                        //     // if((f+1)==this.Maindataofinsert.length){
                                                                                                        //     //     if(ismatch==1){
                                                                                                        //     //        alert("This Id already Outbounded.");
                                                                                                        //     //     }else{
                                                                                                        //         let ismatch1=0;
                                                                                                        //         //  debugger;
                                                                                                        //           for(let r=0;r<this.searchingalltabledata.length;r++){
                                                                                                        //               // console.log(this.searchingalltabledata[r],"this.headerdatapush[r]");
                                                                                                        //               // console.log(this.searchingalltabledata[r].OuterId);
                                                                                                        //               // console.log(this.searchingalltabledata[r].InnerId);
                                                                                                        //               // console.log(this.searchingalltabledata[r].PalletId);
                                                                                                        //               if(this.searchingalltabledata[r].InnerId==this.outboundform.value.OuterId){ 
                                                                                                        //               ismatch1=1;
                                                                                                        //               }else if(this.searchingalltabledata[r].OuterId==this.outboundform.value.OuterId){ 
                                                                                                        //               ismatch1=1;
                                                                                                        //               }
                                                                                                        //               else if(this.searchingalltabledata[r].PalletId==this.outboundform.value.OuterId){ 
                                                                                                        //               ismatch1=1;
                                                                                                        //               } 
                                                                                                        //           if((r+1)==this.searchingalltabledata.length){    
                                                                                                        //           //debugger 
                                                                                                        //             if(ismatch1==1){
                                                                                                        //                   alert("This Id already Outbounded.");
                                                                                                        //                     this.outboundform.controls['OuterId'].reset();
                                                                                                        //               } else{
                                                                                                        //                   // checking two times insertion
                                                                                                        //                   this.searchingalltabledata=JSON.parse(localStorage.getItem("headertabledata"));
                                                                                                        //         // console.log(this.searchingalltabledata,"this.searchingalltabledata")
                                                                                                        //           if(this.searchingalltabledata==''||this.searchingalltabledata==null||this.searchingalltabledata==undefined||this.searchingalltabledata.length=='0'){
                                                                                                        //             let dataheader=this.Maindataofinsert;  
                                                                                                        //             localStorage.setItem("headertabledata",JSON.stringify(dataheader));
                                                                                                        //             if(resnew.tablename=="tblPalletDetails"){
                                                                                                        //               this.onlinebreakchildcount(resnew,ressapid);
                                                                                                        //             }else if(resnew.tablename=="tblPalletMain"){
                                                                                                        //                 this.onlinenextlevelbreakchildcount(resnew,ressapid);
                                                                                                        //             }else if(resnew.tablename=="tblInBoundMain"){
                                                                                                        //                 this.onlinenextlevelbreakchildcount(resnew,ressapid);
                                                                                                        //             }else if(resnew.tablename=="tblInBoundDetail"){
                                                                                                        //               this.onlinebreakchildcount(resnew,ressapid);
                                                                                                        //             }           
                                                                                                        //           }else{
                                                                                                        //               this.searchingalltabledata=JSON.parse(localStorage.getItem("headertabledata"));
                                                                                                        //               let newheaderarray:any=[];
                                                                                                        //               // console.log(this.searchingalltabledata.length);
                                                                                                        //               for(let k = 0; k<this.searchingalltabledata.length;k++){
                                                                                                        //                   newheaderarray.push(this.searchingalltabledata[k]);
                                                                                                        //                   // console.log(newheaderarray);
                                                                                                        //               } 
                                                                                                        //               let dataheader=this.Maindataofinsert;
                                                                                                        //               for(let u=0;u<dataheader.length;u++){
                                                                                                        //               newheaderarray.push(dataheader[u]);
                                                                                                        //               if((u+1)==dataheader.length){
                                                                                                        //                   // console.log(newheaderarray); 
                                                                                                        //                   localStorage.setItem("headertabledata",JSON.stringify(newheaderarray));
                                                                                                        //                   if(resnew.tablename=="tblPalletDetails"){
                                                                                                        //                     this.onlinebreakchildcount(resnew,ressapid);
                                                                                                        //                   }else if(resnew.tablename=="tblPalletMain"){
                                                                                                        //                       this.onlinenextlevelbreakchildcount(resnew,ressapid);
                                                                                                        //                   }else if(resnew.tablename=="tblInBoundMain"){
                                                                                                        //                       this.onlinenextlevelbreakchildcount(resnew,ressapid);
                                                                                                        //                   }else if(resnew.tablename=="tblInBoundDetail"){
                                                                                                        //                     this.onlinebreakchildcount(resnew,ressapid);
                                                                                                        //                   }                 
                                                                                                        //               }
                                                                                                        //         }
                                                                                                        //         }
                                                                                                        //               } 
                                                                                                        //           }          
                                                                                                        //           }
                                                                                                        //         // }
                                                                                                        //     // }
                                                                                                        //   // }
                                                                                                        // }
                                                                                                    }
                                                                                                }));
                                                                                            }
                                                                                        }
                                                                                        else {
                                                                                            alert("Please Try Again.");
                                                                                        }
                                                                                    }
                                                                                });
                                                                            }
                                                                            else if (ressapid.message == "No match found in FtpDetails") {
                                                                                alert("Case other than in shipment.");
                                                                                this.outboundform.controls['OuterId'].reset();
                                                                            }
                                                                            else if (ressapid.message == "OuterId is already OutBounded") {
                                                                                alert("OuterId is Already OutBounded.");
                                                                                this.outboundform.controls['OuterId'].reset();
                                                                            }
                                                                            else if (ressapid.message == "No record exist") {
                                                                                alert("OuterId Not Available in Database.");
                                                                                this.outboundform.controls['OuterId'].reset();
                                                                            }
                                                                        });
                                                                    }
                                                                    else {
                                                                        alert("Broken / Lost case can be transferred.");
                                                                        this.outboundform.controls['OuterId'].reset();
                                                                    }
                                                                });
                                                            }
                                                            else {
                                                                alert("Broken / Lost pallet cannot be transferred.");
                                                                this.outboundform.controls['OuterId'].reset();
                                                            }
                                                            // console.log(res);    
                                                        });
                                                    }
                                                    else {
                                                        alert("Broken / Lost case cannot be transferred.");
                                                        this.outboundform.controls['OuterId'].reset();
                                                    }
                                                });
                                            }
                                            else {
                                                alert("Broken / Lost pallet cannot be transferred.");
                                                this.outboundform.controls['OuterId'].reset();
                                            }
                                        });
                                    }
                                    else {
                                        alert("This ID is waiting for Pending EXCESS Setoff.");
                                        this.outboundform.controls['OuterId'].reset();
                                    }
                                });
                            }
                            else {
                                alert("This ID is waiting for Pending EXCESS Setoff");
                                this.outboundform.controls['OuterId'].reset();
                            }
                        });
                    }
                    else {
                        alert("Entered OuterId Already Exists in OutBoundDetail Table.");
                        this.outboundform.controls['OuterId'].reset();
                    }
                });
            }
            else {
                // alert("else");
                this.headervalue = JSON.parse(localStorage.getItem("headertabledata"));
                //  // console.log(this.headervalue.length);
                if (this.headervalue == null || this.headervalue == '' || this.headervalue == undefined || this.headervalue.length == "0") {
                    this.offlinedata();
                }
                else {
                    //debugger;
                    let checkheaders = JSON.parse(localStorage.getItem("headertabledata"));
                    // console.log(checkheaders.length);
                    let ismatch = 0;
                    for (let p = 0; p < checkheaders.length; p++) {
                        if (checkheaders[p].OuterId == this.outboundform.value.OuterId) {
                            ismatch = 1;
                        }
                        else if (checkheaders[p].InnerId == this.outboundform.value.OuterId) {
                            ismatch = 1;
                        }
                        else if (checkheaders[p].PalletId == this.outboundform.value.OuterId) {
                            ismatch = 1;
                        }
                        if ((p + 1) == checkheaders.length) {
                            if (ismatch == 1) {
                                alert("this data already used.");
                                this.outboundform.controls['OuterId'].reset();
                            }
                            else {
                                this.offlinedata();
                            }
                        }
                    }
                }
            }
        }
        else {
            alert("Please Enter OuterId.");
            return false;
        }
    }
    offlinedata() {
        this.palletiddata = '';
        let OuterId = this.outboundform.value.OuterId;
        // debugger;
        // console.log(this.warehousedetails.Wid);
        // check outbound table
        this.sqlservice.getOutBoundDetail(OuterId, this.warehousedetails.Wid).then((OutBoundres) => {
            if (OutBoundres.rows.length == "0") {
                //check Rtype=4 in inbound 
                this.sqlservice.gettblInBoundMainandRtpe(OuterId, this.warehousedetails.Wid).then((InboundRtype) => {
                    if (InboundRtype.rows.length == "0") {
                        // check rtype=4 in pallet
                        this.sqlservice.gettblPalletMainandRtpe(OuterId, this.warehousedetails.Wid).then((Rtypefour) => {
                            if (Rtypefour.rows.length == "0") {
                                // Check that the scanned id is in breakage pallet in document 3 point
                                this.sqlservice.getdatafromtablpalletanddetails(OuterId, this.warehousedetails.Wid).then((resbreakage1) => {
                                    //debugger;
                                    if (resbreakage1.rows.length == "0") {
                                        //debugger;
                                        //Check that the scanned id should not be in outer id in in bound brakages in documentation 4 point
                                        this.sqlservice.getdatafromtablinboundandinbounddetails(OuterId, this.warehousedetails.Wid).then((resinboundmain) => {
                                            //debugger;
                                            if (resinboundmain.rows.length == "0") {
                                                // checking outerid present in pallet or inbound table
                                                this.sqlservice.gettblPalletMainoutbound(OuterId, this.warehousedetails.Wid).then((tblpalletres) => {
                                                    this.sqlservice.gettblPalletMainDetailoutbound(OuterId, this.warehousedetails.Wid).then((tblpalletres1) => {
                                                        this.sqlservice.gettblinBoundMainoutbound(OuterId, this.warehousedetails.Wid).then((tblinboundres) => {
                                                            this.sqlservice.gettblinBoundMainDetail(OuterId).then((tblinboundres1) => {
                                                                // PalletMainoutbound start
                                                                if (tblpalletres.rows.length != "0") {
                                                                    this.datatype = "pallet";
                                                                    // change start 02 nov
                                                                    this.sqlservice.fororderdetailsPalletDetails(tblpalletres.rows.item(0).Header).then((headerdetails) => {
                                                                        this.headerdatapush = [];
                                                                        if (headerdetails.rows.length != 0) {
                                                                            this.sqlservice.fororderdetailsOutBoundMain(this.warehousedetails.Wid, OuterId).then((resoutboundo) => {
                                                                                // console.log(resoutboundo.rows,'fororderdetailsOutBoundMain-inr')
                                                                                if (resoutboundo.rows.length == "0") {
                                                                                    this.sqlservice.fororderdetailsOutBoundMaind(this.warehousedetails.Wid, tblpalletres.rows.item(0).Header).then((resoutboundo) => {
                                                                                        // console.log(resoutboundo.rows,'fororderdetailsOutBoundMain-outr')
                                                                                        if (resoutboundo.rows.length == "0") {
                                                                                            this.sqlservice.getlocalstoredata(this.SapId, this.outboundform.value.OuterId).then((localstoredata) => {
                                                                                                // console.log(localstoredata.rows,'getlocalstoredata')
                                                                                                // console.log(this.SapId,'SapId')
                                                                                                if (localstoredata.rows.length == "0") {
                                                                                                    this.sqlservice.gettblPalletdata(OuterId, this.warehousedetails.Wid, this.SapId, new Date()).then((localstoredata1) => {
                                                                                                        // this.localData.push(localstoredata1.rows.item(0));
                                                                                                        // // console.log(localstoredata1.rows,"localstoredata1.rows")
                                                                                                        this.sqlservice.inslocalstoredata(localstoredata1.rows).then((rr) => {
                                                                                                            // // console.log(rr)
                                                                                                            // alert("success1")
                                                                                                            this.nextlevelbreakchildcount("PalletMain", "");
                                                                                                        });
                                                                                                    });
                                                                                                    // sapid,palletid,outerid,innerid,date
                                                                                                    // for(let m=0;m<this.headerdatapush.length;m++){
                                                                                                    // this.sqlservice.inslocalstoredata(this.SapId,this.headerdatapush.rows.item(0).palletid,this.outboundform.value.OuterId,'',new Date()).then((localstoredata:any)=>{
                                                                                                    // });
                                                                                                    // // console.log();
                                                                                                    // }
                                                                                                    // this.nextlevelbreakchildcount("PalletMain","");
                                                                                                }
                                                                                                else {
                                                                                                    alert("this id already outbounded");
                                                                                                    this.outboundform.controls['OuterId'].reset();
                                                                                                }
                                                                                            });
                                                                                        }
                                                                                        else {
                                                                                            alert("this id already outbounded");
                                                                                            this.outboundform.controls['OuterId'].reset();
                                                                                        }
                                                                                    });
                                                                                }
                                                                                else {
                                                                                    alert("this id already outbounded");
                                                                                    this.outboundform.controls['OuterId'].reset();
                                                                                }
                                                                            });
                                                                        }
                                                                        //kumar28-07-2022
                                                                        //  this.sqlservice.getlocalstoredata(this.SapId,this.outboundform.value.OuterId).then((localstoredata:any)=>{
                                                                        //     if(localstoredata.rows.length=="0"){
                                                                        //       // sapid,palletid,outerid,innerid,date
                                                                        //       this.sqlservice.inslocalstoredata(this.SapId,tblpalletres.rows.item(0).palletid,this.outboundform.value.OuterId,'',new Date()).then((localstoredata:any)=>{
                                                                        //       });
                                                                        //     }
                                                                        //  });
                                                                        // this.headerdatapush.push(tblpalletres.rows.item(0));
                                                                        // // console.log("headerdetails",this.headerdatapusho);                         
                                                                        // // console.log("this.headerdatapush1",this.headerdatapush);
                                                                        // for(let i=0;i<headerdetails.rows.length;i++){
                                                                        // this.headerdatapush.push(headerdetails.rows.item(i));
                                                                        // // console.log("this.headerdatapush2",this.headerdatapush);
                                                                        // if((i+1)==headerdetails.rows.length){
                                                                        //   this.sqlservice.fororderdetailsOutBoundMain(this.warehousedetails.Wid,'').then((resoutbound:any)=>{
                                                                        //     if(resoutbound.rows.length=="0"){
                                                                        //           this.searchingalltabledata=JSON.parse(localStorage.getItem("headertabledata"));
                                                                        //           // console.log(this.searchingalltabledata,"this.searchingalltabledata")
                                                                        //             if(this.searchingalltabledata==''||this.searchingalltabledata==null||this.searchingalltabledata==undefined||this.searchingalltabledata.length=='0'){
                                                                        //             let dataheader=this.headerdatapush; 
                                                                        //             localStorage.setItem("headertabledata",JSON.stringify(dataheader));
                                                                        //             this.nextlevelbreakchildcount("PalletMain","");
                                                                        //             }else{
                                                                        //             this.searchingalltabledata=JSON.parse(localStorage.getItem("headertabledata"));
                                                                        //             let newheaderarray:any=[];
                                                                        //             // console.log(this.searchingalltabledata.length);
                                                                        //             for(let k = 0; k<this.searchingalltabledata.length;k++){
                                                                        //                 newheaderarray.push(this.searchingalltabledata[k]);
                                                                        //                 // console.log(newheaderarray);
                                                                        //             } 
                                                                        //           let dataheader=this.headerdatapush;
                                                                        //           for(let u=0;u<dataheader.length;u++){
                                                                        //             newheaderarray.push(dataheader[u]);
                                                                        //             if((u+1)==dataheader.length){
                                                                        //               // console.log( newheaderarray); 
                                                                        //               localStorage.setItem("headertabledata",JSON.stringify(newheaderarray));
                                                                        //               this.nextlevelbreakchildcount("PalletMain","");
                                                                        //             }
                                                                        //           }
                                                                        //           }
                                                                        //     }
                                                                        //     else{
                                                                        //       let ismatch=0; 
                                                                        //       // console.log(resoutbound.rows.length,"length");
                                                                        //       for(let f=0;f<resoutbound.rows.length;f++){
                                                                        //           // console.log(resoutbound.rows.item(f).OuterId,"outerid"); 
                                                                        //           for(let r=0;r<this.headerdatapush.length;r++){
                                                                        //               // console.log(this.headerdatapush[r]);
                                                                        //               if(this.headerdatapush[r].InnerId==resoutbound.rows.item(f).OuterId){ 
                                                                        //               ismatch=1;
                                                                        //               }else  if(this.headerdatapush[r].OuterId==resoutbound.rows.item(f).OuterId){ 
                                                                        //               ismatch=1;
                                                                        //               }
                                                                        //           }
                                                                        //           if((f+1)==resoutbound.rows.length){
                                                                        //               if(ismatch==1){
                                                                        //               alert("this id already outbounded"); 
                                                                        //               this.outboundform.controls['OuterId'].reset();
                                                                        //               }else{  
                                                                        //                 this.searchingalltabledata=JSON.parse(localStorage.getItem("headertabledata"));
                                                                        //                 // console.log(this.searchingalltabledata,"this.searchingalltabledata")
                                                                        //                   if(this.searchingalltabledata==''||this.searchingalltabledata==null||this.searchingalltabledata==undefined||this.searchingalltabledata.length=='0'){
                                                                        //                     let dataheader=this.headerdatapush;                        
                                                                        //                   localStorage.setItem("headertabledata",JSON.stringify(dataheader));
                                                                        //                   this.nextlevelbreakchildcount("PalletMain","");}
                                                                        //                 else{
                                                                        //                     this.searchingalltabledata=JSON.parse(localStorage.getItem("headertabledata"));
                                                                        //                     let newheaderarray:any=[];
                                                                        //                     // console.log(this.searchingalltabledata.length);
                                                                        //                     for(let k = 0; k<this.searchingalltabledata.length;k++){
                                                                        //                         newheaderarray.push(this.searchingalltabledata[k]);
                                                                        //                         // console.log(newheaderarray);
                                                                        //                     } 
                                                                        //                   let dataheader=this.headerdatapush;
                                                                        //                   for(let u=0;u<dataheader.length;u++){
                                                                        //                     newheaderarray.push(dataheader[u]);
                                                                        //                     if((u+1)==dataheader.length){
                                                                        //                       // console.log( newheaderarray); 
                                                                        //                       localStorage.setItem("headertabledata",JSON.stringify(newheaderarray));
                                                                        //                       this.nextlevelbreakchildcount("PalletMain","");
                                                                        //                     }
                                                                        //                   }
                                                                        //               }
                                                                        //       }
                                                                        //     }
                                                                        //       }
                                                                        //     }
                                                                        //   })
                                                                        //   }
                                                                        // }
                                                                    });
                                                                    //end  new checking 29th oct   
                                                                }
                                                                // PalletMainoutbound end
                                                                else if (tblpalletres1.rows.length != "0") {
                                                                    let header = tblpalletres1.rows.item(0).Header;
                                                                    this.palletbreakouterids = [];
                                                                    for (let h = 0; h < tblpalletres1.rows.length; h++) {
                                                                        this.palletbreakouterids.push(tblpalletres1.rows.item(h));
                                                                    }
                                                                    this.sqlservice.gettblPalletMainpalletid(header).then((getpalletid) => {
                                                                        if (getpalletid.rows.length == "0") {
                                                                            alert("error while fecthing palletid");
                                                                        }
                                                                        else {
                                                                            this.palletiddata = getpalletid.rows.item(0).PalletId;
                                                                            // let palletid= console.log(this.palletiddata);
                                                                            // alert("Palletid is OK");
                                                                        }
                                                                    });
                                                                    this.datatype = "case";
                                                                    this.sqlservice.getheadercountinpalletOuterids(header).then((headercount) => {
                                                                        //debugger;
                                                                        if (headercount.rows.length > 1) {
                                                                            this.sqlservice.fororderdetailsOutBoundMain(this.warehousedetails.Wid, OuterId).then((resoutbound) => {
                                                                                if (resoutbound.rows.length == "0") {
                                                                                    this.sqlservice.getlocalstoredata(this.SapId, this.outboundform.value.OuterId).then((localstoredata) => {
                                                                                        if (localstoredata.rows.length == "0") {
                                                                                            // sapid,palletid,outerid,innerid,date
                                                                                            // for(let m=0;m<this.headerdatapush.length;m++){
                                                                                            // this.sqlservice.inslocalstoredata(this.SapId,this.headerdatapush.rows.item(0).palletid,this.outboundform.value.OuterId,'',new Date()).then((localstoredata:any)=>{
                                                                                            // });
                                                                                            // // console.log();
                                                                                            // }
                                                                                            // this.nextlevelbreakchildcount("PalletMain","");
                                                                                            // alert("success2")
                                                                                            this.breakchildcount("PalletDetail", header);
                                                                                        }
                                                                                        else {
                                                                                            alert("this id already outbounded");
                                                                                            this.outboundform.controls['OuterId'].reset();
                                                                                        }
                                                                                    });
                                                                                }
                                                                                else {
                                                                                    alert("this id already outbounded");
                                                                                    this.outboundform.controls['OuterId'].reset();
                                                                                }
                                                                            });
                                                                        }
                                                                        else {
                                                                            alert("Can't Break Single Child.");
                                                                            this.outboundform.controls['OuterId'].reset();
                                                                        }
                                                                    });
                                                                }
                                                                // else if(tblpalletres1.rows.length!="0"){
                                                                //   this.datatype="case";
                                                                //   let header= tblpalletres1.rows.item(0).Header;
                                                                //   // for tblbreakage insertion of innerid
                                                                //   this.palletbreakouterids=[];
                                                                //   for(let h=0;h<tblpalletres1.rows.length;h++){
                                                                //     this.palletbreakouterids.push(tblpalletres1.rows.item(h))  
                                                                //   }            
                                                                //   this.sqlservice.getheadercountinpalletOuterids(header).then((headercount:any)=>{
                                                                //     //debugger;
                                                                //     if(headercount.rows.length>1){
                                                                //       this.breakchildcount("PalletDetail",header);
                                                                //       // get pallet id      
                                                                //       this.sqlservice.gettblPalletMainpalletid(header).then((getpalletid:any)=>{
                                                                //         if(getpalletid.rows.length=="0"){
                                                                //           alert("error while fecthing palletid");
                                                                //         }
                                                                //         else{
                                                                //           this.palletiddata= getpalletid.rows.item(0).PalletId;                                  let palletid=   
                                                                //             // console.log(this.palletiddata);
                                                                //          // this.breakchildcount("PalletDetail",header);
                                                                //           // change start 02 nov     
                                                                //           this.sqlservice.fororderdetailsPalletMain(tblpalletres1.rows.item(0).Header).then((headerformain:any)=>{
                                                                //             if(headerformain.rows.length=="0"){
                                                                //               alert("error while fecthing palletid");
                                                                //             }
                                                                //             else{
                                                                //               this.headerdatapush=[];
                                                                //               this.headerdatapush.push(headerformain.rows.item(0));
                                                                //               // console.log("this.headerdatapush",this.headerdatapush);
                                                                //               this.sqlservice.fororderdetailsPalletDetails(tblpalletres1.rows.item(0).Header).then((headerdetails:any)=>{
                                                                //               for(let i=0;i<headerdetails.rows.length;i++){
                                                                //                 // console.log("this.headerdatapush",this.headerdatapush);
                                                                //                 this.headerdatapush.push(headerdetails.rows.item(i));
                                                                //                 if((i+1)==headerdetails.rows.length){
                                                                //                   this.sqlservice.fororderdetailsOutBoundMain(this.warehousedetails.Wid,'').then((resoutbound:any)=>{
                                                                //                     if(resoutbound.rows.length=="0"){
                                                                //                       this.searchingalltabledata=JSON.parse(localStorage.getItem("headertabledata"));
                                                                //                       // console.log(this.searchingalltabledata,"this.searchingalltabledata")
                                                                //                       if(this.searchingalltabledata==''||this.searchingalltabledata==null||this.searchingalltabledata==undefined||this.searchingalltabledata.length=='0'){
                                                                //                       // let dataheader={
                                                                //                       //   main:headerformain.rows.item(0),
                                                                //                       //   details:this.headerdatapush
                                                                //                       // }
                                                                //                       let dataheader=this.headerdatapush;                                        
                                                                //                       localStorage.setItem("headertabledata",JSON.stringify(dataheader));
                                                                //                       this.breakchildcount("PalletDetail",header);
                                                                //                       }
                                                                //                       else{
                                                                //                         this.searchingalltabledata=JSON.parse(localStorage.getItem("headertabledata"));
                                                                //                         let newheaderarray:any=[];
                                                                //                         // console.log(this.searchingalltabledata.length);
                                                                //                         for(let k = 0; k<this.searchingalltabledata.length;k++){
                                                                //                         newheaderarray.push(this.searchingalltabledata[k]);
                                                                //                         // console.log(newheaderarray);}
                                                                //                         let dataheader=this.headerdatapush;
                                                                //                         for(let u=0;u<dataheader.length;u++){
                                                                //                           newheaderarray.push(dataheader[u]);
                                                                //                           if((u+1)==dataheader.length){
                                                                //                           // console.log( newheaderarray); 
                                                                //                           localStorage.setItem("headertabledata",JSON.stringify(newheaderarray));
                                                                //                           this.breakchildcount("PalletDetail",header);}}
                                                                //                           }
                                                                //                       }
                                                                //                       else{
                                                                //                         let ismatch=0; 
                                                                //                         // console.log(resoutbound.rows.length,"length");
                                                                //                         for(let f=0;f<resoutbound.rows.length;f++){
                                                                //                           // console.log(resoutbound.rows.item(f).OuterId,"outerid"); 
                                                                //                           for(let r=0;r<this.headerdatapush.length;r++){
                                                                //                             // console.log(this.headerdatapush[r]);
                                                                //                             if(this.headerdatapush[r].InnerId==resoutbound.rows.item(f).OuterId){ 
                                                                //                             ismatch=1;
                                                                //                               }
                                                                //                               else  if(this.headerdatapush[r].OuterId==resoutbound.rows.item(f).OuterId){ 
                                                                //                                 ismatch=1;
                                                                //                                 }  
                                                                //                             }
                                                                //                               if((f+1)==resoutbound.rows.length){
                                                                //                                 if(ismatch==1){
                                                                //                                 alert("this id already outbounded"); 
                                                                //                                 this.outboundform.controls['OuterId'].reset();
                                                                //                                 }
                                                                //                                 else{
                                                                //                                   this.searchingalltabledata=JSON.parse(localStorage.getItem("headertabledata"));
                                                                //                                   // console.log(this.searchingalltabledata,"this.searchingalltabledata")
                                                                //                                   if(this.searchingalltabledata==''||this.searchingalltabledata==null||this.searchingalltabledata==undefined||this.searchingalltabledata.length=='0'){
                                                                //                                     // let dataheader={
                                                                //                                     //   main:headerformain.rows.item(0),
                                                                //                                     //   details:this.headerdatapush
                                                                //                                     // }
                                                                //                                     let dataheader=this.headerdatapush;                                                                
                                                                //                                     localStorage.setItem("headertabledata",JSON.stringify(dataheader));
                                                                //                                     this.breakchildcount("PalletDetail",header);    
                                                                //                                   }
                                                                //                                   else{
                                                                //                                     this.searchingalltabledata=JSON.parse(localStorage.getItem("headertabledata"));
                                                                //                                     let newheaderarray:any=[];
                                                                //                                     // console.log(this.searchingalltabledata.length);
                                                                //                                     for(let k = 0; k<this.searchingalltabledata.length;k++){
                                                                //                                     newheaderarray.push(this.searchingalltabledata[k]);
                                                                //                                     // console.log(newheaderarray);}
                                                                //                                     let dataheader=this.headerdatapush;
                                                                //                                     for(let u=0;u<dataheader.length;u++){
                                                                //                                       newheaderarray.push(dataheader[u]);
                                                                //                                       if((u+1)==dataheader.length){
                                                                //                                         // console.log( newheaderarray); 
                                                                //                                         localStorage.setItem("headertabledata",JSON.stringify(newheaderarray));
                                                                //                                         this.breakchildcount("PalletDetail",header);
                                                                //                                       }
                                                                //                                     }
                                                                //                                   }
                                                                //                                 }
                                                                //                               }
                                                                //                           }
                                                                //                       }
                                                                //                   })                                  
                                                                //                 }
                                                                //               }
                                                                //             })
                                                                //             } 
                                                                //           })     
                                                                //         }
                                                                //       });    
                                                                //  //end  new checking 29th oct  
                                                                //     }else{
                                                                //       alert("Can't Break Single Child.");
                                                                //       this.outboundform.controls['OuterId'].reset();
                                                                //     }
                                                                //   })
                                                                // }
                                                                else if (tblinboundres.rows.length != "0") {
                                                                    this.datatype = "case";
                                                                    this.sqlservice.fororderdetailsOutBoundMain(this.warehousedetails.Wid, OuterId).then((resoutbound) => {
                                                                        if (resoutbound.rows.length == "0") {
                                                                            this.sqlservice.checkInboundDetailsinouttable(tblinboundres.rows.item(0).Header).then((headerdetails1) => {
                                                                                if (headerdetails1.rows.length == "0") {
                                                                                    this.sqlservice.getlocalstoredata(this.SapId, this.outboundform.value.OuterId).then((localstoredata) => {
                                                                                        if (localstoredata.rows.length == "0") {
                                                                                            // sapid,palletid,outerid,innerid,date
                                                                                            // for(let m=0;m<this.headerdatapush.length;m++){
                                                                                            // this.sqlservice.inslocalstoredata(this.SapId,this.headerdatapush.rows.item(0).palletid,this.outboundform.value.OuterId,'',new Date()).then((localstoredata:any)=>{
                                                                                            // });
                                                                                            // // console.log();
                                                                                            // }
                                                                                            // this.nextlevelbreakchildcount("PalletMain","");
                                                                                            // alert("success3")
                                                                                            this.nextlevelbreakchildcount("InBoundMain", "");
                                                                                        }
                                                                                        else {
                                                                                            alert("this id already outbounded");
                                                                                            this.outboundform.controls['OuterId'].reset();
                                                                                        }
                                                                                    });
                                                                                }
                                                                                else {
                                                                                    alert("this id already outbounded");
                                                                                    this.outboundform.controls['OuterId'].reset();
                                                                                }
                                                                            });
                                                                        }
                                                                        else {
                                                                            alert("this id already outbounded");
                                                                            this.outboundform.controls['OuterId'].reset();
                                                                        }
                                                                    });
                                                                }
                                                                ///Commented Shekar
                                                                // else if(tblinboundres.rows.length!="0"){
                                                                //   this.datatype="case";
                                                                //   // this.nextlevelbreakchildcount("InBoundMain","");
                                                                //    // new checking 29th oct
                                                                //    //debugger;
                                                                //    this.sqlservice.fororderdetailsInboundDetails(tblinboundres.rows.item(0).Header).then((headerdetails:any)=>{
                                                                //     if(headerdetails.rows.length=="0"){
                                                                //     }else{
                                                                //       // console.log(headerdetails.rows.length);
                                                                //       this.headerdatapush=[];  
                                                                //       this.headerdatapush.push(tblinboundres.rows.item(0));
                                                                //        // console.log(this.headerdatapush,"this.headerdatapushbhavani");  
                                                                //       // alert("checking");     
                                                                //       for(let i=0;i<headerdetails.rows.length;i++){
                                                                //         this.headerdatapush.push(headerdetails.rows.item(i));
                                                                //         // console.log("this.headerdatapush",this.headerdatapush);
                                                                //         if((i+1)==headerdetails.rows.length){
                                                                //          this.sqlservice.fororderdetailsOutBoundMain(this.warehousedetails.Wid,'').then((resoutbound:any)=>{
                                                                //          if(resoutbound.rows.length=="0"){
                                                                //           this.searchingalltabledata=JSON.parse(localStorage.getItem("headertabledata"));
                                                                //           // console.log(this.searchingalltabledata,"this.searchingalltabledata")
                                                                //          if(this.searchingalltabledata==''||this.searchingalltabledata==null||this.searchingalltabledata==undefined||this.searchingalltabledata.length=='0'){
                                                                //         //  let dataheader={
                                                                //         //    main:tblinboundres.rows.item(0),
                                                                //         //    details:this.headerdatapush
                                                                //         //  }
                                                                //          let dataheader=this.headerdatapush;
                                                                //         //  let datapush:any=[];                                   
                                                                //         //  datapush.push(dataheader);
                                                                //         //  // console.log(datapush);
                                                                //          localStorage.setItem("headertabledata",JSON.stringify(dataheader));
                                                                //          this.nextlevelbreakchildcount("InBoundMain","");
                                                                //         }else{
                                                                //         this.searchingalltabledata=JSON.parse(localStorage.getItem("headertabledata"));
                                                                //         let newheaderarray:any=[];
                                                                //         // console.log(this.searchingalltabledata.length);
                                                                //         for(let k = 0; k<this.searchingalltabledata.length;k++){
                                                                //             newheaderarray.push(this.searchingalltabledata[k]);
                                                                //             // console.log(newheaderarray);
                                                                //         }
                                                                //       //   let dataheader={
                                                                //       //    main:tblinboundres.rows.item(0),
                                                                //       //    details:this.headerdatapush
                                                                //       //  };
                                                                //       let dataheader=this.headerdatapush;
                                                                //       for(let u=0;u<dataheader.length;u++){
                                                                //         newheaderarray.push(dataheader[u]);
                                                                //         if((u+1)==dataheader.length){
                                                                //           // console.log( newheaderarray); 
                                                                //           localStorage.setItem("headertabledata",JSON.stringify(newheaderarray));
                                                                //           this.nextlevelbreakchildcount("InBoundMain","");
                                                                //         }
                                                                //       }
                                                                //        }
                                                                //         }
                                                                //          else{
                                                                //           let ismatch=0; 
                                                                //           // alert("bhavani");
                                                                //           // console.log(resoutbound.rows.length,"length");
                                                                //           for(let f=0;f<resoutbound.rows.length;f++){
                                                                //             // console.log(resoutbound.rows.item(f).OuterId,"outerid"); 
                                                                //              for(let r=0;r<this.headerdatapush.length;r++){
                                                                //                // console.log(this.headerdatapush[r],"this.headerdatapush[r]");
                                                                //                if(this.headerdatapush[r].InnerId==resoutbound.rows.item(f).OuterId){ 
                                                                //                 ismatch=1;
                                                                //                }else  if(this.headerdatapush[r].OuterId==resoutbound.rows.item(f).OuterId){ 
                                                                //                 ismatch=1;
                                                                //                }
                                                                //               }
                                                                //              if((f+1)==resoutbound.rows.length){
                                                                //                if(ismatch==1){
                                                                //                  alert("this id already outbounded"); 
                                                                //                  this.outboundform.controls['OuterId'].reset();
                                                                //                }else{
                                                                //                 this.searchingalltabledata=JSON.parse(localStorage.getItem("headertabledata"));
                                                                //                 // console.log(this.searchingalltabledata,"this.searchingalltabledata")
                                                                //                if(this.searchingalltabledata==''||this.searchingalltabledata==null||this.searchingalltabledata==undefined||this.searchingalltabledata.length=='0'){
                                                                //               //  let dataheader={
                                                                //               //    main:tblinboundres.rows.item(0),
                                                                //               //    details:this.headerdatapush
                                                                //               //  }
                                                                //                let dataheader=this.headerdatapush;
                                                                //               //  let datapush:any=[];                                   
                                                                //               //  datapush.push(dataheader);
                                                                //               //  // console.log(datapush);
                                                                //                localStorage.setItem("headertabledata",JSON.stringify(dataheader));
                                                                //                this.nextlevelbreakchildcount("InBoundMain","");
                                                                //               }else{
                                                                //               this.searchingalltabledata=JSON.parse(localStorage.getItem("headertabledata"));
                                                                //               let newheaderarray:any=[];
                                                                //               // console.log(this.searchingalltabledata.length);
                                                                //               for(let k = 0; k<this.searchingalltabledata.length;k++){
                                                                //                   newheaderarray.push(this.searchingalltabledata[k]);
                                                                //                   // console.log(newheaderarray);
                                                                //               }
                                                                //             //   let dataheader={
                                                                //             //    main:tblinboundres.rows.item(0),
                                                                //             //    details:this.headerdatapush
                                                                //             //  };
                                                                //             let dataheader=this.headerdatapush;
                                                                //       for(let u=0;u<dataheader.length;u++){
                                                                //         newheaderarray.push(dataheader[u]);
                                                                //         if((u+1)==dataheader.length){
                                                                //           // console.log( newheaderarray); 
                                                                //           localStorage.setItem("headertabledata",JSON.stringify(newheaderarray));
                                                                //           this.nextlevelbreakchildcount("InBoundMain","");
                                                                //         }
                                                                //       }
                                                                //              }
                                                                //             }
                                                                //              }
                                                                //             }
                                                                //            }                           
                                                                //          })
                                                                //        }
                                                                //        }
                                                                //     }
                                                                //    })  
                                                                //     //end  new checking 29th oct  
                                                                // } 
                                                                else if (tblinboundres1.rows.length != "0") {
                                                                    let header = tblinboundres1.rows.item(0).Header;
                                                                    this.sqlservice.getheadercountininnerids(header).then((headercount) => {
                                                                        if (headercount.rows.length > 1) {
                                                                            this.sqlservice.checkininneridsinoutbound(OuterId).then((headercount1) => {
                                                                                if (headercount1.rows.length == "0") {
                                                                                    this.sqlservice.getlocalstoredata(this.SapId, this.outboundform.value.OuterId).then((localstoredata) => {
                                                                                        if (localstoredata.rows.length == "0") {
                                                                                            this.sqlservice.getheaderInboundMain(header).then((headercount1) => {
                                                                                                //debugger;
                                                                                                if (headercount1.rows.length != "0") {
                                                                                                    let productId = headercount1.rows.item(0).ItemId;
                                                                                                    alert("success4");
                                                                                                    this.breakchildcount("InBoundDetail", productId);
                                                                                                }
                                                                                            });
                                                                                            // sapid,palletid,outerid,innerid,date
                                                                                            // for(let m=0;m<this.headerdatapush.length;m++){
                                                                                            // this.sqlservice.inslocalstoredata(this.SapId,this.headerdatapush.rows.item(0).palletid,this.outboundform.value.OuterId,'',new Date()).then((localstoredata:any)=>{
                                                                                            // });
                                                                                            // // console.log();
                                                                                            // }
                                                                                            // this.nextlevelbreakchildcount("PalletMain","");
                                                                                        }
                                                                                        else {
                                                                                            alert("this id already outbounded");
                                                                                            this.outboundform.controls['OuterId'].reset();
                                                                                        }
                                                                                    });
                                                                                }
                                                                                else {
                                                                                    alert("Aleady Outbounded");
                                                                                    this.outboundform.controls['OuterId'].reset();
                                                                                }
                                                                            });
                                                                        }
                                                                        else {
                                                                            alert("Can't Break Single Child.");
                                                                            this.outboundform.controls['OuterId'].reset();
                                                                        }
                                                                    });
                                                                }
                                                                else {
                                                                    alert("No Information Found About OuterId.");
                                                                    this.outboundform.controls['OuterId'].reset();
                                                                }
                                                                //                           else if(tblinboundres1.rows.length!="0"){
                                                                //                             let header= tblinboundres1.rows.item(0).Header;              
                                                                //                             this.sqlservice.getheadercountininnerids(header).then((headercount:any)=>{
                                                                //                               //debugger;
                                                                //                               if(headercount.rows.length>1){
                                                                //                                 this.sqlservice.getheaderInboundMain(header).then((headercount1:any)=>{
                                                                //                                   //debugger;
                                                                //                                   if(headercount1.rows.length!="0"){
                                                                //                                     let productId=headercount1.rows.item(0).ItemId;
                                                                //                                      // change start 02 nov     
                                                                //                              this.sqlservice.fororderdetailsInBoundMain(tblinboundres1.rows.item(0).Header).then((headerformain:any)=>{
                                                                //                               if(headerformain.rows.length=="0"){
                                                                //                               }else{
                                                                //                                this.sqlservice.fororderdetailsInboundDetails(tblinboundres1.rows.item(0).Header).then((headerdetails:any)=>{
                                                                //                                 this.headerdatapush=[];
                                                                //                                 this.headerdatapush.push(headerformain.rows.item(0));
                                                                //                                 // console.log("this.headerdatapush",this.headerdatapush);
                                                                //                                 for(let i=0;i<headerdetails.rows.length;i++){
                                                                //                                   this.headerdatapush.push(headerdetails.rows.item(i));
                                                                //                                   // console.log("this.headerdatapush",this.headerdatapush);
                                                                //                                   if((i+1)==headerdetails.rows.length){
                                                                //                                   this.sqlservice.fororderdetailsOutBoundMain(this.warehousedetails.Wid,'').then((resoutbound:any)=>{
                                                                //                                     if(resoutbound.rows.length=="0"){
                                                                //                                       this.searchingalltabledata=JSON.parse(localStorage.getItem("headertabledata"));
                                                                //                                       // console.log(this.searchingalltabledata,"this.searchingalltabledata")
                                                                //                                          if(this.searchingalltabledata==''||this.searchingalltabledata==null||this.searchingalltabledata==undefined||this.searchingalltabledata.length=='0'){
                                                                //                                          let dataheader=this.headerdatapush;
                                                                //                                          localStorage.setItem("headertabledata",JSON.stringify(dataheader));
                                                                //                                          this.breakchildcount("InBoundDetail",productId)
                                                                //                                         }else{
                                                                //                                         this.searchingalltabledata=JSON.parse(localStorage.getItem("headertabledata"));
                                                                //                                         let newheaderarray:any=[];
                                                                //                                         // console.log(this.searchingalltabledata.length);
                                                                //                                         for(let k = 0; k<this.searchingalltabledata.length;k++){
                                                                //                                             newheaderarray.push(this.searchingalltabledata[k]);
                                                                //                                             // console.log(newheaderarray);
                                                                //                                         }
                                                                //                                       //   let dataheader={
                                                                //                                       //    main:headerformain.rows.item(0),
                                                                //                                       //    details:this.headerdatapush
                                                                //                                       //  }
                                                                //                                       let dataheader=this.headerdatapush;
                                                                //                                       for(let u=0;u<dataheader.length;u++){
                                                                //                                         newheaderarray.push(dataheader[u]);
                                                                //                                         if((u+1)==dataheader.length){
                                                                //                                           // console.log( newheaderarray); 
                                                                //                                           localStorage.setItem("headertabledata",JSON.stringify(newheaderarray));
                                                                //                                           this.breakchildcount("InBoundDetail",productId)
                                                                //                                         }
                                                                //                                       }
                                                                //                                        }
                                                                //                                     }else{
                                                                //                                       let ismatch=0; 
                                                                // // console.log(resoutbound.rows.length,"length");
                                                                // for(let f=0;f<resoutbound.rows.length;f++){
                                                                //     // console.log(resoutbound.rows.item(f).OuterId,"outerid"); 
                                                                //     for(let r=0;r<this.headerdatapush.length;r++){
                                                                //         // console.log(this.headerdatapush[r]);
                                                                //         if(this.headerdatapush[r].InnerId==resoutbound.rows.item(f).OuterId){ 
                                                                //         ismatch=1;
                                                                //         }else  if(this.headerdatapush[r].OuterId==resoutbound.rows.item(f).OuterId){ 
                                                                //         ismatch=1;
                                                                //         }
                                                                //     }
                                                                //     if((f+1)==resoutbound.rows.length){
                                                                //         if(ismatch==1){
                                                                //         alert("this id already outbounded"); 
                                                                //         this.outboundform.controls['OuterId'].reset();
                                                                //         }else{
                                                                //         this.searchingalltabledata=JSON.parse(localStorage.getItem("headertabledata"));
                                                                //         // console.log(this.searchingalltabledata,"this.searchingalltabledata")
                                                                //             if(this.searchingalltabledata==''||this.searchingalltabledata==null||this.searchingalltabledata==undefined||this.searchingalltabledata.length=='0'){
                                                                //             let dataheader=this.headerdatapush;
                                                                //             localStorage.setItem("headertabledata",JSON.stringify(dataheader));
                                                                //             this.breakchildcount("InBoundDetail",productId)
                                                                //           }else{
                                                                //         this.searchingalltabledata=JSON.parse(localStorage.getItem("headertabledata"));
                                                                //         let newheaderarray:any=[];
                                                                //         // console.log(this.searchingalltabledata.length);
                                                                //         for(let k = 0; k<this.searchingalltabledata.length;k++){
                                                                //             newheaderarray.push(this.searchingalltabledata[k]);
                                                                //             // console.log(newheaderarray);
                                                                //         } 
                                                                //         let dataheader=this.headerdatapush;
                                                                //         for(let u=0;u<dataheader.length;u++){
                                                                //         newheaderarray.push(dataheader[u]);
                                                                //         if((u+1)==dataheader.length){
                                                                //             // console.log( newheaderarray); 
                                                                //             localStorage.setItem("headertabledata",JSON.stringify(newheaderarray));
                                                                //             this.breakchildcount("InBoundDetail",productId)
                                                                //         }
                                                                //         }
                                                                //         }
                                                                //        }
                                                                //     }
                                                                // }
                                                                //                                     }
                                                                //                                     })
                                                                //                                       }
                                                                //                                       }
                                                                //                                    })
                                                                //                               } 
                                                                //                             })         
                                                                //                           //end  new checking 29th oct  
                                                                //                                     // this.breakchildcount("InBoundDetail",productId)
                                                                //                                  } else{
                                                                //                                     alert("Case other than in shipment.");
                                                                //                                       this.outboundform.controls['OuterId'].reset();
                                                                //                                   }
                                                                //                                 })
                                                                //                               }else{
                                                                //                                 alert("Can't Break Single Child.");
                                                                //                                 this.outboundform.controls['OuterId'].reset();
                                                                //                               }
                                                                //                             })
                                                                //                           }else{
                                                                //                             alert("No Information Found About OuterId.");
                                                                //                               this.outboundform.controls['OuterId'].reset();
                                                                //                           }
                                                            });
                                                        });
                                                    });
                                                });
                                            }
                                            else {
                                                alert("Broken / Lost case cannot be transferred.");
                                                this.outboundform.controls['OuterId'].reset();
                                            }
                                        });
                                    }
                                    else {
                                        alert("Broken / Lost pallet cannot be transferred.");
                                        this.outboundform.controls['OuterId'].reset();
                                    }
                                });
                            }
                            else {
                                alert("This ID is waiting for Pending EXCESS Setoff.");
                                this.outboundform.controls['OuterId'].reset();
                            }
                        });
                    }
                    else {
                        alert("This ID is waiting for Pending EXCESS Setoff");
                        this.outboundform.controls['OuterId'].reset();
                    }
                });
            }
            else {
                alert("Entered OuterId Already Exists in OutBoundDetail Table.");
                this.outboundform.controls['OuterId'].reset();
            }
        });
    }
    breakchildcount(value, value2) {
        return (0,tslib__WEBPACK_IMPORTED_MODULE_7__.__awaiter)(this, void 0, void 0, function* () {
            // console.log(value);
            let value1 = value;
            let value3 = value2;
            const alert = yield this.alertController.create({
                header: 'OutBound.',
                message: 'Are You Want To Break Child Count?',
                buttons: [{
                        text: 'cancel',
                        handler: () => {
                            // let header=this.headerdatapush[0].Header; 
                            // const items = JSON.parse(localStorage.getItem('headertabledata'));
                            //  const filtered = items.filter(item => item.Header !==  header);
                            //  localStorage.setItem('headertabledata', JSON.stringify(filtered));
                            this.outboundform.controls['OuterId'].reset();
                            this.myInput.setFocus();
                        }
                    }, {
                        text: 'ok',
                        handler: () => {
                            this.nextlevelbreakchildcount(value1, value3);
                        }
                    }]
            });
            yield alert.present();
        });
    }
    deleteFromPallet(value1) {
        this.sqlservice.deletePalletDetailsData(value1).then((res) => {
            this.sqlservice.deletePalletMainData(value1).then((res1) => {
                let outerid = this.palletiddata;
                var today = new Date();
                var date = today.getFullYear() + '-' + (today.getMonth() + 1) + '-' + today.getDate();
                var time = today.getHours() + ':' + today.getMinutes() + ':' + today.getSeconds();
                this.createdon = date + ' ' + time;
                for (let b = 0; b < this.palletbreakouterids.length; b++) {
                    this.sqlservice.InserttblBreakages(outerid, this.createdon, this.datatype, this.palletbreakouterids[b].OuterId).then((res3) => {
                        // alert("saved in progress.");
                        // this.modal.dismiss({ 
                        //   'dismissed': true,
                        //   componentProps: { notopen: "false" },
                        //   }); 
                        this.outboundform.reset();
                    });
                }
            });
        });
    }
    insertInbound(itemid, outerid, IsUpdated) {
        this.sqlservice.inserttblInBoundMain(this.header, itemid, outerid, this.warehousedetails.Wid, this.userlogindetails.UserName, this.warehousedetails.StoreLocation, IsUpdated).then((res) => {
            this.sqlservice.inserttblInBoundDetail(this.header, outerid, "1").then((res) => {
                //  this.modal.dismiss({ 
                //     'dismissed': true,
                //     componentProps: { notopen: "false" },
                //     });  
                this.outboundform.reset();
            }).catch((err) => {
                // console.log(err)
            });
        });
    }
    nextlevelbreakchildcount(value, value1) {
        // alert("in progress..");
        this.outeriddata = JSON.parse(localStorage.getItem("outbounddatasavedlocal"));
        this.userlogindetails = JSON.parse(localStorage.getItem("warehouseloginDetails"));
        if (value == "InBoundDetail") {
            this.datatype = "case";
            let IsUpdated = 0;
            // let outerid=this.outboundform.value.OuterId;
            // let itemid=value1;
            //debugger;
            // this.outeriddata=JSON.parse(localStorage.getItem("outbounddatasavedlocal"));
            // let OutBoundpushtoarray=[];
            if (this.outeriddata == null || this.outeriddata == '' || this.outeriddata == undefined) {
                let data = { type: this.datatype, OutboundId: this.outboundform.value.OuterId };
                // this.outeriddata.push(data);
                localStorage.setItem("outbounddatasavedlocal", JSON.stringify([data]));
                this.insertInbound(value1, this.outboundform.value.OuterId, IsUpdated);
            }
            else {
                // let ismatch =_.some(this.outeriddata,{OutboundId:this.outboundform.value.OuterId})
                // if(ismatch){
                //  alert("Pallet /Case  already exsits.");
                //  this.outboundform.controls['OuterId'].reset();
                // }else{
                let data = { type: this.datatype, OutboundId: this.outboundform.value.OuterId };
                this.outeriddata.push(data);
                localStorage.setItem("outbounddatasavedlocal", JSON.stringify(this.outeriddata));
                this.insertInbound(value1, this.outboundform.value.OuterId, IsUpdated);
                //  this.modal.dismiss({ 
                //   'dismissed': true,
                //   componentProps: { notopen: "false" },
                //   });
                this.outboundform.reset();
                // }
                // let countinnerid = JSON.parse(localStorage.getItem("outbounddatasavedlocal"))
                // // console.log(countinnerid);
                // let ismatch=0;
                // for(let i=0;i<countinnerid.length;i++){
                // // console.log(countinnerid[i])
                // if(countinnerid[i].OutboundId==this.outboundform.value.OuterId){
                //     ismatch=1;
                // }
                // if((i+1)==countinnerid.length){
                //     if(ismatch==1){
                //     alert("Pallet /Case  already exsits.");
                //     this.outboundform.controls['OuterId'].reset();
                // }else{
                //     // checking scanned id in local memory is not equal
                // let newoutboundidarray:any=[]
                // for(let i = 0; i<countinnerid.length;i++){
                //     newoutboundidarray.push(countinnerid[i])
                // }
                // let data= {type:this.datatype,OutboundId:this.outboundform.value.OuterId};         
                // newoutboundidarray.push(data);
                // // console.log(newoutboundidarray); 
                // localStorage.setItem("outbounddatasavedlocal",JSON.stringify(newoutboundidarray));
                // this.sqlservice.inserttblInBoundMain(this.header,itemid,outerid,this.warehousedetails.Wid,this.userlogindetails.UserName,this.warehousedetails.StoreLocation,IsUpdated).then((res:any)=>{
                //   //debugger; 
                //   //  // console.log(res);
                //   //  // console.log(res.insertId);
                //     // let header=res.insertId;
                //     this.sqlservice.inserttblInBoundDetail(this.header,outerid,"1").then((res:any)=>{
                //      this.modal.dismiss({ 
                //         'dismissed': true,
                //         componentProps: { notopen: "false" },
                //         });  
                //     }).catch((err:any)=>{
                //          // console.log(err)
                //        })
                //  })  
                // }
                // }
                // }
            }
        }
        else if (value == "PalletDetail") {
            this.datatype = "case";
            //---------------
            // this.outeriddata=JSON.parse(localStorage.getItem("outbounddatasavedlocal"));
            // let OutBoundpushtoarray=[];
            if (this.outeriddata == null || this.outeriddata == '' || this.outeriddata == undefined) {
                let data = { type: this.datatype, OutboundId: this.outboundform.value.OuterId };
                // this.outeriddata.push(data);
                localStorage.setItem("outbounddatasavedlocal", JSON.stringify([data]));
                this.sqlservice.getInboundData(this.outboundform.value.OuterId, this.warehousedetails.Wid, this.SapId).then((pd) => {
                    this.sqlservice.inslocalstoredata(pd).then((rr) => {
                        // console.log(rr);
                    });
                });
                this.deleteFromPallet(value1);
            }
            else {
                // let ismatch =_.some(this.outeriddata,{OutboundId:this.outboundform.value.OuterId})
                // if(ismatch){
                //  alert("Pallet /Case  already exsits.");
                //  this.outboundform.controls['OuterId'].reset();
                // }else{
                let data = { type: this.datatype, OutboundId: this.outboundform.value.OuterId };
                this.outeriddata.push(data);
                localStorage.setItem("outbounddatasavedlocal", JSON.stringify(this.outeriddata));
                this.deleteFromPallet(value1);
                //  this.modal.dismiss({ 
                //   'dismissed': true,
                //   componentProps: { notopen: "false" },
                //   });
                this.outboundform.reset();
                // }
                // let countinnerid = JSON.parse(localStorage.getItem("outbounddatasavedlocal"))
                //       // console.log(countinnerid);
                //       let ismatch=0;
                //       for(let i=0;i<countinnerid.length;i++){
                //       // console.log(countinnerid[i])
                //       if(countinnerid[i].OutboundId==this.outboundform.value.OuterId){
                //           ismatch=1;
                //       }
                //       if((i+1)==countinnerid.length){
                //           if(ismatch==1){
                //           alert("Pallet /Case  already exsits.");
                //             this.outboundform.controls['OuterId'].reset();
                //           }else{
                //           // checking scanned id in local memory is not equal
                //           let newoutboundidarray:any=[]
                //           for(let i = 0; i<countinnerid.length;i++){
                //               newoutboundidarray.push(countinnerid[i])
                //           }
                //           let data= {type:this.datatype,OutboundId:this.outboundform.value.OuterId};         
                //           newoutboundidarray.push(data);
                //           // console.log(newoutboundidarray); 
                //           localStorage.setItem("outbounddatasavedlocal",JSON.stringify(newoutboundidarray));
                //           this.sqlservice.deletePalletDetailsData(value1).then((res:any)=>{
                //             this.sqlservice.deletePalletMainData(value1).then((res1:any)=>{
                //                let outerid=this.palletiddata;
                //               var today = new Date();
                //               var date = today.getFullYear()+'-'+(today.getMonth()+1)+'-'+today.getDate();
                //               var time = today.getHours()+':'+today.getMinutes()+':'+today.getSeconds();
                //                this.createdon=date + ' '+ time; 
                //                for(let b=0;b<this.palletbreakouterids.length;b++){
                //                 this.sqlservice.InserttblBreakages(outerid, this.createdon,this.datatype,this.palletbreakouterids[b].OuterId).then((res3:any)=>{
                //                   // alert("saved in progress.");
                //                   this.modal.dismiss({ 
                //                     'dismissed': true,
                //                     componentProps: { notopen: "false" },
                //                     }); 
                //                 })
                //               }
                //             })
                //           })
                //         }
                //   }
                // }
            }
        }
        else if (value == "PalletMain") {
            this.datatype = "pallet";
            //  alert("else in progress.");
            //  let OutBoundpushtoarray=[];
            if (this.outeriddata == null || this.outeriddata == '' || this.outeriddata == undefined) {
                let data = { type: this.datatype, OutboundId: this.outboundform.value.OuterId };
                //  this.outeriddata.push(data);
                localStorage.setItem("outbounddatasavedlocal", JSON.stringify([data]));
                //  this.modal.dismiss({ 
                //   'dismissed': true,
                //   componentProps: { notopen: "false" },
                //   });
                this.outboundform.reset();
            }
            else {
                //  let countinnerid = JSON.parse(localStorage.getItem("outbounddatasavedlocal"))
                //  // console.log(countinnerid);
                //  let ismatch=0;
                //  let ismatch =_.some(this.outeriddata,{OutboundId:this.outboundform.value.OuterId})
                //  if(ismatch){
                //   alert("Pallet /Case  already exsits.");
                //   this.outboundform.controls['OuterId'].reset();
                //  }else{
                let data = { type: this.datatype, OutboundId: this.outboundform.value.OuterId };
                this.outeriddata.push(data);
                localStorage.setItem("outbounddatasavedlocal", JSON.stringify(this.outeriddata));
                // this.modal.dismiss({ 
                //  'dismissed': true,
                //  componentProps: { notopen: "false" },
                //  });
                this.outboundform.reset();
                //  }
                //  for(let i=0;i<countinnerid.length;i++){
                //  // console.log(countinnerid[i])
                //  if(countinnerid[i].OutboundId==this.outboundform.value.OuterId){
                //      ismatch=1;
                //  }
                //      if((i+1)==countinnerid.length){
                //          if(ismatch==1){
                //          alert("Pallet /Case  already exsits.");
                //            this.outboundform.controls['OuterId'].reset();
                //          }else{
                //          // checking scanned id in local memory is not equal
                //         //  let newoutboundidarray:any=[]
                //         //  for(let i = 0; i<countinnerid.length;i++){
                //         //      newoutboundidarray.push(countinnerid[i])
                //         //  }
                //          let data= {type:this.datatype,OutboundId:this.outboundform.value.OuterId};         
                //          countinnerid.push(data);
                //         //  // console.log(newoutboundidarray); 
                //          localStorage.setItem("outbounddatasavedlocal",JSON.stringify(countinnerid));
                //          this.modal.dismiss({ 
                //           'dismissed': true,
                //           componentProps: { notopen: "false" },
                //           });
                //        }
                //  }
                //  }
            }
        }
        else {
            this.datatype = "case";
            // this.outeriddata=JSON.parse(localStorage.getItem("outbounddatasavedlocal"));
            // let OutBoundpushtoarray=[];
            if (this.outeriddata == null || this.outeriddata == '' || this.outeriddata == undefined) {
                let data = { type: this.datatype, OutboundId: this.outboundform.value.OuterId };
                // this.outeriddata.push(data);
                localStorage.setItem("outbounddatasavedlocal", JSON.stringify([data]));
                // this.modal.dismiss({ 
                //  'dismissed': true,
                //  componentProps: { notopen: "false" },
                //  });
                this.outboundform.reset();
            }
            else {
                // let ismatch =_.some(this.outeriddata,{OutboundId:this.outboundform.value.OuterId})
                // if(ismatch){
                //  alert("Pallet /Case  already exsits.");
                //  this.outboundform.controls['OuterId'].reset();
                // }else{
                let data = { type: this.datatype, OutboundId: this.outboundform.value.OuterId };
                this.outeriddata.push(data);
                localStorage.setItem("outbounddatasavedlocal", JSON.stringify(this.outeriddata));
                //  this.modal.dismiss({ 
                //   'dismissed': true,
                //   componentProps: { notopen: "false" },
                //   });
                this.outboundform.reset();
                // }
                //       let countinnerid = JSON.parse(localStorage.getItem("outbounddatasavedlocal"))
                //       // console.log(countinnerid);
                //       let ismatch=0;
                //       for(let i=0;i<countinnerid.length;i++){
                //       // console.log(countinnerid[i])
                //       if(countinnerid[i].OutboundId==this.outboundform.value.OuterId){
                //           ismatch=1;
                //       }
                //       if((i+1)==countinnerid.length){
                //           if(ismatch==1){
                //           alert("Pallet /Case  already exsits.");
                //           this.outboundform.controls['OuterId'].reset();
                //           }else{
                //           // checking scanned id in local memory is not equal
                //           let newoutboundidarray:any=[]
                //           for(let i = 0; i<countinnerid.length;i++){
                //               newoutboundidarray.push(countinnerid[i])
                //           }
                //           let data= {type:this.datatype,OutboundId:this.outboundform.value.OuterId};         
                //           newoutboundidarray.push(data);
                //           // console.log(newoutboundidarray); 
                //           localStorage.setItem("outbounddatasavedlocal",JSON.stringify(newoutboundidarray));
                //           this.modal.dismiss({ 
                //            'dismissed': true,
                //            componentProps: { notopen: "false" },
                //            });
                //         }
                //   }
                // }
            }
        }
    }
    onlinebreakchildcount(data, refromsapapi) {
        return (0,tslib__WEBPACK_IMPORTED_MODULE_7__.__awaiter)(this, void 0, void 0, function* () {
            const alert = yield this.alertController.create({
                header: 'OutBound.',
                message: 'Are You Want To Break Child Count?',
                buttons: [{
                        text: 'No',
                        handler: () => {
                            //  const items = JSON.parse(localStorage.getItem('headertabledata'));
                            //  const filtered = items.filter(item => item.Header !==  this.headerbhavani);
                            //  localStorage.setItem('headertabledata', JSON.stringify(filtered));
                        }
                    }, {
                        text: 'Yes',
                        handler: () => {
                            this.onlinenextlevelbreakchildcount(data, refromsapapi);
                        }
                    }]
            });
            yield alert.present();
        });
    }
    onlinenextlevelbreakchildcount(data, resfromsapid) {
        let d = new Date();
        ///////////////////
        // this.sqlservice.getlocalstoredata(this.SapId,this.outboundform.value.OuterId).then((localstoredatan:any)=>{
        //   // console.log(localstoredatan.rows,'getlocalstoredataN')
        // })
        this.api.getlocalstoragedata({
            outerid: this.outboundform.value.OuterId,
            warehouseid: this.warehousedetails.Wid,
            sapid: this.SapId,
            date: d
        }).subscribe((ress2) => (0,tslib__WEBPACK_IMPORTED_MODULE_7__.__awaiter)(this, void 0, void 0, function* () {
            // console.log(ress2,'getlocalstoragedata_dtl');
            if (ress2.status == "success") {
                yield this.sqlservice.inslocalstoredata2(ress2['Data']);
                this.api.deletelocalstoragedata({
                    OuterId: this.outboundform.value.OuterId,
                    WareHouseId: this.warehousedetails.Wid
                }).subscribe((res) => {
                    this.checkingonlinenextlevel(data, resfromsapid);
                });
            }
            else {
                alert("error..");
            }
        }));
        // this.sqlservice.getlocalstoredata(this.SapId,this.outboundform.value.OuterId).then((localstoredata:any)=>{
        //   // console.log(localstoredata.rows,'getlocalstoredata')
        //   // console.log(this.SapId,'SapId')
        //   if(localstoredata.rows.length=="0"){
        //   }
        //   else{
        //     alert("this id already outbounded"); 
        //     this.outboundform.controls['OuterId'].reset();
        //   }
        // });
        ///////////////
        // this.api.getlocalstoragedata({
        //   outerid :this.outboundform.value.OuterId,
        //   warehouseid:this.warehousedetails.Wid,
        //   sapid:this.SapId,
        //   date:d
        //   }).subscribe(async (ress2:any)=>{
        //     // console.log(ress2,'getlocalstoragedata_dtl');
        //     if(ress2.status=="success"){
        //       await this.sqlservice.inslocalstoredata2(ress2['Data']);
        //       this.checkingonlinenextlevel(data,resfromsapid);
        //     }else{
        //       alert("error..");
        //     }
        //   })
        // this.outeriddata=JSON.parse(localStorage.getItem("outbounddatasavedlocal"));
        // if(this.outeriddata==null||this.outeriddata==''||this.outeriddata==undefined){
        //  this.checkingonlinenextlevel(data,resfromsapid);
        // }else{
        //   let countinnerid = JSON.parse(localStorage.getItem("outbounddatasavedlocal"))
        //   // console.log(countinnerid);
        //   let ismatch=0;
        //   for(let i=0;i<countinnerid.length;i++){
        //   // console.log(countinnerid[i])
        //   if(countinnerid[i].OutboundId==this.outboundform.value.OuterId){
        //       ismatch=1;
        //   }
        //   if((i+1)==countinnerid.length){
        //       if(ismatch==1){
        //       alert("Pallet /Case  already exsits.");
        //         this.outboundform.controls['OuterId'].reset();
        //       }else{
        // this.checkingonlinenextlevel(data,resfromsapid);
        //           }
        //     }
        //   }
        // }
    }
    checkingonlinenextlevel(data, resfromsapid) {
        this.sqlservice.gettblCodePrefixeswid(this.warehousedetails.Wid).then((warehousedata) => {
            this.HeaderPrefix = warehousedata.rows.item(0).HeaderPrefix;
            this.Header = warehousedata.rows.item(0).Header;
            this.header = this.HeaderPrefix + this.Header;
        });
        this.value = [];
        this.value1 = [];
        // // console.log(data,resfromsapid.FtpDetailsData[0].Destination2);
        // // console.log(resfromsapid);  
        for (let i = 0; i < resfromsapid.InBoundDetailsData.length; i++) {
            this.value.push(resfromsapid.InBoundDetailsData[i].InnerId);
            if ((i + 1) == resfromsapid.InBoundDetailsData.length) {
                this.value1 = this.value;
                // console.log(this.value1,"this.value1");
                // // 8th nov 
                var today = new Date();
                var date = today.getFullYear() + '-' + (today.getMonth() + 1) + '-' + today.getDate();
                var time = today.getHours() + ':' + today.getMinutes() + ':' + today.getSeconds();
                // console.log(date + ' '+ time);
                this.createdon = date + ' ' + time;
                //debugger;
                // console.log(resfromsapid.FtpDetailsData[0].Destination2);
                if (resfromsapid.FtpDetailsData[0].Destination2 != "---") {
                    //debugger;
                    //  this.api.destinationuser({UserID:resfromsapid.FtpDetailsData[0].Destination2}).subscribe((resusers:any)=>{
                    //debugger;
                    // console.log(resusers);
                    //  if(resusers.message=="Data Exists."){
                    // console.log(resusers.Data.UserName);
                    // console.log(this.header,'this.headerk')
                    // console.log(this.header+1,'this.headerk+1')
                    // console.log(this.Header,'this.Headerk');
                    // let headnum = this.Header + i;
                    // let headerr = this.HeaderPrefix + headnum;
                    // console.log(headnum,'headnum')
                    // console.log(headerr,'.headerrk');
                    let dataserver = {
                        Header: this.header,
                        //  Header:headerr,
                        ProductCode: resfromsapid.InBoundMainData.ItemId,
                        PickDate: this.createdon,
                        OuterId: resfromsapid.InBoundMainData.OuterId,
                        //  UserName:resusers.Data.UserName?resusers.Data.UserName:resfromsapid.FtpDetailsData[0].Destination2,
                        UserName: resfromsapid.FtpDetailsData[0].Destination2,
                        WareHouseId: resfromsapid.InBoundMainData.WareHouseId,
                        InnerId: this.value1
                    };
                    // console.log(dataserver);
                    this.api.insertingpartnerInboundData(dataserver).subscribe((respartnerdata) => {
                        if (respartnerdata.message == "Data inserted successfully!") {
                            if (data.tablename == "tblInBoundMain") {
                                console.log('on1');
                                this.datatype = data.datatype;
                                this.outeriddata = JSON.parse(localStorage.getItem("outbounddatasavedlocal"));
                                if (this.outeriddata == null || this.outeriddata == '' || this.outeriddata == undefined) {
                                    localStorage.setItem("outbounddatasavedlocal", JSON.stringify([{ type: this.datatype, OutboundId: this.outboundform.value.OuterId }]));
                                    this.sqlservice.updatecompanies(this.Header + 1, this.warehousedetails.Wid);
                                    //  this.modal.dismiss({ 
                                    //   'dismissed': true,
                                    //   componentProps: { notopen: "false" },
                                    //   });
                                    this.outboundform.reset();
                                }
                                else {
                                    console.log('on2');
                                    //  let countinnerid = JSON.parse(localStorage.getItem("outbounddatasavedlocal"))
                                    //  // console.log(countinnerid);
                                    //  let ismatch=0;
                                    //  let ismatch =_.some(this.outeriddata,{OutboundId:this.outboundform.value.OuterId})
                                    //  if(ismatch){
                                    //   alert("Pallet /Case  already exsits.");
                                    //   this.outboundform.controls['OuterId'].reset();
                                    //  }else{
                                    let data = { type: this.datatype, OutboundId: this.outboundform.value.OuterId };
                                    this.outeriddata.push(data);
                                    localStorage.setItem("outbounddatasavedlocal", JSON.stringify(this.outeriddata));
                                    this.sqlservice.updatecompanies(this.Header + 1, this.warehousedetails.Wid);
                                    //  this.modal.dismiss({ 
                                    //  'dismissed': true,
                                    //  componentProps: { notopen: "false" },
                                    //  });
                                    this.outboundform.reset();
                                    //  }
                                    //        for(let i=0;i<countinnerid.length;i++){
                                    //       //  // console.log(countinnerid[i])
                                    //        if(countinnerid[i].OutboundId==this.outboundform.value.OuterId){
                                    //            ismatch=1;
                                    //        }
                                    //        if((i+1)==countinnerid.length){
                                    //            if(ismatch==1){
                                    //            alert("Pallet /Case  already exsits.");
                                    //            this.outboundform.controls['OuterId'].reset();
                                    //            }else{
                                    //            // checking scanned id in local memory is not equal
                                    //            let newoutboundidarray:any=[]
                                    //            for(let i = 0; i<countinnerid.length;i++){
                                    //                newoutboundidarray.push(countinnerid[i])
                                    //            }
                                    //            let data= {type:this.datatype,OutboundId:this.outboundform.value.OuterId};         
                                    //            newoutboundidarray.push(data);
                                    //            // console.log(newoutboundidarray); 
                                    //             localStorage.setItem("outbounddatasavedlocal",JSON.stringify(newoutboundidarray));
                                    //             this.sqlservice.updatecompanies(this.Header+1,this.warehousedetails.Wid);
                                    //             this.modal.dismiss({ 
                                    //             'dismissed': true,
                                    //             componentProps: { notopen: "false" },
                                    //             });
                                    //          }
                                    //    }
                                    //  }
                                }
                            }
                            else if (data.tablename == "tblInBoundDetail") {
                                this.datatype = data.datatype;
                                let itemid = data.ItemId;
                                this.outeriddata = JSON.parse(localStorage.getItem("outbounddatasavedlocal"));
                                let OutBoundpushtoarray = [];
                                if (this.outeriddata == null || this.outeriddata == '' || this.outeriddata == undefined) {
                                    let data = { type: this.datatype, OutboundId: this.outboundform.value.OuterId };
                                    OutBoundpushtoarray.push(data);
                                    localStorage.setItem("outbounddatasavedlocal", JSON.stringify(OutBoundpushtoarray));
                                    var today = new Date();
                                    var date = today.getFullYear() + '-' + (today.getMonth() + 1) + '-' + today.getDate();
                                    var time = today.getHours() + ':' + today.getMinutes() + ':' + today.getSeconds();
                                    // console.log(date + ' '+ time);
                                    this.createdon = date + ' ' + time;
                                    let dataserver = {
                                        Header: this.header,
                                        Itemid: itemid,
                                        PickDate: this.createdon,
                                        OuterId: this.outboundform.value.OuterId,
                                        UserName: this.userlogindetails.UserName,
                                        WareHouseId: this.warehousedetails.Wid,
                                        StoreLocation: this.warehousedetails.StoreLocation,
                                        InnerId: [this.outboundform.value.OuterId]
                                    };
                                    // console.log(dataserver);
                                    //debugger;
                                    this.api.checkinboundmain(dataserver).subscribe((resfromserver) => {
                                        // console.log(resfromserver);  
                                        this.sqlservice.updatecompanies(this.Header + 1, this.warehousedetails.Wid);
                                        //  this.modal.dismiss({ 
                                        //    'dismissed': true,
                                        //    componentProps: { notopen: "false" },
                                        //  });
                                        this.outboundform.reset();
                                    });
                                }
                                else {
                                    let countinnerid = JSON.parse(localStorage.getItem("outbounddatasavedlocal"));
                                    // console.log(countinnerid);
                                    //  let ismatch=0;
                                    //  for(let i=0;i<countinnerid.length;i++){
                                    // console.log(countinnerid[i])
                                    //  if(countinnerid[i].OutboundId==this.outboundform.value.OuterId){
                                    //      ismatch=1;
                                    //  }
                                    //  if((i+1)==countinnerid.length){
                                    //  if(ismatch==1){
                                    //  alert("Pallet /Case  already exsits.");
                                    //  this.outboundform.controls['OuterId'].reset();
                                    //  }else{
                                    // checking scanned id in local memory is not equal
                                    let newoutboundidarray = [];
                                    for (let i = 0; i < countinnerid.length; i++) {
                                        newoutboundidarray.push(countinnerid[i]);
                                    }
                                    let data = { type: this.datatype, OutboundId: this.outboundform.value.OuterId };
                                    newoutboundidarray.push(data);
                                    // console.log(newoutboundidarray); 
                                    localStorage.setItem("outbounddatasavedlocal", JSON.stringify(newoutboundidarray));
                                    var today = new Date();
                                    var date = today.getFullYear() + '-' + (today.getMonth() + 1) + '-' + today.getDate();
                                    var time = today.getHours() + ':' + today.getMinutes() + ':' + today.getSeconds();
                                    // console.log(date + ' '+ time);
                                    this.createdon = date + ' ' + time;
                                    let dataserver = {
                                        Header: this.header,
                                        Itemid: itemid,
                                        PickDate: this.createdon,
                                        OuterId: this.outboundform.value.OuterId,
                                        UserName: this.userlogindetails.UserName,
                                        WareHouseId: this.warehousedetails.Wid,
                                        StoreLocation: this.warehousedetails.StoreLocation,
                                        InnerId: [this.outboundform.value.OuterId]
                                    };
                                    // console.log(dataserver);
                                    //debugger;
                                    this.api.checkinboundmain(dataserver).subscribe((resfromserver) => {
                                        // console.log(resfromserver);
                                        this.sqlservice.updatecompanies(this.Header + 1, this.warehousedetails.Wid);
                                        //  this.modal.dismiss({ 
                                        //    'dismissed': true,
                                        //    componentProps: { notopen: "false" },
                                        //    });
                                        this.outboundform.reset();
                                    });
                                    //  }
                                    //  }
                                    //  }
                                }
                            }
                            else if (data.tablename == "tblPalletMain") {
                                this.datatype = data.datatype;
                                this.outeriddata = JSON.parse(localStorage.getItem("outbounddatasavedlocal"));
                                let OutBoundpushtoarray = [];
                                if (this.outeriddata == null || this.outeriddata == '' || this.outeriddata == undefined) {
                                    let data = { type: this.datatype, OutboundId: this.outboundform.value.OuterId };
                                    OutBoundpushtoarray.push(data);
                                    localStorage.setItem("outbounddatasavedlocal", JSON.stringify(OutBoundpushtoarray));
                                    //  this.modal.dismiss({ 
                                    //   'dismissed': true,
                                    //   componentProps: { notopen: "false" },
                                    //   });
                                    this.outboundform.reset();
                                }
                                else {
                                    let countinnerid = JSON.parse(localStorage.getItem("outbounddatasavedlocal"));
                                    // console.log(countinnerid);
                                    //  let ismatch=0;
                                    //  for(let i=0;i<countinnerid.length;i++){
                                    // console.log(countinnerid[i])
                                    //  if(countinnerid[i].OutboundId==this.outboundform.value.OuterId){
                                    //      ismatch=1;
                                    //  }
                                    //  if((i+1)==countinnerid.length){
                                    //  if(ismatch==1){
                                    //  alert("Pallet /Case  already exsits.");
                                    //  this.outboundform.controls['OuterId'].reset();
                                    //  }else{
                                    // checking scanned id in local memory is not equal
                                    let newoutboundidarray = [];
                                    for (let i = 0; i < countinnerid.length; i++) {
                                        newoutboundidarray.push(countinnerid[i]);
                                    }
                                    let data = { type: this.datatype, OutboundId: this.outboundform.value.OuterId };
                                    newoutboundidarray.push(data);
                                    // console.log(newoutboundidarray); 
                                    localStorage.setItem("outbounddatasavedlocal", JSON.stringify(newoutboundidarray));
                                    //  this.modal.dismiss({ 
                                    //   'dismissed': true,
                                    //   componentProps: { notopen: "false" },
                                    //   });
                                    this.outboundform.reset();
                                    //  }
                                    //  }
                                    //  }
                                }
                            }
                            else if (data.tablename == "tblPalletDetails") {
                                this.datatype = data.datatype;
                                this.outeriddata = JSON.parse(localStorage.getItem("outbounddatasavedlocal"));
                                let OutBoundpushtoarray = [];
                                if (this.outeriddata == null || this.outeriddata == '' || this.outeriddata == undefined) {
                                    let data = { type: this.datatype, OutboundId: this.outboundform.value.OuterId };
                                    OutBoundpushtoarray.push(data);
                                    localStorage.setItem("outbounddatasavedlocal", JSON.stringify(OutBoundpushtoarray));
                                    this.api.deletepalletreleateddata({
                                        OuterId: this.outboundform.value.OuterId
                                    }).subscribe((resdeletepallet) => {
                                        if (resdeletepallet.status == "success") {
                                            // this.modal.dismiss({ 
                                            //  'dismissed': true,
                                            //  componentProps: { notopen: "false" },
                                            //  });
                                            this.outboundform.reset();
                                        }
                                        else {
                                            alert("error..");
                                        }
                                    });
                                }
                                else {
                                    let countinnerid = JSON.parse(localStorage.getItem("outbounddatasavedlocal"));
                                    // console.log(countinnerid);
                                    //  let ismatch=0;
                                    //  for(let i=0;i<countinnerid.length;i++){
                                    //  console.log(countinnerid[i])
                                    //  if(countinnerid[i].OutboundId==this.outboundform.value.OuterId){
                                    //      ismatch=1;
                                    //  }
                                    //  if(ismatch==1){
                                    //   alert("Pallet /Case  already exsits.");
                                    //   this.outboundform.controls['OuterId'].reset();
                                    //   }
                                    //   else{
                                    // checking scanned id in local memory is not equal
                                    let newoutboundidarray = [];
                                    for (let i = 0; i < countinnerid.length; i++) {
                                        newoutboundidarray.push(countinnerid[i]);
                                    }
                                    let data = { type: this.datatype, OutboundId: this.outboundform.value.OuterId };
                                    newoutboundidarray.push(data);
                                    // console.log(newoutboundidarray); 
                                    localStorage.setItem("outbounddatasavedlocal", JSON.stringify(newoutboundidarray));
                                    this.api.deletepalletreleateddata({
                                        OuterId: this.outboundform.value.OuterId
                                    }).subscribe((resdeletepallet) => {
                                        if (resdeletepallet.status == "success") {
                                            //  this.modal.dismiss({ 
                                            //   'dismissed': true,
                                            //   componentProps: { notopen: "false" },
                                            //   });
                                            this.outboundform.reset();
                                        }
                                        else {
                                            alert("error..");
                                        }
                                    });
                                    // }
                                    //  if((i+1)==countinnerid.length){
                                    //    if(ismatch==1){
                                    //    alert("Pallet /Case  already exsits.");
                                    //    this.outboundform.controls['OuterId'].reset();
                                    //    }else{
                                    //    // checking scanned id in local memory is not equal
                                    //    let newoutboundidarray:any=[]
                                    //    for(let i = 0; i<countinnerid.length;i++){
                                    //        newoutboundidarray.push(countinnerid[i])
                                    //    }
                                    //    let data= {type:this.datatype,OutboundId:this.outboundform.value.OuterId};         
                                    //    newoutboundidarray.push(data);
                                    //    // console.log(newoutboundidarray); 
                                    //    localStorage.setItem("outbounddatasavedlocal",JSON.stringify(newoutboundidarray));
                                    //    this.api.deletepalletreleateddata({
                                    //      OuterId:this.outboundform.value.OuterId
                                    //    }).subscribe((resdeletepallet:any)=>{
                                    //      if(resdeletepallet.status=="success"){
                                    //         this.modal.dismiss({ 
                                    //          'dismissed': true,
                                    //          componentProps: { notopen: "false" },
                                    //          });
                                    //      }else{
                                    //        alert("error..");
                                    //      }
                                    //    })
                                    //  }
                                    //  }
                                    //  }
                                }
                            }
                        }
                        else {
                            alert("error in partnerinboundmain... ");
                        }
                    }, error => {
                        console.log(error);
                        alert("error in partnerinboundmain... ");
                    });
                    //  }else{
                    //    alert("Error While Fecthing UserName.");
                    //  }
                    //  })
                }
                else {
                    if (data.tablename == "tblInBoundMain") {
                        console.log('on3');
                        this.datatype = data.datatype;
                        this.outeriddata = JSON.parse(localStorage.getItem("outbounddatasavedlocal"));
                        let OutBoundpushtoarray = [];
                        if (this.outeriddata == null || this.outeriddata == '' || this.outeriddata == undefined) {
                            let data = { type: this.datatype, OutboundId: this.outboundform.value.OuterId };
                            OutBoundpushtoarray.push(data);
                            localStorage.setItem("outbounddatasavedlocal", JSON.stringify(OutBoundpushtoarray));
                            //  this.modal.dismiss({ 
                            //   'dismissed': true,
                            //   componentProps: { notopen: "false" },
                            //   });
                            this.outboundform.reset();
                        }
                        else {
                            console.log('on4');
                            let countinnerid = JSON.parse(localStorage.getItem("outbounddatasavedlocal"));
                            // console.log(countinnerid);
                            //  let ismatch=0;
                            //  for(let i=0;i<countinnerid.length;i++){
                            // console.log(countinnerid[i])
                            //  if(countinnerid[i].OutboundId==this.outboundform.value.OuterId){
                            //      ismatch=1;
                            //  }
                            //  if((i+1)==countinnerid.length){
                            //  if(ismatch==1){
                            //  alert("Pallet /Case  already exsits.");
                            //  this.outboundform.controls['OuterId'].reset();
                            //  }else{
                            // checking scanned id in local memory is not equal
                            let newoutboundidarray = [];
                            for (let i = 0; i < countinnerid.length; i++) {
                                newoutboundidarray.push(countinnerid[i]);
                                console.log('on5');
                            }
                            let data = { type: this.datatype, OutboundId: this.outboundform.value.OuterId };
                            newoutboundidarray.push(data);
                            // console.log(newoutboundidarray); 
                            localStorage.setItem("outbounddatasavedlocal", JSON.stringify(newoutboundidarray));
                            //  this.modal.dismiss({ 
                            //   'dismissed': true,
                            //   componentProps: { notopen: "false" },
                            //   });
                            this.outboundform.reset();
                            //  }
                            //  }
                            //  }
                        }
                    }
                    else if (data.tablename == "tblInBoundDetail") {
                        this.datatype = data.datatype;
                        let itemid = data.ItemId;
                        this.outeriddata = JSON.parse(localStorage.getItem("outbounddatasavedlocal"));
                        let OutBoundpushtoarray = [];
                        if (this.outeriddata == null || this.outeriddata == '' || this.outeriddata == undefined) {
                            let data = { type: this.datatype, OutboundId: this.outboundform.value.OuterId };
                            OutBoundpushtoarray.push(data);
                            localStorage.setItem("outbounddatasavedlocal", JSON.stringify(OutBoundpushtoarray));
                            var today = new Date();
                            var date = today.getFullYear() + '-' + (today.getMonth() + 1) + '-' + today.getDate();
                            var time = today.getHours() + ':' + today.getMinutes() + ':' + today.getSeconds();
                            // console.log(date + ' '+ time);
                            this.createdon = date + ' ' + time;
                            // let headnum = this.Header + i;
                            // let headerr = this.HeaderPrefix + headnum;
                            let dataserver = {
                                Header: this.header,
                                //  Header:headerr,
                                Itemid: itemid,
                                PickDate: this.createdon,
                                OuterId: this.outboundform.value.OuterId,
                                UserName: this.userlogindetails.UserName,
                                WareHouseId: this.warehousedetails.Wid,
                                StoreLocation: this.warehousedetails.StoreLocation,
                                InnerId: [this.outboundform.value.OuterId]
                            };
                            // console.log(dataserver);
                            //debugger;
                            this.api.checkinboundmain(dataserver).subscribe((resfromserver) => {
                                // console.log(resfromserver);
                                this.sqlservice.updatecompanies(this.Header + 1, this.warehousedetails.Wid);
                                //  this.modal.dismiss({ 
                                //    'dismissed': true,
                                //    componentProps: { notopen: "false" },
                                //  });
                                this.outboundform.reset();
                            });
                        }
                        else {
                            let countinnerid = JSON.parse(localStorage.getItem("outbounddatasavedlocal"));
                            // console.log(countinnerid);
                            //  let ismatch=0;
                            //  for(let i=0;i<countinnerid.length;i++){
                            // console.log(countinnerid[i])
                            //  if(countinnerid[i].OutboundId==this.outboundform.value.OuterId){
                            //      ismatch=1;
                            //  }
                            //  if((i+1)==countinnerid.length){
                            //  if(ismatch==1){
                            //  alert("Pallet /Case  already exsits.");
                            //  this.outboundform.controls['OuterId'].reset();
                            //  }else{
                            // checking scanned id in local memory is not equal
                            let newoutboundidarray = [];
                            for (let i = 0; i < countinnerid.length; i++) {
                                newoutboundidarray.push(countinnerid[i]);
                            }
                            let data = { type: this.datatype, OutboundId: this.outboundform.value.OuterId };
                            newoutboundidarray.push(data);
                            // console.log(newoutboundidarray); 
                            localStorage.setItem("outbounddatasavedlocal", JSON.stringify(newoutboundidarray));
                            var today = new Date();
                            var date = today.getFullYear() + '-' + (today.getMonth() + 1) + '-' + today.getDate();
                            var time = today.getHours() + ':' + today.getMinutes() + ':' + today.getSeconds();
                            // console.log(date + ' '+ time);
                            this.createdon = date + ' ' + time;
                            let dataserver = {
                                Header: this.header,
                                Itemid: itemid,
                                PickDate: this.createdon,
                                OuterId: this.outboundform.value.OuterId,
                                UserName: this.userlogindetails.UserName,
                                WareHouseId: this.warehousedetails.Wid,
                                StoreLocation: this.warehousedetails.StoreLocation,
                                InnerId: [this.outboundform.value.OuterId]
                            };
                            // console.log(dataserver);
                            //debugger;
                            this.api.checkinboundmain(dataserver).subscribe((resfromserver) => {
                                // console.log(resfromserver);
                                this.sqlservice.updatecompanies(this.Header + 1, this.warehousedetails.Wid);
                                //  this.modal.dismiss({ 
                                //    'dismissed': true,
                                //    componentProps: { notopen: "false" },
                                //    });
                                this.outboundform.reset();
                            });
                            //  }
                            //  }
                            //  }
                        }
                    }
                    else if (data.tablename == "tblPalletMain") {
                        this.datatype = data.datatype;
                        this.outeriddata = JSON.parse(localStorage.getItem("outbounddatasavedlocal"));
                        let OutBoundpushtoarray = [];
                        if (this.outeriddata == null || this.outeriddata == '' || this.outeriddata == undefined) {
                            let data = { type: this.datatype, OutboundId: this.outboundform.value.OuterId };
                            OutBoundpushtoarray.push(data);
                            localStorage.setItem("outbounddatasavedlocal", JSON.stringify(OutBoundpushtoarray));
                            //  this.modal.dismiss({ 
                            //   'dismissed': true,
                            //   componentProps: { notopen: "false" },
                            //   });
                            this.outboundform.reset();
                        }
                        else {
                            let countinnerid = JSON.parse(localStorage.getItem("outbounddatasavedlocal"));
                            // console.log(countinnerid);
                            //  let ismatch=0;
                            //  for(let i=0;i<countinnerid.length;i++){
                            // console.log(countinnerid[i])
                            //  if(countinnerid[i].OutboundId==this.outboundform.value.OuterId){
                            //      ismatch=1;
                            //  }
                            //  if((i+1)==countinnerid.length){
                            //  if(ismatch==1){
                            //  alert("Pallet /Case  already exsits.");
                            //    this.outboundform.controls['OuterId'].reset();
                            //  }else{
                            // checking scanned id in local memory is not equal
                            let newoutboundidarray = [];
                            for (let i = 0; i < countinnerid.length; i++) {
                                newoutboundidarray.push(countinnerid[i]);
                            }
                            let data = { type: this.datatype, OutboundId: this.outboundform.value.OuterId };
                            newoutboundidarray.push(data);
                            // console.log(newoutboundidarray); 
                            localStorage.setItem("outbounddatasavedlocal", JSON.stringify(newoutboundidarray));
                            //  this.modal.dismiss({ 
                            //   'dismissed': true,
                            //   componentProps: { notopen: "false" },
                            //   });
                            this.outboundform.reset();
                            //  }
                            //  }
                            //  }
                        }
                    }
                    else if (data.tablename == "tblPalletDetails") {
                        this.datatype = data.datatype;
                        this.outeriddata = JSON.parse(localStorage.getItem("outbounddatasavedlocal"));
                        let OutBoundpushtoarray = [];
                        if (this.outeriddata == null || this.outeriddata == '' || this.outeriddata == undefined) {
                            let data = { type: this.datatype, OutboundId: this.outboundform.value.OuterId };
                            OutBoundpushtoarray.push(data);
                            localStorage.setItem("outbounddatasavedlocal", JSON.stringify(OutBoundpushtoarray));
                            this.api.deletepalletreleateddata({
                                OuterId: this.outboundform.value.OuterId
                            }).subscribe((resdeletepallet) => {
                                if (resdeletepallet.status == "success") {
                                    // this.modal.dismiss({ 
                                    //  'dismissed': true,
                                    //  componentProps: { notopen: "false" },
                                    //  });
                                    this.outboundform.reset();
                                }
                                else {
                                    alert("error..");
                                }
                            });
                        }
                        else {
                            let countinnerid = JSON.parse(localStorage.getItem("outbounddatasavedlocal"));
                            // console.log(countinnerid);
                            //  let ismatch=0;
                            //  for(let i=0;i<countinnerid.length;i++){
                            // console.log(countinnerid[i])
                            //  if(countinnerid[i].OutboundId==this.outboundform.value.OuterId){
                            //      ismatch=1;
                            //  }
                            //  if((i+1)==countinnerid.length){
                            //  if(ismatch==1){
                            //  alert("Pallet /Case  already exsits.");
                            //  this.outboundform.controls['OuterId'].reset();
                            //  }else{
                            // checking scanned id in local memory is not equal
                            let newoutboundidarray = [];
                            for (let i = 0; i < countinnerid.length; i++) {
                                newoutboundidarray.push(countinnerid[i]);
                            }
                            let data = { type: this.datatype, OutboundId: this.outboundform.value.OuterId };
                            newoutboundidarray.push(data);
                            // console.log(newoutboundidarray); 
                            localStorage.setItem("outbounddatasavedlocal", JSON.stringify(newoutboundidarray));
                            this.api.deletepalletreleateddata({
                                OuterId: this.outboundform.value.OuterId
                            }).subscribe((resdeletepallet) => {
                                if (resdeletepallet.status == "success") {
                                    // this.modal.dismiss({ 
                                    //  'dismissed': true,
                                    //  componentProps: { notopen: "false" },
                                    //  });
                                    this.outboundform.reset();
                                }
                                else {
                                    alert("error..");
                                }
                            });
                            //  }
                            //  }
                            //  }
                        }
                    }
                }
            }
        }
    }
    close() {
        this.modal.dismiss({
            'dismissed': true,
            componentProps: { notopen: "true" },
        });
    }
    ionViewWillEnter() {
        this.warehousedetails = JSON.parse(localStorage.getItem("warehouse"));
        this.userlogindetails = JSON.parse(localStorage.getItem("warehouseloginDetails"));
        setTimeout(() => {
            this.myInput.setFocus();
        }, 500);
        // console.log(this.network.type);
        this.keyboardhide = localStorage.getItem("keyboardenable");
        // alert(this.keyboardhide);
        // alert(this.keyboardhide);
        if (this.keyboardhide == null || this.keyboardhide == undefined || this.keyboardhide == '') {
            this.hideinput = true;
        }
        else {
            if (this.keyboardhide == "Yes") {
                this.hideinput = true;
            }
            else {
                this.hideinput = false;
            }
        }
        this.Event.getObservable().subscribe((data) => {
            // console.log('Data received', data);
            if (data.keyboardenable == "Yes") {
                this.hideinput = true;
            }
            else {
                // this.hideinput=false;
            }
        });
        // this.keyboardhide=localStorage.getItem("keyboardenable");
        // alert(this.keyboardhide);
        // if(this.keyboardhide=="Yes"){
        //   this.hideinput=true
        //   setTimeout(() => {
        //     this.myInput.setFocus();     
        //   }, 500);
        // }else{
        //   this.hideinput=false;
        //  }
        //  this.Event.getObservable().subscribe((data) => {
        //   // console.log('Data received', data);
        //   if(data.keyboardenable=="Yes"){
        //     this.hideinput=true;  
        //     setTimeout(() => {
        //       this.myInput.setFocus();     
        //     }, 500);      
        //   }else{
        //     // this.hideinput=true;
        //   }
        // }) 
        // this.sqlservice.fororderdetailsOutBoundMain(this.warehousedetails.Wid,'').then((resoutbound:any)=>{
        //   if(resoutbound.rows.length=="0"){
        //   }else{
        //   for(let i=0;i<resoutbound.rows.length;i++){
        //     // console.log(resoutbound.rows.item(i));
        //   }
        //   }
        // })
        // autofocus input field
        setTimeout(() => {
            this.myInput.setFocus();
        }, 500);
        this.sqlservice.gettblCodePrefixesbywarehouseid(this.warehousedetails.Wid).then((res) => {
            // console.log(res.rows.length);
            if (res.rows.length == "0") {
                this.checkdetails = [];
            }
            else {
                this.checkdetails = [];
                for (var i = 0; i < res.rows.length; i++) {
                    // console.log(res.rows.item(i));
                    this.checkdetails.push(res.rows.item(i));
                    if ((i + 1) == res.rows.length) {
                        this.detailscodeprefix = this.checkdetails[0];
                        let e = this.detailscodeprefix;
                        this.NetworkMode = e.NetworkMode;
                        // this.NetworkMode="online"; 
                    }
                }
            }
        });
        this.sqlservice.gettblCodePrefixeswid(this.warehousedetails.Wid).then((warehousedata) => {
            this.HeaderPrefix = warehousedata.rows.item(0).HeaderPrefix;
            this.Header = warehousedata.rows.item(0).Header;
            this.header = this.HeaderPrefix + this.Header;
        });
    }
};
OutbounddetailsPage.ctorParameters = () => [
    { type: _angular_forms__WEBPACK_IMPORTED_MODULE_6__.FormBuilder },
    { type: _services_sql_service__WEBPACK_IMPORTED_MODULE_2__.SqlService },
    { type: _ionic_native_network_ngx__WEBPACK_IMPORTED_MODULE_3__.Network },
    { type: _services_hht_database_service__WEBPACK_IMPORTED_MODULE_4__.HhtDatabaseService },
    { type: _ionic_angular__WEBPACK_IMPORTED_MODULE_8__.AlertController },
    { type: src_app_services_events_service__WEBPACK_IMPORTED_MODULE_5__.EventsService },
    { type: _ionic_angular__WEBPACK_IMPORTED_MODULE_8__.ModalController }
];
OutbounddetailsPage.propDecorators = {
    myInput: [{ type: _angular_core__WEBPACK_IMPORTED_MODULE_9__.ViewChild, args: ['input',] }],
    SapId: [{ type: _angular_core__WEBPACK_IMPORTED_MODULE_9__.Input }]
};
OutbounddetailsPage = (0,tslib__WEBPACK_IMPORTED_MODULE_7__.__decorate)([
    (0,_angular_core__WEBPACK_IMPORTED_MODULE_9__.Component)({
        selector: 'app-outbounddetails',
        template: _raw_loader_outbounddetails_page_html__WEBPACK_IMPORTED_MODULE_0__.default,
        styles: [_outbounddetails_page_scss__WEBPACK_IMPORTED_MODULE_1__.default]
    })
], OutbounddetailsPage);



/***/ }),

/***/ 80106:
/*!********************************************!*\
  !*** ./src/app/services/events.service.ts ***!
  \********************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "EventsService": () => (/* binding */ EventsService)
/* harmony export */ });
/* harmony import */ var tslib__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! tslib */ 64762);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @angular/core */ 37716);
/* harmony import */ var rxjs__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! rxjs */ 79765);



let EventsService = class EventsService {
    constructor() {
        this.Subject = new rxjs__WEBPACK_IMPORTED_MODULE_0__.Subject();
    }
    getObservable() {
        return this.Subject;
    }
    publishSomeData(data) {
        this.Subject.next(data);
    }
};
EventsService = (0,tslib__WEBPACK_IMPORTED_MODULE_1__.__decorate)([
    (0,_angular_core__WEBPACK_IMPORTED_MODULE_2__.Injectable)({
        providedIn: 'root'
    })
], EventsService);



/***/ }),

/***/ 68773:
/*!********************************************************************!*\
  !*** ./src/app/outbound/outbounddetails/outbounddetails.page.scss ***!
  \********************************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (__WEBPACK_DEFAULT_EXPORT__)
/* harmony export */ });
/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = ("\n/*# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbXSwibmFtZXMiOltdLCJtYXBwaW5ncyI6IiIsImZpbGUiOiJvdXRib3VuZGRldGFpbHMucGFnZS5zY3NzIn0= */");

/***/ }),

/***/ 54048:
/*!**********************************************************************************************************!*\
  !*** ./node_modules/raw-loader/dist/cjs.js!./src/app/outbound/outbounddetails/outbounddetails.page.html ***!
  \**********************************************************************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (__WEBPACK_DEFAULT_EXPORT__)
/* harmony export */ });
/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = ("<ion-header >\n  <ion-toolbar class=\"toolbarbg\">\n    <ion-title >Details</ion-title>\n  </ion-toolbar>\n</ion-header>\n\n<ion-content>\n  <form [formGroup]=\"outboundform\">\n    <div>\n    <ion-row>\n      <ion-col size=\"9\">\n      <ion-input type=\"text\"\n       class=\"width100 ionselectborder\" *ngIf=\"this.hideinput\" hideKeyboard  #input  (keyup.enter)=\"submit()\" formControlName=\"OuterId\" >\n       </ion-input>\n       <ion-input type=\"text\"\n        class=\"width100 ionselectborder\" *ngIf=\"!this.hideinput\"   #input  (keyup.enter)=\"submit()\" formControlName=\"OuterId\" >\n        </ion-input>\n      </ion-col>\n      <ion-col size=\"3\">\n        <ion-button class=\"ionbtn ionredbutton\"  (click)=\"close()\">\n          <ion-icon name=\"close-outline\"></ion-icon>  \n        </ion-button>\n        <!-- <p class=\"close\" (click)=\"close()\">\n        <ion-icon class=\"iconfontsize ionredbutton\" name=\"close\"></ion-icon>\n      </p> -->\n      </ion-col>\n    </ion-row>\n  </div>\n  </form>\n</ion-content>\n");

/***/ })

}]);
//# sourceMappingURL=default-src_app_outbound_outbounddetails_outbounddetails_page_ts.js.map