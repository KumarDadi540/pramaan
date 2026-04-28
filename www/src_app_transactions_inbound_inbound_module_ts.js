(self["webpackChunkhht"] = self["webpackChunkhht"] || []).push([["src_app_transactions_inbound_inbound_module_ts"],{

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

/***/ 49516:
/*!****************************************************************!*\
  !*** ./src/app/transactions/inbound/inbound-routing.module.ts ***!
  \****************************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "InboundPageRoutingModule": () => (/* binding */ InboundPageRoutingModule)
/* harmony export */ });
/* harmony import */ var tslib__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! tslib */ 64762);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @angular/core */ 37716);
/* harmony import */ var _angular_router__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @angular/router */ 39895);
/* harmony import */ var _inbound_page__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./inbound.page */ 62147);




const routes = [
    {
        path: '',
        component: _inbound_page__WEBPACK_IMPORTED_MODULE_0__.InboundPage
    }
];
let InboundPageRoutingModule = class InboundPageRoutingModule {
};
InboundPageRoutingModule = (0,tslib__WEBPACK_IMPORTED_MODULE_1__.__decorate)([
    (0,_angular_core__WEBPACK_IMPORTED_MODULE_2__.NgModule)({
        imports: [_angular_router__WEBPACK_IMPORTED_MODULE_3__.RouterModule.forChild(routes)],
        exports: [_angular_router__WEBPACK_IMPORTED_MODULE_3__.RouterModule],
    })
], InboundPageRoutingModule);



/***/ }),

/***/ 25524:
/*!********************************************************!*\
  !*** ./src/app/transactions/inbound/inbound.module.ts ***!
  \********************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "InboundPageModule": () => (/* binding */ InboundPageModule)
/* harmony export */ });
/* harmony import */ var tslib__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! tslib */ 64762);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! @angular/core */ 37716);
/* harmony import */ var _angular_common__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! @angular/common */ 38583);
/* harmony import */ var _angular_forms__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! @angular/forms */ 3679);
/* harmony import */ var _ionic_angular__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! @ionic/angular */ 80476);
/* harmony import */ var _inbound_routing_module__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./inbound-routing.module */ 49516);
/* harmony import */ var _inbound_page__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./inbound.page */ 62147);
/* harmony import */ var ng2_search_filter__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ng2-search-filter */ 44981);
/* harmony import */ var hide_keyboard__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! hide-keyboard */ 59745);









let InboundPageModule = class InboundPageModule {
};
InboundPageModule = (0,tslib__WEBPACK_IMPORTED_MODULE_3__.__decorate)([
    (0,_angular_core__WEBPACK_IMPORTED_MODULE_4__.NgModule)({
        imports: [
            _angular_common__WEBPACK_IMPORTED_MODULE_5__.CommonModule,
            _angular_forms__WEBPACK_IMPORTED_MODULE_6__.FormsModule,
            _ionic_angular__WEBPACK_IMPORTED_MODULE_7__.IonicModule,
            _inbound_routing_module__WEBPACK_IMPORTED_MODULE_0__.InboundPageRoutingModule,
            _angular_forms__WEBPACK_IMPORTED_MODULE_6__.ReactiveFormsModule,
            ng2_search_filter__WEBPACK_IMPORTED_MODULE_2__.Ng2SearchPipeModule,
            hide_keyboard__WEBPACK_IMPORTED_MODULE_8__.HideKeyboardModule
        ],
        declarations: [_inbound_page__WEBPACK_IMPORTED_MODULE_1__.InboundPage],
        schemas: [
            _angular_core__WEBPACK_IMPORTED_MODULE_4__.CUSTOM_ELEMENTS_SCHEMA,
            _angular_core__WEBPACK_IMPORTED_MODULE_4__.NO_ERRORS_SCHEMA
        ]
    })
], InboundPageModule);



/***/ }),

/***/ 62147:
/*!******************************************************!*\
  !*** ./src/app/transactions/inbound/inbound.page.ts ***!
  \******************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "InboundPage": () => (/* binding */ InboundPage)
/* harmony export */ });
/* harmony import */ var tslib__WEBPACK_IMPORTED_MODULE_10__ = __webpack_require__(/*! tslib */ 64762);
/* harmony import */ var _raw_loader_inbound_page_html__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! !raw-loader!./inbound.page.html */ 58381);
/* harmony import */ var _inbound_page_scss__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./inbound.page.scss */ 48447);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_13__ = __webpack_require__(/*! @angular/core */ 37716);
/* harmony import */ var _angular_forms__WEBPACK_IMPORTED_MODULE_9__ = __webpack_require__(/*! @angular/forms */ 3679);
/* harmony import */ var _angular_router__WEBPACK_IMPORTED_MODULE_11__ = __webpack_require__(/*! @angular/router */ 39895);
/* harmony import */ var _ionic_angular__WEBPACK_IMPORTED_MODULE_12__ = __webpack_require__(/*! @ionic/angular */ 80476);
/* harmony import */ var src_app_services_sql_service__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! src/app/services/sql.service */ 24210);
/* harmony import */ var _alertinbounddetails_alertinbounddetails_page__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ../alertinbounddetails/alertinbounddetails.page */ 9269);
/* harmony import */ var _ionic_native_network_ngx__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! @ionic-native/network/ngx */ 75592);
/* harmony import */ var _services_hht_database_service__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! ../../services/hht-database.service */ 95601);
/* harmony import */ var _ionic_native_keyboard_ngx__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! @ionic-native/keyboard/ngx */ 4329);
/* harmony import */ var _services_events_service__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! ../../services/events.service */ 80106);
/* harmony import */ var src_app_services_loadercontroller_service__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! src/app/services/loadercontroller.service */ 27359);














