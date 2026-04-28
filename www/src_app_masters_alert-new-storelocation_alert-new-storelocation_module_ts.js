(self["webpackChunkhht"] = self["webpackChunkhht"] || []).push([["src_app_masters_alert-new-storelocation_alert-new-storelocation_module_ts"],{

/***/ 68627:
/*!*******************************************************************************************!*\
  !*** ./src/app/masters/alert-new-storelocation/alert-new-storelocation-routing.module.ts ***!
  \*******************************************************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "AlertNewStorelocationPageRoutingModule": () => (/* binding */ AlertNewStorelocationPageRoutingModule)
/* harmony export */ });
/* harmony import */ var tslib__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! tslib */ 64762);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @angular/core */ 37716);
/* harmony import */ var _angular_router__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @angular/router */ 39895);
/* harmony import */ var _alert_new_storelocation_page__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./alert-new-storelocation.page */ 21749);




const routes = [
    {
        path: '',
        component: _alert_new_storelocation_page__WEBPACK_IMPORTED_MODULE_0__.AlertNewStorelocationPage
    }
];
let AlertNewStorelocationPageRoutingModule = class AlertNewStorelocationPageRoutingModule {
};
AlertNewStorelocationPageRoutingModule = (0,tslib__WEBPACK_IMPORTED_MODULE_1__.__decorate)([
    (0,_angular_core__WEBPACK_IMPORTED_MODULE_2__.NgModule)({
        imports: [_angular_router__WEBPACK_IMPORTED_MODULE_3__.RouterModule.forChild(routes)],
        exports: [_angular_router__WEBPACK_IMPORTED_MODULE_3__.RouterModule],
    })
], AlertNewStorelocationPageRoutingModule);



/***/ }),

/***/ 6052:
/*!***********************************************************************************!*\
  !*** ./src/app/masters/alert-new-storelocation/alert-new-storelocation.module.ts ***!
  \***********************************************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "AlertNewStorelocationPageModule": () => (/* binding */ AlertNewStorelocationPageModule)
/* harmony export */ });
/* harmony import */ var tslib__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! tslib */ 64762);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @angular/core */ 37716);
/* harmony import */ var _angular_common__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! @angular/common */ 38583);
/* harmony import */ var _angular_forms__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! @angular/forms */ 3679);
/* harmony import */ var _ionic_angular__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! @ionic/angular */ 80476);
/* harmony import */ var _alert_new_storelocation_routing_module__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./alert-new-storelocation-routing.module */ 68627);
/* harmony import */ var _alert_new_storelocation_page__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./alert-new-storelocation.page */ 21749);







let AlertNewStorelocationPageModule = class AlertNewStorelocationPageModule {
};
AlertNewStorelocationPageModule = (0,tslib__WEBPACK_IMPORTED_MODULE_2__.__decorate)([
    (0,_angular_core__WEBPACK_IMPORTED_MODULE_3__.NgModule)({
        imports: [
            _angular_common__WEBPACK_IMPORTED_MODULE_4__.CommonModule,
            _angular_forms__WEBPACK_IMPORTED_MODULE_5__.FormsModule,
            _ionic_angular__WEBPACK_IMPORTED_MODULE_6__.IonicModule,
            _alert_new_storelocation_routing_module__WEBPACK_IMPORTED_MODULE_0__.AlertNewStorelocationPageRoutingModule
        ],
        declarations: [_alert_new_storelocation_page__WEBPACK_IMPORTED_MODULE_1__.AlertNewStorelocationPage]
    })
], AlertNewStorelocationPageModule);



/***/ }),

/***/ 21749:
/*!*********************************************************************************!*\
  !*** ./src/app/masters/alert-new-storelocation/alert-new-storelocation.page.ts ***!
  \*********************************************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "AlertNewStorelocationPage": () => (/* binding */ AlertNewStorelocationPage)
