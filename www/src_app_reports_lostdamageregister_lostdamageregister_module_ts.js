(self["webpackChunkhht"] = self["webpackChunkhht"] || []).push([["src_app_reports_lostdamageregister_lostdamageregister_module_ts"],{

/***/ 4061:
/*!*********************************************************************************!*\
  !*** ./src/app/reports/lostdamageregister/lostdamageregister-routing.module.ts ***!
  \*********************************************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "LostdamageregisterPageRoutingModule": () => (/* binding */ LostdamageregisterPageRoutingModule)
/* harmony export */ });
/* harmony import */ var tslib__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! tslib */ 64762);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @angular/core */ 37716);
/* harmony import */ var _angular_router__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @angular/router */ 39895);
/* harmony import */ var _lostdamageregister_page__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./lostdamageregister.page */ 87682);




const routes = [
    {
        path: '',
        component: _lostdamageregister_page__WEBPACK_IMPORTED_MODULE_0__.LostdamageregisterPage
    }
];
let LostdamageregisterPageRoutingModule = class LostdamageregisterPageRoutingModule {
};
LostdamageregisterPageRoutingModule = (0,tslib__WEBPACK_IMPORTED_MODULE_1__.__decorate)([
    (0,_angular_core__WEBPACK_IMPORTED_MODULE_2__.NgModule)({
        imports: [_angular_router__WEBPACK_IMPORTED_MODULE_3__.RouterModule.forChild(routes)],
        exports: [_angular_router__WEBPACK_IMPORTED_MODULE_3__.RouterModule],
    })
], LostdamageregisterPageRoutingModule);



/***/ }),

/***/ 61851:
/*!*************************************************************************!*\
  !*** ./src/app/reports/lostdamageregister/lostdamageregister.module.ts ***!
  \*************************************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "LostdamageregisterPageModule": () => (/* binding */ LostdamageregisterPageModule)
/* harmony export */ });
/* harmony import */ var tslib__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! tslib */ 64762);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @angular/core */ 37716);
/* harmony import */ var _angular_common__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! @angular/common */ 38583);
/* harmony import */ var _angular_forms__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! @angular/forms */ 3679);
/* harmony import */ var _ionic_angular__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! @ionic/angular */ 80476);
/* harmony import */ var _lostdamageregister_routing_module__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./lostdamageregister-routing.module */ 4061);
/* harmony import */ var _lostdamageregister_page__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./lostdamageregister.page */ 87682);







let LostdamageregisterPageModule = class LostdamageregisterPageModule {
};
LostdamageregisterPageModule = (0,tslib__WEBPACK_IMPORTED_MODULE_2__.__decorate)([
    (0,_angular_core__WEBPACK_IMPORTED_MODULE_3__.NgModule)({
        imports: [
            _angular_common__WEBPACK_IMPORTED_MODULE_4__.CommonModule,
            _angular_forms__WEBPACK_IMPORTED_MODULE_5__.FormsModule,
            _ionic_angular__WEBPACK_IMPORTED_MODULE_6__.IonicModule,
            _lostdamageregister_routing_module__WEBPACK_IMPORTED_MODULE_0__.LostdamageregisterPageRoutingModule,
            _angular_forms__WEBPACK_IMPORTED_MODULE_5__.ReactiveFormsModule
        ],
        declarations: [_lostdamageregister_page__WEBPACK_IMPORTED_MODULE_1__.LostdamageregisterPage]
    })
], LostdamageregisterPageModule);



/***/ }),

/***/ 87682:
/*!***********************************************************************!*\
  !*** ./src/app/reports/lostdamageregister/lostdamageregister.page.ts ***!
  \***********************************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "LostdamageregisterPage": () => (/* binding */ LostdamageregisterPage)
/* harmony export */ });
/* harmony import */ var tslib__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! tslib */ 64762);
/* harmony import */ var _raw_loader_lostdamageregister_page_html__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! !raw-loader!./lostdamageregister.page.html */ 10335);
/* harmony import */ var _lostdamageregister_page_scss__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./lostdamageregister.page.scss */ 11493);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! @angular/core */ 37716);
/* harmony import */ var _angular_forms__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! @angular/forms */ 3679);
/* harmony import */ var _angular_router__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! @angular/router */ 39895);
/* harmony import */ var _ionic_native_network_ngx__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @ionic-native/network/ngx */ 75592);
/* harmony import */ var src_app_services_hht_database_service__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! src/app/services/hht-database.service */ 95601);
/* harmony import */ var src_app_services_sql_service__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! src/app/services/sql.service */ 24210);









