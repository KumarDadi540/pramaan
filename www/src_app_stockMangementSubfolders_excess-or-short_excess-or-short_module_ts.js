(self["webpackChunkhht"] = self["webpackChunkhht"] || []).push([["src_app_stockMangementSubfolders_excess-or-short_excess-or-short_module_ts"],{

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

/***/ 40469:
/*!********************************************************************************************!*\
  !*** ./src/app/stockMangementSubfolders/excess-or-short/excess-or-short-routing.module.ts ***!
  \********************************************************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "ExcessOrShortPageRoutingModule": () => (/* binding */ ExcessOrShortPageRoutingModule)
/* harmony export */ });
/* harmony import */ var tslib__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! tslib */ 64762);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @angular/core */ 37716);
/* harmony import */ var _angular_router__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @angular/router */ 39895);
/* harmony import */ var _excess_or_short_page__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./excess-or-short.page */ 24705);




const routes = [
    {
        path: '',
        component: _excess_or_short_page__WEBPACK_IMPORTED_MODULE_0__.ExcessOrShortPage
    }
];
let ExcessOrShortPageRoutingModule = class ExcessOrShortPageRoutingModule {
};
ExcessOrShortPageRoutingModule = (0,tslib__WEBPACK_IMPORTED_MODULE_1__.__decorate)([
    (0,_angular_core__WEBPACK_IMPORTED_MODULE_2__.NgModule)({
        imports: [_angular_router__WEBPACK_IMPORTED_MODULE_3__.RouterModule.forChild(routes)],
        exports: [_angular_router__WEBPACK_IMPORTED_MODULE_3__.RouterModule],
    })
], ExcessOrShortPageRoutingModule);



/***/ }),

/***/ 72699:
/*!************************************************************************************!*\
  !*** ./src/app/stockMangementSubfolders/excess-or-short/excess-or-short.module.ts ***!
  \************************************************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "ExcessOrShortPageModule": () => (/* binding */ ExcessOrShortPageModule)
/* harmony export */ });
/* harmony import */ var tslib__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! tslib */ 64762);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @angular/core */ 37716);
/* harmony import */ var _angular_common__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! @angular/common */ 38583);
/* harmony import */ var _angular_forms__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! @angular/forms */ 3679);
/* harmony import */ var _ionic_angular__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! @ionic/angular */ 80476);
/* harmony import */ var _excess_or_short_routing_module__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./excess-or-short-routing.module */ 40469);
/* harmony import */ var _excess_or_short_page__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./excess-or-short.page */ 24705);







let ExcessOrShortPageModule = class ExcessOrShortPageModule {
};
ExcessOrShortPageModule = (0,tslib__WEBPACK_IMPORTED_MODULE_2__.__decorate)([
    (0,_angular_core__WEBPACK_IMPORTED_MODULE_3__.NgModule)({
        imports: [
            _angular_common__WEBPACK_IMPORTED_MODULE_4__.CommonModule,
            _angular_forms__WEBPACK_IMPORTED_MODULE_5__.FormsModule,
            _ionic_angular__WEBPACK_IMPORTED_MODULE_6__.IonicModule,
            _excess_or_short_routing_module__WEBPACK_IMPORTED_MODULE_0__.ExcessOrShortPageRoutingModule,
            _angular_forms__WEBPACK_IMPORTED_MODULE_5__.ReactiveFormsModule
        ],
        declarations: [_excess_or_short_page__WEBPACK_IMPORTED_MODULE_1__.ExcessOrShortPage]
    })
], ExcessOrShortPageModule);



/***/ }),

/***/ 24705:
/*!**********************************************************************************!*\
  !*** ./src/app/stockMangementSubfolders/excess-or-short/excess-or-short.page.ts ***!
  \**********************************************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "ExcessOrShortPage": () => (/* binding */ ExcessOrShortPage)
/* harmony export */ });
/* harmony import */ var tslib__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! tslib */ 64762);
/* harmony import */ var _raw_loader_excess_or_short_page_html__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! !raw-loader!./excess-or-short.page.html */ 87920);
/* harmony import */ var _excess_or_short_page_scss__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./excess-or-short.page.scss */ 13596);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_9__ = __webpack_require__(/*! @angular/core */ 37716);
/* harmony import */ var _angular_router__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! @angular/router */ 39895);
/* harmony import */ var _ionic_native_network_ngx__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @ionic-native/network/ngx */ 75592);
/* harmony import */ var _services_sql_service__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ../../services/sql.service */ 24210);
/* harmony import */ var _angular_forms__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! @angular/forms */ 3679);
/* harmony import */ var _services_hht_database_service__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ../../services/hht-database.service */ 95601);
/* harmony import */ var src_app_services_loadercontroller_service__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! src/app/services/loadercontroller.service */ 27359);