// import { Console } from 'console';
let InboundPage = class InboundPage {
    constructor(router, loadingservice, Modal, sqlservice, formBuilder, api, Event, keyboard, network) {
        this.router = router;
        this.loadingservice = loadingservice;
        this.Modal = Modal;
        this.sqlservice = sqlservice;
        this.formBuilder = formBuilder;
        this.api = api;
        this.Event = Event;
        this.keyboard = keyboard;
        this.network = network;
        this.isDisabled = true;
        this.code = '';
        this.productsdata = [];
        this.SeletedProductName = '';
        this.tblcodeprefixesdata = [];
        this.childcount = 0;
        this.repeatcount = 0;
        this.checkdetails = [];
        this.search = '';
        this.show = false;
        this.keyboardhide = 'true';
        this.hideinput = true;
        this.Inboundouterid = '';
        this.codenew = '';
        this.searchtext = '';
        this.header = '';
        this.value1 = [];
        this.keyboard.hide();
        this.inboundform = this.formBuilder.group({
            Code: ['', _angular_forms__WEBPACK_IMPORTED_MODULE_9__.Validators.required],
            // outerId: ['', Validators.required]
        });
    }
    clickkeyboard(value) {
        // this.keyboardhide="false";
        if (value == 'Yes') {
            this.Event.publishSomeData({
                keyboardenable: 'No',
            });
            this.hideinput = false;
            localStorage.setItem('keyboardenable', 'No');
            this.keyboardhide = localStorage.getItem('keyboardenable');
            if (this.keyboardhide == 'Yes') {
                this.hideinput = true;
            }
            else {
                this.hideinput = false;
            }
        }
        else {
            this.Event.publishSomeData({
                keyboardenable: 'Yes',
            });
            this.hideinput = true;
            localStorage.setItem('keyboardenable', 'Yes');
            this.keyboardhide = localStorage.getItem('keyboardenable');
            if (this.keyboardhide == 'Yes') {
                this.hideinput = true;
            }
            else {
                this.hideinput = false;
            }
        }
        // console.log(this.keyboardhide);
    }
    keyboard_show() {
        // alert("focus");
        //debugger;
        console.log(this.keyboardhide);
        // this.keyboard.onKeyboardWillShow().subscribe((e)=>{
        //  this.keyboard.hide();
        // })
        // if(this.keyboardhide=="false"){
        //   this.keyboard.isVisible;
        // }else{
        //   this.keyboard.hide();
        // }
    }
    ngOnInit() { }
    btnNew() {
        localStorage.removeItem('inneridSavedLocal');
        this.inneridSavedLocal = JSON.parse(localStorage.getItem('inneridSavedLocal'));
        if (this.inneridSavedLocal == null || this.inneridSavedLocal == '' || this.inneridSavedLocal == undefined) {
            this.inneridSavedLocallength1 = 0;
        }
        else {
            this.inneridSavedLocallength = this.inneridSavedLocal.length;
            console.log(this.inneridSavedLocallength1);
            if (this.inneridSavedLocallength == null || this.inneridSavedLocallength == undefined || this.inneridSavedLocallength == '') {
                this.inneridSavedLocallength1 = 0;
            }
            else {
                this.inneridSavedLocallength1 = this.inneridSavedLocallength;
            }
        }
    }
    btnSave(sessioncount) {
        return (0,tslib__WEBPACK_IMPORTED_MODULE_10__.__awaiter)(this, void 0, void 0, function* () {
            console.log(this.Inboundouterid.length, 'this.Inboundouterid.length');
            if (this.Inboundouterid.length < 11) {
                alert('Please Check OuterId');
                return false;
            }
            let sessioncountn = sessioncount;
            if (this.inneridSavedLocal == null ||
                this.inneridSavedLocal == '' ||
                this.inneridSavedLocal == undefined) {
                alert("Please add InnerId's");
            }
            else {
                if (this.childcount == this.inneridSavedLocal.length) {
                    this.submitted = true;
                    if (this.Inboundouterid != '') {
                        let ismatch = 0;
                        let outerId = this.Inboundouterid;
                        let str = this.Inboundouterid;
                        let getlengthouterid = this.OuterIdPrefix.length;
                        str = str.substring(getlengthouterid);
                        console.log(str);
                        let whole = this.Inboundouterid;
                        let whole1 = whole.substring(0, getlengthouterid);
                        if (whole1.toUpperCase() == this.OuterIdPrefix.toUpperCase() ||
                            whole1.toLowerCase() == this.OuterIdPrefix.toLowerCase()) {
                            let countinnerid = JSON.parse(localStorage.getItem('inneridSavedLocal'));
                            for (let i = 0; i < countinnerid.length; i++) {
                                console.log(countinnerid[i]);
                                if (countinnerid[i].innerid == outerId) {
                                    ismatch = 1;
                                }
                                if (i + 1 == countinnerid.length) {
                                    if (ismatch == 1) {
                                        alert('OuterId and InnerId is same.Please change outerId.');
                                        this.Inboundouterid = '';
                                    }
                                    else {
                                        if (str > this.OuterIdStartNumber &&
                                            str < this.OuterIdEndNumber) {
                                            if (this.network.type != 'none' &&
                                                this.NetworkMode == 'online') {
                                                this.submitted = true;
                                                if (this.Inboundouterid != '') {
                                                    let outerId = this.Inboundouterid;
                                                    console.log(this.Inboundouterid);
                                                    this.sqlservice
                                                        .gettblBreakages(outerId)
                                                        .then((res) => {
                                                        if (res.rows.length == '0') {
                                                            this.sqlservice
                                                                .gettblinBoundMain(outerId)
                                                                .then((res) => {
                                                                if (res.rows.length == '0') {
                                                                    this.sqlservice
                                                                        .gettblPalletMain(outerId)
                                                                        .then((res) => (0,tslib__WEBPACK_IMPORTED_MODULE_10__.__awaiter)(this, void 0, void 0, function* () {
                                                                        if (res.rows.length == '0') {
                                                                            this.api
                                                                                .checkouteridvalidationforinbound({
                                                                                OuterId: this.Inboundouterid,
                                                                            })
                                                                                .subscribe((resserver) => (0,tslib__WEBPACK_IMPORTED_MODULE_10__.__awaiter)(this, void 0, void 0, function* () {
                                                                                console.log(resserver, 'fromserver');
                                                                                if (resserver.message ==
                                                                                    'Outer Id not exists.') {
                                                                                    ///////////////////////////////////////////////////////////////////
                                                                                    this.value1 = [];
                                                                                    this.warehousedetails =
                                                                                        JSON.parse(localStorage.getItem('warehouse'));
                                                                                    console.log(this.warehousedetails, 'warehouse-local');
                                                                                    let warehousedata = yield this.sqlservice
                                                                                        .gettblCodePrefixeswid(this.warehousedetails.Wid);
                                                                                    this.HeaderPrefix =
                                                                                        warehousedata.rows.item(0).HeaderPrefix;
                                                                                    this.Header =
                                                                                        warehousedata.rows.item(0).Header;
                                                                                    console.log(warehousedata.rows.item(0).HeaderPrefix, "HeaderPrefix-w");
                                                                                    console.log(warehousedata.rows.item(0).Header, "Header-w");
                                                                                    this.header =
                                                                                        this.HeaderPrefix +
                                                                                            this.Header;
                                                                                    // this.txt = this.HeaderPrefix;
                                                                                    // this.numb = this.txt.match(/\d/g);
                                                                                    // this.numb = this.numb.join("");
                                                                                    // console.log(this.numb);
                                                                                    // this.header=this.numb;
                                                                                    console.log(this.header);
                                                                                    this.loadingservice.present();
                                                                                    this.value = JSON.stringify(this.inneridSavedLocal);
                                                                                    this.inneridlength =
                                                                                        JSON.parse(this.value);
                                                                                    let length = this.inneridlength.length;
                                                                                    this.warehousedetails =
                                                                                        JSON.parse(localStorage.getItem('warehouse'));
                                                                                    for (let i = 0; i < length; i++) {
                                                                                        this.value1.push(this.inneridlength[i]
                                                                                            .innerid);
                                                                                    }
                                                                                    ////
                                                                                    if (this.network.type !=
                                                                                        'none' &&
                                                                                        this.NetworkMode == 'online') {
                                                                                        this.userlogindetails =
                                                                                            JSON.parse(localStorage.getItem('warehouseloginDetails'));
                                                                                        let outerid = outerId;
                                                                                        let itemid = localStorage.getItem('productid');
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
                                                                                        console.log(date + ' ' + time);
                                                                                        this.createdon =
                                                                                            date + ' ' + time;
                                                                                        let dataserver = {
                                                                                            Header: this.header,
                                                                                            Itemid: itemid,
                                                                                            PickDate: this.createdon,
                                                                                            OuterId: outerid,
                                                                                            UserName: this.userlogindetails
                                                                                                .UserName,
                                                                                            WareHouseId: this.warehousedetails
                                                                                                .Wid,
                                                                                            StoreLocation: this.warehousedetails
                                                                                                .StoreLocation,
                                                                                            InnerId: this.value1,
                                                                                        };
                                                                                        console.log(dataserver);
                                                                                        // debugger;
                                                                                        this.api
                                                                                            .checkinboundmain(dataserver)
                                                                                            .subscribe((resfromserver) => {
                                                                                            console.log(resfromserver);
                                                                                            let IsUpdated = 1;
                                                                                            // debugger;
                                                                                            this.sqlservice
                                                                                                .inserttblInBoundMain(this.header, itemid, outerid, this
                                                                                                .warehousedetails
                                                                                                .Wid, this
                                                                                                .userlogindetails
                                                                                                .UserName, this
                                                                                                .warehousedetails
                                                                                                .StoreLocation, IsUpdated)
                                                                                                .then((res) => {
                                                                                                // debugger;
                                                                                                console.log(res);
                                                                                                console.log(res.insertId);
                                                                                                // let header=res.insertId;
                                                                                                for (let i = 0; i <
                                                                                                    this.value1
                                                                                                        .length; i++) {
                                                                                                    console.log(this.header, this.value1[i], i + 1);
                                                                                                    this.sqlservice
                                                                                                        .inserttblInBoundDetail(this
                                                                                                        .header, this
                                                                                                        .value1[i], i + 1)
                                                                                                        .then((res) => { })
                                                                                                        .catch((err) => {
                                                                                                        console.log(err);
                                                                                                    });
                                                                                                    if (i + 1 ==
                                                                                                        this.value1
                                                                                                            .length) {
                                                                                                        this.loadingservice.dismiss();
                                                                                                        this.sqlservice.updatecompanies(this
                                                                                                            .Header +
                                                                                                            1, this
                                                                                                            .warehousedetails
                                                                                                            .Wid);
                                                                                                        let sessioncount = Number(sessioncountn) + 1;
                                                                                                        console.log(sessioncount);
                                                                                                        localStorage.removeItem('inneridSavedLocal');
                                                                                                        localStorage.setItem('sessioncount', JSON.stringify(sessioncount));
                                                                                                        // this.modal.dismiss({
                                                                                                        //   'dismissed': true,
                                                                                                        //   componentProps: { clearouterid: "true" },
                                                                                                        // });
                                                                                                        ////skk
                                                                                                        this.btnAdd();
                                                                                                        //// session count
                                                                                                        this.sessioncount = localStorage.getItem('sessioncount');
                                                                                                        this.sessioncount1 = this.sessioncount;
                                                                                                        ///session count end
                                                                                                    }
                                                                                                }
                                                                                            })
                                                                                                .catch((err) => {
                                                                                                console.log(err);
                                                                                            });
                                                                                        }, (err) => {
                                                                                            this.loadingservice.dismiss();
                                                                                            alert('Please Try Again.');
                                                                                        });
                                                                                        this.Inboundouterid = '';
                                                                                        // this.isDisabled=true;
                                                                                        // this.ionViewWillEnter();
                                                                                        // localStorage.setItem('keyboardenable', 'Yes');
                                                                                        this.inneridSavedLocal = '';
                                                                                        // this.btnAdd();
                                                                                        // this.opendetail();
                                                                                        // ;;;Y
                                                                                    }
                                                                                    // offline save
                                                                                    // this.btnAdd();
                                                                                    ///////////////////////////////////////////////////////////////////
                                                                                    //  const modal = await this.Modal.create({
                                                                                    //  component:SaveinbounddetailsPage,
                                                                                    //  componentProps: { value: JSON.stringify(this.inneridSavedLocal),data:sessioncount ,outerid:outerId},
                                                                                    //  cssClass:'mastersCreateUser'
                                                                                    //  })
                                                                                    //  let dataReturned;
                                                                                    //  modal.onDidDismiss().then((modalData:any) => {
                                                                                    //   // this.ionViewWillEnter();
                                                                                    //   // bhavani commented 15th sep
                                                                                    //    if(modalData.data.componentProps.clearouterid=="true"){
                                                                                    //     //this.inboundform.controls.outerId.reset();
                                                                                    //   this.Inboundouterid='';
                                                                                    //     this.isDisabled=true;
                                                                                    //     this.ionViewWillEnter();
                                                                                    //     this.opendetail();
                                                                                    //    }
                                                                                    //  })
                                                                                    //  modal.present();
                                                                                }
                                                                                else {
                                                                                    alert(resserver.message);
                                                                                    this.Inboundouterid = '';
                                                                                }
                                                                            }));
                                                                        }
                                                                        else {
                                                                            alert('OuterId utilized for pallet.');
                                                                            this.Inboundouterid = '';
                                                                        }
                                                                    }));
                                                                }
                                                                else {
                                                                    alert('OuterId  already exists');
                                                                    this.Inboundouterid = '';
                                                                }
                                                            });
                                                        }
                                                        else {
                                                            alert('OuterId is a brekage id.  Cannot proceed.');
                                                            this.Inboundouterid = '';
                                                        }
                                                    });
                                                }
                                                else {
                                                    alert('please enter details.');
                                                    return false;
                                                }
                                            }
                                            else {
                                                this.submitted = true;
                                                if (this.Inboundouterid != '') {
                                                    let outerId = this.Inboundouterid;
                                                    console.log(this.Inboundouterid);
                                                    this.sqlservice
                                                        .gettblBreakages(outerId)
                                                        .then((res) => {
                                                        if (res.rows.length == '0') {
                                                            this.sqlservice
                                                                .gettblinBoundMain(outerId)
                                                                .then((res) => {
                                                                if (res.rows.length == '0') {
                                                                    this.sqlservice
                                                                        .gettblPalletMain(outerId)
                                                                        .then((res) => (0,tslib__WEBPACK_IMPORTED_MODULE_10__.__awaiter)(this, void 0, void 0, function* () {
                                                                        if (res.rows.length == '0') {
                                                                            // const modal = await this.Modal.create(
                                                                            //   {
                                                                            //     component: SaveinbounddetailsPage,
                                                                            //     componentProps: {
                                                                            //       value: JSON.stringify(
                                                                            //         this.inneridSavedLocal
                                                                            //       ),
                                                                            //       data: sessioncount,
                                                                            //       outerid: outerId,
                                                                            //     },
                                                                            //     cssClass: 'mastersCreateUser',
                                                                            //   }
                                                                            // );
                                                                            // let dataReturned;
                                                                            // modal
                                                                            //   .onDidDismiss()
                                                                            //   .then((modalData: any) => {
                                                                            //     // this.ionViewWillEnter();
                                                                            //     // bhavani cccommented 15th sep
                                                                            //     if (
                                                                            //       modalData.data.componentProps
                                                                            //         .clearouterid == 'true'
                                                                            //     ) {
                                                                            //       // this.inboundform.controls.outerId.reset();
                                                                            //       this.Inboundouterid = '';
                                                                            //       this.isDisabled = true;
                                                                            //       this.ionViewWillEnter();
                                                                            //       this.opendetail();
                                                                            //     }
                                                                            //   });
                                                                            // modal.present();
                                                                            /////// Start Save Button offline
                                                                            // {
                                                                            // this.userlogindetails =
                                                                            //   JSON.parse(
                                                                            //     localStorage.getItem(
                                                                            //       'warehouseloginDetails'
                                                                            //     )
                                                                            //   );
                                                                            // let IsUpdated = 0;
                                                                            // let outerid = outerId;
                                                                            // let itemid =
                                                                            //   localStorage.getItem(
                                                                            //     'productid'
                                                                            //   );
                                                                            // // debugger;
                                                                            // this.sqlservice
                                                                            //   .inserttblInBoundMain(
                                                                            //     this.header,
                                                                            //     itemid,
                                                                            //     outerid,
                                                                            //     this.warehousedetails
                                                                            //       .Wid,
                                                                            //     this.userlogindetails
                                                                            //       .UserName,
                                                                            //     this.warehousedetails
                                                                            //       .StoreLocation,
                                                                            //     IsUpdated
                                                                            //   )
                                                                            //   .then((res: any) => {
                                                                            //     //  debugger;
                                                                            //     console.log(res);
                                                                            //     console.log(
                                                                            //       res.insertId
                                                                            //     );
                                                                            //     //  let header=res.insertId;
                                                                            //     for (
                                                                            //       let i = 0;
                                                                            //       i <
                                                                            //       this.value1.length;
                                                                            //       i++
                                                                            //     ) {
                                                                            //       // debugger;
                                                                            //       this.sqlservice
                                                                            //         .inserttblInBoundDetail(
                                                                            //           this.header,
                                                                            //           this.value1[i],
                                                                            //           i + 1
                                                                            //         )
                                                                            //         .then(
                                                                            //           (res: any) => {}
                                                                            //         )
                                                                            //         .catch(
                                                                            //           (err: any) => {
                                                                            //             console.log(
                                                                            //               err
                                                                            //             );
                                                                            //           }
                                                                            //         );
                                                                            //       if (
                                                                            //         i + 1 ==
                                                                            //         this.value1.length
                                                                            //       ) {
                                                                            //         // alert("saved...");
                                                                            //         this.loadingservice.dismiss();
                                                                            //         let sessioncount =
                                                                            //           Number(
                                                                            //             sessioncountn
                                                                            //           ) + 1;
                                                                            //         console.log(
                                                                            //           sessioncount
                                                                            //         );
                                                                            //         localStorage.removeItem(
                                                                            //           'inneridSavedLocal'
                                                                            //         );
                                                                            //         localStorage.setItem(
                                                                            //           'sessioncount',
                                                                            //           JSON.stringify(
                                                                            //             sessioncount
                                                                            //           )
                                                                            //         );
                                                                            //         this.sqlservice.updatecompanies(
                                                                            //           this.Header + 1,
                                                                            //           this
                                                                            //             .warehousedetails
                                                                            //             .Wid
                                                                            //         );
                                                                            //         // this.modal.dismiss({
                                                                            //         //   'dismissed': true,
                                                                            //         //   componentProps: { clearouterid: "true" },
                                                                            //         // });
                                                                            //         this.btnAdd();
                                                                            //         //// session count
                                                                            //         this.sessioncount = localStorage.getItem('sessioncount');
                                                                            //         this.sessioncount1 = this.sessioncount;
                                                                            //       }
                                                                            //     }
                                                                            //   })
                                                                            //   .catch((err: any) => {
                                                                            //     console.log(err);
                                                                            //   });
                                                                            //   this.Inboundouterid='';
                                                                            //   // this.isDisabled=true;
                                                                            //   // this.ionViewWillEnter();
                                                                            //   // localStorage.setItem('keyboardenable', 'Yes');
                                                                            //   // this.opendetail();
                                                                            //   this.inneridSavedLocal= '';
                                                                            //   // this.btnAdd();
                                                                            // }
                                                                            /////////////////////////////////////////////////////new wala//////////////////
                                                                            this.value1 = [];
                                                                            this.warehousedetails = JSON.parse(localStorage.getItem('warehouse'));
                                                                            let warehousedata = yield this.sqlservice.gettblCodePrefixeswid(this.warehousedetails.Wid);
                                                                            this.HeaderPrefix = warehousedata.rows.item(0).HeaderPrefix;
                                                                            this.Header = warehousedata.rows.item(0).Header;
                                                                            this.header = this.HeaderPrefix + this.Header;
                                                                            this.loadingservice.present();
                                                                            this.value = JSON.stringify(this.inneridSavedLocal);
                                                                            this.inneridlength = JSON.parse(this.value);
                                                                            let length = this.inneridlength.length;
                                                                            this.warehousedetails = JSON.parse(localStorage.getItem('warehouse'));
                                                                            for (let i = 0; i < length; i++) {
                                                                                this.value1.push(this.inneridlength[i].innerid);
                                                                            }
                                                                            ////////////////////
                                                                            this.userlogindetails = JSON.parse(localStorage.getItem("warehouseloginDetails"));
                                                                            let IsUpdated = 0;
                                                                            let outerid = outerId;
                                                                            let itemid = localStorage.getItem("productid");
                                                                            debugger;
                                                                            this.sqlservice.inserttblInBoundMain(this.header, itemid, outerid, this.warehousedetails.Wid, this.userlogindetails.UserName, this.warehousedetails.StoreLocation, IsUpdated).then((res) => {
                                                                                //  let header=res.insertId; 
                                                                                for (let i = 0; i < this.value1.length; i++) {
                                                                                    debugger;
                                                                                    this.sqlservice.inserttblInBoundDetail(this.header, this.value1[i], (i + 1)).then((res) => {
                                                                                    }).catch((err) => {
                                                                                        console.log(err);
                                                                                    });
                                                                                    if ((i + 1) == this.value1.length) {
                                                                                        // alert("saved...");
                                                                                        this.loadingservice.dismiss();
                                                                                        let sessioncount = Number(sessioncountn) + 1;
                                                                                        console.log(sessioncount);
                                                                                        localStorage.removeItem("inneridSavedLocal");
                                                                                        localStorage.setItem("sessioncount", JSON.stringify(sessioncount));
                                                                                        this.sqlservice.updatecompanies(this.Header + 1, this.warehousedetails.Wid);
                                                                                        // this.modal.dismiss({ 
                                                                                        //   'dismissed': true,
                                                                                        //   componentProps: { clearouterid: "true" },
                                                                                        // }); 
                                                                                        this.btnAdd();
                                                                                        this.sessioncount = localStorage.getItem('sessioncount');
                                                                                        this.sessioncount1 = this.sessioncount;
                                                                                    }
                                                                                }
                                                                            }).catch((err) => {
                                                                                console.log(err);
                                                                            });
                                                                            this.Inboundouterid = '';
                                                                            // this.isDisabled = true;
                                                                            // this.ionViewWillEnter();
                                                                            // this.opendetail();
                                                                            this.inneridSavedLocal = '';
                                                                            ///////End Save Button offline
                                                                        }
                                                                        else {
                                                                            alert('OuterId utilized for pallet.');
                                                                            this.Inboundouterid = '';
                                                                        }
                                                                    }));
                                                                }
                                                                else {
                                                                    alert('OuterId already exists');
                                                                    this.Inboundouterid = '';
                                                                }
                                                            });
                                                        }
                                                        else {
                                                            alert('OuterId is a brekage id.  Cannot proceed');
                                                            this.Inboundouterid = '';
                                                        }
                                                    });
                                                }
                                                else {
                                                    alert('please enter details.');
                                                    return false;
                                                }
                                            }
                                        }
                                        else {
                                            alert('OuterId should be greater than OuterIdStartNumber and less than OuterIdEndNumber');
                                            this.Inboundouterid = '';
                                        }
                                    }
                                }
                            }
                        }
                        else {
                            alert('Invalid Input Check Once.');
                            this.Inboundouterid = '';
                        }
                    }
                    else {
                        alert('Please Enter Details');
                        return false;
                    }
                }
                else {
                    alert('Added InnerIds length and Child Count is not equal.Please add Remaining Innerids.');
                }
            }
            // this.btnAdd();
        });
    }
    btnExit() {
        this.router.navigate(['/dashboard']);
    }
    selecttag(ev) {
        this.selectedoptionvalue = '';
        console.log(ev);
        let id = ev.ProductId;
        this.Products.map((e) => {
            if (e.ProductId == id) {
                this.search = e.ProductName;
                this.show = false;
                console.log(e.ProductId);
                this.detailsofcode = e;
                this.code = e.ProductCode;
                this.SeletedProductName = e.ProductName;
                console.log(this.SeletedProductName);
                this.childcount = e.ChildCount;
                localStorage.setItem('childcount', JSON.stringify(this.childcount));
                localStorage.setItem('productid', e.ProductId);
                if (this.SeletedProductName != '') {
                    this.opendetail();
                    localStorage.removeItem('inneridSavedLocal');
                    localStorage.removeItem('sessioncount');
                    this.sessioncount = localStorage.getItem('sessioncount');
                    if (this.sessioncount == null ||
                        this.sessioncount == undefined ||
                        this.sessioncount == '') {
                        this.sessioncount1 = '0';
                    }
                    else {
                        this.sessioncount1 = this.sessioncount;
                    }
                    this.inneridSavedLocal = JSON.parse(localStorage.getItem('inneridSavedLocal'));
                    if (this.inneridSavedLocal == null ||
                        this.inneridSavedLocal == '' ||
                        this.inneridSavedLocal == undefined) {
                        this.inneridSavedLocallength1 = 0;
                    }
                    else {
                        this.inneridSavedLocallength = this.inneridSavedLocal.length;
                        console.log(this.inneridSavedLocallength1);
                        if (this.inneridSavedLocallength == null ||
                            this.inneridSavedLocallength == undefined ||
                            this.inneridSavedLocallength == '') {
                            this.inneridSavedLocallength1 = 0;
                        }
                        else {
                            this.inneridSavedLocallength1 = this.inneridSavedLocallength;
                        }
                    }
                }
            }
        });
        const hasEmailMatch = this.Products.some((d) => id === d.ProductId);
        console.log(hasEmailMatch, 'hasEmailMatch');
    }
    datashow(ev) {
        if (ev.detail.value != '') {
            this.show = true;
            debugger;
            console.log(this.code, ev.detail.value);
            if (this.code != '' && ev.detail.value != '') {
                this.show = false;
            }
        }
        else {
            this.code = '';
            this.search = '';
            this.show = false;
        }
    }
    checkcode(ev) {
        if (ev.detail.value == '') {
            this.code = '';
            this.search = '';
            this.SeletedProductName = '';
        }
        else {
            console.log(ev);
            this.checkingItemcodeprefix = ev.detail.value;
            this.checkingItemcodeprefix = this.checkingItemcodeprefix.substring(0, this.ItemCodePrefix.length);
            console.log(this.checkingItemcodeprefix);
            if (this.checkingItemcodeprefix == this.ItemCodePrefix) {
                let code = ev.detail.value.substring(this.ItemCodePrefix.length);
                console.log(code);
                this.Products.map((e) => {
                    if (e.ProductCode == code.toLowerCase() ||
                        e.ProductCode == code.toUpperCase()) {
                        console.log(e);
                        this.detailsofcode = e;
                        console.log(e.ProductCode);
                        this.SeletedProductName = e.ProductName;
                        this.search = e.ProductName;
                        this.show = false;
                        //  this.selecttag(e);
                        console.log(this.SeletedProductName);
                        this.childcount = e.ChildCount;
                        localStorage.setItem('childcount', JSON.stringify(this.childcount));
                        localStorage.setItem('productid', e.ProductId);
                        if (this.SeletedProductName != '') {
                            this.opendetail();
                            localStorage.removeItem('inneridSavedLocal');
                            localStorage.removeItem('sessioncount');
                            this.sessioncount = localStorage.getItem('sessioncount');
                            if (this.sessioncount == null ||
                                this.sessioncount == undefined ||
                                this.sessioncount == '') {
                                this.sessioncount1 = '0';
                            }
                            else {
                                this.sessioncount1 = this.sessioncount;
                            }
                            this.inneridSavedLocal = JSON.parse(localStorage.getItem('inneridSavedLocal'));
                            if (this.inneridSavedLocal == null ||
                                this.inneridSavedLocal == '' ||
                                this.inneridSavedLocal == undefined) {
                                this.inneridSavedLocallength1 = 0;
                            }
                            else {
                                this.inneridSavedLocallength = this.inneridSavedLocal.length;
                                console.log(this.inneridSavedLocallength1);
                                if (this.inneridSavedLocallength == null ||
                                    this.inneridSavedLocallength == undefined ||
                                    this.inneridSavedLocallength == '') {
                                    this.inneridSavedLocallength1 = 0;
                                }
                                else {
                                    this.inneridSavedLocallength1 = this.inneridSavedLocallength;
                                }
                            }
                        }
                    }
                });
            }
            else {
                let code = ev.detail.value;
                this.Products.map((e) => {
                    if (e.ProductCode == code.toLowerCase() ||
                        e.ProductCode == code.toUpperCase()) {
                        console.log(e);
                        this.detailsofcode = e;
                        console.log(e.ProductCode);
                        this.SeletedProductName = e.ProductName;
                        this.search = e.ProductName;
                        this.show = false;
                        console.log(this.SeletedProductName);
                        this.childcount = e.ChildCount;
                        localStorage.setItem('childcount', JSON.stringify(this.childcount));
                        localStorage.setItem('productid', e.ProductId);
                        //  this.selecttag(e);
                        if (this.SeletedProductName != '') {
                            this.opendetail();
                            localStorage.removeItem('inneridSavedLocal');
                            localStorage.removeItem('sessioncount');
                            this.sessioncount = localStorage.getItem('sessioncount');
                            if (this.sessioncount == null ||
                                this.sessioncount == undefined ||
                                this.sessioncount == '') {
                                this.sessioncount1 = '0';
                            }
                            else {
                                this.sessioncount1 = this.sessioncount;
                            }
                            this.inneridSavedLocal = JSON.parse(localStorage.getItem('inneridSavedLocal'));
                            if (this.inneridSavedLocal == null ||
                                this.inneridSavedLocal == '' ||
                                this.inneridSavedLocal == undefined) {
                                this.inneridSavedLocallength1 = 0;
                            }
                            else {
                                this.inneridSavedLocallength = this.inneridSavedLocal.length;
                                console.log(this.inneridSavedLocallength1);
                                if (this.inneridSavedLocallength == null ||
                                    this.inneridSavedLocallength == undefined ||
                                    this.inneridSavedLocallength == '') {
                                    this.inneridSavedLocallength1 = 0;
                                }
                                else {
                                    this.inneridSavedLocallength1 = this.inneridSavedLocallength;
                                }
                            }
                        }
                    }
                });
            }
        }
    }
    // step1 a) enter the product code in input and click on enter checking this product code in localdatabase products table if it is available checking child count and displaying product name details.
    checkcode1(data) {
        // if(data==''){
        //   alert("data null.");
        //   this.code='';
        //   this.codenew='';
        //   this.search='';
        //   this.SeletedProductName='';
        // }else{
        console.log(data);
        this.checkingItemcodeprefix = data;
        this.checkingItemcodeprefix = this.checkingItemcodeprefix.substring(0, this.ItemCodePrefix.length);
        console.log(this.checkingItemcodeprefix);
        console.log(this.checkingItemcodeprefix, this.ItemCodePrefix);
        // debugger;
        if (this.checkingItemcodeprefix == this.ItemCodePrefix) {
            let code = data.substring(this.ItemCodePrefix.length);
            console.log(code);
            let ismatchcode = 0;
            for (let i = 0; i < this.Products.length; i++) {
                if (this.Products[i].ProductCode == code.toLowerCase() ||
                    this.Products[i].ProductCode == code.toUpperCase()) {
                    ismatchcode = 1;
                    this.detailsofcode = this.Products[i];
                    console.log(this.Products[i].ProductCode);
                    this.SeletedProductName = this.Products[i].ProductName;
                    this.search = this.Products[i].ProductName;
                    this.show = false;
                    console.log(this.SeletedProductName);
                    this.childcount = this.Products[i].ChildCount;
                    console.log(this.childcount);
                    //  debugger;
                    localStorage.setItem('childcount', JSON.stringify(this.childcount));
                    localStorage.setItem('productid', this.Products[i].ProductId);
                    //  this.selecttag(e);
                    if (this.SeletedProductName != '') {
                        this.opendetail();
                        localStorage.removeItem('inneridSavedLocal');
                        localStorage.removeItem('sessioncount');
                        this.sessioncount = localStorage.getItem('sessioncount');
                        if (this.sessioncount == null ||
                            this.sessioncount == undefined ||
                            this.sessioncount == '') {
                            this.sessioncount1 = '0';
                        }
                        else {
                            this.sessioncount1 = this.sessioncount;
                        }
                        this.inneridSavedLocal = JSON.parse(localStorage.getItem('inneridSavedLocal'));
                        if (this.inneridSavedLocal == null ||
                            this.inneridSavedLocal == '' ||
                            this.inneridSavedLocal == undefined) {
                            this.inneridSavedLocallength1 = 0;
                        }
                        else {
                            this.inneridSavedLocallength = this.inneridSavedLocal.length;
                            console.log(this.inneridSavedLocallength1);
                            if (this.inneridSavedLocallength == null ||
                                this.inneridSavedLocallength == undefined ||
                                this.inneridSavedLocallength == '') {
                                this.inneridSavedLocallength1 = 0;
                            }
                            else {
                                this.inneridSavedLocallength1 = this.inneridSavedLocallength;
                            }
                        }
                    }
                }
                if (i + 1 == this.Products.length) {
                    if (ismatchcode == 0) {
                        alert('Product Code Not Matched.');
                    }
                }
            }
            // this.Products.map((e)=>{
            //   if(e.ProductCode==code.toLowerCase()||e.ProductCode==code.toUpperCase()){
            //     console.log(e);
            //    this.detailsofcode=e;
            //    console.log(e.ProductCode);
            //    this.SeletedProductName=e.ProductName;
            //    this.search=e.ProductName;
            //    this.show=false;
            //   //  this.selecttag(e);
            //    console.log(this.SeletedProductName);
            //    this.childcount=e.ChildCount;
            //    localStorage.setItem("childcount",JSON.stringify(this.childcount));
            //    localStorage.setItem("productid", e.ProductId);
            //    if(this.SeletedProductName!=''){
            //      this.opendetail();
            //      localStorage.removeItem("inneridSavedLocal");
            //      localStorage.removeItem("sessioncount");
            //      this.sessioncount=localStorage.getItem("sessioncount");
            //      if(this.sessioncount==null||this.sessioncount==undefined||this.sessioncount==''){
            //        this.sessioncount1="0";
            //      }else{
            //        this.sessioncount1=this.sessioncount;
            //      }
            //      this.inneridSavedLocal=JSON.parse(localStorage.getItem("inneridSavedLocal"));
            //      if( this.inneridSavedLocal==null||  this.inneridSavedLocal==''|| this.inneridSavedLocal==undefined){
            //        this.inneridSavedLocallength1=0;
            //      }else{
            //        this.inneridSavedLocallength=this.inneridSavedLocal.length;
            //        console.log(this.inneridSavedLocallength1);
            //        if(this.inneridSavedLocallength==null||this.inneridSavedLocallength==undefined||this.inneridSavedLocallength==''){
            //          this.inneridSavedLocallength1=0;
            //        }else{
            //          this.inneridSavedLocallength1=this.inneridSavedLocallength;
            //        }
            //      }
            //    }
            //   }
            // })
        }
        else {
            let code = data;
            // debugger;
            console.log(code);
            let ismatchcode = 0;
            for (let i = 0; i < this.Products.length; i++) {
                if (this.Products[i].ProductCode == code.toLowerCase() ||
                    this.Products[i].ProductCode == code.toUpperCase()) {
                    ismatchcode = 1;
                    this.detailsofcode = this.Products[i];
                    console.log(this.Products[i].ProductCode);
                    this.SeletedProductName = this.Products[i].ProductName;
                    this.search = this.Products[i].ProductName;
                    this.show = false;
                    console.log(this.SeletedProductName);
                    this.childcount = this.Products[i].ChildCount;
                    console.log(this.childcount);
                    //  debugger;
                    localStorage.setItem('childcount', JSON.stringify(this.childcount));
                    localStorage.setItem('productid', this.Products[i].ProductId);
                    //  this.selecttag(e);
                    if (this.SeletedProductName != '') {
                        this.opendetail();
                        localStorage.removeItem('inneridSavedLocal');
                        localStorage.removeItem('sessioncount');
                        this.sessioncount = localStorage.getItem('sessioncount');
                        if (this.sessioncount == null ||
                            this.sessioncount == undefined ||
                            this.sessioncount == '') {
                            this.sessioncount1 = '0';
                        }
                        else {
                            this.sessioncount1 = this.sessioncount;
                        }
                        this.inneridSavedLocal = JSON.parse(localStorage.getItem('inneridSavedLocal'));
                        if (this.inneridSavedLocal == null ||
                            this.inneridSavedLocal == '' ||
                            this.inneridSavedLocal == undefined) {
                            this.inneridSavedLocallength1 = 0;
                        }
                        else {
                            this.inneridSavedLocallength = this.inneridSavedLocal.length;
                            console.log(this.inneridSavedLocallength1);
                            if (this.inneridSavedLocallength == null ||
                                this.inneridSavedLocallength == undefined ||
                                this.inneridSavedLocallength == '') {
                                this.inneridSavedLocallength1 = 0;
                            }
                            else {
                                this.inneridSavedLocallength1 = this.inneridSavedLocallength;
                            }
                        }
                    }
                }
                if (i + 1 == this.Products.length) {
                    if (ismatchcode == 0) {
                        alert('Product Code Not Matched.');
                    }
                }
            }
            // this.Products.map((e)=>{
            //  console.log(e,code);
            //  debugger;
            //   if(e.ProductCode==code.toLowerCase()||e.ProductCode==code.toUpperCase()){
            //    console.log(e);
            //   //  debugger;
            //    this.detailsofcode=e;
            //    console.log(e.ProductCode);
            //    this.SeletedProductName=e.ProductName;
            //    this.search=e.ProductName;
            //    this.show=false;
            //    console.log(this.SeletedProductName);
            //    this.childcount=e.ChildCount;
            //    console.log(this.childcount);
            //   //  debugger;
            //    localStorage.setItem("childcount",JSON.stringify(this.childcount));
            //    localStorage.setItem("productid", e.ProductId);
            //   //  this.selecttag(e);
            //    if(this.SeletedProductName!=''){
            //      this.opendetail();
            //      localStorage.removeItem("inneridSavedLocal");
            //      localStorage.removeItem("sessioncount");
            //      this.sessioncount=localStorage.getItem("sessioncount");
            //      if(this.sessioncount==null||this.sessioncount==undefined||this.sessioncount==''){
            //        this.sessioncount1="0";
            //      }else{
            //        this.sessioncount1=this.sessioncount;
            //      }
            //      this.inneridSavedLocal=JSON.parse(localStorage.getItem("inneridSavedLocal"));
            //      if( this.inneridSavedLocal==null||  this.inneridSavedLocal==''|| this.inneridSavedLocal==undefined){
            //        this.inneridSavedLocallength1=0;
            //      }else{
            //        this.inneridSavedLocallength=this.inneridSavedLocal.length;
            //        console.log(this.inneridSavedLocallength1);
            //        if(this.inneridSavedLocallength==null||this.inneridSavedLocallength==undefined||this.inneridSavedLocallength==''){
            //          this.inneridSavedLocallength1=0;
            //        }else{
            //          this.inneridSavedLocallength1=this.inneridSavedLocallength;
            //        }
            //      }
            //    }
            //   }else{
            //     // alert("Product Code Not Matched.")
            //   }
            // })
            // const hasEmailMatch =  this.Products.some(d => code === d.ProductCode);
            // console.log(hasEmailMatch,"hasEmailMatch");
        }
        // }
    }
    btnAdd() {
        debugger;
        console.log();
        this.inneridSavedLocal = JSON.parse(localStorage.getItem('inneridSavedLocal'));
        if (this.inneridSavedLocal == null) {
            this.inneridSavedLocallength1 = 0;
        }
        else {
            this.inneridSavedLocallength1 = this.inneridSavedLocal.length;
        }
        this.childcountlocalstorage = JSON.parse(localStorage.getItem('childcount'));
        console.log(this.childcountlocalstorage);
        if (this.childcountlocalstorage == 'null' || this.childcountlocalstorage == null || this.childcountlocalstorage == undefined || this.childcountlocalstorage == '') {
            alert('child count is zero.');
        }
        else if (this.childcountlocalstorage != null || this.childcountlocalstorage != undefined || this.childcountlocalstorage != '') {
            if (this.inneridSavedLocallength1 < this.childcountlocalstorage) {
                let length = this.inneridSavedLocallength1;
                this.repeatcount = length;
                console.log(this.repeatcount);
                this.opendetail();
            }
        }
    }
    btnRemove() {
        if (this.removeinnerid != '') {
            console.log(this.removeinnerid);
            const items = JSON.parse(localStorage.getItem('inneridSavedLocal'));
            const filtered = items.filter((item) => item.innerid !== this.removeinnerid);
            localStorage.setItem('inneridSavedLocal', JSON.stringify(filtered));
            this.inneridSavedLocal = JSON.parse(localStorage.getItem('inneridSavedLocal'));
            if (this.inneridSavedLocal == null ||
                this.inneridSavedLocal == '' ||
                this.inneridSavedLocal == undefined) {
                this.inneridSavedLocallength1 = 0;
                if (this.inneridSavedLocallength1 == '0') {
                    this.isDisabled = true;
                }
            }
            else {
                this.inneridSavedLocallength = this.inneridSavedLocal.length;
                console.log(this.inneridSavedLocallength1);
                if (this.inneridSavedLocallength == null ||
                    this.inneridSavedLocallength == undefined ||
                    this.inneridSavedLocallength == '') {
                    this.inneridSavedLocallength1 = 0;
                    if (this.inneridSavedLocallength1 == '0') {
                        this.isDisabled = true;
                    }
                }
                else {
                    this.inneridSavedLocallength1 = this.inneridSavedLocallength;
                }
            }
        }
        else {
            alert('Please select data..');
        }
    }
    selectinnerid(data) {
        console.log(data);
        this.inneridSavedLocal.map((e) => {
            if (e.innerid == data.innerid) {
                if (e.selected == true) {
                    e.selected = false;
                    this.removeinnerid = '';
                }
                else {
                    e.selected = true;
                    this.removeinnerid = e.innerid;
                    // alert(this.removeinnerid)
                }
            }
            else {
                e.selected = false;
                this.removeinnerid = '';
            }
        });
    }
    opendetail() {
        return (0,tslib__WEBPACK_IMPORTED_MODULE_10__.__awaiter)(this, void 0, void 0, function* () {
            console.log('123456');
            this.repeatcount++;
            console.log(this.repeatcount);
            console.log(this.childcount, this.repeatcount);
            // debugger;
            // console.log(this.repeatcount<=this.childcount);
            if (this.childcount == null ||
                this.childcount == undefined ||
                this.childcount == 0) {
                alert('child count zero.');
            }
            else {
                if (this.repeatcount <= this.childcount) {
                    const modal = yield this.Modal.create({
                        component: _alertinbounddetails_alertinbounddetails_page__WEBPACK_IMPORTED_MODULE_3__.AlertinbounddetailsPage,
                        cssClass: 'alertinbounddetails',
                        componentProps: { repeatcount: this.repeatcount },
                        backdropDismiss: false,
                    });
                    let dataReturned;
                    //ondismiss parent page refresh
                    modal.onDidDismiss().then((modalData) => {
                        console.log(modalData);
                        dataReturned = modalData.data;
                        console.log(dataReturned.dismissed);
                        this.ionViewWillEnter();
                        console.log(modalData.data.componentProps.notopen);
                        if (modalData.data.componentProps.notopen == 'false') {
                            this.opendetail();
                        }
                        else {
                            this.repeatcount = 0;
                        }
                    });
                    modal.present();
                }
                else {
                    console.log('loopclose');
                    this.isDisabled = false;
                    this.repeatcount = 0;
                }
                //14th sep added
                if (this.repeatcount == this.childcount) {
                    //  alert("equal");
                    // this.myInput.setFocus();
                }
                //end 14th sep
            }
        });
    }
    ionViewWillEnter() {
        console.log(this.network.type);
        setTimeout(() => {
            this.myInput1.setFocus();
        }, 500);
        this.keyboardhide = localStorage.getItem('keyboardenable');
        //   alert(this.keyboardhide);
        // alert(this.keyboardhide);
        if (this.keyboardhide == null ||
            this.keyboardhide == undefined ||
            this.keyboardhide == '') {
            this.hideinput = true;
        }
        else {
            if (this.keyboardhide == 'Yes') {
                this.hideinput = true;
            }
            else {
                this.hideinput = false;
            }
        }
        this.Event.getObservable().subscribe((data) => {
            console.log('Data received', data);
            if (data.keyboardenable == 'Yes') {
                this.hideinput = true;
            }
            else {
                // this.hideinput=false;
            }
        });
        this.sqlservice.gettblproductsOBPN().then((res) => {
            console.log(res.rows.length, 'res.rows.length products');
            if (res.rows.length == '0') {
                this.Products = [];
            }
            else {
                this.productsdata = [];
                for (var i = 0; i < res.rows.length; i++) {
                    this.productsdata.push(res.rows.item(i));
                    if (i + 1 == res.rows.length) {
                        //debugger;
                        this.Products = this.productsdata;
                        this.Products1 = this.productsdata;
                        console.log(this.Products);
                    }
                }
            }
        });
        this.sessioncount = localStorage.getItem('sessioncount');
        if (this.sessioncount == null ||
            this.sessioncount == undefined ||
            this.sessioncount == '') {
            this.sessioncount1 = '0';
        }
        else {
            this.sessioncount1 = this.sessioncount;
        }
        this.inneridSavedLocal = JSON.parse(localStorage.getItem('inneridSavedLocal'));
        if (this.inneridSavedLocal == null ||
            this.inneridSavedLocal == '' ||
            this.inneridSavedLocal == undefined) {
            this.inneridSavedLocallength1 = 0;
        }
        else {
            this.inneridSavedLocallength = this.inneridSavedLocal.length;
            console.log(this.inneridSavedLocallength1);
            if (this.inneridSavedLocallength == null ||
                this.inneridSavedLocallength == undefined ||
                this.inneridSavedLocallength == '') {
                this.inneridSavedLocallength1 = 0;
            }
            else {
                this.inneridSavedLocallength1 = this.inneridSavedLocallength;
                this.childcount = JSON.parse(localStorage.getItem('childcount'));
                if (this.childcount != null ||
                    this.childcount != 0 ||
                    this.childcount != undefined) {
                    if (this.childcount == this.inneridSavedLocallength) {
                        // alert("equal");
                        setTimeout(() => {
                            this.myInput.setFocus();
                        }, 500);
                        // this.keyboard.show();
                        this.keyboard.hide();
                    }
                }
            }
        }
        this.warehousedetails = JSON.parse(localStorage.getItem('warehouse'));
        this.sqlservice
            .gettblCodePrefixesbywarehouseid(this.warehousedetails.Wid)
            .then((res) => {
            console.log(res.rows.length);
            if (res.rows.length == '0') {
                this.checkdetails = [];
            }
            else {
                this.checkdetails = [];
                for (var i = 0; i < res.rows.length; i++) {
                    console.log(res.rows.item(i));
                    this.checkdetails.push(res.rows.item(i));
                    if (i + 1 == res.rows.length) {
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
                        this.Header = e.Header;
                        console.log(this.Header + 1);
                    }
                }
            }
        });
    }
    outerIdchecking(ev) {
        let outerId = ev.detail.value;
        console.log(outerId);
        // checking brekage id exists in breakages table if outter is breakage id show alert
        // next check the inner id did't match the outerid if it is match show the alert
        // also check outerid is available in server breakages table
        this.sqlservice.gettblBreakages(outerId).then((res) => {
            if (res.rows.length == '0') {
                let ismatch = 0;
                let countinnerid = JSON.parse(localStorage.getItem('inneridSavedLocal'));
                for (let i = 0; i < countinnerid.length; i++) {
                    console.log(countinnerid[i]);
                    if (countinnerid[i].innerid == outerId) {
                        ismatch = 1;
                    }
                    if (i + 1 == countinnerid.length) {
                        if (ismatch == 1) {
                            alert('OuterId and InnerId is same.please change outerId.');
                        }
                        else {
                        }
                    }
                }
            }
            else {
                alert('OuterId is a brekage id.  Cannot proceed');
            }
        });
    }
    onCancel(ev) {
        console.log(ev);
        this.code = '';
        this.search = '';
        this.show = false;
    }
    onKeypress(ev) {
        console.log(ev);
        console.log(ev.charCode);
    }
    Tabclick(ev) {
        console.log(ev);
        ev.preventDefault();
        ev.stopPropagation();
        // alert("I am ...default state");
    }
    Tabclick1(ev) {
        console.log(ev);
        ev.preventDefault();
        ev.stopPropagation();
        // alert("I am ...default state");
    }
};
InboundPage.ctorParameters = () => [
    { type: _angular_router__WEBPACK_IMPORTED_MODULE_11__.Router },
    { type: src_app_services_loadercontroller_service__WEBPACK_IMPORTED_MODULE_8__.LoadercontrollerService },
    { type: _ionic_angular__WEBPACK_IMPORTED_MODULE_12__.ModalController },
    { type: src_app_services_sql_service__WEBPACK_IMPORTED_MODULE_2__.SqlService },
    { type: _angular_forms__WEBPACK_IMPORTED_MODULE_9__.FormBuilder },
    { type: _services_hht_database_service__WEBPACK_IMPORTED_MODULE_5__.HhtDatabaseService },
    { type: _services_events_service__WEBPACK_IMPORTED_MODULE_7__.EventsService },
    { type: _ionic_native_keyboard_ngx__WEBPACK_IMPORTED_MODULE_6__.Keyboard },
    { type: _ionic_native_network_ngx__WEBPACK_IMPORTED_MODULE_4__.Network }
];
InboundPage.propDecorators = {
    myInput: [{ type: _angular_core__WEBPACK_IMPORTED_MODULE_13__.ViewChild, args: ['input',] }],
    myInput1: [{ type: _angular_core__WEBPACK_IMPORTED_MODULE_13__.ViewChild, args: ['input1',] }],
    codeinput1: [{ type: _angular_core__WEBPACK_IMPORTED_MODULE_13__.ViewChild, args: ['codeinput',] }]
};
InboundPage = (0,tslib__WEBPACK_IMPORTED_MODULE_10__.__decorate)([
    (0,_angular_core__WEBPACK_IMPORTED_MODULE_13__.Component)({
        selector: 'app-inbound',
        template: _raw_loader_inbound_page_html__WEBPACK_IMPORTED_MODULE_0__.default,
        styles: [_inbound_page_scss__WEBPACK_IMPORTED_MODULE_1__.default]
    })
], InboundPage);