let LostdamageregisterPage = class LostdamageregisterPage {
    constructor(formBuilder, network, sqlservice, api, router) {
        this.formBuilder = formBuilder;
        this.network = network;
        this.sqlservice = sqlservice;
        this.api = api;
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
    btnDisplay() {
    }
    btnExit() {
        this.router.navigate(["/dashboard"]);
    }
    ionViewWillEnter() {
    }
    get errorControl() {
        return this.newSL.controls;
    }
};
LostdamageregisterPage.ctorParameters = () => [
    { type: _angular_forms__WEBPACK_IMPORTED_MODULE_5__.FormBuilder },
    { type: _ionic_native_network_ngx__WEBPACK_IMPORTED_MODULE_2__.Network },
    { type: src_app_services_sql_service__WEBPACK_IMPORTED_MODULE_4__.SqlService },
    { type: src_app_services_hht_database_service__WEBPACK_IMPORTED_MODULE_3__.HhtDatabaseService },
    { type: _angular_router__WEBPACK_IMPORTED_MODULE_6__.Router }
];
LostdamageregisterPage = (0,tslib__WEBPACK_IMPORTED_MODULE_7__.__decorate)([
    (0,_angular_core__WEBPACK_IMPORTED_MODULE_8__.Component)({
        selector: 'app-lostdamageregister',
        template: _raw_loader_lostdamageregister_page_html__WEBPACK_IMPORTED_MODULE_0__.default,
        styles: [_lostdamageregister_page_scss__WEBPACK_IMPORTED_MODULE_1__.default]
    })
], LostdamageregisterPage);



/***/ }),

/***/ 11493:
/*!*************************************************************************!*\
  !*** ./src/app/reports/lostdamageregister/lostdamageregister.page.scss ***!
  \*************************************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (__WEBPACK_DEFAULT_EXPORT__)
/* harmony export */ });
/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = (".padding {\n  padding: 15px;\n  text-align: right;\n}\n\n.inputalign {\n  width: -webkit-fill-available;\n  margin: 1px;\n}\n\n.alignment {\n  text-align: right;\n  margin: 5px;\n}\n\n.ionbtn1 {\n  float: right;\n}\n\n.contentbg {\n  --background: skyblue;\n}\n\n.footerbg {\n  background: skyblue;\n}\n\n.tablebg {\n  border: solid 1px;\n}\n/*# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbImxvc3RkYW1hZ2VyZWdpc3Rlci5wYWdlLnNjc3MiXSwibmFtZXMiOltdLCJtYXBwaW5ncyI6IkFBQUE7RUFDSSxhQUFBO0VBQ0EsaUJBQUE7QUFDSjs7QUFDQTtFQUNJLDZCQUFBO0VBQ0EsV0FBQTtBQUVKOztBQUFBO0VBQ0ksaUJBQUE7RUFDQSxXQUFBO0FBR0o7O0FBREE7RUFDSSxZQUFBO0FBSUo7O0FBREE7RUFDSSxxQkFBQTtBQUlKOztBQUZBO0VBQ0ksbUJBQUE7QUFLSjs7QUFIQTtFQUVJLGlCQUFBO0FBS0oiLCJmaWxlIjoibG9zdGRhbWFnZXJlZ2lzdGVyLnBhZ2Uuc2NzcyIsInNvdXJjZXNDb250ZW50IjpbIi5wYWRkaW5ne1xuICAgIHBhZGRpbmc6IDE1cHg7XG4gICAgdGV4dC1hbGlnbjogcmlnaHQ7XG59XG4uaW5wdXRhbGlnbntcbiAgICB3aWR0aDogLXdlYmtpdC1maWxsLWF2YWlsYWJsZTtcbiAgICBtYXJnaW46IDFweDtcbn1cbi5hbGlnbm1lbnR7XG4gICAgdGV4dC1hbGlnbjogcmlnaHQ7XG4gICAgbWFyZ2luOiA1cHg7XG59XG4uaW9uYnRuMXtcbiAgICBmbG9hdDogcmlnaHQ7XG59XG5cbi5jb250ZW50Ymd7XG4gICAgLS1iYWNrZ3JvdW5kOiBza3libHVlO1xufVxuLmZvb3RlcmJne1xuICAgIGJhY2tncm91bmQ6IHNreWJsdWU7XG59XG4udGFibGViZ3tcbiAgICAvLyBiYWNrZ3JvdW5kOiBsaWdodHllbGxvdztcbiAgICBib3JkZXI6IHNvbGlkIDFweDtcbn0iXX0= */");

