(self["webpackChunkhht"] = self["webpackChunkhht"] || []).push([["src_app_stock-management_stock-management_module_ts"],{

/***/ 16915:
/*!*********************************************************************!*\
  !*** ./src/app/stock-management/stock-management-routing.module.ts ***!
  \*********************************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "StockManagementPageRoutingModule": () => (/* binding */ StockManagementPageRoutingModule)
/* harmony export */ });
/* harmony import */ var tslib__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! tslib */ 64762);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @angular/core */ 37716);
/* harmony import */ var _angular_router__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @angular/router */ 39895);
/* harmony import */ var _stock_management_page__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./stock-management.page */ 23659);




const routes = [
    {
        path: '',
        component: _stock_management_page__WEBPACK_IMPORTED_MODULE_0__.StockManagementPage
    }
];
let StockManagementPageRoutingModule = class StockManagementPageRoutingModule {
};
StockManagementPageRoutingModule = (0,tslib__WEBPACK_IMPORTED_MODULE_1__.__decorate)([
    (0,_angular_core__WEBPACK_IMPORTED_MODULE_2__.NgModule)({
        imports: [_angular_router__WEBPACK_IMPORTED_MODULE_3__.RouterModule.forChild(routes)],
        exports: [_angular_router__WEBPACK_IMPORTED_MODULE_3__.RouterModule],
    })
], StockManagementPageRoutingModule);



/***/ }),

/***/ 20814:
/*!*************************************************************!*\
  !*** ./src/app/stock-management/stock-management.module.ts ***!
  \*************************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "StockManagementPageModule": () => (/* binding */ StockManagementPageModule)
/* harmony export */ });
/* harmony import */ var tslib__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! tslib */ 64762);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @angular/core */ 37716);
/* harmony import */ var _angular_common__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! @angular/common */ 38583);
/* harmony import */ var _angular_forms__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! @angular/forms */ 3679);
/* harmony import */ var _ionic_angular__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! @ionic/angular */ 80476);
/* harmony import */ var _stock_management_routing_module__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./stock-management-routing.module */ 16915);
/* harmony import */ var _stock_management_page__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./stock-management.page */ 23659);







let StockManagementPageModule = class StockManagementPageModule {
};
StockManagementPageModule = (0,tslib__WEBPACK_IMPORTED_MODULE_2__.__decorate)([
    (0,_angular_core__WEBPACK_IMPORTED_MODULE_3__.NgModule)({
        imports: [
            _angular_common__WEBPACK_IMPORTED_MODULE_4__.CommonModule,
            _angular_forms__WEBPACK_IMPORTED_MODULE_5__.FormsModule,
            _ionic_angular__WEBPACK_IMPORTED_MODULE_6__.IonicModule,
            _stock_management_routing_module__WEBPACK_IMPORTED_MODULE_0__.StockManagementPageRoutingModule
        ],
        declarations: [_stock_management_page__WEBPACK_IMPORTED_MODULE_1__.StockManagementPage]
    })
], StockManagementPageModule);



/***/ }),

/***/ 23659:
/*!***********************************************************!*\
  !*** ./src/app/stock-management/stock-management.page.ts ***!
  \***********************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "StockManagementPage": () => (/* binding */ StockManagementPage)
/* harmony export */ });
/* harmony import */ var tslib__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! tslib */ 64762);
/* harmony import */ var _raw_loader_stock_management_page_html__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! !raw-loader!./stock-management.page.html */ 47917);
/* harmony import */ var _stock_management_page_scss__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./stock-management.page.scss */ 33271);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! @angular/core */ 37716);
/* harmony import */ var _angular_router__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @angular/router */ 39895);





