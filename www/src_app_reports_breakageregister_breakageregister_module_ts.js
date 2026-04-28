(self["webpackChunkhht"] = self["webpackChunkhht"] || []).push([["src_app_reports_breakageregister_breakageregister_module_ts"],{

/***/ 97242:
/*!*****************************************************************************!*\
  !*** ./src/app/reports/breakageregister/breakageregister-routing.module.ts ***!
  \*****************************************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "BreakageregisterPageRoutingModule": () => (/* binding */ BreakageregisterPageRoutingModule)
/* harmony export */ });
/* harmony import */ var tslib__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! tslib */ 64762);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @angular/core */ 37716);
/* harmony import */ var _angular_router__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @angular/router */ 39895);
/* harmony import */ var _breakageregister_page__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./breakageregister.page */ 81733);




const routes = [
    {
        path: '',
        component: _breakageregister_page__WEBPACK_IMPORTED_MODULE_0__.BreakageregisterPage
    }
];
let BreakageregisterPageRoutingModule = class BreakageregisterPageRoutingModule {
};
BreakageregisterPageRoutingModule = (0,tslib__WEBPACK_IMPORTED_MODULE_1__.__decorate)([
    (0,_angular_core__WEBPACK_IMPORTED_MODULE_2__.NgModule)({
        imports: [_angular_router__WEBPACK_IMPORTED_MODULE_3__.RouterModule.forChild(routes)],
        exports: [_angular_router__WEBPACK_IMPORTED_MODULE_3__.RouterModule],
    })
], BreakageregisterPageRoutingModule);



/***/ }),

/***/ 23178:
/*!*********************************************************************!*\
  !*** ./src/app/reports/breakageregister/breakageregister.module.ts ***!
  \*********************************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "BreakageregisterPageModule": () => (/* binding */ BreakageregisterPageModule)
/* harmony export */ });
/* harmony import */ var tslib__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! tslib */ 64762);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @angular/core */ 37716);
/* harmony import */ var _angular_common__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! @angular/common */ 38583);
/* harmony import */ var _angular_forms__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! @angular/forms */ 3679);
/* harmony import */ var _ionic_angular__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! @ionic/angular */ 80476);
/* harmony import */ var _breakageregister_routing_module__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./breakageregister-routing.module */ 97242);
/* harmony import */ var _breakageregister_page__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./breakageregister.page */ 81733);







let BreakageregisterPageModule = class BreakageregisterPageModule {
};
BreakageregisterPageModule = (0,tslib__WEBPACK_IMPORTED_MODULE_2__.__decorate)([
    (0,_angular_core__WEBPACK_IMPORTED_MODULE_3__.NgModule)({
        imports: [
            _angular_common__WEBPACK_IMPORTED_MODULE_4__.CommonModule,
            _angular_forms__WEBPACK_IMPORTED_MODULE_5__.FormsModule,
            _ionic_angular__WEBPACK_IMPORTED_MODULE_6__.IonicModule,
            _breakageregister_routing_module__WEBPACK_IMPORTED_MODULE_0__.BreakageregisterPageRoutingModule,
            _angular_forms__WEBPACK_IMPORTED_MODULE_5__.ReactiveFormsModule
        ],
        declarations: [_breakageregister_page__WEBPACK_IMPORTED_MODULE_1__.BreakageregisterPage]
    })
], BreakageregisterPageModule);



/***/ }),

/***/ 81733:
/*!*******************************************************************!*\
  !*** ./src/app/reports/breakageregister/breakageregister.page.ts ***!
  \*******************************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "BreakageregisterPage": () => (/* binding */ BreakageregisterPage)
/* harmony export */ });
/* harmony import */ var tslib__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! tslib */ 64762);
/* harmony import */ var _raw_loader_breakageregister_page_html__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! !raw-loader!./breakageregister.page.html */ 71524);
/* harmony import */ var _breakageregister_page_scss__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./breakageregister.page.scss */ 14480);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! @angular/core */ 37716);
/* harmony import */ var _angular_forms__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! @angular/forms */ 3679);
/* harmony import */ var _angular_router__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! @angular/router */ 39895);
/* harmony import */ var _ionic_native_network_ngx__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @ionic-native/network/ngx */ 75592);
/* harmony import */ var src_app_services_loadercontroller_service__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! src/app/services/loadercontroller.service */ 27359);
/* harmony import */ var src_app_services_sql_service__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! src/app/services/sql.service */ 24210);









