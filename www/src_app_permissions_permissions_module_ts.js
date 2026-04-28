(self["webpackChunkhht"] = self["webpackChunkhht"] || []).push([["src_app_permissions_permissions_module_ts"],{

/***/ 88402:
/*!***********************************************************!*\
  !*** ./src/app/permissions/permissions-routing.module.ts ***!
  \***********************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "PermissionsPageRoutingModule": () => (/* binding */ PermissionsPageRoutingModule)
/* harmony export */ });
/* harmony import */ var tslib__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! tslib */ 64762);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @angular/core */ 37716);
/* harmony import */ var _angular_router__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @angular/router */ 39895);
/* harmony import */ var _permissions_page__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./permissions.page */ 83796);




const routes = [
    {
        path: '',
        component: _permissions_page__WEBPACK_IMPORTED_MODULE_0__.PermissionsPage
    }
];
let PermissionsPageRoutingModule = class PermissionsPageRoutingModule {
};
PermissionsPageRoutingModule = (0,tslib__WEBPACK_IMPORTED_MODULE_1__.__decorate)([
    (0,_angular_core__WEBPACK_IMPORTED_MODULE_2__.NgModule)({
        imports: [_angular_router__WEBPACK_IMPORTED_MODULE_3__.RouterModule.forChild(routes)],
        exports: [_angular_router__WEBPACK_IMPORTED_MODULE_3__.RouterModule],
    })
], PermissionsPageRoutingModule);



/***/ }),

/***/ 31969:
/*!***************************************************!*\
  !*** ./src/app/permissions/permissions.module.ts ***!
  \***************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "PermissionsPageModule": () => (/* binding */ PermissionsPageModule)
/* harmony export */ });
/* harmony import */ var tslib__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! tslib */ 64762);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @angular/core */ 37716);
/* harmony import */ var _angular_common__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! @angular/common */ 38583);
/* harmony import */ var _angular_forms__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! @angular/forms */ 3679);
/* harmony import */ var _ionic_angular__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! @ionic/angular */ 80476);
/* harmony import */ var _permissions_routing_module__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./permissions-routing.module */ 88402);
/* harmony import */ var _permissions_page__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./permissions.page */ 83796);







let PermissionsPageModule = class PermissionsPageModule {
};
PermissionsPageModule = (0,tslib__WEBPACK_IMPORTED_MODULE_2__.__decorate)([
    (0,_angular_core__WEBPACK_IMPORTED_MODULE_3__.NgModule)({
        imports: [
            _angular_common__WEBPACK_IMPORTED_MODULE_4__.CommonModule,
            _angular_forms__WEBPACK_IMPORTED_MODULE_5__.FormsModule,
            _ionic_angular__WEBPACK_IMPORTED_MODULE_6__.IonicModule,
            _permissions_routing_module__WEBPACK_IMPORTED_MODULE_0__.PermissionsPageRoutingModule
        ],
        declarations: [_permissions_page__WEBPACK_IMPORTED_MODULE_1__.PermissionsPage]
    })
], PermissionsPageModule);



/***/ }),

/***/ 83796:
/*!*************************************************!*\
  !*** ./src/app/permissions/permissions.page.ts ***!
  \*************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "PermissionsPage": () => (/* binding */ PermissionsPage)
/* harmony export */ });
/* harmony import */ var tslib__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! tslib */ 64762);
/* harmony import */ var _raw_loader_permissions_page_html__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! !raw-loader!./permissions.page.html */ 26480);
/* harmony import */ var _permissions_page_scss__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./permissions.page.scss */ 13862);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! @angular/core */ 37716);
/* harmony import */ var _angular_router__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @angular/router */ 39895);





let PermissionsPage = class PermissionsPage {
    constructor(route) {
        this.route = route;
    }
    ngOnInit() {
    }
    btnExit() {
        this.route.navigate(["/dashboard"]);
    }
};
PermissionsPage.ctorParameters = () => [
    { type: _angular_router__WEBPACK_IMPORTED_MODULE_2__.Router }
];
PermissionsPage = (0,tslib__WEBPACK_IMPORTED_MODULE_3__.__decorate)([
    (0,_angular_core__WEBPACK_IMPORTED_MODULE_4__.Component)({
        selector: 'app-permissions',
        template: _raw_loader_permissions_page_html__WEBPACK_IMPORTED_MODULE_0__.default,
        styles: [_permissions_page_scss__WEBPACK_IMPORTED_MODULE_1__.default]
    })
], PermissionsPage);



/***/ }),

