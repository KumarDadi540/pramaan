(self["webpackChunkhht"] = self["webpackChunkhht"] || []).push([["src_app_autooutbound_autooutbound_module_ts"],{

/***/ 18839:
/*!*************************************************************!*\
  !*** ./src/app/autooutbound/autooutbound-routing.module.ts ***!
  \*************************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "AutooutboundPageRoutingModule": () => (/* binding */ AutooutboundPageRoutingModule)
/* harmony export */ });
/* harmony import */ var tslib__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! tslib */ 64762);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @angular/core */ 37716);
/* harmony import */ var _angular_router__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @angular/router */ 39895);
/* harmony import */ var _autooutbound_page__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./autooutbound.page */ 72242);




const routes = [
    {
        path: '',
        component: _autooutbound_page__WEBPACK_IMPORTED_MODULE_0__.AutooutboundPage
    }
];
let AutooutboundPageRoutingModule = class AutooutboundPageRoutingModule {
};
AutooutboundPageRoutingModule = (0,tslib__WEBPACK_IMPORTED_MODULE_1__.__decorate)([
    (0,_angular_core__WEBPACK_IMPORTED_MODULE_2__.NgModule)({
        imports: [_angular_router__WEBPACK_IMPORTED_MODULE_3__.RouterModule.forChild(routes)],
        exports: [_angular_router__WEBPACK_IMPORTED_MODULE_3__.RouterModule],
    })
], AutooutboundPageRoutingModule);



/***/ }),

/***/ 24684:
/*!*****************************************************!*\
  !*** ./src/app/autooutbound/autooutbound.module.ts ***!
  \*****************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "AutooutboundPageModule": () => (/* binding */ AutooutboundPageModule)
/* harmony export */ });
/* harmony import */ var tslib__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! tslib */ 64762);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @angular/core */ 37716);
/* harmony import */ var _angular_common__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! @angular/common */ 38583);
/* harmony import */ var _angular_forms__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! @angular/forms */ 3679);
/* harmony import */ var _ionic_angular__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! @ionic/angular */ 80476);
/* harmony import */ var _autooutbound_routing_module__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./autooutbound-routing.module */ 18839);
/* harmony import */ var _autooutbound_page__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./autooutbound.page */ 72242);







let AutooutboundPageModule = class AutooutboundPageModule {
};
AutooutboundPageModule = (0,tslib__WEBPACK_IMPORTED_MODULE_2__.__decorate)([
    (0,_angular_core__WEBPACK_IMPORTED_MODULE_3__.NgModule)({
        imports: [
            _angular_common__WEBPACK_IMPORTED_MODULE_4__.CommonModule,
            _angular_forms__WEBPACK_IMPORTED_MODULE_5__.FormsModule,
            _ionic_angular__WEBPACK_IMPORTED_MODULE_6__.IonicModule,
            _autooutbound_routing_module__WEBPACK_IMPORTED_MODULE_0__.AutooutboundPageRoutingModule,
            _angular_forms__WEBPACK_IMPORTED_MODULE_5__.ReactiveFormsModule
        ],
        declarations: [_autooutbound_page__WEBPACK_IMPORTED_MODULE_1__.AutooutboundPage]
    })
], AutooutboundPageModule);



/***/ }),

/***/ 72242:
/*!***************************************************!*\
  !*** ./src/app/autooutbound/autooutbound.page.ts ***!
  \***************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "AutooutboundPage": () => (/* binding */ AutooutboundPage)
/* harmony export */ });
/* harmony import */ var tslib__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! tslib */ 64762);
/* harmony import */ var _raw_loader_autooutbound_page_html__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! !raw-loader!./autooutbound.page.html */ 32514);
/* harmony import */ var _autooutbound_page_scss__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./autooutbound.page.scss */ 97718);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_9__ = __webpack_require__(/*! @angular/core */ 37716);
/* harmony import */ var _services_hht_database_service__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ../services/hht-database.service */ 95601);
/* harmony import */ var _angular_forms__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! @angular/forms */ 3679);
/* harmony import */ var _angular_router__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! @angular/router */ 39895);
/* harmony import */ var _services_sql_service__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ../services/sql.service */ 24210);
/* harmony import */ var _ionic_native_network_ngx__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! @ionic-native/network/ngx */ 75592);
/* harmony import */ var _services_loadercontroller_service__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! ../services/loadercontroller.service */ 27359);