/* harmony export */ });
/* harmony import */ var tslib__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! tslib */ 64762);
/* harmony import */ var _raw_loader_alert_new_storelocation_page_html__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! !raw-loader!./alert-new-storelocation.page.html */ 43954);
/* harmony import */ var _alert_new_storelocation_page_scss__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./alert-new-storelocation.page.scss */ 79302);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! @angular/core */ 37716);
/* harmony import */ var _angular_router__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! @angular/router */ 39895);
/* harmony import */ var _ionic_angular__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! @ionic/angular */ 80476);
/* harmony import */ var _new_storelocation_new_storelocation_page__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ../new-storelocation/new-storelocation.page */ 52795);







let AlertNewStorelocationPage = class AlertNewStorelocationPage {
    constructor(route, modal, createModal) {
        this.route = route;
        this.modal = modal;
        this.createModal = createModal;
    }
    ngOnInit() {
    }
    btnYes() {
        return (0,tslib__WEBPACK_IMPORTED_MODULE_3__.__awaiter)(this, void 0, void 0, function* () {
            // this.route.navigate(["/create-warehouse"]);
            // this.modal.dismiss();
            const createWH = yield this.createModal.create({
                component: _new_storelocation_new_storelocation_page__WEBPACK_IMPORTED_MODULE_2__.NewStorelocationPage,
                cssClass: 'newStorelocation'
            });
            createWH.present();
            this.modal.dismiss();
        });
    }
    btnNo() {
        this.modal.dismiss();
    }
};
AlertNewStorelocationPage.ctorParameters = () => [
    { type: _angular_router__WEBPACK_IMPORTED_MODULE_4__.Router },
    { type: _ionic_angular__WEBPACK_IMPORTED_MODULE_5__.ModalController },
    { type: _ionic_angular__WEBPACK_IMPORTED_MODULE_5__.ModalController }
];
AlertNewStorelocationPage = (0,tslib__WEBPACK_IMPORTED_MODULE_3__.__decorate)([
    (0,_angular_core__WEBPACK_IMPORTED_MODULE_6__.Component)({
        selector: 'app-alert-new-storelocation',
        template: _raw_loader_alert_new_storelocation_page_html__WEBPACK_IMPORTED_MODULE_0__.default,
        styles: [_alert_new_storelocation_page_scss__WEBPACK_IMPORTED_MODULE_1__.default]
    })
], AlertNewStorelocationPage);



/***/ }),

/***/ 79302:
/*!***********************************************************************************!*\
  !*** ./src/app/masters/alert-new-storelocation/alert-new-storelocation.page.scss ***!
  \***********************************************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (__WEBPACK_DEFAULT_EXPORT__)
/* harmony export */ });
/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = ("\n/*# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbXSwibmFtZXMiOltdLCJtYXBwaW5ncyI6IiIsImZpbGUiOiJhbGVydC1uZXctc3RvcmVsb2NhdGlvbi5wYWdlLnNjc3MifQ== */");

/***/ }),

/***/ 43954:
/*!*************************************************************************************************************************!*\
  !*** ./node_modules/raw-loader/dist/cjs.js!./src/app/masters/alert-new-storelocation/alert-new-storelocation.page.html ***!
  \*************************************************************************************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (__WEBPACK_DEFAULT_EXPORT__)
/* harmony export */ });
/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = ("<ion-header >\n  <ion-toolbar class=\"toolbarbg\">\n    <ion-title >Store location</ion-title>\n  </ion-toolbar>\n</ion-header>\n\n<ion-content>\n <h3 style=\"text-align: center;\">Create store location?</h3>\n <p style=\"text-align: center;\">\n   <ion-button  fill=\"outline\" class=\"btnText iongreenbutton\" (click)=\"btnYes()\">\n    <ion-icon name=\"checkmark-outline\"></ion-icon>\n   </ion-button>\n   <ion-button  fill=\"outline\"  class=\"btnText ionredbutton\" (click)=\"btnNo()\">\n    <ion-icon name=\"close-outline\"></ion-icon>\n\n   </ion-button>\n </p>\n</ion-content>\n");

/***/ })

}]);
//# sourceMappingURL=src_app_masters_alert-new-storelocation_alert-new-storelocation_module_ts.js.map