(self["webpackChunkhht"] = self["webpackChunkhht"] || []).push([["default-src_app_pallet_addpalletdetails_addpalletdetails_page_ts"],{

/***/ 13071:
/*!******************************************************************!*\
  !*** ./src/app/pallet/addpalletdetails/addpalletdetails.page.ts ***!
  \******************************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "AddpalletdetailsPage": () => (/* binding */ AddpalletdetailsPage)
/* harmony export */ });
/* harmony import */ var tslib__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! tslib */ 64762);
/* harmony import */ var _raw_loader_addpalletdetails_page_html__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! !raw-loader!./addpalletdetails.page.html */ 18983);
/* harmony import */ var _addpalletdetails_page_scss__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./addpalletdetails.page.scss */ 24022);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_9__ = __webpack_require__(/*! @angular/core */ 37716);
/* harmony import */ var _angular_forms__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! @angular/forms */ 3679);
/* harmony import */ var _services_sql_service__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ../../services/sql.service */ 24210);
/* harmony import */ var _ionic_angular__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! @ionic/angular */ 80476);
/* harmony import */ var _ionic_native_network_ngx__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @ionic-native/network/ngx */ 75592);
/* harmony import */ var _services_hht_database_service__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ../../services/hht-database.service */ 95601);
/* harmony import */ var src_app_services_events_service__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! src/app/services/events.service */ 80106);










