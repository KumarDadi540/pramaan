(self["webpackChunkhht"] = self["webpackChunkhht"] || []).push([["src_app_pallet_pallet_pallet_module_ts"],{

/***/ 63470:
/*!********************************************************!*\
  !*** ./src/app/pallet/pallet/pallet-routing.module.ts ***!
  \********************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "PalletPageRoutingModule": () => (/* binding */ PalletPageRoutingModule)
/* harmony export */ });
/* harmony import */ var tslib__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! tslib */ 64762);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @angular/core */ 37716);
/* harmony import */ var _angular_router__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @angular/router */ 39895);
/* harmony import */ var _pallet_page__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./pallet.page */ 57082);




const routes = [
    {
        path: '',
        component: _pallet_page__WEBPACK_IMPORTED_MODULE_0__.PalletPage
    }
];
let PalletPageRoutingModule = class PalletPageRoutingModule {
};
PalletPageRoutingModule = (0,tslib__WEBPACK_IMPORTED_MODULE_1__.__decorate)([
    (0,_angular_core__WEBPACK_IMPORTED_MODULE_2__.NgModule)({
        imports: [_angular_router__WEBPACK_IMPORTED_MODULE_3__.RouterModule.forChild(routes)],
        exports: [_angular_router__WEBPACK_IMPORTED_MODULE_3__.RouterModule],
    })
], PalletPageRoutingModule);



/***/ }),

/***/ 57222:
/*!************************************************!*\
  !*** ./src/app/pallet/pallet/pallet.module.ts ***!
  \************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "PalletPageModule": () => (/* binding */ PalletPageModule)
/* harmony export */ });
/* harmony import */ var tslib__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! tslib */ 64762);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @angular/core */ 37716);
/* harmony import */ var _angular_common__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! @angular/common */ 38583);
/* harmony import */ var _angular_forms__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! @angular/forms */ 3679);
/* harmony import */ var _ionic_angular__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! @ionic/angular */ 80476);
/* harmony import */ var _pallet_routing_module__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./pallet-routing.module */ 63470);
/* harmony import */ var _pallet_page__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./pallet.page */ 57082);
/* harmony import */ var hide_keyboard__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! hide-keyboard */ 59745);








let PalletPageModule = class PalletPageModule {
};
PalletPageModule = (0,tslib__WEBPACK_IMPORTED_MODULE_2__.__decorate)([
    (0,_angular_core__WEBPACK_IMPORTED_MODULE_3__.NgModule)({
        imports: [
            _angular_common__WEBPACK_IMPORTED_MODULE_4__.CommonModule,
            _angular_forms__WEBPACK_IMPORTED_MODULE_5__.FormsModule,
            _ionic_angular__WEBPACK_IMPORTED_MODULE_6__.IonicModule,
            _pallet_routing_module__WEBPACK_IMPORTED_MODULE_0__.PalletPageRoutingModule,
            _angular_forms__WEBPACK_IMPORTED_MODULE_5__.ReactiveFormsModule,
            hide_keyboard__WEBPACK_IMPORTED_MODULE_7__.HideKeyboardModule
        ],
        declarations: [_pallet_page__WEBPACK_IMPORTED_MODULE_1__.PalletPage]
    })
], PalletPageModule);



/***/ }),

/***/ 57082:
/*!**********************************************!*\
  !*** ./src/app/pallet/pallet/pallet.page.ts ***!
  \**********************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "PalletPage": () => (/* binding */ PalletPage)
/* harmony export */ });
/* harmony import */ var tslib__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! tslib */ 64762);
/* harmony import */ var _raw_loader_pallet_page_html__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! !raw-loader!./pallet.page.html */ 84270);
/* harmony import */ var _pallet_page_scss__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./pallet.page.scss */ 45159);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_11__ = __webpack_require__(/*! @angular/core */ 37716);
/* harmony import */ var _addpalletdetails_addpalletdetails_page__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ../addpalletdetails/addpalletdetails.page */ 13071);
/* harmony import */ var _ionic_angular__WEBPACK_IMPORTED_MODULE_9__ = __webpack_require__(/*! @ionic/angular */ 80476);
/* harmony import */ var _savepalletdetails_savepalletdetails_page__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ../savepalletdetails/savepalletdetails.page */ 55070);
/* harmony import */ var _services_sql_service__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ../../services/sql.service */ 24210);
/* harmony import */ var _angular_router__WEBPACK_IMPORTED_MODULE_10__ = __webpack_require__(/*! @angular/router */ 39895);
/* harmony import */ var _ionic_native_network_ngx__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! @ionic-native/network/ngx */ 75592);
/* harmony import */ var _services_hht_database_service__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! ../../services/hht-database.service */ 95601);
/* harmony import */ var src_app_services_events_service__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! src/app/services/events.service */ 80106);












