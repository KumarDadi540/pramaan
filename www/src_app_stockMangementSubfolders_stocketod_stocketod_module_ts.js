(self["webpackChunkhht"] = self["webpackChunkhht"] || []).push([["src_app_stockMangementSubfolders_stocketod_stocketod_module_ts"],{

/***/ 27359:
/*!******************************************************!*\
  !*** ./src/app/services/loadercontroller.service.ts ***!
  \******************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "LoadercontrollerService": () => (/* binding */ LoadercontrollerService)
/* harmony export */ });
/* harmony import */ var tslib__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! tslib */ 64762);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @angular/core */ 37716);
/* harmony import */ var _ionic_angular__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @ionic/angular */ 80476);



let LoadercontrollerService = class LoadercontrollerService {
    constructor(loadingController) {
        this.loadingController = loadingController;
    }
    present() {
        return (0,tslib__WEBPACK_IMPORTED_MODULE_0__.__awaiter)(this, void 0, void 0, function* () {
            this.isLoading = true;
            return yield this.loadingController.create({
                message: "please wait.",
                cssClass: 'SasiLoader'
            }).then(a => {
                a.present().then(() => {
                    console.log('presented');
                    if (!this.isLoading) {
                        a.dismiss().then(() => console.log('abort presenting'));
                    }
                });
            });
        });
    }
    dismiss() {
        return (0,tslib__WEBPACK_IMPORTED_MODULE_0__.__awaiter)(this, void 0, void 0, function* () {
            this.isLoading = false;
            return yield this.loadingController.dismiss().then(() => console.log('dismissed'));
        });
    }
};
LoadercontrollerService.ctorParameters = () => [
    { type: _ionic_angular__WEBPACK_IMPORTED_MODULE_1__.LoadingController }
];
LoadercontrollerService = (0,tslib__WEBPACK_IMPORTED_MODULE_0__.__decorate)([
    (0,_angular_core__WEBPACK_IMPORTED_MODULE_2__.Injectable)({
        providedIn: 'root'
    })
], LoadercontrollerService);



/***/ }),

/***/ 18634:
/*!********************************************************************************!*\
  !*** ./src/app/stockMangementSubfolders/stocketod/stocketod-routing.module.ts ***!
  \********************************************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "StocketodPageRoutingModule": () => (/* binding */ StocketodPageRoutingModule)
/* harmony export */ });
/* harmony import */ var tslib__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! tslib */ 64762);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @angular/core */ 37716);
/* harmony import */ var _angular_router__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @angular/router */ 39895);
/* harmony import */ var _stocketod_page__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./stocketod.page */ 24559);




const routes = [
    {
        path: '',
        component: _stocketod_page__WEBPACK_IMPORTED_MODULE_0__.StocketodPage
    }
];
let StocketodPageRoutingModule = class StocketodPageRoutingModule {
};
StocketodPageRoutingModule = (0,tslib__WEBPACK_IMPORTED_MODULE_1__.__decorate)([
    (0,_angular_core__WEBPACK_IMPORTED_MODULE_2__.NgModule)({
        imports: [_angular_router__WEBPACK_IMPORTED_MODULE_3__.RouterModule.forChild(routes)],
        exports: [_angular_router__WEBPACK_IMPORTED_MODULE_3__.RouterModule],
    })
], StocketodPageRoutingModule);



/***/ }),

/***/ 93926:
/*!************************************************************************!*\
  !*** ./src/app/stockMangementSubfolders/stocketod/stocketod.module.ts ***!
  \************************************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "StocketodPageModule": () => (/* binding */ StocketodPageModule)
/* harmony export */ });
/* harmony import */ var tslib__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! tslib */ 64762);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @angular/core */ 37716);
/* harmony import */ var _angular_common__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! @angular/common */ 38583);
/* harmony import */ var _angular_forms__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! @angular/forms */ 3679);
/* harmony import */ var _ionic_angular__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! @ionic/angular */ 80476);
/* harmony import */ var _stocketod_routing_module__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./stocketod-routing.module */ 18634);
/* harmony import */ var _stocketod_page__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./stocketod.page */ 24559);