/***/ }),

/***/ 10335:
/*!***************************************************************************************************************!*\
  !*** ./node_modules/raw-loader/dist/cjs.js!./src/app/reports/lostdamageregister/lostdamageregister.page.html ***!
  \***************************************************************************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (__WEBPACK_DEFAULT_EXPORT__)
/* harmony export */ });
/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = ("<ion-header>\n  <ion-toolbar class=\"toolbarbg\">\n    <ion-title>Lost/Damage Register</ion-title>\n  </ion-toolbar>\n  <form [formGroup]=\"newSL\">\n    <ion-row>\n      <ion-col size=\"2.5\" class=\"padding\">From:</ion-col>\n      <ion-col size=\"4\">\n        <ion-datetime displayFormat=\"YYYY-MM-DD\" formControlName=\"fromDate\" placeholder=\"Select Date\"></ion-datetime>  \n      </ion-col>\n      <ion-col size=\"1.5\"  class=\"padding\" style=\"padding: 15px 0px;\">To:</ion-col>\n      <ion-col size=\"4\">\n        <ion-datetime displayFormat=\"YYYY-MMM-DD\"  formControlName=\"toDate\" placeholder=\"Select Date\"></ion-datetime>  \n      </ion-col>\n    </ion-row>\n    <div class=\"ion-text-right errormsg\" *ngIf=\"isSubmitted && errorControl.fromDate.errors?.required\">\n      Please select from date.\n    </div>\n    <div class=\"ion-text-right errormsg\" *ngIf=\"isSubmitted && errorControl.toDate.errors?.required\">\n      Please select to date.\n    </div>\n    \n    <ion-row>\n      <ion-col offset=\"4\">\n        <p class=\"alignment\" style=\"text-align: right;padding-left: 8px;\">Package Type:</p>\n      </ion-col>\n      <ion-col >\n         <ion-select class=\"width100 ionselectborder\" formControlName=\"source\"  placeholder=\"choose\"> \n          <ion-select-option value=\"InBound\">InBound</ion-select-option>\n          <ion-select-option value=\"Pallet\">Pallet</ion-select-option>\n          <ion-select-option value=\"OutBound\">OutBound</ion-select-option>\n        </ion-select>\n      </ion-col>\n    </ion-row>\n   </form>\n</ion-header>\n\n<ion-content>\n  <br>\n \n\n  <div  *ngIf=\"this.show\">\n    <div class=\"tablebg\">\n    <div *ngIf=\"this.show\">\n      <ion-row class=\"ionrowborder1 width100\"> \n        <ion-col size=\"2\" class=\"ioncolborderleft\">S.No</ion-col>\n        <ion-col size=\"10\">OuterId</ion-col>\n      </ion-row>\n    </div>\n    <ion-row class=\"ionrowborder1 width100\" *ngFor=\"let data of this.inbounddata1;let i=index;\"> \n      <ion-col size=\"2\" class=\"ioncolborderleft\">{{i+1}}</ion-col>\n      <ion-col size=\"10\">{{data.OuterId}}</ion-col>\n    </ion-row>\n  \n  </div>\n  </div>\n\n\n \n  \n\n  \n  \n  </ion-content>\n  <ion-footer>\n    <ion-row>\n      <!-- <ion-col size=\"4\" class=\"padding\">Total Pallets:</ion-col> -->\n      <!-- <ion-col size=\"2\">\n        <input  type=\"text\"  value=\"0\" class=\"inputalign\">\n      </ion-col> -->\n      <ion-col size=\"8\" >Total Count: {{this.length}}</ion-col>\n      <!-- <ion-col size=\"2\">\n        <input  type=\"text\"  value=\"{{this.length}}\" class=\"inputalign\">\n      </ion-col> -->\n    </ion-row>\n    <div class=\"btn-group\" style=\"padding-right: 7px;\">\n      <ion-button class=\"iongreenbutton\" (click)=\"btnDisplay()\">\n        <ion-icon name=\"checkmark-outline\"></ion-icon>\n\n      </ion-button>\n      <ion-button (click)=\"btnExit()\"  class=\"ionbtn1 ionredbutton\">\n        <ion-icon name=\"close-outline\"></ion-icon>\n\n      </ion-button>\n    </div>\n  </ion-footer>\n");

/***/ })

}]);
//# sourceMappingURL=src_app_reports_lostdamageregister_lostdamageregister_module_ts.js.map