let AddpalletdetailsPage = class AddpalletdetailsPage {
    constructor(formBuilder, Modal, network, api, Event, sqlservice) {
        this.formBuilder = formBuilder;
        this.Modal = Modal;
        this.network = network;
        this.api = api;
        this.Event = Event;
        this.sqlservice = sqlservice;
        this.palletidpushtoarray = [];
        this.checkdetails = [];
        this.hideinput = true;
        this.palletform = this.formBuilder.group({
            palletid: ['', _angular_forms__WEBPACK_IMPORTED_MODULE_6__.Validators.required]
        });
    }
    ngOnInit() {
    }
    submit() {
        console.log(this.palletform.value.palletid);
        let str = this.palletform.value.palletid;
        str = str.substring(this.OuterIdPrefix.length);
        console.log(str);
        let whole = this.palletform.value.palletid;
        let whole1 = whole.substring(0, this.OuterIdPrefix.length);
        console.log(whole1);
        this.submitted = true;
        if (this.palletform.valid) {
            //  if(whole1.toLowerCase()==this.OuterIdPrefix.toLowerCase()||whole1.toUpperCase()==this.OuterIdPrefix.toUpperCase()){ 
            if (this.network.type != "none" && this.NetworkMode == "online") {
                //  checking damage or lost outerid server api
                this.api.checkpalletiddamage({ OuterId: this.palletform.value.palletid }).subscribe((resDL) => {
                    console.log(resDL);
                    if (resDL.message == "pallet a damaged / lost case") {
                        this.api.checkpalletidinboundmain({ OuterId: this.palletform.value.palletid }).subscribe((resinbound) => {
                            console.log(resinbound);
                            if (resinbound.message == "OuterId already exists") {
                                //  if(resinbound.records[0].ProductName!=undefined||resinbound.records[0].ProductName!=''||resinbound.records[0].ProductName!=null){
                                this.api.checkpalletidinpalletdetails({ OuterId: this.palletform.value.palletid }).subscribe((resdetail) => {
                                    console.log(resdetail);
                                    if (resdetail.message == "This OuterId not utilized for another pallet") {
                                        this.api.checkpalletidinoutbound({ tbInnerId: this.palletform.value.palletid }).subscribe((resinbd) => {
                                            console.log(resinbd);
                                            if (resinbd.message == "this case is not exists in outbound entries.") {
                                                this.api.checkpalletidpalletmain({ OuterId: this.palletform.value.palletid }).subscribe((resbreakages) => {
                                                    console.log(resbreakages);
                                                    if (resbreakages.message != "PalletId already exists") {
                                                        // offline checking code
                                                        //checking outerid  should be greaterthan outeridstartnumber and lessthan outeridendnumber
                                                        if (str > this.OuterIdStartNumber && str < this.OuterIdEndNumber) {
                                                            //checking palletid is damaged or lost
                                                            this.sqlservice.getdatafromtablinboundandinbounddetailss(this.palletform.value.palletid).then((resrtype) => {
                                                                console.log(resrtype);
                                                                console.log(resrtype.rows.length);
                                                                if (resrtype.rows.length == "0") {
                                                                    //here checking tblbreakages
                                                                    debugger;
                                                                    this.sqlservice.gettblBreakages(this.palletform.value.palletid).then((resbreakage) => {
                                                                        console.log(resbreakage.rows.length);
                                                                        if (resbreakage.rows.length == "0") {
                                                                            debugger;
                                                                            // check palletdetails table(if exisits show alert);
                                                                            // check palletid is available in tblinboundmain if exists continue the process else show alert
                                                                            this.sqlservice.getPalletDetails(this.palletform.value.palletid).then((res) => {
                                                                                console.log(res.rows.length);
                                                                                debugger;
                                                                                if (res.rows.length == "0") {
                                                                                    debugger;
                                                                                    //check outer id is available in tbloutbounddetails if exists restrict 
                                                                                    this.sqlservice.gettblOutBoundDetail(this.palletform.value.palletid).then((outboundres) => (0,tslib__WEBPACK_IMPORTED_MODULE_7__.__awaiter)(this, void 0, void 0, function* () {
                                                                                        if (outboundres.rows.length == "0") {
                                                                                            let productname = resinbound.records[0].ProductName;
                                                                                            this.palletiddata = JSON.parse(localStorage.getItem("palletdatasavedlocal"));
                                                                                            if (this.palletiddata == null || this.palletiddata == '' || this.palletiddata == undefined) {
                                                                                                let data = { palletid: this.palletform.value.palletid, ProductName: productname };
                                                                                                this.palletidpushtoarray.push(data);
                                                                                                localStorage.setItem("palletdatasavedlocal", JSON.stringify(this.palletidpushtoarray));
                                                                                                this.Modal.dismiss({
                                                                                                    'dismissed': true,
                                                                                                    componentProps: { notopen: "false" },
                                                                                                });
                                                                                            }
                                                                                            else {
                                                                                                let countinnerid = JSON.parse(localStorage.getItem("palletdatasavedlocal"));
                                                                                                console.log(countinnerid);
                                                                                                let ismatch = 0;
                                                                                                for (let i = 0; i < countinnerid.length; i++) {
                                                                                                    console.log(countinnerid[i]);
                                                                                                    if (countinnerid[i].palletid == this.palletform.value.palletid) {
                                                                                                        ismatch = 1;
                                                                                                    }
                                                                                                    if ((i + 1) == countinnerid.length) {
                                                                                                        if (ismatch == 1) {
                                                                                                            alert("please enter different outerid.");
                                                                                                            this.palletform.controls['palletid'].reset();
                                                                                                        }
                                                                                                        else {
                                                                                                            let newpalletidarray = [];
                                                                                                            for (let i = 0; i < countinnerid.length; i++) {
                                                                                                                newpalletidarray.push(countinnerid[i]);
                                                                                                            }
                                                                                                            let data = { palletid: this.palletform.value.palletid, ProductName: productname };
                                                                                                            newpalletidarray.push(data);
                                                                                                            console.log(newpalletidarray);
                                                                                                            localStorage.setItem("palletdatasavedlocal", JSON.stringify(newpalletidarray));
                                                                                                            this.Modal.dismiss({
                                                                                                                'dismissed': true,
                                                                                                                componentProps: { notopen: "false" },
                                                                                                            });
                                                                                                        }
                                                                                                    }
                                                                                                }
                                                                                            }
                                                                                        }
                                                                                        else {
                                                                                            alert("PalletId Already Exists in TblOutBoundMainDetails.");
                                                                                            this.palletform.controls['palletid'].reset();
                                                                                        }
                                                                                    }));
                                                                                }
                                                                                else {
                                                                                    alert("PalletId Already Exist.");
                                                                                    this.palletform.controls['palletid'].reset();
                                                                                }
                                                                            });
                                                                        }
                                                                        else {
                                                                            alert("Pallet Id already Used in Tblbreakages.");
                                                                            this.palletform.controls['palletid'].reset();
                                                                        }
                                                                    });
                                                                }
                                                                else {
                                                                    alert("Damaged/Lost PalletId.Please change PalletId.");
                                                                    this.palletform.controls['palletid'].reset();
                                                                }
                                                            });
                                                        }
                                                        else {
                                                            alert("OuterId should be greater than OuterIdStartNumber and less than OuterIdEndNumber");
                                                            this.palletform.controls['palletid'].reset();
                                                        }
                                                    }
                                                    else {
                                                        alert(resbreakages.message);
                                                        this.palletform.controls['palletid'].reset();
                                                    }
                                                });
                                            }
                                            else {
                                                alert(resinbd.message);
                                                this.palletform.controls['palletid'].reset();
                                            }
                                        });
                                    }
                                    else {
                                        alert(resdetail.messgae);
                                        this.palletform.controls['palletid'].reset();
                                    }
                                });
                            }
                            else {
                                alert(resinbound.message);
                                this.palletform.controls['palletid'].reset();
                            }
                        });
                    }
                    else {
                        alert(resDL.message);
                        this.palletform.controls['palletid'].reset();
                    }
                });
            }
            else {
                //checking outerid  should be greaterthan outeridstartnumber and lessthan outeridendnumber
                if (str > this.OuterIdStartNumber && str < this.OuterIdEndNumber) {
                    //checking palletid is damaged or lost
                    this.sqlservice.getdatafromtablinboundandinbounddetailss(this.palletform.value.palletid).then((resrtype) => {
                        console.log(resrtype);
                        if (resrtype.rows.length == "0") {
                            //here checking tblbreakages
                            this.sqlservice.gettblBreakages(this.palletform.value.palletid).then((resbreakage) => {
                                if (resbreakage.rows.length == "0") {
                                    // check palletdetails table(if exisits show alert);
                                    // check palletid is available in tblinboundmain if exists continue the process else show alert
                                    this.sqlservice.getPalletDetails(this.palletform.value.palletid).then((res) => {
                                        if (res.rows.length == "0") {
                                            this.sqlservice.gettblinBoundMain(this.palletform.value.palletid).then((res1) => {
                                                if (res1.rows.length == "0") {
                                                    alert("Pallet Id not exists in tblinboundmain.");
                                                    this.palletform.controls['palletid'].reset();
                                                }
                                                else {
                                                    //check outer id is available in tbloutbounddetails if exists restrict 
                                                    this.sqlservice.gettblOutBoundDetail(this.palletform.value.palletid).then((outboundres) => (0,tslib__WEBPACK_IMPORTED_MODULE_7__.__awaiter)(this, void 0, void 0, function* () {
                                                        if (outboundres.rows.length == "0") {
                                                            this.sqlservice.gettblproductsbyproductid(res1.rows.item(0).ItemId).then((resproducts) => {
                                                                console.log(resproducts.rows.item(0).ProductName, "resproducts");
                                                                let productname = resproducts.rows.item(0).ProductName;
                                                                this.palletiddata = JSON.parse(localStorage.getItem("palletdatasavedlocal"));
                                                                if (this.palletiddata == null || this.palletiddata == '' || this.palletiddata == undefined) {
                                                                    let data = { palletid: this.palletform.value.palletid, ProductName: productname };
                                                                    this.palletidpushtoarray.push(data);
                                                                    localStorage.setItem("palletdatasavedlocal", JSON.stringify(this.palletidpushtoarray));
                                                                    this.Modal.dismiss({
                                                                        'dismissed': true,
                                                                        componentProps: { notopen: "false" },
                                                                    });
                                                                }
                                                                else {
                                                                    let countinnerid = JSON.parse(localStorage.getItem("palletdatasavedlocal"));
                                                                    console.log(countinnerid);
                                                                    let ismatch = 0;
                                                                    for (let i = 0; i < countinnerid.length; i++) {
                                                                        console.log(countinnerid[i]);
                                                                        if (countinnerid[i].palletid == this.palletform.value.palletid) {
                                                                            ismatch = 1;
                                                                        }
                                                                        if ((i + 1) == countinnerid.length) {
                                                                            if (ismatch == 1) {
                                                                                alert("please enter different outerid.");
                                                                                this.palletform.controls['palletid'].reset();
                                                                            }
                                                                            else {
                                                                                let newpalletidarray = [];
                                                                                for (let i = 0; i < countinnerid.length; i++) {
                                                                                    newpalletidarray.push(countinnerid[i]);
                                                                                }
                                                                                let data = { palletid: this.palletform.value.palletid, ProductName: productname };
                                                                                newpalletidarray.push(data);
                                                                                console.log(newpalletidarray);
                                                                                localStorage.setItem("palletdatasavedlocal", JSON.stringify(newpalletidarray));
                                                                                this.Modal.dismiss({
                                                                                    'dismissed': true,
                                                                                    componentProps: { notopen: "false" },
                                                                                });
                                                                            }
                                                                        }
                                                                    }
                                                                }
                                                            });
                                                        }
                                                        else {
                                                            alert("PalletId Already Exists in TblOutBoundMainDetails.");
                                                            this.palletform.controls['palletid'].reset();
                                                        }
                                                    }));
                                                }
                                            });
                                        }
                                        else {
                                            alert("PalletId Already Exists");
                                            this.palletform.controls['palletid'].reset();
                                        }
                                    });
                                }
                                else {
                                    alert("Pallet Id already Used in Tblbreakages.");
                                    this.palletform.controls['palletid'].reset();
                                }
                            });
                        }
                        else {
                            alert("Damaged/Lost PalletId.Please change PalletId.");
                            this.palletform.controls['palletid'].reset();
                        }
                    });
                }
                else {
                    alert("OuterId should be greater than InnerIdStartNumber and less than InnerIdEndNumber");
                    this.palletform.controls['palletid'].reset();
                }
            }
            // }
            // else{
            //  alert("OuterId Prefix Not Matched.");
            //  this.palletform.controls['palletid'].reset();
            // }
        }
        else {
            alert("Please enter OuterId");
            return false;
        }
    }
    close() {
        this.Modal.dismiss({
            'dismissed': true,
            componentProps: { notopen: "true" },
        });
    }
    ionViewWillEnter() {
        console.log(this.network.type);
        setTimeout(() => {
            this.myInput.setFocus();
        }, 500);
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
            console.log('Data received', data);
            if (data.keyboardenable == "Yes") {
                this.hideinput = true;
            }
            else {
                // this.hideinput=false;
            }
        });
        this.warehousedetails = JSON.parse(localStorage.getItem("warehouse"));
        this.sqlservice.gettblCodePrefixesbywarehouseid(this.warehousedetails.Wid).then((res) => {
            console.log(res.rows.length);
            if (res.rows.length == "0") {
                this.checkdetails = [];
            }
            else {
                this.checkdetails = [];
                for (var i = 0; i < res.rows.length; i++) {
                    console.log(res.rows.item(i));
                    this.checkdetails.push(res.rows.item(i));
                    if ((i + 1) == res.rows.length) {
                        this.detailscodeprefix = this.checkdetails[0];
                        let e = this.detailscodeprefix;
                        this.ItemCodePrefix = e.ItemCodePrefix;
                        this.InnerIdPrefix = e.InnerIdPrefix;
                        this.OuterIdPrefix = e.OuterIdPrefix;
                        this.InnerIdStartNumber = e.InnerIdStartNumber;
                        this.InnerIdEndNumber = e.InnerIdEndNumber;
                        this.OuterIdStartNumber = e.OuterIdStartNumber;
                        this.OuterIdEndNumber = e.OuterIdEndNumber;
                        this.NetworkMode = e.NetworkMode;
                    }
                }
            }
        });
    }
    inneridprefixchecking(ev) {
        console.log(ev.detail.value);
        console.log(ev.detail.value.length);
        if (ev.detail.value.length == 1) {
        }
    }
};
AddpalletdetailsPage.ctorParameters = () => [
    { type: _angular_forms__WEBPACK_IMPORTED_MODULE_6__.FormBuilder },
    { type: _ionic_angular__WEBPACK_IMPORTED_MODULE_8__.ModalController },
    { type: _ionic_native_network_ngx__WEBPACK_IMPORTED_MODULE_3__.Network },
    { type: _services_hht_database_service__WEBPACK_IMPORTED_MODULE_4__.HhtDatabaseService },
    { type: src_app_services_events_service__WEBPACK_IMPORTED_MODULE_5__.EventsService },
    { type: _services_sql_service__WEBPACK_IMPORTED_MODULE_2__.SqlService }
];
AddpalletdetailsPage.propDecorators = {
    myInput: [{ type: _angular_core__WEBPACK_IMPORTED_MODULE_9__.ViewChild, args: ['input',] }]
};
AddpalletdetailsPage = (0,tslib__WEBPACK_IMPORTED_MODULE_7__.__decorate)([
    (0,_angular_core__WEBPACK_IMPORTED_MODULE_9__.Component)({
        selector: 'app-addpalletdetails',
        template: _raw_loader_addpalletdetails_page_html__WEBPACK_IMPORTED_MODULE_0__.default,
        styles: [_addpalletdetails_page_scss__WEBPACK_IMPORTED_MODULE_1__.default]
    })
], AddpalletdetailsPage);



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