let StockManagementPage = class StockManagementPage {
    constructor(router) {
        this.router = router;
    }
    ngOnInit() {
    }
    btnExit() {
        this.router.navigate(['/dashboard']);
    }
    btnExcessShort() {
        this.router.navigate(['/excess-or-short']);
    }
    btnReplacemmments() {
        this.router.navigate(['/replacements']);
    }
    excessSetoff() {
        this.router.navigate(['/excess-set-off']);
    }
    lessSetoff() {
        this.router.navigate(['/less-set-off']);
    }
    dcOrIdcReturns() {
        this.router.navigate(['/dc-or-idcreturns']);
    }
    DtoMain() {
        this.router.navigate(['/movementfrom-dt-m']);
    }
    MaintoD() {
        this.router.navigate(['/movementfrom-mt-d']);
    }
    ionViewWillEnter() {
        // removing local data
        localStorage.removeItem("movementDtoMain");
        localStorage.removeItem("movementMaintoD");
        localStorage.removeItem("flushstock");
        localStorage.removeItem("replacedetails");
    }
    whreturns() {
        this.router.navigate(['/whreturns']);
    }
    flushstock() {
        this.router.navigate(['/flushstock']);
    }
    stocketod() {
        this.router.navigate(['/stocketod']);
    }
};
StockManagementPage.ctorParameters = () => [
    { type: _angular_router__WEBPACK_IMPORTED_MODULE_2__.Router }
];
StockManagementPage = (0,tslib__WEBPACK_IMPORTED_MODULE_3__.__decorate)([
    (0,_angular_core__WEBPACK_IMPORTED_MODULE_4__.Component)({
        selector: 'app-stock-management',
        template: _raw_loader_stock_management_page_html__WEBPACK_IMPORTED_MODULE_0__.default,
        styles: [_stock_management_page_scss__WEBPACK_IMPORTED_MODULE_1__.default]
    })
], StockManagementPage);



/***/ }),

/***/ 33271:
/*!*************************************************************!*\
  !*** ./src/app/stock-management/stock-management.page.scss ***!
  \*************************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (__WEBPACK_DEFAULT_EXPORT__)
/* harmony export */ });
/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = (".buttons {\n  --background: green;\n}\n\n.rowcss {\n  margin-right: 20px;\n}\n\n.colslogo {\n  padding: 17px 0px 0px 31px;\n}\n\n.ionbtn1 {\n  float: right;\n}\n\n.footerbg {\n  background: cornsilk;\n}\n/*# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbInN0b2NrLW1hbmFnZW1lbnQucGFnZS5zY3NzIl0sIm5hbWVzIjpbXSwibWFwcGluZ3MiOiJBQUdBO0VBQ0ksbUJBQUE7QUFGSjs7QUFJQTtFQUNJLGtCQUFBO0FBREo7O0FBR0E7RUFDSSwwQkFBQTtBQUFKOztBQUVBO0VBQ0ksWUFBQTtBQUNKOztBQUNBO0VBQ0ksb0JBQUE7QUFFSiIsImZpbGUiOiJzdG9jay1tYW5hZ2VtZW50LnBhZ2Uuc2NzcyIsInNvdXJjZXNDb250ZW50IjpbIi5jb250ZW50Ymd7XG4gICAgLy8gLS1iYWNrZ3JvdW5kOiAjOTBlZTkwNzg7XG59XG4uYnV0dG9uc3tcbiAgICAtLWJhY2tncm91bmQ6IGdyZWVuO1xufVxuLnJvd2Nzc3tcbiAgICBtYXJnaW4tcmlnaHQ6IDIwcHg7XG59XG4uY29sc2xvZ297XG4gICAgcGFkZGluZzogMTdweCAwcHggMHB4IDMxcHg7XG59XG4uaW9uYnRuMXtcbiAgICBmbG9hdDogcmlnaHQ7XG59XG4uZm9vdGVyYmd7XG4gICAgYmFja2dyb3VuZDogY29ybnNpbGs7XG59Il19 */");

/***/ }),