let ExcessOrShortPage = class ExcessOrShortPage {
    constructor(router, network, SqlService, formBuilder, api, loaderservice) {
        this.router = router;
        this.network = network;
        this.SqlService = SqlService;
        this.formBuilder = formBuilder;
        this.api = api;
        this.loaderservice = loaderservice;
        this.datafinal = [];
        this.datafinal1 = [];
        this.onedataarray = [];
        this.data1 = [];
        this.newSL = this.formBuilder.group({
            source: ['', _angular_forms__WEBPACK_IMPORTED_MODULE_6__.Validators.required]
        });
    }
    ngOnInit() {
    }
    btnExit() {
        this.router.navigate(['/stock-management']);
    }
    btnManage() {
        this.loaderservice.present();
        if (this.newSL.value.source == "Device") {
            for (let i = 0; i < this.datafinal.length; i++) {
                if (this.datafinal[i].tableName == "InBoundDeatil") {
                    this.SqlService.updateexcessinbound(this.datafinal[i].Data[0].Header).then((res) => {
                        console.log(res.rows.length);
                    });
                }
                else if (this.datafinal[i].tableName == "PalletDeatil") {
                    this.SqlService.updateexcessPallet(this.datafinal[i].Data[0].Header).then((res) => {
                        console.log(res.rows.length);
                    });
                }
                if ((i + 1) == this.datafinal.length) {
                    this.btnExcessShort();
                    this.onedataarray1 = [];
                    this.loaderservice.dismiss();
                }
            }
        }
        else if (this.newSL.value.source == "Server") {
            for (let i = 0; i < this.data.length; i++) {
                if (this.data[i].TableName == "tblInBoundDetail") {
                    for (let j = 0; j < this.data[i].Details.length; j++) {
                        console.log(this.data[i].Details[j].InnerId, "InnerId");
                        this.api.excessshortupdateinbound({
                            Header: this.data[i].Details[j].Header,
                            InnerId: this.data[i].Details[j].InnerId
                        }).subscribe((res) => {
                            console.log(res, "inbound");
                        });
                    }
                }
                else if (this.data[i].TableName == "tblPalletDetails") {
                    for (let j = 0; j < this.data[i].Details.length; j++) {
                        console.log(this.data[i].Details[j].OuterId, "OuterId");
                        this.api.excessshortupdatepallet({
                            Header: this.data[i].Details[j].Header,
                            OuterId: this.data[i].Details[j].OuterId
                        }).subscribe((res) => {
                        });
                    }
                }
                if ((i + 1) == this.data.length) {
                    this.btnExcessShort();
                    this.onedataarray1 = [];
                    this.loaderservice.dismiss();
                }
            }
        }
        else {
            alert("Please Select Device/Server.");
            this.loaderservice.dismiss();
        }
    }
    btnExcessShort() {
        this.submitted = true;
        this.loaderservice.present();
        if (this.newSL.valid) {
            if (this.newSL.value.source == "Device") {
                this.SqlService.getexcessshortinbound(this.warehousedetails.Wid).then((res) => {
                    if (res.rows.length == "0") {
                        this.getpalletdata();
                    }
                    else {
                        console.log(res.rows.length);
                        for (let j = 0; j < res.rows.length; j++) {
                            console.log(res.rows.item(j).Header);
                            this.SqlService.getexcessshortinbounddetails(res.rows.item(j).Header).then((res3) => {
                                if (res3.rows.length == "0") {
                                    console.log("error");
                                }
                                else {
                                    console.log(res3.rows.length);
                                    this.datafinal1 = [];
                                    for (let i = 0; i < res3.rows.length; i++) {
                                        let data = res3.rows.item(i);
                                        this.datafinal1.push(data);
                                        if ((i + 1) == res3.rows.length) {
                                            let data1 = {
                                                tableName: "InBoundDeatil",
                                                Data: this.datafinal1
                                            };
                                            this.datafinal.push(data1);
                                        }
                                    }
                                }
                            });
                            if ((j + 1) == res.rows.length) {
                                this.getpalletdata();
                            }
                        }
                    }
                });
            }
            else {
                this.api.excessshort({
                    WareHouseId: this.warehousedetails.Wid
                }).subscribe((res) => {
                    if (res.status == "failed") {
                        alert("No Data Exists.");
                        this.loaderservice.dismiss();
                    }
                    else {
                        console.log(res, "res");
                        this.data = res.Data;
                        this.data1 = [];
                        for (let i = 0; i < this.data.length; i++) {
                            for (let j = 0; j < this.data[i].Details.length; j++) {
                                this.data1.push(this.data[i].Details[j]);
                            }
                            if ((i + 1) == this.data.length) {
                                console.log(this.data1);
                                this.onedataarray1 = this.data1;
                                this.loaderservice.dismiss();
                            }
                        }
                    }
                });
            }
        }
        else {
            alert("Please Select the Option.");
            this.loaderservice.dismiss();
            return false;
        }
    }
    getpalletdata() {
        alert("pallet");
        this.SqlService.getexcessshortpallet(this.warehousedetails.Wid).then((res1) => {
            if (res1.rows.length == "0") {
                this.excessdata = this.datafinal;
                if (this.excessdata.length == "0") {
                    alert("No Information Found.");
                    this.loaderservice.dismiss();
                }
                console.log(this.excessdata);
                debugger;
                for (let g = 0; g < this.excessdata.length; g++) {
                    console.log(g, this.excessdata[g].Data);
                    for (let k = 0; k < this.excessdata[g].Data.length; k++) {
                        console.log(this.excessdata[g].Data[k]);
                        this.onedataarray.push(this.excessdata[g].Data[k]);
                    }
                    if ((g + 1) == this.excessdata.length) {
                        console.log(this.onedataarray);
                        this.onedataarray1 = this.onedataarray;
                        this.loaderservice.dismiss();
                    }
                }
            }
            else {
                for (let j = 0; j < res1.rows.length; j++) {
                    this.SqlService.getexcessshortpalletdetails(res1.rows.item(j).Header).then((res2) => {
                        if (res2.rows.length == "0") {
                            this.excessdata = this.datafinal;
                            this.loaderservice.dismiss();
                        }
                        else {
                            this.datafinal1 = [];
                            for (let i = 0; i < res2.rows.length; i++) {
                                let data = res2.rows.item(i);
                                this.datafinal1.push(data);
                                if ((i + 1) == res2.rows.length) {
                                    let data1 = {
                                        tableName: "PalletDeatil",
                                        Data: this.datafinal1
                                    };
                                    this.datafinal.push(data1);
                                }
                            }
                        }
                    });
                    if ((j + 1) == res1.rows.length) {
                        this.excessdata = this.datafinal;
                        debugger;
                        for (let g = 0; g < this.excessdata.length; g++) {
                            console.log(g, this.excessdata[g].Data);
                            for (let k = 0; k < this.excessdata[g].Data.length; k++) {
                                console.log(this.excessdata[g].Data[k]);
                                this.onedataarray.push(this.excessdata[g].Data[k]);
                            }
                            if ((g + 1) == this.excessdata.length) {
                                this.onedataarray1 = this.onedataarray;
                                console.log(this.onedataarray);
                                this.loaderservice.dismiss();
                            }
                        }
                    }
                }
            }
        });
    }
    ionViewWillEnter() {
        this.warehousedetails = JSON.parse(localStorage.getItem("warehouse"));
    }
};
ExcessOrShortPage.ctorParameters = () => [
    { type: _angular_router__WEBPACK_IMPORTED_MODULE_7__.Router },
    { type: _ionic_native_network_ngx__WEBPACK_IMPORTED_MODULE_2__.Network },
    { type: _services_sql_service__WEBPACK_IMPORTED_MODULE_3__.SqlService },
    { type: _angular_forms__WEBPACK_IMPORTED_MODULE_6__.FormBuilder },
    { type: _services_hht_database_service__WEBPACK_IMPORTED_MODULE_4__.HhtDatabaseService },
    { type: src_app_services_loadercontroller_service__WEBPACK_IMPORTED_MODULE_5__.LoadercontrollerService }
];
ExcessOrShortPage = (0,tslib__WEBPACK_IMPORTED_MODULE_8__.__decorate)([
    (0,_angular_core__WEBPACK_IMPORTED_MODULE_9__.Component)({
        selector: 'app-excess-or-short',
        template: _raw_loader_excess_or_short_page_html__WEBPACK_IMPORTED_MODULE_0__.default,
        styles: [_excess_or_short_page_scss__WEBPACK_IMPORTED_MODULE_1__.default]
    })
], ExcessOrShortPage);



