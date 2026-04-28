(self["webpackChunkhht"] = self["webpackChunkhht"] || []).push([["src_app_stockMangementSubfolders_alerts_partner-dc-returns_partner-dc-returns_module_ts"],{

/***/ 27225:
/*!*********************************************************************************************************!*\
  !*** ./src/app/stockMangementSubfolders/alerts/partner-dc-returns/partner-dc-returns-routing.module.ts ***!
  \*********************************************************************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "PartnerDcReturnsPageRoutingModule": () => (/* binding */ PartnerDcReturnsPageRoutingModule)
/* harmony export */ });
/* harmony import */ var tslib__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! tslib */ 64762);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @angular/core */ 37716);
/* harmony import */ var _angular_router__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @angular/router */ 39895);
/* harmony import */ var _partner_dc_returns_page__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./partner-dc-returns.page */ 72710);




const routes = [
    {
        path: '',
        component: _partner_dc_returns_page__WEBPACK_IMPORTED_MODULE_0__.PartnerDcReturnsPage
    }
];
let PartnerDcReturnsPageRoutingModule = class PartnerDcReturnsPageRoutingModule {
};
PartnerDcReturnsPageRoutingModule = (0,tslib__WEBPACK_IMPORTED_MODULE_1__.__decorate)([
    (0,_angular_core__WEBPACK_IMPORTED_MODULE_2__.NgModule)({
        imports: [_angular_router__WEBPACK_IMPORTED_MODULE_3__.RouterModule.forChild(routes)],
        exports: [_angular_router__WEBPACK_IMPORTED_MODULE_3__.RouterModule],
    })
], PartnerDcReturnsPageRoutingModule);



/***/ }),

/***/ 68143:
/*!*************************************************************************************************!*\
  !*** ./src/app/stockMangementSubfolders/alerts/partner-dc-returns/partner-dc-returns.module.ts ***!
  \*************************************************************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "PartnerDcReturnsPageModule": () => (/* binding */ PartnerDcReturnsPageModule)
/* harmony export */ });
/* harmony import */ var tslib__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! tslib */ 64762);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @angular/core */ 37716);
/* harmony import */ var _angular_common__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! @angular/common */ 38583);
/* harmony import */ var _angular_forms__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! @angular/forms */ 3679);
/* harmony import */ var _ionic_angular__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! @ionic/angular */ 80476);
/* harmony import */ var _partner_dc_returns_routing_module__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./partner-dc-returns-routing.module */ 27225);
/* harmony import */ var _partner_dc_returns_page__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./partner-dc-returns.page */ 72710);







let PartnerDcReturnsPageModule = class PartnerDcReturnsPageModule {
};
PartnerDcReturnsPageModule = (0,tslib__WEBPACK_IMPORTED_MODULE_2__.__decorate)([
    (0,_angular_core__WEBPACK_IMPORTED_MODULE_3__.NgModule)({
        imports: [
            _angular_common__WEBPACK_IMPORTED_MODULE_4__.CommonModule,
            _angular_forms__WEBPACK_IMPORTED_MODULE_5__.FormsModule,
            _ionic_angular__WEBPACK_IMPORTED_MODULE_6__.IonicModule,
            _partner_dc_returns_routing_module__WEBPACK_IMPORTED_MODULE_0__.PartnerDcReturnsPageRoutingModule
        ],
        declarations: [_partner_dc_returns_page__WEBPACK_IMPORTED_MODULE_1__.PartnerDcReturnsPage]
    })
], PartnerDcReturnsPageModule);



/***/ }),

/***/ 72710:
/*!***********************************************************************************************!*\
  !*** ./src/app/stockMangementSubfolders/alerts/partner-dc-returns/partner-dc-returns.page.ts ***!
  \***********************************************************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "PartnerDcReturnsPage": () => (/* binding */ PartnerDcReturnsPage)
/* harmony export */ });
/* harmony import */ var tslib__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! tslib */ 64762);
/* harmony import */ var _raw_loader_partner_dc_returns_page_html__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! !raw-loader!./partner-dc-returns.page.html */ 93302);
/* harmony import */ var _partner_dc_returns_page_scss__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./partner-dc-returns.page.scss */ 32090);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! @angular/core */ 37716);
/* harmony import */ var _ionic_angular__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @ionic/angular */ 80476);





let PartnerDcReturnsPage = class PartnerDcReturnsPage {
    constructor(modal) {
        this.modal = modal;
    }
    ngOnInit() {
    }
    btnOk() {
        this.modal.dismiss();
    }
};
PartnerDcReturnsPage.ctorParameters = () => [
    { type: _ionic_angular__WEBPACK_IMPORTED_MODULE_2__.ModalController }
];
PartnerDcReturnsPage = (0,tslib__WEBPACK_IMPORTED_MODULE_3__.__decorate)([
    (0,_angular_core__WEBPACK_IMPORTED_MODULE_4__.Component)({
        selector: 'app-partner-dc-returns',
        template: _raw_loader_partner_dc_returns_page_html__WEBPACK_IMPORTED_MODULE_0__.default,
        styles: [_partner_dc_returns_page_scss__WEBPACK_IMPORTED_MODULE_1__.default]
    })
], PartnerDcReturnsPage);



/***/ }),

/***/ 32090:
/*!*************************************************************************************************!*\
  !*** ./src/app/stockMangementSubfolders/alerts/partner-dc-returns/partner-dc-returns.page.scss ***!
  \*************************************************************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (__WEBPACK_DEFAULT_EXPORT__)
/* harmony export */ });
/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = ("\n/*# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbXSwibmFtZXMiOltdLCJtYXBwaW5ncyI6IiIsImZpbGUiOiJwYXJ0bmVyLWRjLXJldHVybnMucGFnZS5zY3NzIn0= */");

/***/ }),

/***/ 93302:
/*!***************************************************************************************************************************************!*\
  !*** ./node_modules/raw-loader/dist/cjs.js!./src/app/stockMangementSubfolders/alerts/partner-dc-returns/partner-dc-returns.page.html ***!
  \***************************************************************************************************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (__WEBPACK_DEFAULT_EXPORT__)
/* harmony export */ });
/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = ("<ion-header >\n  <ion-toolbar style=\"--background: cornflowerblue;color:white\">\n    <ion-title><p style=\"float:left\">fromPartnerDcReturns</p>\n      <p style=\"float: right;\" (click)=\"btnOk()\">Ok</p>\n    </ion-title>\n  </ion-toolbar>\n</ion-header>\n\n<ion-content>\n <h4 style=\"text-align: center;\">Provide sap id and retry</h4>\n</ion-content>\n");

/***/ })

}]);
//# sourceMappingURL=src_app_stockMangementSubfolders_alerts_partner-dc-returns_partner-dc-returns_module_ts.js.map