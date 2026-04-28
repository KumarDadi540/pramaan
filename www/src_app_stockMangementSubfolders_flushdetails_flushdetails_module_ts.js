(self["webpackChunkhht"] = self["webpackChunkhht"] || []).push([["src_app_stockMangementSubfolders_flushdetails_flushdetails_module_ts"],{

/***/ 66891:
/*!**************************************************************************************!*\
  !*** ./src/app/stockMangementSubfolders/flushdetails/flushdetails-routing.module.ts ***!
  \**************************************************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "FlushdetailsPageRoutingModule": () => (/* binding */ FlushdetailsPageRoutingModule)
/* harmony export */ });
/* harmony import */ var tslib__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! tslib */ 64762);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @angular/core */ 37716);
/* harmony import */ var _angular_router__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @angular/router */ 39895);
/* harmony import */ var _flushdetails_page__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./flushdetails.page */ 71286);




const routes = [
    {
        path: '',
        component: _flushdetails_page__WEBPACK_IMPORTED_MODULE_0__.FlushdetailsPage
    }
];
let FlushdetailsPageRoutingModule = class FlushdetailsPageRoutingModule {
};
FlushdetailsPageRoutingModule = (0,tslib__WEBPACK_IMPORTED_MODULE_1__.__decorate)([
    (0,_angular_core__WEBPACK_IMPORTED_MODULE_2__.NgModule)({
        imports: [_angular_router__WEBPACK_IMPORTED_MODULE_3__.RouterModule.forChild(routes)],
        exports: [_angular_router__WEBPACK_IMPORTED_MODULE_3__.RouterModule],
    })
], FlushdetailsPageRoutingModule);



/***/ }),

/***/ 45183:
/*!******************************************************************************!*\
  !*** ./src/app/stockMangementSubfolders/flushdetails/flushdetails.module.ts ***!
  \******************************************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "FlushdetailsPageModule": () => (/* binding */ FlushdetailsPageModule)
/* harmony export */ });
/* harmony import */ var tslib__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! tslib */ 64762);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @angular/core */ 37716);
/* harmony import */ var _angular_common__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! @angular/common */ 38583);
/* harmony import */ var _angular_forms__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! @angular/forms */ 3679);
/* harmony import */ var _ionic_angular__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! @ionic/angular */ 80476);
/* harmony import */ var _flushdetails_routing_module__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./flushdetails-routing.module */ 66891);
/* harmony import */ var _flushdetails_page__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./flushdetails.page */ 71286);







let FlushdetailsPageModule = class FlushdetailsPageModule {
};
FlushdetailsPageModule = (0,tslib__WEBPACK_IMPORTED_MODULE_2__.__decorate)([
    (0,_angular_core__WEBPACK_IMPORTED_MODULE_3__.NgModule)({
        imports: [
            _angular_common__WEBPACK_IMPORTED_MODULE_4__.CommonModule,
            _angular_forms__WEBPACK_IMPORTED_MODULE_5__.FormsModule,
            _ionic_angular__WEBPACK_IMPORTED_MODULE_6__.IonicModule,
            _flushdetails_routing_module__WEBPACK_IMPORTED_MODULE_0__.FlushdetailsPageRoutingModule,
            _angular_forms__WEBPACK_IMPORTED_MODULE_5__.ReactiveFormsModule
        ],
        declarations: [_flushdetails_page__WEBPACK_IMPORTED_MODULE_1__.FlushdetailsPage]
    })
], FlushdetailsPageModule);



/***/ })

}]);
//# sourceMappingURL=src_app_stockMangementSubfolders_flushdetails_flushdetails_module_ts.js.map