let BreakageregisterPage = class BreakageregisterPage {
    constructor(formBuilder, network, sqlservice, loaderservice, router) {
        this.formBuilder = formBuilder;
        this.network = network;
        this.sqlservice = sqlservice;
        this.loaderservice = loaderservice;
        this.router = router;
        this.inbounddata = [];
        this.length = 0;
        this.newSL = this.formBuilder.group({
            fromDate: ['', _angular_forms__WEBPACK_IMPORTED_MODULE_5__.Validators.required],
            toDate: ['', _angular_forms__WEBPACK_IMPORTED_MODULE_5__.Validators.required],
            source: ['', _angular_forms__WEBPACK_IMPORTED_MODULE_5__.Validators.required]
        });
    }
    ngOnInit() {
    }
    get errorControl() {
        return this.newSL.controls;
    }
    btnDisplay() {
        this.loaderservice.present();
        console.log(this.newSL.value);
        this.isSubmitted = true;
        if (this.newSL.valid) {
            var today = new Date(this.newSL.value.fromDate);
            var date = today.getFullYear() + '-' + (today.getMonth() + 1) + '-' + today.getDate();
            var time = today.getHours() + ':' + today.getMinutes() + ':' + today.getSeconds();
            let data1 = date + ' ' + time;
            var today1 = new Date(this.newSL.value.toDate);
            var date1 = today1.getFullYear() + '-' + (today1.getMonth() + 1) + '-' + today1.getDate();
            var time1 = today1.getHours() + ':' + today1.getMinutes() + ':' + today1.getSeconds();
            let data2 = date1 + ' ' + time1;
            console.log(data1, data2);
            if (this.newSL.value.source == "Device") {
                if (date == date1) {
                    let data3 = date + " 00:00:00";
                    let data4 = date1 + " 23:59:00";
                    this.sqlservice.breakageregister(data3, data4, this.warehousedetails.Wid).then((res) => {
                        console.log(res);
                        if (res.rows.length == "0") {
                            this.loaderservice.dismiss();
                            alert("No Data Found.");
                        }
                        else {
                            this.inbounddata = [];
                            this.inbounddata1 = '';
                            for (let i = 0; i < res.rows.length; i++) {
                                this.inbounddata.push(res.rows.item(i));
                                if ((i + 1) == res.rows.length) {
                                    this.loaderservice.dismiss();
                                    this.inbounddata1 = this.inbounddata;
                                    this.show = true;
                                    this.length = this.inbounddata1.length;
                                }
                            }
                        }
                    });
                }
                else {
                    this.sqlservice.breakageregister(data1, data2, this.warehousedetails.Wid).then((res) => {
                        console.log(res);
                        if (res.rows.length == "0") {
                            this.loaderservice.dismiss();
                            alert("No Data Found.");
                        }
                        else {
                            this.inbounddata = [];
                            this.inbounddata1 = '';
                            for (let i = 0; i < res.rows.length; i++) {
                                this.inbounddata.push(res.rows.item(i));
                                if ((i + 1) == res.rows.length) {
                                    this.loaderservice.dismiss();
                                    this.inbounddata1 = this.inbounddata;
                                    this.show = true;
                                    this.length = this.inbounddata1.length;
                                }
                            }
                        }
                    });
                }
            }
            else {
                this.loaderservice.dismiss();
                alert("This Data Availble on Device Only.");
            }
        }
        else {
            this.loaderservice.dismiss();
            alert("Please Enter Details.");
            return false;
        }
    }
    btnExit() {
        this.router.navigate(["/dashboard"]);
    }
    ionViewWillEnter() {
        this.warehousedetails = JSON.parse(localStorage.getItem("warehouse"));
    }
    changeFromDate(ev) {
    }
    changeToDate(ev) {
    }
};
BreakageregisterPage.ctorParameters = () => [
    { type: _angular_forms__WEBPACK_IMPORTED_MODULE_5__.FormBuilder },
    { type: _ionic_native_network_ngx__WEBPACK_IMPORTED_MODULE_2__.Network },
    { type: src_app_services_sql_service__WEBPACK_IMPORTED_MODULE_4__.SqlService },
    { type: src_app_services_loadercontroller_service__WEBPACK_IMPORTED_MODULE_3__.LoadercontrollerService },
    { type: _angular_router__WEBPACK_IMPORTED_MODULE_6__.Router }
];
BreakageregisterPage = (0,tslib__WEBPACK_IMPORTED_MODULE_7__.__decorate)([
    (0,_angular_core__WEBPACK_IMPORTED_MODULE_8__.Component)({
        selector: 'app-breakageregister',
        template: _raw_loader_breakageregister_page_html__WEBPACK_IMPORTED_MODULE_0__.default,
        styles: [_breakageregister_page_scss__WEBPACK_IMPORTED_MODULE_1__.default]
    })
], BreakageregisterPage);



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

