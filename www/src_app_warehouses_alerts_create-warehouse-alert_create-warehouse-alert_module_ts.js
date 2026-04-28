(self["webpackChunkhht"] = self["webpackChunkhht"] || []).push([["src_app_warehouses_alerts_create-warehouse-alert_create-warehouse-alert_module_ts"],{

/***/ 37997:
/*!***************************************************************************************************!*\
  !*** ./src/app/warehouses/alerts/create-warehouse-alert/create-warehouse-alert-routing.module.ts ***!
  \***************************************************************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "CreateWarehouseAlertPageRoutingModule": () => (/* binding */ CreateWarehouseAlertPageRoutingModule)
/* harmony export */ });
/* harmony import */ var tslib__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! tslib */ 64762);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @angular/core */ 37716);
/* harmony import */ var _angular_router__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @angular/router */ 39895);
/* harmony import */ var _create_warehouse_alert_page__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./create-warehouse-alert.page */ 9553);




const routes = [
    {
        path: '',
        component: _create_warehouse_alert_page__WEBPACK_IMPORTED_MODULE_0__.CreateWarehouseAlertPage
    }
];
let CreateWarehouseAlertPageRoutingModule = class CreateWarehouseAlertPageRoutingModule {
};
CreateWarehouseAlertPageRoutingModule = (0,tslib__WEBPACK_IMPORTED_MODULE_1__.__decorate)([
    (0,_angular_core__WEBPACK_IMPORTED_MODULE_2__.NgModule)({
        imports: [_angular_router__WEBPACK_IMPORTED_MODULE_3__.RouterModule.forChild(routes)],
        exports: [_angular_router__WEBPACK_IMPORTED_MODULE_3__.RouterModule],
    })
], CreateWarehouseAlertPageRoutingModule);



/***/ }),

/***/ 96666:
/*!*******************************************************************************************!*\
  !*** ./src/app/warehouses/alerts/create-warehouse-alert/create-warehouse-alert.module.ts ***!
  \*******************************************************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "CreateWarehouseAlertPageModule": () => (/* binding */ CreateWarehouseAlertPageModule)
/* harmony export */ });
/* harmony import */ var tslib__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! tslib */ 64762);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @angular/core */ 37716);
/* harmony import */ var _angular_common__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! @angular/common */ 38583);
/* harmony import */ var _angular_forms__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! @angular/forms */ 3679);
/* harmony import */ var _ionic_angular__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! @ionic/angular */ 80476);
/* harmony import */ var _create_warehouse_alert_routing_module__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./create-warehouse-alert-routing.module */ 37997);
/* harmony import */ var _create_warehouse_alert_page__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./create-warehouse-alert.page */ 9553);







let CreateWarehouseAlertPageModule = class CreateWarehouseAlertPageModule {
};
CreateWarehouseAlertPageModule = (0,tslib__WEBPACK_IMPORTED_MODULE_2__.__decorate)([
    (0,_angular_core__WEBPACK_IMPORTED_MODULE_3__.NgModule)({
        imports: [
            _angular_common__WEBPACK_IMPORTED_MODULE_4__.CommonModule,
            _angular_forms__WEBPACK_IMPORTED_MODULE_5__.FormsModule,
            _ionic_angular__WEBPACK_IMPORTED_MODULE_6__.IonicModule,
            _create_warehouse_alert_routing_module__WEBPACK_IMPORTED_MODULE_0__.CreateWarehouseAlertPageRoutingModule
        ],
        declarations: [_create_warehouse_alert_page__WEBPACK_IMPORTED_MODULE_1__.CreateWarehouseAlertPage]
    })
], CreateWarehouseAlertPageModule);



/***/ })

}]);
//# sourceMappingURL=src_app_warehouses_alerts_create-warehouse-alert_create-warehouse-alert_module_ts.js.map