(self["webpackChunkhht"] = self["webpackChunkhht"] || []).push([["src_app_stockMangementSubfolders_movementfrom-mt-d_movementfrom-mt-d_module_ts"],{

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

/***/ 83141:
/*!************************************************************************************************!*\
  !*** ./src/app/stockMangementSubfolders/movementfrom-mt-d/movementfrom-mt-d-routing.module.ts ***!
  \************************************************************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "MovementfromMtDPageRoutingModule": () => (/* binding */ MovementfromMtDPageRoutingModule)
/* harmony export */ });
/* harmony import */ var tslib__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! tslib */ 64762);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @angular/core */ 37716);
/* harmony import */ var _angular_router__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @angular/router */ 39895);
/* harmony import */ var _movementfrom_mt_d_page__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./movementfrom-mt-d.page */ 49750);




const routes = [
    {
        path: '',
        component: _movementfrom_mt_d_page__WEBPACK_IMPORTED_MODULE_0__.MovementfromMtDPage
    }
];
let MovementfromMtDPageRoutingModule = class MovementfromMtDPageRoutingModule {
};
MovementfromMtDPageRoutingModule = (0,tslib__WEBPACK_IMPORTED_MODULE_1__.__decorate)([
    (0,_angular_core__WEBPACK_IMPORTED_MODULE_2__.NgModule)({
        imports: [_angular_router__WEBPACK_IMPORTED_MODULE_3__.RouterModule.forChild(routes)],
        exports: [_angular_router__WEBPACK_IMPORTED_MODULE_3__.RouterModule],
    })
], MovementfromMtDPageRoutingModule);



/***/ }),

/***/ 96633:
/*!****************************************************************************************!*\
  !*** ./src/app/stockMangementSubfolders/movementfrom-mt-d/movementfrom-mt-d.module.ts ***!
  \****************************************************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "MovementfromMtDPageModule": () => (/* binding */ MovementfromMtDPageModule)
/* harmony export */ });
/* harmony import */ var tslib__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! tslib */ 64762);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @angular/core */ 37716);
/* harmony import */ var _angular_common__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! @angular/common */ 38583);
/* harmony import */ var _angular_forms__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! @angular/forms */ 3679);
/* harmony import */ var _ionic_angular__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! @ionic/angular */ 80476);
/* harmony import */ var _movementfrom_mt_d_routing_module__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./movementfrom-mt-d-routing.module */ 83141);
/* harmony import */ var _movementfrom_mt_d_page__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./movementfrom-mt-d.page */ 49750);







let MovementfromMtDPageModule = class MovementfromMtDPageModule {
};
MovementfromMtDPageModule = (0,tslib__WEBPACK_IMPORTED_MODULE_2__.__decorate)([
    (0,_angular_core__WEBPACK_IMPORTED_MODULE_3__.NgModule)({
        imports: [
            _angular_common__WEBPACK_IMPORTED_MODULE_4__.CommonModule,
            _angular_forms__WEBPACK_IMPORTED_MODULE_5__.FormsModule,
            _ionic_angular__WEBPACK_IMPORTED_MODULE_6__.IonicModule,
            _movementfrom_mt_d_routing_module__WEBPACK_IMPORTED_MODULE_0__.MovementfromMtDPageRoutingModule,
            _angular_forms__WEBPACK_IMPORTED_MODULE_5__.ReactiveFormsModule
        ],
        declarations: [_movementfrom_mt_d_page__WEBPACK_IMPORTED_MODULE_1__.MovementfromMtDPage]
    })
], MovementfromMtDPageModule);



/***/ }),

/***/ 49750:
/*!**************************************************************************************!*\
  !*** ./src/app/stockMangementSubfolders/movementfrom-mt-d/movementfrom-mt-d.page.ts ***!
  \**************************************************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "MovementfromMtDPage": () => (/* binding */ MovementfromMtDPage)