/***/ }),

/***/ 13596:
/*!************************************************************************************!*\
  !*** ./src/app/stockMangementSubfolders/excess-or-short/excess-or-short.page.scss ***!
  \************************************************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (__WEBPACK_DEFAULT_EXPORT__)
/* harmony export */ });
/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = (".contentbg {\n  --background: #ffb6c15e;\n}\n\n.tablebg {\n  border: solid 1px;\n}\n\n.footerbg {\n  background: #ffb6c15e;\n}\n/*# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbImV4Y2Vzcy1vci1zaG9ydC5wYWdlLnNjc3MiXSwibmFtZXMiOltdLCJtYXBwaW5ncyI6IkFBQUE7RUFDSSx1QkFBQTtBQUNKOztBQUNBO0VBRUksaUJBQUE7QUFDSjs7QUFFQTtFQUNJLHFCQUFBO0FBQ0oiLCJmaWxlIjoiZXhjZXNzLW9yLXNob3J0LnBhZ2Uuc2NzcyIsInNvdXJjZXNDb250ZW50IjpbIi5jb250ZW50Ymd7XG4gICAgLS1iYWNrZ3JvdW5kOiAjZmZiNmMxNWU7XG59XG4udGFibGViZ3tcbiAgICAvLyBiYWNrZ3JvdW5kOiAjYWRkOGU2YmQ7XG4gICAgYm9yZGVyOiBzb2xpZCAxcHg7XG4gICAgLy8gaGVpZ2h0OiA3NXZoIWltcG9ydGFudDtcbn1cbi5mb290ZXJiZ3tcbiAgICBiYWNrZ3JvdW5kOiAjZmZiNmMxNWU7XG59Il19 */");

