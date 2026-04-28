(self["webpackChunkhht"] = self["webpackChunkhht"] || []).push([["src_app_outbound_outbounddetails_outbounddetails_module_ts"],{

/***/ 95639:
/*!****************************************************************************!*\
  !*** ./src/app/outbound/outbounddetails/outbounddetails-routing.module.ts ***!
  \****************************************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "OutbounddetailsPageRoutingModule": () => (/* binding */ OutbounddetailsPageRoutingModule)
/* harmony export */ });
/* harmony import */ var tslib__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! tslib */ 64762);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @angular/core */ 37716);
/* harmony import */ var _angular_router__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @angular/router */ 39895);
/* harmony import */ var _outbounddetails_page__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./outbounddetails.page */ 6026);




const routes = [
    {
        path: '',
        component: _outbounddetails_page__WEBPACK_IMPORTED_MODULE_0__.OutbounddetailsPage
    }
];
let OutbounddetailsPageRoutingModule = class OutbounddetailsPageRoutingModule {
};
OutbounddetailsPageRoutingModule = (0,tslib__WEBPACK_IMPORTED_MODULE_1__.__decorate)([
    (0,_angular_core__WEBPACK_IMPORTED_MODULE_2__.NgModule)({
        imports: [_angular_router__WEBPACK_IMPORTED_MODULE_3__.RouterModule.forChild(routes)],
        exports: [_angular_router__WEBPACK_IMPORTED_MODULE_3__.RouterModule],
    })
], OutbounddetailsPageRoutingModule);



/***/ }),

/***/ 3336:
/*!********************************************************************!*\
  !*** ./src/app/outbound/outbounddetails/outbounddetails.module.ts ***!
  \********************************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "OutbounddetailsPageModule": () => (/* binding */ OutbounddetailsPageModule)
/* harmony export */ });
/* harmony import */ var tslib__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! tslib */ 64762);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @angular/core */ 37716);
/* harmony import */ var _angular_common__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! @angular/common */ 38583);
/* harmony import */ var _angular_forms__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! @angular/forms */ 3679);
/* harmony import */ var _ionic_angular__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! @ionic/angular */ 80476);
/* harmony import */ var _outbounddetails_routing_module__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./outbounddetails-routing.module */ 95639);
/* harmony import */ var _outbounddetails_page__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./outbounddetails.page */ 6026);
/* harmony import */ var hide_keyboard__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! hide-keyboard */ 59745);








let OutbounddetailsPageModule = class OutbounddetailsPageModule {
};
OutbounddetailsPageModule = (0,tslib__WEBPACK_IMPORTED_MODULE_2__.__decorate)([
    (0,_angular_core__WEBPACK_IMPORTED_MODULE_3__.NgModule)({
        imports: [
            _angular_common__WEBPACK_IMPORTED_MODULE_4__.CommonModule,
            _angular_forms__WEBPACK_IMPORTED_MODULE_5__.FormsModule,
            _ionic_angular__WEBPACK_IMPORTED_MODULE_6__.IonicModule,
            _outbounddetails_routing_module__WEBPACK_IMPORTED_MODULE_0__.OutbounddetailsPageRoutingModule,
            _angular_forms__WEBPACK_IMPORTED_MODULE_5__.ReactiveFormsModule,
            hide_keyboard__WEBPACK_IMPORTED_MODULE_7__.HideKeyboardModule
        ],
        declarations: [_outbounddetails_page__WEBPACK_IMPORTED_MODULE_1__.OutbounddetailsPage]
    })
], OutbounddetailsPageModule);



/***/ })

}]);
//# sourceMappingURL=src_app_outbound_outbounddetails_outbounddetails_module_ts.js.map