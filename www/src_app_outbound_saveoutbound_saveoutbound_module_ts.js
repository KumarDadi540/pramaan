(self["webpackChunkhht"] = self["webpackChunkhht"] || []).push([["src_app_outbound_saveoutbound_saveoutbound_module_ts"],{

/***/ 61638:
/*!**********************************************************************!*\
  !*** ./src/app/outbound/saveoutbound/saveoutbound-routing.module.ts ***!
  \**********************************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "SaveoutboundPageRoutingModule": () => (/* binding */ SaveoutboundPageRoutingModule)
/* harmony export */ });
/* harmony import */ var tslib__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! tslib */ 64762);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @angular/core */ 37716);
/* harmony import */ var _angular_router__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @angular/router */ 39895);
/* harmony import */ var _saveoutbound_page__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./saveoutbound.page */ 15589);




const routes = [
    {
        path: '',
        component: _saveoutbound_page__WEBPACK_IMPORTED_MODULE_0__.SaveoutboundPage
    }
];
let SaveoutboundPageRoutingModule = class SaveoutboundPageRoutingModule {
};
SaveoutboundPageRoutingModule = (0,tslib__WEBPACK_IMPORTED_MODULE_1__.__decorate)([
    (0,_angular_core__WEBPACK_IMPORTED_MODULE_2__.NgModule)({
        imports: [_angular_router__WEBPACK_IMPORTED_MODULE_3__.RouterModule.forChild(routes)],
        exports: [_angular_router__WEBPACK_IMPORTED_MODULE_3__.RouterModule],
    })
], SaveoutboundPageRoutingModule);



/***/ }),

/***/ 79060:
/*!**************************************************************!*\
  !*** ./src/app/outbound/saveoutbound/saveoutbound.module.ts ***!
  \**************************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "SaveoutboundPageModule": () => (/* binding */ SaveoutboundPageModule)
/* harmony export */ });
/* harmony import */ var tslib__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! tslib */ 64762);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @angular/core */ 37716);
/* harmony import */ var _angular_common__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! @angular/common */ 38583);
/* harmony import */ var _angular_forms__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! @angular/forms */ 3679);
/* harmony import */ var _ionic_angular__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! @ionic/angular */ 80476);
/* harmony import */ var _saveoutbound_routing_module__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./saveoutbound-routing.module */ 61638);
/* harmony import */ var _saveoutbound_page__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./saveoutbound.page */ 15589);







let SaveoutboundPageModule = class SaveoutboundPageModule {
};
SaveoutboundPageModule = (0,tslib__WEBPACK_IMPORTED_MODULE_2__.__decorate)([
    (0,_angular_core__WEBPACK_IMPORTED_MODULE_3__.NgModule)({
        imports: [
            _angular_common__WEBPACK_IMPORTED_MODULE_4__.CommonModule,
            _angular_forms__WEBPACK_IMPORTED_MODULE_5__.FormsModule,
            _ionic_angular__WEBPACK_IMPORTED_MODULE_6__.IonicModule,
            _saveoutbound_routing_module__WEBPACK_IMPORTED_MODULE_0__.SaveoutboundPageRoutingModule
        ],
        declarations: [_saveoutbound_page__WEBPACK_IMPORTED_MODULE_1__.SaveoutboundPage]
    })
], SaveoutboundPageModule);



/***/ })

}]);
//# sourceMappingURL=src_app_outbound_saveoutbound_saveoutbound_module_ts.js.map