let StocketodPageModule = class StocketodPageModule {
};
StocketodPageModule = (0,tslib__WEBPACK_IMPORTED_MODULE_2__.__decorate)([
    (0,_angular_core__WEBPACK_IMPORTED_MODULE_3__.NgModule)({
        imports: [
            _angular_common__WEBPACK_IMPORTED_MODULE_4__.CommonModule,
            _angular_forms__WEBPACK_IMPORTED_MODULE_5__.FormsModule,
            _ionic_angular__WEBPACK_IMPORTED_MODULE_6__.IonicModule,
            _stocketod_routing_module__WEBPACK_IMPORTED_MODULE_0__.StocketodPageRoutingModule
        ],
        declarations: [_stocketod_page__WEBPACK_IMPORTED_MODULE_1__.StocketodPage]
    })
], StocketodPageModule);



/***/ }),

/***/ 24559:
/*!**********************************************************************!*\
  !*** ./src/app/stockMangementSubfolders/stocketod/stocketod.page.ts ***!
  \**********************************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "StocketodPage": () => (/* binding */ StocketodPage)
/* harmony export */ });
/* harmony import */ var tslib__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! tslib */ 64762);
/* harmony import */ var _raw_loader_stocketod_page_html__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! !raw-loader!./stocketod.page.html */ 40318);
/* harmony import */ var _stocketod_page_scss__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./stocketod.page.scss */ 24056);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! @angular/core */ 37716);
/* harmony import */ var _angular_router__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! @angular/router */ 39895);
/* harmony import */ var src_app_services_loadercontroller_service__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! src/app/services/loadercontroller.service */ 27359);
/* harmony import */ var _services_hht_database_service__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ../../services/hht-database.service */ 95601);







let StocketodPage = class StocketodPage {
    constructor(route, loadingservice, api) {
        this.route = route;
        this.loadingservice = loadingservice;
        this.api = api;
    }
    ngOnInit() {
    }
    ionViewWillEnter() {
        this.myDate = new Date().toString();
        this.warehousedetails = JSON.parse(localStorage.getItem("warehouse"));
        this.api.getPalletetod({
            WareHouseId: this.warehousedetails.Wid
        }).subscribe((res) => {
            console.log(res, "res");
            this.tablename = res.tablename;
            if (res.status == "success") {
                this.Data1 = res.Data;
                this.Data = res.Data;
                for (let i = 0; i < this.Data.length; i++) {
                    this.api.checkoutboundetod({
                        WareHouseId: this.warehousedetails.Wid,
                        OuterId: this.Data[i].OuterId
                    }).subscribe((res1) => {
                        console.log(res1, "res1");
                        if (res1.status == "success") {
                            const items = this.Data1;
                            const filtered = items.filter(item => item.OuterId !== this.Data[i].OuterId);
                            console.log(filtered);
                            this.Data1 = filtered;
                        }
                    });
                    if ((i + 1) == this.Data.length) {
                        console.log(this.Data1, "this.data1");
                        this.Data2 = this.Data1;
                    }
                }
            }
            else {
                this.api.getinboundetod({
                    WareHouseId: this.warehousedetails.Wid
                }).subscribe((res) => {
                    console.log(res, "res");
                    if (res.status == "success") {
                        this.Data1 = res.Data;
                        this.Data = res.Data;
                        for (let i = 0; i < this.Data.length; i++) {
                            this.api.checkoutboundetod({
                                WareHouseId: this.warehousedetails.Wid,
                                OuterId: this.Data[i].OuterId
                            }).subscribe((res1) => {
                                if (res1.status == "success") {
                                    const items = this.Data1;
                                    const filtered = items.filter(item => item.OuterId !== this.Data[i].OuterId);
                                    console.log(filtered);
                                    this.Data1 = filtered;
                                }
                            });
                            if ((i + 1) == this.Data.length) {
                                console.log(this.Data1, "this.data1");
                                this.Data2 = this.Data1;
                            }
                        }
                    }
                    else {
                        alert("No Data Found.");
                    }
                });
            }
        });
    }
    btnSave() {
        this.loadingservice.present();
        if (this.Data2.length > 0) {
            for (let i = 0; i < this.Data2.length; i++) {
                if (this.tablename == "tblPalletMain") {
                    this.api.updatepalletetod({
                        OuterId: this.Data2[i].OuterId
                    }).subscribe((res1) => {
                        console.log(res1, "updated");
                    });
                }
                else {
                    this.api.updateinboundetod({
                        OuterId: this.Data2[i].OuterId
                    }).subscribe((res1) => {
                        console.log(res1, "updated");
                    });
                }
                if ((i + 1) == this.Data2.length) {
                    this.loadingservice.dismiss();
                    alert("Data Updated Successfully.");
                    this.Data = [];
                    this.Data1 = [];
                    this.Data2 = [];
                    this.ionViewWillEnter();
                }
            }
        }
        else {
            this.loadingservice.dismiss();
            alert("No Data Found.");
        }
    }
    btnExit() {
        this.route.navigate(["/stock-management"]);
    }
    selectinnerid(data) {
    }
};
StocketodPage.ctorParameters = () => [
    { type: _angular_router__WEBPACK_IMPORTED_MODULE_4__.Router },
    { type: src_app_services_loadercontroller_service__WEBPACK_IMPORTED_MODULE_2__.LoadercontrollerService },
    { type: _services_hht_database_service__WEBPACK_IMPORTED_MODULE_3__.HhtDatabaseService }
];
StocketodPage = (0,tslib__WEBPACK_IMPORTED_MODULE_5__.__decorate)([
    (0,_angular_core__WEBPACK_IMPORTED_MODULE_6__.Component)({
        selector: 'app-stocketod',
        template: _raw_loader_stocketod_page_html__WEBPACK_IMPORTED_MODULE_0__.default,
        styles: [_stocketod_page_scss__WEBPACK_IMPORTED_MODULE_1__.default]
    })
], StocketodPage);