/* harmony export */ });
/* harmony import */ var tslib__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! tslib */ 64762);
/* harmony import */ var _raw_loader_movementfrom_mt_d_page_html__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! !raw-loader!./movementfrom-mt-d.page.html */ 6657);
/* harmony import */ var _movementfrom_mt_d_page_scss__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./movementfrom-mt-d.page.scss */ 10477);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! @angular/core */ 37716);
/* harmony import */ var _angular_router__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! @angular/router */ 39895);
/* harmony import */ var _ionic_angular__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! @ionic/angular */ 80476);
/* harmony import */ var src_app_services_hht_database_service__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! src/app/services/hht-database.service */ 95601);
/* harmony import */ var _alert_mainto_d_alert_mainto_d_page__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ../alert-mainto-d/alert-mainto-d.page */ 54319);
/* harmony import */ var _services_loadercontroller_service__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ../../services/loadercontroller.service */ 27359);









let MovementfromMtDPage = class MovementfromMtDPage {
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
        this.movementMaintoD = JSON.parse(localStorage.getItem("movementMaintoD"));
    }
    btnAdd() {
        return (0,tslib__WEBPACK_IMPORTED_MODULE_5__.__awaiter)(this, void 0, void 0, function* () {
            const modal = yield this.Modal.create({
                component: _alert_mainto_d_alert_mainto_d_page__WEBPACK_IMPORTED_MODULE_3__.AlertMaintoDPage,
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
            const items = JSON.parse(localStorage.getItem('movementMaintoD'));
            const filtered = items.filter(item => item.OuterId !== this.removeouterid);
            localStorage.setItem('movementMaintoD', JSON.stringify(filtered));
            this.movementMaintoD = JSON.parse(localStorage.getItem("movementMaintoD"));
        }
        else {
            alert("Please Select The Data.");
        }
    }
    btnNew() {
        localStorage.removeItem("movementMaintoD");
        this.movementMaintoD = JSON.parse(localStorage.getItem("movementMaintoD"));
    }
    btnSave() {
        this.loadingservice.present();
        this.movementMaintoD = JSON.parse(localStorage.getItem("movementMaintoD"));
        if (this.movementMaintoD == '' || this.movementMaintoD == null || this.movementMaintoD == undefined) {
            this.loadingservice.dismiss();
            alert("Please Add OuterId's.");
        }
        else {
            for (let i = 0; i < this.movementMaintoD.length; i++) {
                if (this.movementMaintoD[i].tablename == "tblInBoundMain") {
                    this.api.updateMaintoDinbound({
                        Header: this.movementMaintoD[i].header
                    }).subscribe((res) => {
                        console.log(res);
                    });
                }
                else if (this.movementMaintoD[i].tablename == "tblPalletMain") {
                    this.api.updateMaintoDpallet({
                        Header: this.movementMaintoD[i].header
                    }).subscribe((res) => {
                        console.log(res);
                    });
                }
                if ((i + 1) == this.movementMaintoD.length) {
                    this.loadingservice.dismiss();
                    alert("Data Updated Successfully.");
                    localStorage.removeItem("movementMaintoD");
                    this.movementMaintoD = JSON.parse(localStorage.getItem("movementMaintoD"));
                }
            }
        }
    }
    btnExit() {
        this.route.navigate(["/stock-management"]);
    }
    selectinnerid(data) {
        console.log(data);
        this.movementMaintoD.map(e => {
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
MovementfromMtDPage.ctorParameters = () => [
    { type: src_app_services_hht_database_service__WEBPACK_IMPORTED_MODULE_2__.HhtDatabaseService },
    { type: _angular_router__WEBPACK_IMPORTED_MODULE_6__.Router },
    { type: _ionic_angular__WEBPACK_IMPORTED_MODULE_7__.ModalController },
    { type: _services_loadercontroller_service__WEBPACK_IMPORTED_MODULE_4__.LoadercontrollerService }
];
MovementfromMtDPage = (0,tslib__WEBPACK_IMPORTED_MODULE_5__.__decorate)([
    (0,_angular_core__WEBPACK_IMPORTED_MODULE_8__.Component)({
        selector: 'app-movementfrom-mt-d',
        template: _raw_loader_movementfrom_mt_d_page_html__WEBPACK_IMPORTED_MODULE_0__.default,
        styles: [_movementfrom_mt_d_page_scss__WEBPACK_IMPORTED_MODULE_1__.default]
    })
], MovementfromMtDPage);



/***/ }),

/***/ 10477:
/*!****************************************************************************************!*\
  !*** ./src/app/stockMangementSubfolders/movementfrom-mt-d/movementfrom-mt-d.page.scss ***!
  \****************************************************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (__WEBPACK_DEFAULT_EXPORT__)
/* harmony export */ });
/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = ("\n/*# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbXSwibmFtZXMiOltdLCJtYXBwaW5ncyI6IiIsImZpbGUiOiJtb3ZlbWVudGZyb20tbXQtZC5wYWdlLnNjc3MifQ== */");

/***/ }),

