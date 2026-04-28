(self["webpackChunkhht"] = self["webpackChunkhht"] || []).push([["src_app_masters_editproduct_editproduct_module_ts"],{

/***/ 49882:
/*!*******************************************************************!*\
  !*** ./src/app/masters/editproduct/editproduct-routing.module.ts ***!
  \*******************************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "EditproductPageRoutingModule": () => (/* binding */ EditproductPageRoutingModule)
/* harmony export */ });
/* harmony import */ var tslib__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! tslib */ 64762);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @angular/core */ 37716);
/* harmony import */ var _angular_router__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @angular/router */ 39895);
/* harmony import */ var _editproduct_page__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./editproduct.page */ 70874);




const routes = [
    {
        path: '',
        component: _editproduct_page__WEBPACK_IMPORTED_MODULE_0__.EditproductPage
    }
];
let EditproductPageRoutingModule = class EditproductPageRoutingModule {
};
EditproductPageRoutingModule = (0,tslib__WEBPACK_IMPORTED_MODULE_1__.__decorate)([
    (0,_angular_core__WEBPACK_IMPORTED_MODULE_2__.NgModule)({
        imports: [_angular_router__WEBPACK_IMPORTED_MODULE_3__.RouterModule.forChild(routes)],
        exports: [_angular_router__WEBPACK_IMPORTED_MODULE_3__.RouterModule],
    })
], EditproductPageRoutingModule);



/***/ }),

/***/ 55534:
/*!***********************************************************!*\
  !*** ./src/app/masters/editproduct/editproduct.module.ts ***!
  \***********************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "EditproductPageModule": () => (/* binding */ EditproductPageModule)
/* harmony export */ });
/* harmony import */ var tslib__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! tslib */ 64762);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @angular/core */ 37716);
/* harmony import */ var _angular_common__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! @angular/common */ 38583);
/* harmony import */ var _angular_forms__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! @angular/forms */ 3679);
/* harmony import */ var _ionic_angular__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! @ionic/angular */ 80476);
/* harmony import */ var _editproduct_routing_module__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./editproduct-routing.module */ 49882);
/* harmony import */ var _editproduct_page__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./editproduct.page */ 70874);







let EditproductPageModule = class EditproductPageModule {
};
EditproductPageModule = (0,tslib__WEBPACK_IMPORTED_MODULE_2__.__decorate)([
    (0,_angular_core__WEBPACK_IMPORTED_MODULE_3__.NgModule)({
        imports: [
            _angular_common__WEBPACK_IMPORTED_MODULE_4__.CommonModule,
            _angular_forms__WEBPACK_IMPORTED_MODULE_5__.FormsModule,
            _ionic_angular__WEBPACK_IMPORTED_MODULE_6__.IonicModule,
            _editproduct_routing_module__WEBPACK_IMPORTED_MODULE_0__.EditproductPageRoutingModule,
            _angular_forms__WEBPACK_IMPORTED_MODULE_5__.ReactiveFormsModule
        ],
        declarations: [_editproduct_page__WEBPACK_IMPORTED_MODULE_1__.EditproductPage]
    })
], EditproductPageModule);



/***/ })

}]);
//# sourceMappingURL=src_app_masters_editproduct_editproduct_module_ts.js.map