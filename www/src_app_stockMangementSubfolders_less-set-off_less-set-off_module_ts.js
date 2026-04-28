(self["webpackChunkhht"] = self["webpackChunkhht"] || []).push([["src_app_stockMangementSubfolders_less-set-off_less-set-off_module_ts"],{

/***/ 94077:
/*!**************************************************************************************!*\
  !*** ./src/app/stockMangementSubfolders/less-set-off/less-set-off-routing.module.ts ***!
  \**************************************************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "LessSetOffPageRoutingModule": () => (/* binding */ LessSetOffPageRoutingModule)
/* harmony export */ });
/* harmony import */ var tslib__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! tslib */ 64762);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @angular/core */ 37716);
/* harmony import */ var _angular_router__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @angular/router */ 39895);
/* harmony import */ var _less_set_off_page__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./less-set-off.page */ 60650);




const routes = [
    {
        path: '',
        component: _less_set_off_page__WEBPACK_IMPORTED_MODULE_0__.LessSetOffPage
    }
];
let LessSetOffPageRoutingModule = class LessSetOffPageRoutingModule {
};
LessSetOffPageRoutingModule = (0,tslib__WEBPACK_IMPORTED_MODULE_1__.__decorate)([
    (0,_angular_core__WEBPACK_IMPORTED_MODULE_2__.NgModule)({
        imports: [_angular_router__WEBPACK_IMPORTED_MODULE_3__.RouterModule.forChild(routes)],
        exports: [_angular_router__WEBPACK_IMPORTED_MODULE_3__.RouterModule],
    })
], LessSetOffPageRoutingModule);



/***/ }),

/***/ 38097:
/*!******************************************************************************!*\
  !*** ./src/app/stockMangementSubfolders/less-set-off/less-set-off.module.ts ***!
  \******************************************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "LessSetOffPageModule": () => (/* binding */ LessSetOffPageModule)
/* harmony export */ });
/* harmony import */ var tslib__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! tslib */ 64762);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @angular/core */ 37716);
/* harmony import */ var _angular_common__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! @angular/common */ 38583);
/* harmony import */ var _angular_forms__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! @angular/forms */ 3679);
/* harmony import */ var _ionic_angular__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! @ionic/angular */ 80476);
/* harmony import */ var _less_set_off_routing_module__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./less-set-off-routing.module */ 94077);
/* harmony import */ var _less_set_off_page__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./less-set-off.page */ 60650);







let LessSetOffPageModule = class LessSetOffPageModule {
};
LessSetOffPageModule = (0,tslib__WEBPACK_IMPORTED_MODULE_2__.__decorate)([
    (0,_angular_core__WEBPACK_IMPORTED_MODULE_3__.NgModule)({
        imports: [
            _angular_common__WEBPACK_IMPORTED_MODULE_4__.CommonModule,
            _angular_forms__WEBPACK_IMPORTED_MODULE_5__.FormsModule,
            _ionic_angular__WEBPACK_IMPORTED_MODULE_6__.IonicModule,
            _less_set_off_routing_module__WEBPACK_IMPORTED_MODULE_0__.LessSetOffPageRoutingModule
        ],
        declarations: [_less_set_off_page__WEBPACK_IMPORTED_MODULE_1__.LessSetOffPage]
    })
], LessSetOffPageModule);



/***/ }),

/***/ 60650:
/*!****************************************************************************!*\
  !*** ./src/app/stockMangementSubfolders/less-set-off/less-set-off.page.ts ***!
  \****************************************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "LessSetOffPage": () => (/* binding */ LessSetOffPage)
/* harmony export */ });
/* harmony import */ var tslib__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! tslib */ 64762);
/* harmony import */ var _raw_loader_less_set_off_page_html__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! !raw-loader!./less-set-off.page.html */ 6620);
/* harmony import */ var _less_set_off_page_scss__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./less-set-off.page.scss */ 27119);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! @angular/core */ 37716);
/* harmony import */ var _angular_router__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @angular/router */ 39895);





let LessSetOffPage = class LessSetOffPage {
    constructor(router) {
        this.router = router;
    }
    ngOnInit() {
    }
    btnNew() {
    }
    btnExt() {
        this.router.navigate(['/stock-management']);
    }
    btnClick() {
    }
};
LessSetOffPage.ctorParameters = () => [
    { type: _angular_router__WEBPACK_IMPORTED_MODULE_2__.Router }
];
LessSetOffPage = (0,tslib__WEBPACK_IMPORTED_MODULE_3__.__decorate)([
    (0,_angular_core__WEBPACK_IMPORTED_MODULE_4__.Component)({
        selector: 'app-less-set-off',
        template: _raw_loader_less_set_off_page_html__WEBPACK_IMPORTED_MODULE_0__.default,
        styles: [_less_set_off_page_scss__WEBPACK_IMPORTED_MODULE_1__.default]
    })
], LessSetOffPage);



