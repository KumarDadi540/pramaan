(self["webpackChunkhht"] = self["webpackChunkhht"] || []).push([["src_app_reports_outboundcancelation_outboundcancelation_module_ts"],{

/***/ 4027:
/*!***********************************************************************************!*\
  !*** ./src/app/reports/outboundcancelation/outboundcancelation-routing.module.ts ***!
  \***********************************************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "OutboundcancelationPageRoutingModule": () => (/* binding */ OutboundcancelationPageRoutingModule)
/* harmony export */ });
/* harmony import */ var tslib__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! tslib */ 64762);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @angular/core */ 37716);
/* harmony import */ var _angular_router__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @angular/router */ 39895);
/* harmony import */ var _outboundcancelation_page__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./outboundcancelation.page */ 32240);




const routes = [
    {
        path: '',
        component: _outboundcancelation_page__WEBPACK_IMPORTED_MODULE_0__.OutboundcancelationPage
    }
];
let OutboundcancelationPageRoutingModule = class OutboundcancelationPageRoutingModule {
};
OutboundcancelationPageRoutingModule = (0,tslib__WEBPACK_IMPORTED_MODULE_1__.__decorate)([
    (0,_angular_core__WEBPACK_IMPORTED_MODULE_2__.NgModule)({
        imports: [_angular_router__WEBPACK_IMPORTED_MODULE_3__.RouterModule.forChild(routes)],
        exports: [_angular_router__WEBPACK_IMPORTED_MODULE_3__.RouterModule],
    })
], OutboundcancelationPageRoutingModule);



/***/ }),

/***/ 94563:
/*!***************************************************************************!*\
  !*** ./src/app/reports/outboundcancelation/outboundcancelation.module.ts ***!
  \***************************************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "OutboundcancelationPageModule": () => (/* binding */ OutboundcancelationPageModule)
/* harmony export */ });
/* harmony import */ var tslib__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! tslib */ 64762);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @angular/core */ 37716);
/* harmony import */ var _angular_common__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! @angular/common */ 38583);
/* harmony import */ var _angular_forms__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! @angular/forms */ 3679);
/* harmony import */ var _ionic_angular__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! @ionic/angular */ 80476);
/* harmony import */ var _outboundcancelation_routing_module__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./outboundcancelation-routing.module */ 4027);
/* harmony import */ var _outboundcancelation_page__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./outboundcancelation.page */ 32240);







let OutboundcancelationPageModule = class OutboundcancelationPageModule {
};
OutboundcancelationPageModule = (0,tslib__WEBPACK_IMPORTED_MODULE_2__.__decorate)([
    (0,_angular_core__WEBPACK_IMPORTED_MODULE_3__.NgModule)({
        imports: [
            _angular_common__WEBPACK_IMPORTED_MODULE_4__.CommonModule,
            _angular_forms__WEBPACK_IMPORTED_MODULE_5__.FormsModule,
            _ionic_angular__WEBPACK_IMPORTED_MODULE_6__.IonicModule,
            _outboundcancelation_routing_module__WEBPACK_IMPORTED_MODULE_0__.OutboundcancelationPageRoutingModule
        ],
        declarations: [_outboundcancelation_page__WEBPACK_IMPORTED_MODULE_1__.OutboundcancelationPage]
    })
], OutboundcancelationPageModule);



/***/ }),

/***/ 32240:
/*!*************************************************************************!*\
  !*** ./src/app/reports/outboundcancelation/outboundcancelation.page.ts ***!
  \*************************************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "OutboundcancelationPage": () => (/* binding */ OutboundcancelationPage)
