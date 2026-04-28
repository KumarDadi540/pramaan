(self["webpackChunkhht"] = self["webpackChunkhht"] || []).push([["src_app_masters_edituser_edituser_module_ts"],{

/***/ 63417:
/*!*************************************************************!*\
  !*** ./src/app/masters/edituser/edituser-routing.module.ts ***!
  \*************************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "EdituserPageRoutingModule": () => (/* binding */ EdituserPageRoutingModule)
/* harmony export */ });
/* harmony import */ var tslib__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! tslib */ 64762);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @angular/core */ 37716);
/* harmony import */ var _angular_router__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @angular/router */ 39895);
/* harmony import */ var _edituser_page__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./edituser.page */ 70318);




const routes = [
    {
        path: '',
        component: _edituser_page__WEBPACK_IMPORTED_MODULE_0__.EdituserPage
    }
];
let EdituserPageRoutingModule = class EdituserPageRoutingModule {
};
EdituserPageRoutingModule = (0,tslib__WEBPACK_IMPORTED_MODULE_1__.__decorate)([
    (0,_angular_core__WEBPACK_IMPORTED_MODULE_2__.NgModule)({
        imports: [_angular_router__WEBPACK_IMPORTED_MODULE_3__.RouterModule.forChild(routes)],
        exports: [_angular_router__WEBPACK_IMPORTED_MODULE_3__.RouterModule],
    })
], EdituserPageRoutingModule);



/***/ }),

/***/ 10088:
/*!*****************************************************!*\
  !*** ./src/app/masters/edituser/edituser.module.ts ***!
  \*****************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "EdituserPageModule": () => (/* binding */ EdituserPageModule)
/* harmony export */ });
/* harmony import */ var tslib__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! tslib */ 64762);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @angular/core */ 37716);
/* harmony import */ var _angular_common__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! @angular/common */ 38583);
/* harmony import */ var _angular_forms__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! @angular/forms */ 3679);
/* harmony import */ var _ionic_angular__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! @ionic/angular */ 80476);
/* harmony import */ var _edituser_routing_module__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./edituser-routing.module */ 63417);
/* harmony import */ var _edituser_page__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./edituser.page */ 70318);







let EdituserPageModule = class EdituserPageModule {
};
EdituserPageModule = (0,tslib__WEBPACK_IMPORTED_MODULE_2__.__decorate)([
    (0,_angular_core__WEBPACK_IMPORTED_MODULE_3__.NgModule)({
        imports: [
            _angular_common__WEBPACK_IMPORTED_MODULE_4__.CommonModule,
            _angular_forms__WEBPACK_IMPORTED_MODULE_5__.FormsModule,
            _ionic_angular__WEBPACK_IMPORTED_MODULE_6__.IonicModule,
            _edituser_routing_module__WEBPACK_IMPORTED_MODULE_0__.EdituserPageRoutingModule,
            _angular_forms__WEBPACK_IMPORTED_MODULE_5__.ReactiveFormsModule
        ],
        declarations: [_edituser_page__WEBPACK_IMPORTED_MODULE_1__.EdituserPage]
    })
], EdituserPageModule);



/***/ })

}]);
//# sourceMappingURL=src_app_masters_edituser_edituser_module_ts.js.map