let PalletPage = class PalletPage {
    constructor(Modal, router, network, api, Event, sqlservice) {
        this.Modal = Modal;
        this.router = router;
        this.network = network;
        this.api = api;
        this.Event = Event;
        this.sqlservice = sqlservice;
        this.checkdetails = [];
        this.palletidchecking = '';
        this.hideinput = true;
    }
    ngOnInit() {
        this.api.checkpalletidinboundmain({ OuterId: "100002" }).subscribe((resinbound) => {
            console.log(resinbound);
        });
    }
    btnNew() {
        localStorage.removeItem("palletdatasavedlocal");
        this.palletdatasavedlocal = JSON.parse(localStorage.getItem("palletdatasavedlocal"));
        if (this.palletdatasavedlocal == null || this.palletdatasavedlocal == '' || this.palletdatasavedlocal == undefined) {
            this.palletdatasavedlocallength1 = 0;
        }
        else {
            this.palletdatasavedlocallength = this.palletdatasavedlocal.length;
            console.log(this.palletdatasavedlocallength1);
            if (this.palletdatasavedlocallength == null || this.palletdatasavedlocallength == undefined || this.palletdatasavedlocallength == '') {
                this.palletdatasavedlocallength1 = 0;
            }
            else {
                this.palletdatasavedlocallength1 = this.palletdatasavedlocallength;
            }
        }
    }
    btnSave(data) {
        return (0,tslib__WEBPACK_IMPORTED_MODULE_8__.__awaiter)(this, void 0, void 0, function* () {
            this.palletdatasavedlocal = JSON.parse(localStorage.getItem("palletdatasavedlocal"));
            if (this.palletdatasavedlocal == null || this.palletdatasavedlocal == '' || this.palletdatasavedlocal == undefined) {
                alert("please add Outerid's data.");
            }
            else {
                if (this.palletidchecking != "") {
                    let str = this.palletidchecking;
                    str = str.substring(this.OuterIdPrefix.length);
                    console.log(str);
                    let whole = this.palletidchecking;
                    let whole1 = whole.substring(0, this.OuterIdPrefix.length);
                    console.log(whole1);
                    if (whole1.toLowerCase() == this.OuterIdPrefix.toLowerCase() || whole1.toUpperCase() == this.OuterIdPrefix.toUpperCase()) {
                        if (this.network.type != "none" && this.NetworkMode == "online") {
                            //checking outeridin inboundmain table if it is present show error
                            this.api.checkingouteridinpallet({ OuterId: this.palletidchecking }).subscribe((resfrominboundnew) => {
                                if (resfrominboundnew.message == "Data Exist") {
                                    alert("OuterId Already Exists In InBoundMain Table.");
                                    this.palletidchecking = '';
                                }
                                else {
                                    // checking damage or lost outerid server api
                                    this.api.checkpalletiddamage({ OuterId: this.palletidchecking }).subscribe((resDL) => {
                                        console.log(resDL);
                                        if (resDL.message == "pallet a damaged / lost case") {
                                            this.api.checkpalletidinpalletdetails({ OuterId: this.palletidchecking }).subscribe((resdetail) => {
                                                console.log(resdetail);
                                                if (resdetail.message == "This OuterId not utilized for another pallet") {
                                                    this.api.checkpalletidinoutbound({ tbInnerId: this.palletidchecking }).subscribe((resinbd) => {
                                                        console.log(resinbd);
                                                        if (resinbd.message == "this case is not exists in outbound entries.") {
                                                            this.api.checkpalletidpalletmain({ OuterId: this.palletidchecking }).subscribe((resbreakages) => {
                                                                console.log(resbreakages);
                                                                if (resbreakages.message != "PalletId already exists") {
                                                                    // here checking outer id  and pallet id don't use same outerid and pallet id 
                                                                    let countinnerid = JSON.parse(localStorage.getItem("palletdatasavedlocal"));
                                                                    console.log(countinnerid);
                                                                    let ismatch = 0;
                                                                    for (let i = 0; i < countinnerid.length; i++) {
                                                                        console.log(countinnerid[i]);
                                                                        if (countinnerid[i].palletid == this.palletidchecking) {
                                                                            ismatch = 1;
                                                                        }
                                                                        if ((i + 1) == countinnerid.length) {
                                                                            if (ismatch == 1) {
                                                                                alert("please enter different Pallet Id.");
                                                                                this.palletidchecking = '';
                                                                            }
                                                                            else {
                                                                                //checking palletid is damaged or lost       
                                                                                this.sqlservice.getdatafromtablinboundandinbounddetailss(this.palletidchecking).then((resrtype) => {
                                                                                    console.log(resrtype);
                                                                                    if (resrtype.rows.length == "0") {
                                                                                        //here checking tblbreakages
                                                                                        this.sqlservice.gettblBreakages(this.palletidchecking).then((resbreakage) => {
                                                                                            if (resbreakage.rows.length == "0") {
                                                                                                //here checking entered pallet id should be greater than outeridstart number and less than outeridend number
                                                                                                if (str > this.OuterIdStartNumber && str < this.OuterIdEndNumber) {
                                                                                                    // check palletdetails table(if exisits show alert);       
                                                                                                    this.sqlservice.getPalletDetails(this.palletidchecking).then((res) => (0,tslib__WEBPACK_IMPORTED_MODULE_8__.__awaiter)(this, void 0, void 0, function* () {
                                                                                                        if (res.rows.length == "0") {
                                                                                                            //check outer id is available in tbloutbounddetails if exists restrict 
                                                                                                            this.sqlservice.gettblOutBoundDetail(this.palletidchecking).then((outboundres) => (0,tslib__WEBPACK_IMPORTED_MODULE_8__.__awaiter)(this, void 0, void 0, function* () {
                                                                                                                if (outboundres.rows.length == "0") {
                                                                                                                    this.sqlservice.GetDataInboundMain(this.palletidchecking).then((resinboundnewres) => (0,tslib__WEBPACK_IMPORTED_MODULE_8__.__awaiter)(this, void 0, void 0, function* () {
                                                                                                                        if (resinboundnewres.rows.length == "0") {
                                                                                                                            const modal = yield this.Modal.create({
                                                                                                                                component: _savepalletdetails_savepalletdetails_page__WEBPACK_IMPORTED_MODULE_3__.SavepalletdetailsPage,
                                                                                                                                cssClass: 'mastersCreateUser',
                                                                                                                                backdropDismiss: false,
                                                                                                                                componentProps: { value: JSON.stringify(this.palletdatasavedlocal), bottompalletId: this.palletidchecking },
                                                                                                                            });
                                                                                                                            let dataReturned;
                                                                                                                            //ondismiss parent page refresh  
                                                                                                                            modal.onDidDismiss().then((modalData) => {
                                                                                                                                console.log(modalData);
                                                                                                                                dataReturned = modalData.data;
                                                                                                                                console.log(dataReturned.dismissed);
                                                                                                                                this.ionViewWillEnter();
                                                                                                                                if (modalData.data.componentProps.clearouterid == "true") {
                                                                                                                                    this.palletidchecking = '';
                                                                                                                                    this.btnAdd();
                                                                                                                                }
                                                                                                                            });
                                                                                                                            modal.present();
                                                                                                                        }
                                                                                                                        else {
                                                                                                                            alert("OuterId already used in InboundMain.");
                                                                                                                            this.palletidchecking = '';
                                                                                                                        }
                                                                                                                    }));
                                                                                                                }
                                                                                                                else {
                                                                                                                    alert("PalletId Already Exists in TblOutBoundMainDetails.");
                                                                                                                    this.palletidchecking = '';
                                                                                                                }
                                                                                                            }));
                                                                                                        }
                                                                                                        else {
                                                                                                            alert("Pallet Id Already Exists");
                                                                                                            this.palletidchecking = '';
                                                                                                        }
                                                                                                    }));
                                                                                                }
                                                                                                else {
                                                                                                    alert("Pallet Id should be greater than OuterIdStartNumber and less than OuterIdEndNumber");
                                                                                                    this.palletidchecking = '';
                                                                                                }
                                                                                            }
                                                                                            else {
                                                                                                alert("Pallet Id Already Breakaged.");
                                                                                                this.palletidchecking = '';
                                                                                            }
                                                                                        });
                                                                                    }
                                                                                    else {
                                                                                        alert("Damaged/Lost PalletId.Please change PalletId.");
                                                                                        this.palletidchecking = '';
                                                                                    }
                                                                                });
                                                                            }
                                                                        }
                                                                    }
                                                                }
                                                                else {
                                                                    alert(resbreakages.message);
                                                                    this.palletidchecking = '';
                                                                }
                                                            });
                                                        }
                                                        else {
                                                            alert(resinbd.message);
                                                            this.palletidchecking = '';
                                                        }
                                                    });
                                                }
                                                else {
                                                    alert(resdetail.messgae);
                                                    this.palletidchecking = '';
                                                }
                                            });
                                            // })
                                        }
                                        else {
                                            alert(resDL.message);
                                            this.palletidchecking = '';
                                        }
                                    });
                                }
                            });
                        }
                        else {
                            // here checking outer id  and pallet id don't use same outerid and pallet id 
                            let countinnerid = JSON.parse(localStorage.getItem("palletdatasavedlocal"));
                            console.log(countinnerid);
                            let ismatch = 0;
                            for (let i = 0; i < countinnerid.length; i++) {
                                console.log(countinnerid[i]);
                                if (countinnerid[i].palletid == this.palletidchecking) {
                                    ismatch = 1;
                                }
                                if ((i + 1) == countinnerid.length) {
                                    if (ismatch == 1) {
                                        alert("please enter different Pallet Id.");
                                        this.palletidchecking = '';
                                    }
                                    else {
                                        //checking palletid is damaged or lost       
                                        this.sqlservice.getdatafromtablinboundandinbounddetailss(this.palletidchecking).then((resrtype) => {
                                            console.log(resrtype);
                                            if (resrtype.rows.length == "0") {
                                                //here checking tblbreakages
                                                this.sqlservice.gettblBreakages(this.palletidchecking).then((resbreakage) => {
                                                    if (resbreakage.rows.length == "0") {
                                                        //here checking entered pallet id should be greater than outeridstart number and less than outeridend number
                                                        if (str > this.OuterIdStartNumber && str < this.OuterIdEndNumber) {
                                                            // check palletdetails table(if exisits show alert);       
                                                            this.sqlservice.getPalletDetails(this.palletidchecking).then((res) => (0,tslib__WEBPACK_IMPORTED_MODULE_8__.__awaiter)(this, void 0, void 0, function* () {
                                                                if (res.rows.length == "0") {
                                                                    //check outer id is available in tbloutbounddetails if exists restrict 
                                                                    this.sqlservice.gettblOutBoundDetail(this.palletidchecking).then((outboundres) => (0,tslib__WEBPACK_IMPORTED_MODULE_8__.__awaiter)(this, void 0, void 0, function* () {
                                                                        if (outboundres.rows.length == "0") {
                                                                            //checking palletid is present in tablinboundmain table if exists show error
                                                                            this.sqlservice.GetDataInboundMain(this.palletidchecking).then((resinboundnewres) => (0,tslib__WEBPACK_IMPORTED_MODULE_8__.__awaiter)(this, void 0, void 0, function* () {
                                                                                if (resinboundnewres.rows.length == "0") {
                                                                                    const modal = yield this.Modal.create({
                                                                                        component: _savepalletdetails_savepalletdetails_page__WEBPACK_IMPORTED_MODULE_3__.SavepalletdetailsPage,
                                                                                        cssClass: 'mastersCreateUser',
                                                                                        backdropDismiss: false,
                                                                                        componentProps: { value: JSON.stringify(this.palletdatasavedlocal), bottompalletId: this.palletidchecking },
                                                                                    });
                                                                                    let dataReturned;
                                                                                    //ondismiss parent page refresh  
                                                                                    modal.onDidDismiss().then((modalData) => {
                                                                                        console.log(modalData);
                                                                                        dataReturned = modalData.data;
                                                                                        console.log(dataReturned.dismissed);
                                                                                        if (modalData.data.componentProps.clearouterid == "true") {
                                                                                            this.palletidchecking = '';
                                                                                            this.btnAdd();
                                                                                        }
                                                                                        this.ionViewWillEnter();
                                                                                    });
                                                                                    modal.present();
                                                                                }
                                                                                else {
                                                                                    alert("OuterId already used in InboundMain.");
                                                                                    this.palletidchecking = '';
                                                                                }
                                                                            }));
                                                                        }
                                                                        else {
                                                                            alert("Pallet Id Already Exists in TblOutBoundMainDetails.");
                                                                            this.palletidchecking = '';
                                                                        }
                                                                    }));
                                                                }
                                                                else {
                                                                    alert("Pallet Id Already Exists");
                                                                    this.palletidchecking = '';
                                                                }
                                                            }));
                                                        }
                                                        else {
                                                            alert("Pallet Id should be greater than OuterIdStartNumber and less than OuterIdEndNumber");
                                                            this.palletidchecking = '';
                                                        }
                                                    }
                                                    else {
                                                        alert("Pallet Id Already Breakaged.");
                                                        this.palletidchecking = '';
                                                    }
                                                });
                                            }
                                            else {
                                                alert("Damaged/Lost PalletId.Please change PalletId.");
                                                this.palletidchecking = '';
                                            }
                                        });
                                    }
                                }
                            }
                        }
                    }
                    else {
                        alert("Invalid Input Check Once.");
                        this.palletidchecking = '';
                    }
                }
                else {
                    alert("Please Enter Pallet Id.");
                }
            }
        });
    }
    btnExit() {
        this.router.navigate(['/dashboard']);
    }
    palletIdchecking(ev) {
        let palletid = ev.detail.value;
        if (palletid == "" || palletid == null || palletid == undefined) {
            this.palletidchecking = "";
            console.log(this.palletidchecking);
        }
        else {
            this.palletidchecking = ev.detail.value;
            console.log(this.palletidchecking);
        }
    }
    btnAdd() {
        return (0,tslib__WEBPACK_IMPORTED_MODULE_8__.__awaiter)(this, void 0, void 0, function* () {
            const modal = yield this.Modal.create({
                component: _addpalletdetails_addpalletdetails_page__WEBPACK_IMPORTED_MODULE_2__.AddpalletdetailsPage,
                cssClass: 'alertinbounddetails',
                backdropDismiss: false
            });
            let dataReturned;
            //ondismiss parent page refresh  
            modal.onDidDismiss().then((modalData) => {
                console.log(modalData);
                dataReturned = modalData.data;
                console.log(dataReturned.dismissed);
                this.ionViewWillEnter();
                if (modalData.data.componentProps.notopen == "false") {
                    this.btnAdd();
                }
            });
            modal.present();
        });
    }
    btnRemove() {
        if (this.removeinnerid != '') {
            console.log(this.removeinnerid);
            const items = JSON.parse(localStorage.getItem('palletdatasavedlocal'));
            const filtered = items.filter(item => item.palletid !== this.removeinnerid);
            localStorage.setItem('palletdatasavedlocal', JSON.stringify(filtered));
            this.palletdatasavedlocal = JSON.parse(localStorage.getItem("palletdatasavedlocal"));
            if (this.palletdatasavedlocal == null || this.palletdatasavedlocal == '' || this.palletdatasavedlocal == undefined) {
                this.palletdatasavedlocallength1 = 0;
            }
            else {
                this.palletdatasavedlocallength = this.palletdatasavedlocal.length;
                console.log(this.palletdatasavedlocallength1);
                if (this.palletdatasavedlocallength == null || this.palletdatasavedlocallength == undefined || this.palletdatasavedlocallength == '') {
                    this.palletdatasavedlocallength1 = 0;
                }
                else {
                    this.palletdatasavedlocallength1 = this.palletdatasavedlocallength;
                }
            }
        }
        else {
            alert("please select data to remove.");
        }
    }
    ionViewWillEnter() {
        console.log(this.network.type);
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
        this.myDate = new Date().toString();
        this.palletdatasavedlocal = JSON.parse(localStorage.getItem("palletdatasavedlocal"));
        if (this.palletdatasavedlocal == null || this.palletdatasavedlocal == '' || this.palletdatasavedlocal == undefined) {
            this.palletdatasavedlocallength1 = 0;
        }
        else {
            this.palletdatasavedlocallength = this.palletdatasavedlocal.length;
            console.log(this.palletdatasavedlocallength1);
            if (this.palletdatasavedlocallength == null || this.palletdatasavedlocallength == undefined || this.palletdatasavedlocallength == '') {
                this.palletdatasavedlocallength1 = 0;
            }
            else {
                this.palletdatasavedlocallength1 = this.palletdatasavedlocallength;
            }
        }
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
    selectinnerid(data) {
        console.log(data);
        this.palletdatasavedlocal.map(e => {
            if (e.palletid == data.palletid) {
                if (e.selected == true) {
                    e.selected = false;
                    this.removeinnerid = "";
                }
                else {
                    e.selected = true;
                    this.removeinnerid = e.palletid;
                    // alert(this.removeinnerid)
                }
            }
            else {
                e.selected = false;
                this.removeinnerid = "";
            }
        });
    }
    clickkeyboard(value) {
        // this.keyboardhide="false";
        if (value == "Yes") {
            this.Event.publishSomeData({
                keyboardenable: 'No'
            });
            this.hideinput = false;
            localStorage.setItem("keyboardenable", "No");
            this.keyboardhide = localStorage.getItem("keyboardenable");
            if (this.keyboardhide == "Yes") {
                this.hideinput = true;
            }
            else {
                this.hideinput = false;
            }
        }
        else {
            this.Event.publishSomeData({
                keyboardenable: 'Yes'
            });
            this.hideinput = true;
            localStorage.setItem("keyboardenable", "Yes");
            this.keyboardhide = localStorage.getItem("keyboardenable");
            if (this.keyboardhide == "Yes") {
                this.hideinput = true;
            }
            else {
                this.hideinput = false;
            }
        }
        // console.log(this.keyboardhide);
    }
};
PalletPage.ctorParameters = () => [
    { type: _ionic_angular__WEBPACK_IMPORTED_MODULE_9__.ModalController },
    { type: _angular_router__WEBPACK_IMPORTED_MODULE_10__.Router },
    { type: _ionic_native_network_ngx__WEBPACK_IMPORTED_MODULE_5__.Network },
    { type: _services_hht_database_service__WEBPACK_IMPORTED_MODULE_6__.HhtDatabaseService },
    { type: src_app_services_events_service__WEBPACK_IMPORTED_MODULE_7__.EventsService },
    { type: _services_sql_service__WEBPACK_IMPORTED_MODULE_4__.SqlService }
];
PalletPage = (0,tslib__WEBPACK_IMPORTED_MODULE_8__.__decorate)([
    (0,_angular_core__WEBPACK_IMPORTED_MODULE_11__.Component)({
        selector: 'app-pallet',
        template: _raw_loader_pallet_page_html__WEBPACK_IMPORTED_MODULE_0__.default,
        styles: [_pallet_page_scss__WEBPACK_IMPORTED_MODULE_1__.default]
    })
], PalletPage);



/***/ }),