/* harmony export */ });
/* harmony import */ var tslib__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! tslib */ 64762);
/* harmony import */ var _raw_loader_outboundcancelation_page_html__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! !raw-loader!./outboundcancelation.page.html */ 84523);
/* harmony import */ var _outboundcancelation_page_scss__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./outboundcancelation.page.scss */ 16553);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_9__ = __webpack_require__(/*! @angular/core */ 37716);
/* harmony import */ var _angular_router__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! @angular/router */ 39895);
/* harmony import */ var _services_hht_database_service__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ../../services/hht-database.service */ 95601);
/* harmony import */ var _services_sql_service__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ../../services/sql.service */ 24210);
/* harmony import */ var _ionic_native_network_ngx__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! @ionic-native/network/ngx */ 75592);
/* harmony import */ var _ionic_angular__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! @ionic/angular */ 80476);
/* harmony import */ var src_app_services_loadercontroller_service__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! src/app/services/loadercontroller.service */ 27359);










let OutboundcancelationPage = class OutboundcancelationPage {
    constructor(api, router, network, alertController, loaderservice, sqlservice) {
        this.api = api;
        this.router = router;
        this.network = network;
        this.alertController = alertController;
        this.loaderservice = loaderservice;
        this.sqlservice = sqlservice;
        this.data = [];
        this.show = false;
        this.sapid = '';
    }
    ngOnInit() {
    }
    CheckSapid(data) {
        console.log(data);
        this.loaderservice.present();
        if (data == '') {
            alert("Please Enter SAPID.");
            this.loaderservice.dismiss();
        }
        else {
            if (this.network.type == "none") {
                this.sqlservice.outBoundcancelationgetdata(this.warehousedetails.Wid, data).then((res) => {
                    if (res.rows.length == "0") {
                        this.loaderservice.dismiss();
                        alert("no information found.");
                        this.show = false;
                        this.data1 = '';
                    }
                    else {
                        this.data = [];
                        this.show = true;
                        for (let i = 0; i < res.rows.length; i++) {
                            this.data.push(res.rows.item(i));
                            if ((i + 1) == res.rows.length) {
                                this.loaderservice.dismiss();
                                this.data1 = this.data;
                            }
                        }
                    }
                });
            }
            else {
                this.api.outboundcancelationdata({
                    WareHouseId: this.warehousedetails.Wid,
                    SapId: data
                }).subscribe((res) => {
                    console.log(res);
                    if (res.status == "success") {
                        this.show = true;
                        this.data1 = res.tblOutBoundMainData;
                        this.loaderservice.dismiss();
                    }
                    else {
                        this.show = false;
                        this.data1 = '';
                        this.loaderservice.dismiss();
                        alert("No information found.");
                    }
                });
            }
        }
    }
    ionViewWillEnter() {
        this.warehousedetails = JSON.parse(localStorage.getItem("warehouse"));
    }
    removeItem(data) {
        if (this.network.type == "none") {
            this.sqlservice.outBoundcancelationdelete1(data.Header).then((res) => {
                this.sqlservice.outBoundcancelationdelete(data.Header).then((res1) => {
                    const idToRemove = data.Header;
                    const filteredPeople = this.data1.filter((item) => item.Header !== idToRemove);
                    console.log(filteredPeople);
                    this.data1 = filteredPeople;
                });
            });
        }
        else {
            this.api.deleteoutbound({
                SapId: data.SapId,
                Header: data.Header
            }).subscribe((res) => {
                let header = data.Header;
                console.log(res);
                const idToRemove = data.Header;
                const filteredPeople = this.data1.filter((item) => item.Header !== idToRemove);
                console.log(filteredPeople);
                this.data1 = filteredPeople;
                // deleting local data also
                this.sqlservice.outBoundcancelationdelete1(header).then((res) => {
                    this.sqlservice.outBoundcancelationdelete(header).then((res1) => {
                    });
                });
                // end local data delete
            });
        }
    }
    btnExit() {
        this.router.navigate(["/dashboard"]);
    }
    removeItem1(data) {
        return (0,tslib__WEBPACK_IMPORTED_MODULE_6__.__awaiter)(this, void 0, void 0, function* () {
            const alert = yield this.alertController.create({
                header: 'OutBound.',
                message: 'Are You Delete?',
                buttons: [{
                        text: 'No'
                    }, {
                        text: 'Yes',
                        handler: () => {
                            this.removeItem(data);
                        }
                    }]
            });
            yield alert.present();
        });
    }
};
OutboundcancelationPage.ctorParameters = () => [
    { type: _services_hht_database_service__WEBPACK_IMPORTED_MODULE_2__.HhtDatabaseService },
    { type: _angular_router__WEBPACK_IMPORTED_MODULE_7__.Router },
    { type: _ionic_native_network_ngx__WEBPACK_IMPORTED_MODULE_4__.Network },
    { type: _ionic_angular__WEBPACK_IMPORTED_MODULE_8__.AlertController },
    { type: src_app_services_loadercontroller_service__WEBPACK_IMPORTED_MODULE_5__.LoadercontrollerService },
    { type: _services_sql_service__WEBPACK_IMPORTED_MODULE_3__.SqlService }
];
OutboundcancelationPage = (0,tslib__WEBPACK_IMPORTED_MODULE_6__.__decorate)([
    (0,_angular_core__WEBPACK_IMPORTED_MODULE_9__.Component)({
        selector: 'app-outboundcancelation',
        template: _raw_loader_outboundcancelation_page_html__WEBPACK_IMPORTED_MODULE_0__.default,
        styles: [_outboundcancelation_page_scss__WEBPACK_IMPORTED_MODULE_1__.default]
    })
], OutboundcancelationPage);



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