/***/ 47917:
/*!***************************************************************************************************!*\
  !*** ./node_modules/raw-loader/dist/cjs.js!./src/app/stock-management/stock-management.page.html ***!
  \***************************************************************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (__WEBPACK_DEFAULT_EXPORT__)
/* harmony export */ });
/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = ("<ion-header>\n  <ion-toolbar class=\"toolbarbg\">\n    <ion-title>Stock Management</ion-title>\n  </ion-toolbar>\n\n</ion-header>\n<ion-content class=\"contentbg\">\n  <ion-row class=\"rowcss\">\n    <ion-col size=\"3\" class=\"colslogo\">1</ion-col>\n    <ion-col size=\"9\"><ion-button expand=\"block\" class=\"buttons\" (click)=\"btnExcessShort()\">Excess/Short</ion-button></ion-col>\n  </ion-row>\n  <ion-row class=\"rowcss\" (click)=\"whreturns()\">\n    <ion-col size=\"3\" class=\"colslogo\">2</ion-col>\n    <ion-col size=\"9\"><ion-button expand=\"block\" class=\"buttons\">WH Returns</ion-button></ion-col>\n  </ion-row>\n  <ion-row class=\"rowcss\">\n    <ion-col size=\"3\" class=\"colslogo\">3</ion-col>\n    <ion-col size=\"9\"><ion-button expand=\"block\" class=\"buttons\" (click)=\"dcOrIdcReturns()\">DC / IDC Returns</ion-button></ion-col>\n  </ion-row>\n  <ion-row class=\"rowcss\">\n    <ion-col size=\"3\" class=\"colslogo\">4</ion-col>\n    <ion-col size=\"9\"><ion-button expand=\"block\" class=\"buttons\" (click)=\"excessSetoff()\">Excess SET-OFF</ion-button></ion-col>\n  </ion-row>\n  <!-- <ion-row class=\"rowcss\">\n    <ion-col size=\"3\" class=\"colslogo\">5</ion-col>\n    <ion-col size=\"9\"><ion-button expand=\"block\" class=\"buttons\" (click)=\"lessSetoff()\">Short SET-OFF</ion-button></ion-col>\n  </ion-row> -->\n  <ion-row class=\"rowcss\">\n    <ion-col size=\"3\" class=\"colslogo\">5</ion-col>\n    <ion-col size=\"9\"><ion-button expand=\"block\" class=\"buttons\" (click)=\"stocketod()\">Stock E to D</ion-button></ion-col>\n  </ion-row>\n  <ion-row class=\"rowcss\" (click)=\"DtoMain()\">\n    <ion-col size=\"3\" class=\"colslogo\">6</ion-col>\n    <ion-col size=\"9\"><ion-button expand=\"block\" class=\"buttons\">Stock D to Main</ion-button></ion-col>\n  </ion-row>\n  <ion-row class=\"rowcss\" (click)=\"MaintoD()\">\n    <ion-col size=\"3\" class=\"colslogo\">7</ion-col>\n    <ion-col size=\"9\"><ion-button expand=\"block\" class=\"buttons\">Stock Main to D</ion-button></ion-col>\n  </ion-row>\n  <!-- <ion-row class=\"rowcss\">\n    <ion-col size=\"3\" class=\"colslogo\">9</ion-col>\n    <ion-col size=\"9\"><ion-button expand=\"block\" class=\"buttons\">Stock Location Update</ion-button></ion-col>\n  </ion-row> -->\n  <ion-row class=\"rowcss\" (click)=\"flushstock()\">\n    <ion-col size=\"3\" class=\"colslogo\">8</ion-col>\n    <ion-col size=\"9\"><ion-button expand=\"block\" class=\"buttons\">Flush Stock</ion-button></ion-col>\n  </ion-row>\n  <ion-row class=\"rowcss\">\n    <ion-col size=\"3\" class=\"colslogo\">9</ion-col>\n    <ion-col size=\"9\"><ion-button expand=\"block\" class=\"buttons\" (click)=\"btnReplacemmments()\">Replacements</ion-button></ion-col>\n  </ion-row>\n</ion-content>\n<ion-footer>\n     <ion-button  (click)=\"btnExit()\"  class=\"ionbtn1 ionredbutton\">\n      <ion-icon name=\"close-outline\"></ion-icon>\n\n     </ion-button>\n   \n</ion-footer>");

/***/ })

}]);
//# sourceMappingURL=src_app_stock-management_stock-management_module_ts.js.map