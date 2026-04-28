(self["webpackChunkhht"] = self["webpackChunkhht"] || []).push([["src_app_stockMangementSubfolders_flushstock_flushstock_module_ts"],{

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

/***/ 47385:
/*!**********************************************************************************!*\
  !*** ./src/app/stockMangementSubfolders/flushstock/flushstock-routing.module.ts ***!
  \**********************************************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "FlushstockPageRoutingModule": () => (/* binding */ FlushstockPageRoutingModule)
/* harmony export */ });
/* harmony import */ var tslib__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! tslib */ 64762);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @angular/core */ 37716);
/* harmony import */ var _angular_router__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @angular/router */ 39895);
/* harmony import */ var _flushstock_page__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./flushstock.page */ 33483);




const routes = [
    {
        path: '',
        component: _flushstock_page__WEBPACK_IMPORTED_MODULE_0__.FlushstockPage
    }
];
let FlushstockPageRoutingModule = class FlushstockPageRoutingModule {
};
FlushstockPageRoutingModule = (0,tslib__WEBPACK_IMPORTED_MODULE_1__.__decorate)([
    (0,_angular_core__WEBPACK_IMPORTED_MODULE_2__.NgModule)({
        imports: [_angular_router__WEBPACK_IMPORTED_MODULE_3__.RouterModule.forChild(routes)],
        exports: [_angular_router__WEBPACK_IMPORTED_MODULE_3__.RouterModule],
    })
], FlushstockPageRoutingModule);



/***/ }),

/***/ 18182:
/*!**************************************************************************!*\
  !*** ./src/app/stockMangementSubfolders/flushstock/flushstock.module.ts ***!
  \**************************************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "FlushstockPageModule": () => (/* binding */ FlushstockPageModule)
/* harmony export */ });
/* harmony import */ var tslib__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! tslib */ 64762);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @angular/core */ 37716);
/* harmony import */ var _angular_common__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! @angular/common */ 38583);
/* harmony import */ var _angular_forms__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! @angular/forms */ 3679);
/* harmony import */ var _ionic_angular__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! @ionic/angular */ 80476);
/* harmony import */ var _flushstock_routing_module__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./flushstock-routing.module */ 47385);
/* harmony import */ var _flushstock_page__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./flushstock.page */ 33483);







let FlushstockPageModule = class FlushstockPageModule {
};
FlushstockPageModule = (0,tslib__WEBPACK_IMPORTED_MODULE_2__.__decorate)([
    (0,_angular_core__WEBPACK_IMPORTED_MODULE_3__.NgModule)({
        imports: [
            _angular_common__WEBPACK_IMPORTED_MODULE_4__.CommonModule,
            _angular_forms__WEBPACK_IMPORTED_MODULE_5__.FormsModule,
            _ionic_angular__WEBPACK_IMPORTED_MODULE_6__.IonicModule,
            _flushstock_routing_module__WEBPACK_IMPORTED_MODULE_0__.FlushstockPageRoutingModule,
            _angular_forms__WEBPACK_IMPORTED_MODULE_5__.ReactiveFormsModule
        ],
        declarations: [_flushstock_page__WEBPACK_IMPORTED_MODULE_1__.FlushstockPage]
    })
], FlushstockPageModule);



/***/ }),

/***/ 33483:
/*!************************************************************************!*\
  !*** ./src/app/stockMangementSubfolders/flushstock/flushstock.page.ts ***!
  \************************************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "FlushstockPage": () => (/* binding */ FlushstockPage)
/* harmony export */ });
/* harmony import */ var tslib__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! tslib */ 64762);
/* harmony import */ var _raw_loader_flushstock_page_html__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! !raw-loader!./flushstock.page.html */ 3125);
/* harmony import */ var _flushstock_page_scss__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./flushstock.page.scss */ 7120);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! @angular/core */ 37716);
/* harmony import */ var _angular_router__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! @angular/router */ 39895);
/* harmony import */ var _ionic_angular__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! @ionic/angular */ 80476);
/* harmony import */ var src_app_services_hht_database_service__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! src/app/services/hht-database.service */ 95601);
/* harmony import */ var _flushdetails_flushdetails_page__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ../flushdetails/flushdetails.page */ 71286);
/* harmony import */ var _services_loadercontroller_service__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ../../services/loadercontroller.service */ 27359);