/***/ 13862:
/*!***************************************************!*\
  !*** ./src/app/permissions/permissions.page.scss ***!
  \***************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (__WEBPACK_DEFAULT_EXPORT__)
/* harmony export */ });
/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = (".title {\n  text-align: center;\n  background: cornflowerblue;\n  color: white;\n  margin: 0px;\n  font-weight: bold;\n}\n\n.content {\n  --background: skyblue;\n}\n\n.permissionText {\n  font-weight: bold;\n  text-align: center;\n}\n\n.options {\n  font-weight: bold;\n  margin: 0px;\n}\n\n.texttranform {\n  text-transform: none;\n  color: white;\n}\n\n.btnalign {\n  margin: 0px;\n}\n/*# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbInBlcm1pc3Npb25zLnBhZ2Uuc2NzcyJdLCJuYW1lcyI6W10sIm1hcHBpbmdzIjoiQUFBQTtFQUNJLGtCQUFBO0VBQ0EsMEJBQUE7RUFDQSxZQUFBO0VBQ0EsV0FBQTtFQUNBLGlCQUFBO0FBQ0o7O0FBQ0E7RUFDSSxxQkFBQTtBQUVKOztBQUFBO0VBQ0ksaUJBQUE7RUFDQSxrQkFBQTtBQUdKOztBQURBO0VBQ0ksaUJBQUE7RUFDQSxXQUFBO0FBSUo7O0FBRkE7RUFDSSxvQkFBQTtFQUNBLFlBQUE7QUFLSjs7QUFDQTtFQUVJLFdBQUE7QUFDSiIsImZpbGUiOiJwZXJtaXNzaW9ucy5wYWdlLnNjc3MiLCJzb3VyY2VzQ29udGVudCI6WyIudGl0bGV7XHJcbiAgICB0ZXh0LWFsaWduOiBjZW50ZXI7XHJcbiAgICBiYWNrZ3JvdW5kOiBjb3JuZmxvd2VyYmx1ZTtcclxuICAgIGNvbG9yOiB3aGl0ZTtcclxuICAgIG1hcmdpbjogMHB4O1xyXG4gICAgZm9udC13ZWlnaHQ6IGJvbGQ7XHJcbn1cclxuLmNvbnRlbnR7XHJcbiAgICAtLWJhY2tncm91bmQ6IHNreWJsdWU7XHJcbn1cclxuLnBlcm1pc3Npb25UZXh0e1xyXG4gICAgZm9udC13ZWlnaHQ6IGJvbGQ7XHJcbiAgICB0ZXh0LWFsaWduOiBjZW50ZXI7XHJcbn1cclxuLm9wdGlvbnN7XHJcbiAgICBmb250LXdlaWdodDogYm9sZDtcclxuICAgIG1hcmdpbjogMHB4O1xyXG59XHJcbi50ZXh0dHJhbmZvcm17XHJcbiAgICB0ZXh0LXRyYW5zZm9ybTogbm9uZTtcclxuICAgIGNvbG9yOiB3aGl0ZTtcclxuICAgIC8vIHdpZHRoOiAzMiU7XHJcbiAgICAvLyBoZWlnaHQ6IDI4cHg7XHJcbiAgICAvLyBib3JkZXI6IHNvbGlkIDFweCBibGFjaztcclxuICAgIC8vIGZvbnQtd2VpZ2h0OiBib2xkO1xyXG59XHJcbi5idG5hbGlnbntcclxuICAgIC8vIHRleHQtYWxpZ246IGxlZnQ7XHJcbiAgICBtYXJnaW46IDBweDtcclxuICAgIC8vIGJhY2tncm91bmQ6IHNreWJsdWU7XHJcbn0iXX0= */");

/***/ }),

/***/ 26480:
/*!*****************************************************************************************!*\
  !*** ./node_modules/raw-loader/dist/cjs.js!./src/app/permissions/permissions.page.html ***!
  \*****************************************************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (__WEBPACK_DEFAULT_EXPORT__)
/* harmony export */ });
/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = ("<ion-header>\n  <ion-toolbar class=\"toolbarbg\">\n    <ion-title>Permissions</ion-title>\n  </ion-toolbar>\n  </ion-header>\n<ion-content>\n <!-- <h3 class=\"title\">operator</h3> -->\n <!-- <ion-row>\n   <ion-col></ion-col>\n   <ion-col>\n     <h2 class=\"permissionText\">Permissions</h2>\n    </ion-col>\n </ion-row> -->\n <ion-row>\n   <ion-col><p class=\"options\"><ion-checkbox></ion-checkbox>  <span>  InBound</span></p></ion-col>\n   <ion-col><p class=\"options\"><ion-checkbox></ion-checkbox>  <span>  Pallet</span></p></ion-col>\n </ion-row>\n <ion-row>\n   <ion-col><p class=\"options\"><ion-checkbox></ion-checkbox>  <span>  OutBound</span></p></ion-col>\n   <ion-col><p class=\"options\"><ion-checkbox></ion-checkbox>  <span>  Server Upload</span></p></ion-col>\n </ion-row>\n <ion-row>\n   <ion-col><p class=\"options\"><ion-checkbox></ion-checkbox>  <span>  Stock Acceptance</span></p></ion-col>\n   <ion-col><p class=\"options\"><ion-checkbox></ion-checkbox>  <span>  Products</span></p></ion-col>\n  </ion-row>\n  <ion-row>\n    <ion-col><p class=\"options\"><ion-checkbox></ion-checkbox>  <span>  Pallet Break</span></p></ion-col>\n  </ion-row>\n  <ion-row>\n    <ion-col><p class=\"options\"><ion-checkbox></ion-checkbox>  <span>  Stock Management</span></p></ion-col>\n  </ion-row>\n \n</ion-content>\n<ion-footer>\n  <div class=\"btnalign\">\n    <ion-button style=\"text-align:left\" class=\"texttranform iongreenbutton\">\n      <ion-icon name=\"checkmark-outline\"></ion-icon>\n\n    </ion-button>\n    <ion-button style=\"float:right;\" class=\"texttranform ionredbutton\" (click)=\"btnExit()\" >\n      <ion-icon name=\"close-outline\"></ion-icon>\n\n    </ion-button>\n  </div>\n</ion-footer>");

/***/ })

}]);
//# sourceMappingURL=src_app_permissions_permissions_module_ts.js.map