let AutooutboundPage = class AutooutboundPage {
    constructor(api, formBuilder, sqlservice, Network, loaderservice, router) {
        this.api = api;
        this.formBuilder = formBuilder;
        this.sqlservice = sqlservice;
        this.Network = Network;
        this.loaderservice = loaderservice;
        this.router = router;
        this.count = 0;
        this.values = [];
        this.values2 = [];
        this.checkdetails = [];
        this.outboundform = this.formBuilder.group({
            OuterId: ['', _angular_forms__WEBPACK_IMPORTED_MODULE_6__.Validators.required]
        });
    }
    ngOnInit() {
    }
    submit() {
        this.submitted = true;
        this.loaderservice.present();
        if (this.outboundform.valid) {
            if (this.NetworkMode == 'online' && this.Network.type != 'none') {
                this.api.autoacceptouteridchecking({
                    Id: this.outboundform.value.OuterId,
                    WareHouseId: this.warehousedetails.Wid
                }).subscribe((res1) => {
                    if (res1.status == "failed") {
                        this.loaderservice.dismiss();
                        alert(res1.message);
                        this.outboundform.controls['OuterId'].reset();
                    }
                    else {
                        this.api.autoaccept({
                            OuterId: this.outboundform.value.OuterId
                        }).subscribe((res) => {
                            console.log(res);
                            if (res.status == "failed") {
                                this.loaderservice.dismiss();
                                alert("No Information About OuterId.");
                                this.outboundform.controls['OuterId'].reset();
                            }
                            else {
                                this.data = res.Data[0];
                                this.data1 = res.Data[0].Details;
                                this.btnSave();
                            }
                        });
                    }
                });
            }
            else {
                alert("You Are In Offline.");
                this.outboundform.controls['OuterId'].reset();
            }
        }
        else {
            alert("Please Enter Data.");
            this.loaderservice.dismiss();
        }
    }
    btnExit() {
        this.router.navigate(["/dashboard"]);
    }
    btnSave() {
        if (this.data != '') {
            this.values = [];
            this.values2 = [];
            for (let i = 0; i < this.data.Details.length; i++) {
                this.values.push(this.data.Details[i].InnerId);
                if ((i + 1) == this.data.Details.length) {
                    // commented dec 6th
                    // this.values2.push({OuterId:this.data.Main[0].OuterId,OuterIdType:'case'});
                    this.values2.push({ OuterId: this.data.Main[0].OuterId, OuterIdType: '1' });
                    this.values1 = this.values;
                    this.values3 = this.values2;
                    console.log(this.header, "this.header");
                    let itemid = this.data.Main[0].ItemId;
                    var today = new Date();
                    var date = today.getFullYear() + '-' + (today.getMonth() + 1) + '-' + today.getDate();
                    var time = today.getHours() + ':' + today.getMinutes() + ':' + today.getSeconds();
                    console.log(date + ' ' + time);
                    this.createdon = date + ' ' + time;
                    let dataserver = {
                        Header: this.header,
                        Itemid: itemid,
                        PickDate: this.createdon,
                        OuterId: this.data.Main[0].OuterId,
                        UserName: this.userlogindetails.UserName,
                        WareHouseId: this.warehousedetails.Wid,
                        StoreLocation: this.warehousedetails.StoreLocation,
                        InnerId: this.values1
                    };
                    console.log(dataserver);
                    this.api.checkinboundmain(dataserver).subscribe((resfromserver) => {
                        console.log(resfromserver);
                        if (resfromserver.message == "Data inserted successfully!") {
                            let sapid = "-1";
                            let header = this.Header + 1;
                            console.log(header, "header");
                            let header1 = this.HeaderPrefix + header;
                            var today = new Date();
                            var date = today.getFullYear() + '-' + (today.getMonth() + 1) + '-' + today.getDate();
                            var time = today.getHours() + ':' + today.getMinutes() + ':' + today.getSeconds();
                            console.log(date + ' ' + time);
                            this.createdon = date + ' ' + time;
                            let data = {
                                Header: header1,
                                SapId: sapid,
                                PickDateTime: this.createdon,
                                TotalPallets: "0",
                                TotalPackets: "1",
                                TotalItems: "1",
                                UserName: this.userlogindetails.UserName,
                                WareHouseId: this.data.Main[0].WareHouseId,
                                StoreLocation: this.warehousedetails.StoreLocation,
                                OuterDetail: this.values3,
                                DestinationWHID: this.warehousedetails.Wid
                            };
                            this.api.saveoutbound1(data).subscribe((res) => {
                                console.log(res, "res");
                                let headerupdate = header + 1;
                                console.log(headerupdate, "headerupdate");
                                if (res.message == "Data saved successfully!") {
                                    this.loaderservice.dismiss();
                                    this.sqlservice.updatecompanies(headerupdate, this.warehousedetails.Wid);
                                    this.data = [];
                                    this.outboundform.controls['OuterId'].reset();
                                    this.count++;
                                    this.ionViewWillEnter();
                                }
                                else {
                                    this.loaderservice.dismiss();
                                    alert("Please try again.Issue with Data Insertion.");
                                }
                            });
                        }
                        else {
                            this.loaderservice.dismiss();
                            alert("Please Try Again.");
                        }
                    });
                }
            }
        }
        else {
            this.loaderservice.dismiss();
            alert("Please Try Again.");
        }
    }
    btnNew() {
        this.data = [];
        this.outboundform.controls['OuterId'].reset();
    }
    ionViewWillEnter() {
        this.userlogindetails = JSON.parse(localStorage.getItem("warehouseloginDetails"));
        this.warehousedetails = JSON.parse(localStorage.getItem("warehouse"));
        this.sqlservice.gettblCodePrefixeswid(this.warehousedetails.Wid).then((warehousedata) => {
            this.HeaderPrefix = warehousedata.rows.item(0).HeaderPrefix;
            this.Header = warehousedata.rows.item(0).Header;
            this.header = this.HeaderPrefix + this.Header;
        });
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
                        this.NetworkMode = e.NetworkMode;
                    }
                }
            }
        });
    }
};
AutooutboundPage.ctorParameters = () => [
    { type: _services_hht_database_service__WEBPACK_IMPORTED_MODULE_2__.HhtDatabaseService },
    { type: _angular_forms__WEBPACK_IMPORTED_MODULE_6__.FormBuilder },
    { type: _services_sql_service__WEBPACK_IMPORTED_MODULE_3__.SqlService },
    { type: _ionic_native_network_ngx__WEBPACK_IMPORTED_MODULE_4__.Network },
    { type: _services_loadercontroller_service__WEBPACK_IMPORTED_MODULE_5__.LoadercontrollerService },
    { type: _angular_router__WEBPACK_IMPORTED_MODULE_7__.Router }
];
AutooutboundPage = (0,tslib__WEBPACK_IMPORTED_MODULE_8__.__decorate)([
    (0,_angular_core__WEBPACK_IMPORTED_MODULE_9__.Component)({
        selector: 'app-autooutbound',
        template: _raw_loader_autooutbound_page_html__WEBPACK_IMPORTED_MODULE_0__.default,
        styles: [_autooutbound_page_scss__WEBPACK_IMPORTED_MODULE_1__.default]
    })
], AutooutboundPage);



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