/***/ }),

/***/ 24056:
/*!************************************************************************!*\
  !*** ./src/app/stockMangementSubfolders/stocketod/stocketod.page.scss ***!
  \************************************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (__WEBPACK_DEFAULT_EXPORT__)
/* harmony export */ });
/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = ("\n/*# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbXSwibmFtZXMiOltdLCJtYXBwaW5ncyI6IiIsImZpbGUiOiJzdG9ja2V0b2QucGFnZS5zY3NzIn0= */");

/***/ }),

/***/ 40318:
/*!**************************************************************************************************************!*\
  !*** ./node_modules/raw-loader/dist/cjs.js!./src/app/stockMangementSubfolders/stocketod/stocketod.page.html ***!
  \**************************************************************************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (__WEBPACK_DEFAULT_EXPORT__)
/* harmony export */ });
/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = ("<ion-header>\n  <ion-toolbar class=\"toolbarbg\">\n    <ion-title>Stock E to D</ion-title>\n  </ion-toolbar> \n  <ion-row> \n    <ion-col size=\"12\">\n      <ion-item class=\"borderfordate\">\n        <ion-label>Dt:</ion-label>\n        <ion-datetime displayFormat=\"DD-MM-YYYY\" readonly [(ngModel)]=\"myDate\" min=\"2005\" ></ion-datetime>\n      </ion-item>\n    </ion-col> \n  </ion-row>\n</ion-header>\n\n<ion-content> \n   <div class=\"verticalheight width100\">\n    <ion-row class=\"ionrowborder width100\">\n      <ion-col size=\"2\" class=\"ioncolborderleft\">S.L</ion-col>\n      <ion-col size=\"10\">OuterId</ion-col> \n    </ion-row>\n    <ion-row class=\"ionrowborder1 width100\" *ngFor=\"let data of this.Data2;let i=index;\" (click)=\"selectinnerid(data)\"  [ngStyle]=\"data.selected==true && {'background': '#ff7563'}\"> \n      <ion-col size=\"2\" class=\"ioncolborderleft\">{{i+1}}</ion-col>\n      <ion-col size=\"10\">{{data.OuterId}}</ion-col>\n   \n    </ion-row>\n  </div>\n  <br>\n  \n</ion-content>\n<ion-footer>\n    <div class=\"btn-group\" style=\"float: left;\">\n      \n      <ion-button class=\"iongreenbutton\"  (click)=\"btnSave()\">\n        <ion-icon name=\"checkmark-outline\"></ion-icon>\n\n      </ion-button>\n    </div>\n    <div class=\"btn-group\" style=\"float: right;\">\n      <ion-button class=\"ionbtn ionredbutton\"  (click)=\"btnExit()\">\n        <ion-icon name=\"close-outline\"></ion-icon>\n      </ion-button>\n    </div>\n</ion-footer>");

/***/ })

}]);
//# sourceMappingURL=src_app_stockMangementSubfolders_stocketod_stocketod_module_ts.js.map