let FlushstockPage = class FlushstockPage {
    constructor(api, route, Modal, loadingservice) {
        this.api = api;
        this.route = route;
        this.Modal = Modal;
        this.loadingservice = loadingservice;
        this.removeouterid = '';
    }
    ngOnInit() {
    }
    ionViewWillEnter() {
        this.myDate = new Date().toString();
        this.flushstock = JSON.parse(localStorage.getItem("flushstock"));
        this.warehousedetails = JSON.parse(localStorage.getItem("warehouse"));
    }
    btnAdd() {
        return (0,tslib__WEBPACK_IMPORTED_MODULE_5__.__awaiter)(this, void 0, void 0, function* () {
            const modal = yield this.Modal.create({
                component: _flushdetails_flushdetails_page__WEBPACK_IMPORTED_MODULE_3__.FlushdetailsPage,
                cssClass: 'alertpalletbounddetails',
                backdropDismiss: false
            });
            let dataReturned;
            //ondismiss parent page refresh  
            modal.onDidDismiss().then((modalData) => {
                console.log(modalData);
                dataReturned = modalData.data;
                console.log(dataReturned.dismissed);
                if (modalData.data.componentProps.notopen != "true") {
                    this.btnAdd();
                }
                this.ionViewWillEnter();
            });
            modal.present();
        });
    }
    btnRemove() {
        console.log(this.removeouterid);
        if (this.removeouterid != '') {
            console.log(this.removeouterid);
            const items = JSON.parse(localStorage.getItem('flushstock'));
            const filtered = items.filter(item => item.OuterId !== this.removeouterid);
            localStorage.setItem('flushstock', JSON.stringify(filtered));
            this.flushstock = JSON.parse(localStorage.getItem("flushstock"));
        }
        else {
            alert("Please Select The Data.");
        }
    }
    btnNew() {
        localStorage.removeItem("flushstock");
        this.flushstock = JSON.parse(localStorage.getItem("flushstock"));
    }
    btnSave() {
        this.loadingservice.present();
        this.flushstock = JSON.parse(localStorage.getItem("flushstock"));
        if (this.flushstock == '' || this.flushstock == null || this.flushstock == undefined) {
            this.loadingservice.dismiss();
            alert("Please Add OuterId's.");
        }
        else {
            for (let i = 0; i < this.flushstock.length; i++) {
                if (this.flushstock[i].tablename == "tblInBoundMain") {
                    this.api.updateinboundflush({
                        Header: this.flushstock[i].header,
                        OuterId: this.flushstock[i].OuterId,
                        WareHouseId: this.warehousedetails.Wid
                    }).subscribe((res) => {
                        console.log(res);
                    });
                }
                else if (this.flushstock[i].tablename == "tblPalletMain") {
                    this.api.updatepalletflush({
                        Header: this.flushstock[i].header,
                        OuterId: this.flushstock[i].OuterId,
                        WareHouseId: this.warehousedetails.Wid
                    }).subscribe((res) => {
                        console.log(res);
                    });
                }
                if ((i + 1) == this.flushstock.length) {
                    this.loadingservice.dismiss();
                    alert("Data Updated Successfully.");
                    localStorage.removeItem("flushstock");
                    this.flushstock = JSON.parse(localStorage.getItem("flushstock"));
                }
            }
        }
    }
    btnExit() {
        this.route.navigate(["/stock-management"]);
    }
    selectinnerid(data) {
        console.log(data);
        this.flushstock.map(e => {
            console.log(e);
            if (e.OuterId == data.OuterId) {
                if (e.selected == true) {
                    e.selected = false;
                    this.removeouterid = "";
                }
                else {
                    e.selected = true;
                    this.removeouterid = e.OuterId;
                    console.log(this.removeouterid);
                }
            }
            else {
                e.selected = false;
                this.removeouterid = "";
            }
        });
    }
};
FlushstockPage.ctorParameters = () => [
    { type: src_app_services_hht_database_service__WEBPACK_IMPORTED_MODULE_2__.HhtDatabaseService },
    { type: _angular_router__WEBPACK_IMPORTED_MODULE_6__.Router },
    { type: _ionic_angular__WEBPACK_IMPORTED_MODULE_7__.ModalController },
    { type: _services_loadercontroller_service__WEBPACK_IMPORTED_MODULE_4__.LoadercontrollerService }
];
FlushstockPage = (0,tslib__WEBPACK_IMPORTED_MODULE_5__.__decorate)([
    (0,_angular_core__WEBPACK_IMPORTED_MODULE_8__.Component)({
        selector: 'app-flushstock',
        template: _raw_loader_flushstock_page_html__WEBPACK_IMPORTED_MODULE_0__.default,
        styles: [_flushstock_page_scss__WEBPACK_IMPORTED_MODULE_1__.default]
    })
], FlushstockPage);