/***/ 97718:
/*!*****************************************************!*\
  !*** ./src/app/autooutbound/autooutbound.page.scss ***!
  \*****************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (__WEBPACK_DEFAULT_EXPORT__)
/* harmony export */ });
/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = ("\n/*# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbXSwibmFtZXMiOltdLCJtYXBwaW5ncyI6IiIsImZpbGUiOiJhdXRvb3V0Ym91bmQucGFnZS5zY3NzIn0= */");

/***/ }),

/***/ 32514:
/*!*******************************************************************************************!*\
  !*** ./node_modules/raw-loader/dist/cjs.js!./src/app/autooutbound/autooutbound.page.html ***!
  \*******************************************************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (__WEBPACK_DEFAULT_EXPORT__)
/* harmony export */ });
/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = ("<ion-header>\n  <ion-toolbar class=\"toolbarbg\">\n    <ion-title>Auto Acceptance</ion-title>\n  </ion-toolbar> \n  <div>\n    <form [formGroup]=\"outboundform\">\n      <ion-row>\n        <ion-col size=\"12\">\n        <ion-input type=\"text\"\n         class=\"width100 ionselectborder\" (keyup.enter)=\"submit()\" formControlName=\"OuterId\" PlaceHolder=\"OuterId\">\n         </ion-input>\n      </ion-col>\n      <!-- <ion-col size=\"2\" (click)=\"submit()\">\n        <p style=\"margin-top: 11px;\n        margin-bottom: 0px;\">\n          <ion-icon style=\"font-size: 25px;\" name=\"arrow-forward-outline\"></ion-icon>\n        </p>     \n\n      </ion-col> -->\n      </ion-row>\n\n    </form>\n  </div>\n</ion-header>\n\n<ion-content>  \n<ion-row>\n  <ion-col size=\"5\"><p>Session Count:</p></ion-col>\n  <ion-col><p>{{this.count}}</p></ion-col>\n</ion-row>\n    <!-- <div class=\"verticalheight width100\">\n    <ion-row class=\"ionrowborder width100\">\n      <ion-col size=\"2\" class=\"ioncolborderleft\">S.L</ion-col>\n      <ion-col size=\"10\" class=\"ioncolborderleft\">InnerId</ion-col>\n       </ion-row>\n    <ion-row class=\"ionrowborder1 width100\" *ngFor=\"let data of this.data1;let i=index;\" (click)=\"selectinnerid(data)\"  [ngStyle]=\"data.selected==true && {'background': '#ff7563'}\"> \n      <ion-col size=\"2\" class=\"ioncolborderleft\">{{i+1}}</ion-col>\n      <ion-col size=\"10\" class=\"ioncolborderleft\">{{data.InnerId}}</ion-col>\n      </ion-row>\n  </div>\n  <br>   -->\n</ion-content>\n<ion-footer>\n \n    <!-- <div class=\"btn-group\" style=\"float: left;\">\n      <ion-button class=\"ionbtn\" (click)=\"btnNew()\">New</ion-button>\n      <ion-button class=\"ionbtn1\"  (click)=\"btnSave()\">Save</ion-button>\n    </div> -->\n    <div class=\"btn-group\" style=\"float: right;\">\n      <ion-button class=\"ionbtn ionredbutton\"  (click)=\"btnExit()\">\n        <ion-icon name=\"close-outline\"></ion-icon>\n\n      </ion-button>\n    </div>\n</ion-footer>");

/***/ })

}]);
//# sourceMappingURL=src_app_autooutbound_autooutbound_module_ts.js.map