/***/ 14480:
/*!*********************************************************************!*\
  !*** ./src/app/reports/breakageregister/breakageregister.page.scss ***!
  \*********************************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (__WEBPACK_DEFAULT_EXPORT__)
/* harmony export */ });
/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = (".padding {\n  padding: 15px;\n  text-align: right;\n}\n\n.inputalign {\n  width: -webkit-fill-available;\n  margin: 1px;\n}\n\n.alignment {\n  text-align: right;\n  margin: 5px;\n}\n\n.ionbtn1 {\n  float: right;\n}\n\n.contentbg {\n  --background: skyblue;\n}\n\n.footerbg {\n  background: skyblue;\n}\n\n.tablebg {\n  border: solid 1px;\n}\n/*# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbImJyZWFrYWdlcmVnaXN0ZXIucGFnZS5zY3NzIl0sIm5hbWVzIjpbXSwibWFwcGluZ3MiOiJBQUFBO0VBQ0ksYUFBQTtFQUNBLGlCQUFBO0FBQ0o7O0FBQ0E7RUFDSSw2QkFBQTtFQUNBLFdBQUE7QUFFSjs7QUFBQTtFQUNJLGlCQUFBO0VBQ0EsV0FBQTtBQUdKOztBQURBO0VBQ0ksWUFBQTtBQUlKOztBQURBO0VBQ0kscUJBQUE7QUFJSjs7QUFGQTtFQUNJLG1CQUFBO0FBS0o7O0FBSEE7RUFFSSxpQkFBQTtBQUtKIiwiZmlsZSI6ImJyZWFrYWdlcmVnaXN0ZXIucGFnZS5zY3NzIiwic291cmNlc0NvbnRlbnQiOlsiLnBhZGRpbmd7XG4gICAgcGFkZGluZzogMTVweDtcbiAgICB0ZXh0LWFsaWduOiByaWdodDtcbn1cbi5pbnB1dGFsaWdue1xuICAgIHdpZHRoOiAtd2Via2l0LWZpbGwtYXZhaWxhYmxlO1xuICAgIG1hcmdpbjogMXB4O1xufVxuLmFsaWdubWVudHtcbiAgICB0ZXh0LWFsaWduOiByaWdodDtcbiAgICBtYXJnaW46IDVweDtcbn1cbi5pb25idG4xe1xuICAgIGZsb2F0OiByaWdodDtcbn1cblxuLmNvbnRlbnRiZ3tcbiAgICAtLWJhY2tncm91bmQ6IHNreWJsdWU7XG59XG4uZm9vdGVyYmd7XG4gICAgYmFja2dyb3VuZDogc2t5Ymx1ZTtcbn1cbi50YWJsZWJne1xuICAgIC8vIGJhY2tncm91bmQ6IGxpZ2h0eWVsbG93O1xuICAgIGJvcmRlcjogc29saWQgMXB4O1xufSJdfQ== */");

/***/ }),