/***/ 16553:
/*!***************************************************************************!*\
  !*** ./src/app/reports/outboundcancelation/outboundcancelation.page.scss ***!
  \***************************************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (__WEBPACK_DEFAULT_EXPORT__)
/* harmony export */ });
/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = (".padding {\n  padding: 15px;\n  text-align: right;\n}\n\n.inputalign {\n  width: -webkit-fill-available;\n  margin: 1px;\n}\n\n.alignment {\n  text-align: right;\n  margin: 5px;\n}\n\n.ionbtn1 {\n  float: right;\n}\n\n.contentbg {\n  --background: skyblue;\n}\n\n.footerbg {\n  background: skyblue;\n}\n\n.tablebg {\n  border: solid 1px;\n}\n/*# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbIm91dGJvdW5kY2FuY2VsYXRpb24ucGFnZS5zY3NzIl0sIm5hbWVzIjpbXSwibWFwcGluZ3MiOiJBQUFBO0VBQ0ksYUFBQTtFQUNBLGlCQUFBO0FBQ0o7O0FBQ0E7RUFDSSw2QkFBQTtFQUNBLFdBQUE7QUFFSjs7QUFBQTtFQUNJLGlCQUFBO0VBQ0EsV0FBQTtBQUdKOztBQURBO0VBQ0ksWUFBQTtBQUlKOztBQURBO0VBQ0kscUJBQUE7QUFJSjs7QUFGQTtFQUNJLG1CQUFBO0FBS0o7O0FBSEE7RUFFSSxpQkFBQTtBQUtKIiwiZmlsZSI6Im91dGJvdW5kY2FuY2VsYXRpb24ucGFnZS5zY3NzIiwic291cmNlc0NvbnRlbnQiOlsiLnBhZGRpbmd7XG4gICAgcGFkZGluZzogMTVweDtcbiAgICB0ZXh0LWFsaWduOiByaWdodDtcbn1cbi5pbnB1dGFsaWdue1xuICAgIHdpZHRoOiAtd2Via2l0LWZpbGwtYXZhaWxhYmxlO1xuICAgIG1hcmdpbjogMXB4O1xufVxuLmFsaWdubWVudHtcbiAgICB0ZXh0LWFsaWduOiByaWdodDtcbiAgICBtYXJnaW46IDVweDtcbn1cbi5pb25idG4xe1xuICAgIGZsb2F0OiByaWdodDtcbn1cblxuLmNvbnRlbnRiZ3tcbiAgICAtLWJhY2tncm91bmQ6IHNreWJsdWU7XG59XG4uZm9vdGVyYmd7XG4gICAgYmFja2dyb3VuZDogc2t5Ymx1ZTtcbn1cbi50YWJsZWJne1xuICAgIC8vIGJhY2tncm91bmQ6IGxpZ2h0eWVsbG93O1xuICAgIGJvcmRlcjogc29saWQgMXB4O1xufSJdfQ== */");