/***/ }),

/***/ 48447:
/*!********************************************************!*\
  !*** ./src/app/transactions/inbound/inbound.page.scss ***!
  \********************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (__WEBPACK_DEFAULT_EXPORT__)
/* harmony export */ });
/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = ("\n/*# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbXSwibmFtZXMiOltdLCJtYXBwaW5ncyI6IiIsImZpbGUiOiJpbmJvdW5kLnBhZ2Uuc2NzcyJ9 */");

/***/ }),

/***/ 58381:
/*!**********************************************************************************************!*\
  !*** ./node_modules/raw-loader/dist/cjs.js!./src/app/transactions/inbound/inbound.page.html ***!
  \**********************************************************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (__WEBPACK_DEFAULT_EXPORT__)
/* harmony export */ });
/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = ("<ion-header>\n  <ion-toolbar class=\"toolbarbg\">\n    <ion-title>In Bound</ion-title>\n  </ion-toolbar> \n  <form [formGroup]=\"inboundform\">\n    <ion-row>\n      <ion-col size=\"12\">\n        <ion-searchbar style=\"padding: 0px;\" value=\"{{this.SeletedProductName}}\" [(ngModel)]=\"searchtext\"   (ionChange)=\"datashow($event)\" [ngModelOptions]=\"{standalone: true}\" placeholder=\"Search\"></ion-searchbar>\n    \n      </ion-col> \n      <div *ngIf=\"this.show\" style=\"width:100%;\">\n      <ion-card (click)=\"selecttag(data)\" *ngFor=\"let data of this.Products  | filter:searchtext\">\n      <p>{{data.ProductName}}</p>\n      </ion-card>\n      </div> \n    </ion-row>\n    <ion-row>\n      <!-- <ion-col size=\"2\">\n        <p class=\"margintop\">Code: </p> \n      </ion-col> -->\n      <ion-col size=\"11\">\n        <!-- <ion-input type=\"text\" PlaceHolder=\"Enter Code\" *ngIf=\"this.hideinput\" hideKeyboard (ionChange)=\"checkcode($event)\" value=\"{{this.code}}\" class=\"width100 ionselectborder\" formControlName=\"Code\"  >\n        </ion-input>\n        <ion-input type=\"text\" PlaceHolder=\"Enter Code\" *ngIf=\"!this.hideinput\"  (ionChange)=\"checkcode($event)\" value=\"{{this.code}}\" class=\"width100 ionselectborder\" formControlName=\"Code\"  >\n        </ion-input> -->\n        <!-- <ion-input type=\"text\" PlaceHolder=\"Enter Code\" *ngIf=\"this.hideinput\" hideKeyboard [(ngModel)]=\"this.code\" (ionChange)=\"checkcode1($event)\"  class=\"width100 ionselectborder\" formControlName=\"Code\"  >\n        </ion-input>\n        <ion-input type=\"text\" PlaceHolder=\"Enter Code\" *ngIf=\"!this.hideinput\"  [(ngModel)]=\"this.code\" (ionChange)=\"checkcode1($event)\"   class=\"width100 ionselectborder\" formControlName=\"Code\"  >\n        </ion-input> -->\n        <!-- <ion-input type=\"text\" PlaceHolder=\"Enter Code\"    [(ngModel)]=\"this.code\" (keyup.enter)=\"checkcode1(this.code)\"  #input1  class=\" ionselectborder\" formControlName=\"Code\"  >\n        </ion-input> -->\n        <ion-input type=\"text\" PlaceHolder=\"Input / Scan Product Code\" (keydown.Tab)=\"Tabclick($event)\"  (keypress)=\"onKeypress($event)\" *ngIf=\"this.hideinput\" hideKeyboard #input1   [(ngModel)]=\"this.code\" (keyup.enter)=\"checkcode1(this.code)\" value=\"{{this.code}}\" class=\"width100 ionselectborder\" formControlName=\"Code\"  >\n        </ion-input>\n        <ion-input type=\"text\" PlaceHolder=\"Input / Scan Product Code\" (keydown.Tab)=\"Tabclick($event)\" (keypress)=\"onKeypress($event)\" *ngIf=\"!this.hideinput\" [(ngModel)]=\"this.code\" #input1   (keyup.enter)=\"checkcode1(this.code)\" value=\"{{this.code}}\" class=\"width100 ionselectborder\" formControlName=\"Code\"  >\n        </ion-input> \n        </ion-col>\n      <ion-col size=\"1\">\n        \n      <img class=\"keyboardheight\"  (click)=\"clickkeyboard('Yes')\" *ngIf=\"this.hideinput\" src=\"../../../assets/images/keyboard.png\" alt=\"\">  \n      <img class=\"keyboardheight\"  (click)=\"clickkeyboard('No')\" *ngIf=\"!this.hideinput\" src=\"../../../assets/keyboard.png\" alt=\"\">  \n   \n    </ion-col>\n    </ion-row>\n  \n\n  </form>\n      <div class=\"btn-group\" style=\"float: right;\">\n      <ion-button class=\"ionbtn iongreenbutton\" (click)=\"btnAdd()\">\n        <ion-icon name=\"add-outline\"></ion-icon>\n      </ion-button>\n      <ion-button class=\"ionbtn1 ionredbutton\"  (click)=\"btnRemove()\">\n        <ion-icon name=\"trash-outline\"></ion-icon>\n      </ion-button>\n    </div>  \n    <ion-row class=\"ionrowborder width100\">\n      <ion-col size=\"2\" class=\"ioncolborderleft\">S.L</ion-col>\n      <ion-col size=\"10\">InnerId</ion-col>\n    </ion-row>\n</ion-header>\n\n<ion-content> \n \n    <!-- <div class=\"verticalheight width100\"> -->\n    <div>\n   \n    <ion-row class=\"ionrowborder1 width100\" *ngFor=\"let data of this.inneridSavedLocal;let i=index;\"  (click)=\"selectinnerid(data)\"  [ngStyle]=\"data.selected==true && {'background': '#ff7563'}\"> \n      <ion-col size=\"2\" class=\"ioncolborderleft\">{{i+1}}</ion-col>\n      <ion-col size=\"10\">{{data.innerid}}</ion-col>\n    </ion-row>\n   </div>\n    <!-- </div> -->\n  <!-- <div class=\"bottominput\">\n    <ion-row>\n    \n      <ion-col size=\"12\">\n        <ion-input type=\"text\" PlaceHolder=\"Enter OuterId\"   [(ngModel)]=\"Inboundouterid\"   #input  disabled=\"{{isDisabled}}\"  class=\"width100 ionselectborder\"    (keyup.enter)=\"btnSave(this.sessioncount1)\">\n        </ion-input>\n        </ion-col>\n      \n    </ion-row>\n</div> -->\n</ion-content>\n<ion-footer>\n  <ion-row responsive-sm>\n    \n    <ion-col size=\"12\">\n      <ion-input type=\"text\" PlaceHolder=\"Enter OuterId\" *ngIf=\"this.hideinput\" hideKeyboard (keydown.Tab)=\"Tabclick1($event)\"   [(ngModel)]=\"this.Inboundouterid\"    #input  disabled=\"{{isDisabled}}\"  class=\"width100 ionselectborder\"    (keyup.enter)=\"btnSave(this.sessioncount1)\">\n      </ion-input>\n      <ion-input type=\"text\" PlaceHolder=\"Enter OuterId\" *ngIf=\"!this.hideinput\" (keydown.Tab)=\"Tabclick1($event)\" [(ngModel)]=\"this.Inboundouterid\"    #input  disabled=\"{{isDisabled}}\"  class=\"width100 ionselectborder\"    (keyup.enter)=\"btnSave(this.sessioncount1)\">\n      </ion-input>\n\n\n\n\n      <!-- <ion-textarea rows=\"3\" cols=\"3\" (keydown.Tab)=\"Tabclick1($event)\" [(ngModel)]=\"this.Inboundouterid\"   (keyup.enter)=\"btnSave1()\"   placeholder=\"Enter OuterId\">\n\n      </ion-textarea> -->\n\n      </ion-col>\n    \n  </ion-row>\n  <ion-row>\n    <ion-col size=\"6\">\n      <p>Session Count: {{this.sessioncount1}}</p>\n    </ion-col>\n    <ion-col  size=\"6\">\n      <p class=\"textright\">Total Items: {{this.inneridSavedLocallength1}}</p>\n    </ion-col>\n   \n  </ion-row>\n    <div class=\"btn-group\" style=\"float: left;\">\n      <!-- <ion-button class=\"ionbtn\" (click)=\"btnNew()\">\n        <ion-icon name=\"pencil-outline\"></ion-icon>\n\n      </ion-button> -->\n      <ion-button class=\"iongreenbutton\"  (click)=\"btnSave(this.sessioncount1)\">\n        <ion-icon name=\"checkmark-outline\"></ion-icon>\n\n      </ion-button>\n    </div>\n    <div class=\"btn-group\" style=\"float: right;\">\n      <ion-button class=\"ionbtn ionredbutton\"  (click)=\"btnExit()\">\n        <ion-icon name=\"close-outline\"></ion-icon>\n\n      </ion-button>\n    </div>\n</ion-footer>");

/***/ })

}]);
//# sourceMappingURL=src_app_transactions_inbound_inbound_module_ts.js.map