/***/ }),

/***/ 7120:
/*!**************************************************************************!*\
  !*** ./src/app/stockMangementSubfolders/flushstock/flushstock.page.scss ***!
  \**************************************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (__WEBPACK_DEFAULT_EXPORT__)
/* harmony export */ });
/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = ("\n/*# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbXSwibmFtZXMiOltdLCJtYXBwaW5ncyI6IiIsImZpbGUiOiJmbHVzaHN0b2NrLnBhZ2Uuc2NzcyJ9 */");

/***/ }),

/***/ 3125:
/*!****************************************************************************************************************!*\
  !*** ./node_modules/raw-loader/dist/cjs.js!./src/app/stockMangementSubfolders/flushstock/flushstock.page.html ***!
  \****************************************************************************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (__WEBPACK_DEFAULT_EXPORT__)
/* harmony export */ });
/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = ("<ion-header>\n  <ion-toolbar class=\"toolbarbg\">\n    <ion-title>Flush Stock</ion-title>\n  </ion-toolbar> \n  <ion-row> \n    <ion-col size=\"6\">\n      <ion-item class=\"borderfordate\">\n        <ion-label>Dt:</ion-label>\n        <ion-datetime displayFormat=\"DD-MM-YYYY\" readonly [(ngModel)]=\"myDate\" min=\"2005\" ></ion-datetime>\n      </ion-item>\n    </ion-col>\n    <ion-col size=\"6\">\n      <div class=\"btn-group\" style=\"float: right;\">     \n        <ion-button class=\"ionbtn iongreenbutton\" (click)=\"btnAdd()\">\n          <ion-icon name=\"add-outline\"></ion-icon>\n        </ion-button>\n        <ion-button class=\"ionbtn1 ionredbutton\"  (click)=\"btnRemove()\">\n          <ion-icon name=\"trash-outline\"></ion-icon>\n\n        </ion-button>\n      </div> \n    </ion-col>\n  </ion-row>\n</ion-header>\n\n<ion-content> \n   <div class=\"verticalheight width100\">\n    <ion-row class=\"ionrowborder width100\">\n      <ion-col size=\"2\" class=\"ioncolborderleft\">S.L</ion-col>\n      <ion-col size=\"5\" class=\"ioncolborderleft\">OuterId</ion-col>\n      <ion-col size=\"5\">Type</ion-col>\n    </ion-row>\n    <ion-row class=\"ionrowborder1 width100\" *ngFor=\"let data of this.flushstock;let i=index;\" (click)=\"selectinnerid(data)\"  [ngStyle]=\"data.selected==true && {'background': '#ff7563'}\"> \n      <ion-col size=\"2\" class=\"ioncolborderleft\">{{i+1}}</ion-col>\n      <ion-col size=\"5\" class=\"ioncolborderleft\">{{data.OuterId}}</ion-col>\n      <ion-col size=\"5\">{{data.type}}</ion-col>\n    </ion-row>\n  </div>\n  <br>\n  \n</ion-content>\n<ion-footer>\n    <div class=\"btn-group\" style=\"float: left;\">\n      <!-- <ion-button class=\"ionbtn\" (click)=\"btnNew()\">\n        <ion-icon name=\"pencil-outline\"></ion-icon>\n\n      </ion-button> -->\n      <ion-button class=\"iongreenbutton\"  (click)=\"btnSave()\">\n        <ion-icon name=\"checkmark-outline\"></ion-icon>\n\n      </ion-button>\n    </div>\n    <div class=\"btn-group\" style=\"float: right;\">\n      <ion-button class=\"ionbtn ionredbutton\"  (click)=\"btnExit()\">\n        <ion-icon name=\"close-outline\"></ion-icon>\n\n      </ion-button>\n    </div>\n</ion-footer>");

/***/ })

}]);
//# sourceMappingURL=src_app_stockMangementSubfolders_flushstock_flushstock_module_ts.js.map