/***/ }),

/***/ 84523:
/*!*****************************************************************************************************************!*\
  !*** ./node_modules/raw-loader/dist/cjs.js!./src/app/reports/outboundcancelation/outboundcancelation.page.html ***!
  \*****************************************************************************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (__WEBPACK_DEFAULT_EXPORT__)
/* harmony export */ });
/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = ("<ion-header>\n  <ion-toolbar class=\"toolbarbg\">\n    <ion-title>Outbound Cancellation</ion-title>\n\n  \n  </ion-toolbar>\n  <!-- <ion-row>\n    <ion-col offset=\"4\">\n      <p class=\"alignment\" style=\"text-align: right;padding-left: 8px;\">Source:</p>\n    </ion-col>\n    <ion-col >\n       <ion-select class=\"width100 ionselectborder\" (ionChange)=\"changedevice($event)\" placeholder=\"choose\"> \n        <ion-select-option value=\"Device\">Device</ion-select-option>\n        <ion-select-option value=\"Server\">Server</ion-select-option>\n      </ion-select>\n    </ion-col>\n  </ion-row> -->\n  <ion-row>\n   \n    <ion-col size=\"12\"><ion-input placeholder=\"Enter SAPID\" style=\"border: 1px solid;\" type=\"text\" [(ngModel)]=\"this.sapid\" (keyup.enter)=\"CheckSapid(this.sapid)\"></ion-input></ion-col>\n  <!-- <ion-col size=\"2\">\n    <p><ion-icon (click)=\"CheckSapid(this.sapid)\" name=\"arrow-forward-outline\"></ion-icon></p>\n  </ion-col> -->\n  </ion-row>\n</ion-header>\n\n<ion-content>\n  <div  *ngIf=\"this.show\">\n    <div class=\"tablebg\">\n<ion-row class=\"ionrowborder1 width100\" *ngIf=\"this.show\">\n  <ion-col size=\"2\" class=\"ioncolborderleft\"><b>S.No</b></ion-col>\n  <ion-col size=\"5\" class=\"ioncolborderleft\"><b>SAP ID</b></ion-col>\n  <ion-col size=\"5\"><b>OPTIONS</b></ion-col>\n</ion-row>\n<ion-row class=\"ionrowborder1 width100\"  *ngFor=\"let data of this.data1;let i=index;\">\n  <ion-col size=\"2\" class=\"ioncolborderleft\">{{i+1}}</ion-col>\n  <ion-col size=\"5\" class=\"ioncolborderleft\">{{data.SapId}}</ion-col>\n  <!-- <ion-col size=\"5\">{{data.StoreLocation}}     \n  </ion-col> -->\n  <ion-col size=\"5\" (click)=\"removeItem1(data)\">\n    DELETE\n    <!-- <ion-icon name=\"trash-outline\" class=\"ion-text-right\"></ion-icon> -->\n  </ion-col>\n</ion-row> \n</div>\n</div>\n</ion-content>\n<ion-footer>\n  \n  <div class=\"btn-group\" style=\"padding-right: 7px;\">\n    \n    <ion-button (click)=\"btnExit()\"  class=\"ionbtn1 ionredbutton\">\n      <ion-icon name=\"close-outline\"></ion-icon>\n\n    </ion-button>\n  </div>\n</ion-footer>\n");

/***/ })

}]);
//# sourceMappingURL=src_app_reports_outboundcancelation_outboundcancelation_module_ts.js.map