/***/ }),

/***/ 27119:
/*!******************************************************************************!*\
  !*** ./src/app/stockMangementSubfolders/less-set-off/less-set-off.page.scss ***!
  \******************************************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (__WEBPACK_DEFAULT_EXPORT__)
/* harmony export */ });
/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = (".contentbg {\n  --background: #add8e6bd;\n}\n\n.tablebg {\n  background: #add8e6bd;\n  border: solid 1px;\n  height: 75vh !important;\n}\n/*# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbImxlc3Mtc2V0LW9mZi5wYWdlLnNjc3MiXSwibmFtZXMiOltdLCJtYXBwaW5ncyI6IkFBQUE7RUFDSSx1QkFBQTtBQUNKOztBQUNBO0VBQ0kscUJBQUE7RUFDQSxpQkFBQTtFQUNBLHVCQUFBO0FBRUoiLCJmaWxlIjoibGVzcy1zZXQtb2ZmLnBhZ2Uuc2NzcyIsInNvdXJjZXNDb250ZW50IjpbIi5jb250ZW50Ymd7XG4gICAgLS1iYWNrZ3JvdW5kOiAjYWRkOGU2YmQ7XG59XG4udGFibGViZ3tcbiAgICBiYWNrZ3JvdW5kOiAjYWRkOGU2YmQ7XG4gICAgYm9yZGVyOiBzb2xpZCAxcHg7XG4gICAgaGVpZ2h0OiA3NXZoIWltcG9ydGFudDtcbn1cbi5mb290ZXJiZ3tcbiAgICAvLyBiYWNrZ3JvdW5kOiAjZmZiNmMxNWU7XG59Il19 */");

/***/ }),

/***/ 6620:
/*!********************************************************************************************************************!*\
  !*** ./node_modules/raw-loader/dist/cjs.js!./src/app/stockMangementSubfolders/less-set-off/less-set-off.page.html ***!
  \********************************************************************************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (__WEBPACK_DEFAULT_EXPORT__)
/* harmony export */ });
/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = ("<ion-header>\n  <ion-toolbar class=\"toolbarbg\">\n    <ion-title>Less stock-set off</ion-title>\n  </ion-toolbar>\n</ion-header>\n\n<ion-content>\n  <ion-row>\n    <!-- <ion-col size=\"4\"><p style=\"text-align: center;\">SAP</p></ion-col> -->\n    <ion-col size=\"12\">\n      <ion-input  class=\"ionselectborder bgcolor\" placeholder=\"Enter SAP Id\"  type=\"text\" style=\"background: white;\">\n     </ion-input>   \n    </ion-col>\n  </ion-row>\n  <div class=\"verticalheight\" style=\"border:solid 1px\">\n    <!-- <ion-row class=\"ionrowborder\">\n      <ion-col size=\"8\" class=\"ioncolborderleft\">Type</ion-col>\n      <ion-col size=\"4\">Count</ion-col>\n    </ion-row> -->\n    <ion-row class=\"ionrowborder1 width100\" *ngFor=\"let data of this.datatablefinalData;let i=index;\"> \n      <ion-col size=\"2\" class=\"ioncolborderleft\">{{i}}</ion-col>\n      <ion-col size=\"10\">{{data.productName}}</ion-col>\n    </ion-row>\n  </div>\n  <ion-row>\n    <ion-col size=\"4\">\n      <p style=\"text-align: right;\">STN Number:</p>\n    </ion-col>\n    <ion-col size=\"8\">\n      <ion-input  class=\"ionselectborder bgcolor\"   type=\"text\" style=\"background: white;\">\n      </ion-input>   \n    </ion-col>\n  </ion-row>\n  <ion-row>\n    <ion-col size=\"4\">\n      <p style=\"text-align: right;\">Total Ids:</p>\n    </ion-col>\n    <ion-col size=\"8\">\n      <p></p>\n    </ion-col>\n  </ion-row>\n</ion-content>\n<ion-footer class=\"footerbg\">\n  <div style=\"float: left;\">\n    <!-- <ion-button (click)=\"btnNew()\">\n      <ion-icon name=\"pencil-outline\"></ion-icon>\n\n    </ion-button> -->\n    <ion-button class=\"iongreenbutton\" (click)=\"btnClick()\">\n      <ion-icon name=\"checkmark-outline\"></ion-icon>\n\n    </ion-button>\n  </div>\n  <div class=\"btn-group\" style=\"float: right;\">\n    <ion-button (click)=\"btnExt()\" class=\"ionredbutton\">\n      <ion-icon name=\"close-outline\"></ion-icon>\n\n    </ion-button>\n  </div> \n</ion-footer>\n");

/***/ })

}]);
//# sourceMappingURL=src_app_stockMangementSubfolders_less-set-off_less-set-off_module_ts.js.map