/***/ 24022:
/*!********************************************************************!*\
  !*** ./src/app/pallet/addpalletdetails/addpalletdetails.page.scss ***!
  \********************************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (__WEBPACK_DEFAULT_EXPORT__)
/* harmony export */ });
/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = ("\n/*# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbXSwibmFtZXMiOltdLCJtYXBwaW5ncyI6IiIsImZpbGUiOiJhZGRwYWxsZXRkZXRhaWxzLnBhZ2Uuc2NzcyJ9 */");

/***/ }),

/***/ 18983:
/*!**********************************************************************************************************!*\
  !*** ./node_modules/raw-loader/dist/cjs.js!./src/app/pallet/addpalletdetails/addpalletdetails.page.html ***!
  \**********************************************************************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (__WEBPACK_DEFAULT_EXPORT__)
/* harmony export */ });
/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = ("<ion-header >\n  <ion-toolbar class=\"toolbarbg\">\n    <ion-title >Details</ion-title>\n  </ion-toolbar>\n</ion-header>\n\n<ion-content>\n  <form [formGroup]=\"palletform\">\n    <div>\n    <ion-row>\n      <ion-col size=\"9\">\n      <ion-input type=\"text\"\n       class=\"width100 ionselectborder\" PlaceHolder=\"Enter OuterId\"  #input   *ngIf=\"this.hideinput\" hideKeyboard  (keyup.enter)=\"submit()\" (ionChange)=\"inneridprefixchecking($event)\" formControlName=\"palletid\" >\n       </ion-input>\n       <ion-input type=\"text\"\n       class=\"width100 ionselectborder\" PlaceHolder=\"Enter OuterId\" #input   *ngIf=\"!this.hideinput\" (keyup.enter)=\"submit()\" (ionChange)=\"inneridprefixchecking($event)\" formControlName=\"palletid\" >\n       </ion-input>\n      </ion-col>\n      <ion-col size=\"3\">\n        <ion-button class=\"ionbtn ionredbutton\"  (click)=\"close()\">\n          <ion-icon name=\"close-outline\"></ion-icon>  \n        </ion-button>\n        <!-- <p class=\"close\" (click)=\"close()\">\n        <ion-icon class=\"iconfontsize \" name=\"close\"></ion-icon>\n      </p> -->\n      </ion-col>\n    </ion-row>\n  </div>\n  </form>\n</ion-content>\n");

/***/ })

}]);
//# sourceMappingURL=default-src_app_pallet_addpalletdetails_addpalletdetails_page_ts.js.map