/***/ }),

/***/ 87920:
/*!**************************************************************************************************************************!*\
  !*** ./node_modules/raw-loader/dist/cjs.js!./src/app/stockMangementSubfolders/excess-or-short/excess-or-short.page.html ***!
  \**************************************************************************************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (__WEBPACK_DEFAULT_EXPORT__)
/* harmony export */ });
/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = ("<ion-header>\n  <ion-toolbar class=\"toolbarbg\">\n    <ion-title>Excess / Less Stock Repository</ion-title>\n  </ion-toolbar>\n</ion-header>\n\n<ion-content>\n  <form [formGroup]=\"newSL\">\n  <ion-row>\n    <ion-col size=\"9\">\n      <ion-select class=\"width100 ionselectborder\" style=\"background: white;\" formControlName=\"source\"  multiple=\"false\"  placeholder=\"choose\"> \n        <ion-select-option value=\"Device\">Device</ion-select-option>\n        <ion-select-option value=\"Server\">Server</ion-select-option>\n      </ion-select>\n    </ion-col>\n    <ion-col  size=\"3\" style=\"text-align: right;\">\n      <ion-button class=\"buttons\" (click)=\"btnExcessShort()\" style=\"text-transform: none;font-weight: bold;\">Fetch</ion-button>\n    </ion-col>\n  </ion-row>\n  </form>\n\n  <div class=\"tablebg\">\n    \n    <ion-row class=\"ionrowborder1 width100\"  *ngFor=\"let data1 of this.onedataarray1;let i=index;\">\n       <ion-col size=\"2\" class=\"ioncolborderleft\">{{i+1}}</ion-col>\n      <ion-col size=\"10\" *ngIf=\"data1.InnerId\">{{data1.InnerId}}</ion-col>\n      <ion-col size=\"10\" *ngIf=\"data1.OuterId\">{{data1.OuterId}}</ion-col>\n    \n     </ion-row>\n    \n  </div>\n</ion-content>\n\n<ion-footer>\n  <div class=\"btn-group\" >\n    <ion-button class=\"iongreenbutton\" style=\"float: left;\" (click)=\"btnManage()\">\n      <ion-icon name=\"checkmark-outline\"></ion-icon>\n    </ion-button>\n    <ion-button (click)=\"btnExit()\" style=\"float:right;\"  class=\"ionredbutton\">\n      <ion-icon name=\"close-outline\"></ion-icon>\n\n    </ion-button>\n  </div>\n</ion-footer>");

/***/ })

}]);
//# sourceMappingURL=src_app_stockMangementSubfolders_excess-or-short_excess-or-short_module_ts.js.map