/***/ 71524:
/*!***********************************************************************************************************!*\
  !*** ./node_modules/raw-loader/dist/cjs.js!./src/app/reports/breakageregister/breakageregister.page.html ***!
  \***********************************************************************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (__WEBPACK_DEFAULT_EXPORT__)
/* harmony export */ });
/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = ("<ion-header>\n  <ion-toolbar class=\"toolbarbg\">\n    <ion-title>Breakage Register</ion-title>\n  </ion-toolbar>\n  <form [formGroup]=\"newSL\">\n    <ion-row>\n      <ion-col size=\"2.5\" class=\"padding\">From:</ion-col>\n      <ion-col size=\"4\">\n        <ion-datetime displayFormat=\"YYYY-MM-DD\" formControlName=\"fromDate\" placeholder=\"Select Date\" (ionChange)=\"changeFromDate($event)\" ></ion-datetime>  \n      </ion-col>\n      <ion-col size=\"1.5\"  class=\"padding\" style=\"padding: 15px 0px;\">To:</ion-col>\n      <ion-col size=\"4\">\n        <ion-datetime displayFormat=\"YYYY-MM-DD\"  formControlName=\"toDate\" placeholder=\"Select Date\" (ionChange)=\"changeToDate($event)\" ></ion-datetime>  \n      </ion-col>\n    </ion-row>\n    <div class=\"ion-text-right errormsg\" *ngIf=\"isSubmitted && errorControl.fromDate.errors?.required\">\n      Please select from date.\n    </div>\n    <div class=\"ion-text-right errormsg\" *ngIf=\"isSubmitted && errorControl.toDate.errors?.required\">\n      Please select to date.\n    </div>\n    \n    <ion-row>\n      <ion-col offset=\"4\">\n        <p class=\"alignment\" style=\"text-align: right;padding-left: 8px;\">Source:</p>\n      </ion-col>\n      <ion-col >\n         <ion-select class=\"width100 ionselectborder\" formControlName=\"source\" placeholder=\"choose\"> \n          <ion-select-option value=\"Device\">Device</ion-select-option>\n          <ion-select-option value=\"Server\">Server</ion-select-option>\n        </ion-select>\n      </ion-col>\n    </ion-row>\n   </form>\n</ion-header>\n\n<ion-content>\n  <br>\n  \n\n  <div  *ngIf=\"this.show\">\n    <div class=\"tablebg\">\n    <div *ngIf=\"this.show\">\n      <ion-row class=\"ionrowborder1 width100\"> \n        <ion-col size=\"2\" class=\"ioncolborderleft\">S.No</ion-col>\n        <ion-col size=\"10\">BreakageId</ion-col>\n      </ion-row>\n    </div>\n    <ion-row class=\"ionrowborder1 width100\" *ngFor=\"let data of this.inbounddata1;let i=index;\"> \n      <ion-col size=\"2\" class=\"ioncolborderleft\">{{i+1}}</ion-col>\n      <ion-col size=\"10\">{{data.BreakageId}}</ion-col>\n    </ion-row> \n  </div>\n  </div>\n\n \n  \n\n  \n  \n  </ion-content>\n  <ion-footer>\n    <!-- <ion-row>\n      <ion-col size=\"4\" class=\"padding\">Total Pallets:</ion-col>\n      <ion-col size=\"2\">\n        <input  type=\"text\" Maxlength =\"20\" value=\"0\" class=\"inputalign\">\n      </ion-col>\n      <ion-col size=\"4\" class=\"padding\">Total Cases:</ion-col>\n      <ion-col size=\"2\">\n        <input  type=\"text\" Maxlength =\"20\" value=\"{{this.length}}\" class=\"inputalign\">\n      </ion-col>\n    </ion-row> -->\n    <div class=\"btn-group\" style=\"padding-right: 7px;\">\n      <ion-button (click)=\"btnDisplay()\" class=\"iongreenbutton\">\n        <ion-icon name=\"checkmark-outline\"></ion-icon>\n\n      </ion-button>\n      <ion-button (click)=\"btnExit()\"  class=\"ionbtn1 ionredbutton\">\n        <ion-icon name=\"close-outline\"></ion-icon>\n\n      </ion-button>\n    </div>\n  </ion-footer>\n");

/***/ })

}]);
//# sourceMappingURL=src_app_reports_breakageregister_breakageregister_module_ts.js.map