/***/ 6657:
/*!******************************************************************************************************************************!*\
  !*** ./node_modules/raw-loader/dist/cjs.js!./src/app/stockMangementSubfolders/movementfrom-mt-d/movementfrom-mt-d.page.html ***!
  \******************************************************************************************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (__WEBPACK_DEFAULT_EXPORT__)
/* harmony export */ });
/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = ("<ion-header>\n  <ion-toolbar class=\"toolbarbg\">\n    <ion-title>Movement From Main to D</ion-title>\n  </ion-toolbar> \n  <ion-row> \n    <ion-col size=\"6\">\n      <ion-item class=\"borderfordate\">\n        <ion-label>Dt:</ion-label>\n        <ion-datetime displayFormat=\"DD-MM-YYYY\" readonly [(ngModel)]=\"myDate\" min=\"2005\" ></ion-datetime>\n      </ion-item>\n    </ion-col>\n    <ion-col size=\"6\">\n      <div class=\"btn-group\" style=\"float: right;\">     \n        <ion-button class=\"ionbtn iongreenbutton\" (click)=\"btnAdd()\">\n          <ion-icon name=\"add-outline\"></ion-icon>\n        </ion-button>\n        <ion-button class=\"ionbtn1 ionredbutton\"  (click)=\"btnRemove()\">\n          <ion-icon name=\"trash-outline\"></ion-icon>\n\n        </ion-button>\n      </div> \n    </ion-col>\n  </ion-row>\n</ion-header>\n\n<ion-content> \n   <div class=\"verticalheight width100\">\n    <ion-row class=\"ionrowborder width100\">\n      <ion-col size=\"2\" class=\"ioncolborderleft\">S.L</ion-col>\n      <ion-col size=\"5\" class=\"ioncolborderleft\">OuterId</ion-col>\n      <ion-col size=\"5\">Type</ion-col>\n    </ion-row>\n    <ion-row class=\"ionrowborder1 width100\" *ngFor=\"let data of this.movementMaintoD;let i=index;\" (click)=\"selectinnerid(data)\"  [ngStyle]=\"data.selected==true && {'background': '#ff7563'}\"> \n      <ion-col size=\"2\" class=\"ioncolborderleft\">{{i+1}}</ion-col>\n      <ion-col size=\"5\" class=\"ioncolborderleft\">{{data.OuterId}}</ion-col>\n      <ion-col size=\"5\">{{data.type}}</ion-col>\n    </ion-row>\n  </div>\n  <br>\n  \n</ion-content>\n<ion-footer>\n    <div class=\"btn-group\" style=\"float: left;\">\n      <!-- <ion-button class=\"ionbtn\" (click)=\"btnNew()\">\n        <ion-icon name=\"pencil-outline\"></ion-icon>\n\n      </ion-button> -->\n      <ion-button class=\"iongreenbutton\"  (click)=\"btnSave()\">\n        <ion-icon name=\"checkmark-outline\"></ion-icon>\n\n      </ion-button>\n    </div>\n    <div class=\"btn-group\" style=\"float: right;\">\n      <ion-button class=\"ionbtn ionredbutton\"  (click)=\"btnExit()\">\n        <ion-icon name=\"close-outline\"></ion-icon>\n\n      </ion-button>\n    </div>\n</ion-footer>");

/***/ })

}]);
//# sourceMappingURL=src_app_stockMangementSubfolders_movementfrom-mt-d_movementfrom-mt-d_module_ts.js.map