/***/ 45159:
/*!************************************************!*\
  !*** ./src/app/pallet/pallet/pallet.page.scss ***!
  \************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (__WEBPACK_DEFAULT_EXPORT__)
/* harmony export */ });
/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = ("\n/*# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbXSwibmFtZXMiOltdLCJtYXBwaW5ncyI6IiIsImZpbGUiOiJwYWxsZXQucGFnZS5zY3NzIn0= */");

/***/ }),

/***/ 84270:
/*!**************************************************************************************!*\
  !*** ./node_modules/raw-loader/dist/cjs.js!./src/app/pallet/pallet/pallet.page.html ***!
  \**************************************************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (__WEBPACK_DEFAULT_EXPORT__)
/* harmony export */ });
/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = ("<ion-header>\n  <ion-toolbar class=\"toolbarbg\">\n    <ion-title>Pallet Packaging</ion-title>\n  </ion-toolbar> \n</ion-header>\n\n<ion-content> \n  <br>\n    <ion-row>\n      <ion-col size=\"11\" class=\"borderdate\">\n      <ion-item>\n        <ion-label>Date</ion-label>\n        <ion-datetime displayFormat=\"DD-MM-YYYY\" [(ngModel)]=\"myDate\" min=\"2005\" ></ion-datetime>\n      </ion-item>\n    </ion-col>\n    <ion-col size=\"1\">\n      <img class=\"keyboardheight\"  (click)=\"clickkeyboard('Yes')\" *ngIf=\"this.hideinput\" src=\"../../../assets/images/keyboard.png\" alt=\"\">  \n      <img class=\"keyboardheight\"  (click)=\"clickkeyboard('No')\" *ngIf=\"!this.hideinput\" src=\"../../../assets/keyboard.png\" alt=\"\">  \n    </ion-col>\n    </ion-row> \n    <div class=\"btn-group\" style=\"float: right;\">     \n      <ion-button class=\"ionbtn iongreenbutton\" (click)=\"btnAdd()\">\n        <ion-icon name=\"add-outline\"></ion-icon>\n      </ion-button>\n      <ion-button class=\"ionbtn1 ionredbutton\"  (click)=\"btnRemove()\">\n        <ion-icon name=\"trash-outline\"></ion-icon>\n      </ion-button>\n    </div>\n    <br>\n    <br>\n    <div class=\"verticalheight width100\">\n    <ion-row class=\"ionrowborder width100\">\n      <ion-col size=\"2\" class=\"ioncolborderleft\">S.L</ion-col>\n      <ion-col size=\"5\" class=\"ioncolborderleft\">OuterId</ion-col>\n      <ion-col size=\"5\">Product</ion-col>\n    </ion-row>\n    <ion-row class=\"ionrowborder1 width100\" *ngFor=\"let data of this.palletdatasavedlocal;let i=index;\"  (click)=\"selectinnerid(data)\"  [ngStyle]=\"data.selected==true && {'background': '#ff7563'}\"> \n      <ion-col size=\"2\" class=\"ioncolborderleft\">{{i+1}}</ion-col>\n      <ion-col size=\"5\" class=\"ioncolborderleft\">{{data.palletid}}</ion-col>\n      <ion-col size=\"5\">{{data.ProductName}}</ion-col>\n    </ion-row>\n  </div>\n  <br>\n  \n</ion-content>\n<ion-footer>\n\n    <ion-row>\n      <!-- <ion-col size=\"2.5\">\n        <p class=\"margintop\">Pallet: </p> \n      </ion-col> -->\n      <ion-col size=\"9\">\n         <ion-input type=\"text\" PlaceHolder=\"Enter PalletId\" *ngIf=\"this.hideinput\" hideKeyboard    (keyup.enter)=\"btnSave(this.sessioncount1)\"  [(ngModel)]=\"this.palletidchecking\"   (ionChange)=\"palletIdchecking($event)\"  class=\"width100 ionselectborder\">\n        </ion-input>\n        <ion-input type=\"text\"  PlaceHolder=\"Enter PalletId\" *ngIf=\"!this.hideinput\" (keyup.enter)=\"btnSave(this.sessioncount1)\"  [(ngModel)]=\"this.palletidchecking\"   (ionChange)=\"palletIdchecking($event)\"  class=\"width100 ionselectborder\">\n        </ion-input>\n        \n      </ion-col>  \n      <ion-col size=\"3\">\n        <p class=\"margintop textright\">Count: {{this.palletdatasavedlocallength1}}</p> \n      </ion-col>   \n    </ion-row> \n    \n    <div class=\"btn-group\" style=\"float: left;\">\n      <!-- <ion-button class=\"ionbtn\" (click)=\"btnNew()\">\n        <ion-icon name=\"create-outline\"></ion-icon>\n\n      </ion-button> -->\n      <ion-button class=\"iongreenbutton\"  (click)=\"btnSave(this.sessioncount1)\">\n        <ion-icon name=\"checkmark-outline\"></ion-icon>\n\n      </ion-button>\n    </div>\n    <div class=\"btn-group\" style=\"float: right;\">\n      <ion-button class=\"ionbtn ionredbutton\"  (click)=\"btnExit()\">\n        <ion-icon name=\"close-outline\"></ion-icon>\n\n      </ion-button>\n    </div>\n</ion-footer>");

/***/ })

}]);
//# sourceMappingURL=src_app_pallet_pallet_pallet_module_ts.js.map