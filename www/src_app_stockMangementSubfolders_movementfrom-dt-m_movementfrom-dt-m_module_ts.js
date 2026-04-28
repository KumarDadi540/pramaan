(self["webpackChunkhht"] = self["webpackChunkhht"] || []).push([["src_app_stockMangementSubfolders_movementfrom-dt-m_movementfrom-dt-m_module_ts"],{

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

/***/ 88863:
/*!************************************************************************************************!*\
  !*** ./src/app/stockMangementSubfolders/movementfrom-dt-m/movementfrom-dt-m-routing.module.ts ***!
  \************************************************************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "MovementfromDtMPageRoutingModule": () => (/* binding */ MovementfromDtMPageRoutingModule)
/* harmony export */ });
/* harmony import */ var tslib__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! tslib */ 64762);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @angular/core */ 37716);
/* harmony import */ var _angular_router__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @angular/router */ 39895);
/* harmony import */ var _movementfrom_dt_m_page__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./movementfrom-dt-m.page */ 16197);




const routes = [
    {
        path: '',
        component: _movementfrom_dt_m_page__WEBPACK_IMPORTED_MODULE_0__.MovementfromDtMPage
    }
];
let MovementfromDtMPageRoutingModule = class MovementfromDtMPageRoutingModule {
};
MovementfromDtMPageRoutingModule = (0,tslib__WEBPACK_IMPORTED_MODULE_1__.__decorate)([
    (0,_angular_core__WEBPACK_IMPORTED_MODULE_2__.NgModule)({
        imports: [_angular_router__WEBPACK_IMPORTED_MODULE_3__.RouterModule.forChild(routes)],
        exports: [_angular_router__WEBPACK_IMPORTED_MODULE_3__.RouterModule],
    })
], MovementfromDtMPageRoutingModule);



/***/ }),

/***/ 69161:
/*!****************************************************************************************!*\
  !*** ./src/app/stockMangementSubfolders/movementfrom-dt-m/movementfrom-dt-m.module.ts ***!
  \****************************************************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "MovementfromDtMPageModule": () => (/* binding */ MovementfromDtMPageModule)
/* harmony export */ });
/* harmony import */ var tslib__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! tslib */ 64762);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @angular/core */ 37716);
/* harmony import */ var _angular_common__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! @angular/common */ 38583);
/* harmony import */ var _angular_forms__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! @angular/forms */ 3679);
/* harmony import */ var _ionic_angular__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! @ionic/angular */ 80476);
/* harmony import */ var _movementfrom_dt_m_routing_module__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./movementfrom-dt-m-routing.module */ 88863);
/* harmony import */ var _movementfrom_dt_m_page__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./movementfrom-dt-m.page */ 16197);







let MovementfromDtMPageModule = class MovementfromDtMPageModule {
};
MovementfromDtMPageModule = (0,tslib__WEBPACK_IMPORTED_MODULE_2__.__decorate)([
    (0,_angular_core__WEBPACK_IMPORTED_MODULE_3__.NgModule)({
        imports: [
            _angular_common__WEBPACK_IMPORTED_MODULE_4__.CommonModule,
            _angular_forms__WEBPACK_IMPORTED_MODULE_5__.FormsModule,
            _ionic_angular__WEBPACK_IMPORTED_MODULE_6__.IonicModule,
            _movementfrom_dt_m_routing_module__WEBPACK_IMPORTED_MODULE_0__.MovementfromDtMPageRoutingModule,
            _angular_forms__WEBPACK_IMPORTED_MODULE_5__.ReactiveFormsModule
        ],
        declarations: [_movementfrom_dt_m_page__WEBPACK_IMPORTED_MODULE_1__.MovementfromDtMPage]
    })
], MovementfromDtMPageModule);



/***/ }),

/***/ 16197:
/*!**************************************************************************************!*\
  !*** ./src/app/stockMangementSubfolders/movementfrom-dt-m/movementfrom-dt-m.page.ts ***!
  \**************************************************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "MovementfromDtMPage": () => (/* binding */ MovementfromDtMPage)
/* harmony export */ });
/* harmony import */ var tslib__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! tslib */ 64762);
/* harmony import */ var _raw_loader_movementfrom_dt_m_page_html__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! !raw-loader!./movementfrom-dt-m.page.html */ 92560);
/* harmony import */ var _movementfrom_dt_m_page_scss__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./movementfrom-dt-m.page.scss */ 75060);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! @angular/core */ 37716);
/* harmony import */ var _services_hht_database_service__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ../../services/hht-database.service */ 95601);
/* harmony import */ var _angular_router__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! @angular/router */ 39895);
/* harmony import */ var _alert_dto_main_alert_dto_main_page__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ../alert-dto-main/alert-dto-main.page */ 25868);
/* harmony import */ var _ionic_angular__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! @ionic/angular */ 80476);
/* harmony import */ var _services_loadercontroller_service__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ../../services/loadercontroller.service */ 27359);









let MovementfromDtMPage = class MovementfromDtMPage {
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
        this.movementDtoMain = JSON.parse(localStorage.getItem("movementDtoMain"));
    }
    btnAdd() {
        return (0,tslib__WEBPACK_IMPORTED_MODULE_5__.__awaiter)(this, void 0, void 0, function* () {
            const modal = yield this.Modal.create({
                component: _alert_dto_main_alert_dto_main_page__WEBPACK_IMPORTED_MODULE_3__.AlertDtoMainPage,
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
            const items = JSON.parse(localStorage.getItem('movementDtoMain'));
            const filtered = items.filter(item => item.OuterId !== this.removeouterid);
            localStorage.setItem('movementDtoMain', JSON.stringify(filtered));
            this.movementDtoMain = JSON.parse(localStorage.getItem("movementDtoMain"));
        }
        else {
            alert("Please Select The Data.");
        }
    }
    btnNew() {
        localStorage.removeItem("movementDtoMain");
        this.movementDtoMain = JSON.parse(localStorage.getItem("movementDtoMain"));
    }
    btnSave() {
        this.loadingservice.present();
        this.movementDtoMain = JSON.parse(localStorage.getItem("movementDtoMain"));
        if (this.movementDtoMain == '' || this.movementDtoMain == null || this.movementDtoMain == undefined) {
            alert("Please Add OuterId's.");
            this.loadingservice.dismiss();
        }
        else {
            for (let i = 0; i < this.movementDtoMain.length; i++) {
                if (this.movementDtoMain[i].tablename == "tblInBoundMain") {
                    this.api.updateDtoMainInbound({
                        Header: this.movementDtoMain[i].header
                    }).subscribe((res) => {
                        console.log(res);
                    });
                }
                else if (this.movementDtoMain[i].tablename == "tblPalletMain") {
                    this.api.updateDtoMainPallet({
                        Header: this.movementDtoMain[i].header
                    }).subscribe((res) => {
                        console.log(res);
                    });
                }
                if ((i + 1) == this.movementDtoMain.length) {
                    this.loadingservice.dismiss();
                    alert("Data Updated Successfully.");
                    localStorage.removeItem("movementDtoMain");
                    this.movementDtoMain = JSON.parse(localStorage.getItem("movementDtoMain"));
                }
            }
        }
    }
    btnExit() {
        this.route.navigate(["/stock-management"]);
    }
    selectinnerid(data) {
        console.log(data);
        this.movementDtoMain.map(e => {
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
MovementfromDtMPage.ctorParameters = () => [
    { type: _services_hht_database_service__WEBPACK_IMPORTED_MODULE_2__.HhtDatabaseService },
    { type: _angular_router__WEBPACK_IMPORTED_MODULE_6__.Router },
    { type: _ionic_angular__WEBPACK_IMPORTED_MODULE_7__.ModalController },
    { type: _services_loadercontroller_service__WEBPACK_IMPORTED_MODULE_4__.LoadercontrollerService }
];
MovementfromDtMPage = (0,tslib__WEBPACK_IMPORTED_MODULE_5__.__decorate)([
    (0,_angular_core__WEBPACK_IMPORTED_MODULE_8__.Component)({
        selector: 'app-movementfrom-dt-m',
        template: _raw_loader_movementfrom_dt_m_page_html__WEBPACK_IMPORTED_MODULE_0__.default,
        styles: [_movementfrom_dt_m_page_scss__WEBPACK_IMPORTED_MODULE_1__.default]
    })
], MovementfromDtMPage);



/***/ }),

/***/ 75060:
/*!****************************************************************************************!*\
  !*** ./src/app/stockMangementSubfolders/movementfrom-dt-m/movementfrom-dt-m.page.scss ***!
  \****************************************************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (__WEBPACK_DEFAULT_EXPORT__)
/* harmony export */ });
/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = ("\n/*# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbXSwibmFtZXMiOltdLCJtYXBwaW5ncyI6IiIsImZpbGUiOiJtb3ZlbWVudGZyb20tZHQtbS5wYWdlLnNjc3MifQ== */");

/***/ }),

/***/ 92560:
/*!******************************************************************************************************************************!*\
  !*** ./node_modules/raw-loader/dist/cjs.js!./src/app/stockMangementSubfolders/movementfrom-dt-m/movementfrom-dt-m.page.html ***!
  \******************************************************************************************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (__WEBPACK_DEFAULT_EXPORT__)
/* harmony export */ });
/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = ("<ion-header>\n  <ion-toolbar class=\"toolbarbg\">\n    <ion-title>Movement From D to Main</ion-title>\n  </ion-toolbar> \n  <ion-row> \n    <ion-col size=\"6\">\n      <ion-item class=\"borderfordate\">\n        <ion-label>Dt:</ion-label>\n        <ion-datetime displayFormat=\"DD-MM-YYYY\" readonly [(ngModel)]=\"myDate\" min=\"2005\" ></ion-datetime>\n      </ion-item>\n    </ion-col>\n    <ion-col size=\"6\">\n      <div class=\"btn-group\" style=\"float: right;\">     \n        <ion-button class=\"ionbtn iongreenbutton\" (click)=\"btnAdd()\">\n          <ion-icon name=\"add-outline\"></ion-icon>\n        </ion-button>\n        <ion-button class=\"ionbtn1 ionredbutton\"  (click)=\"btnRemove()\">\n          <ion-icon name=\"trash-outline\"></ion-icon>\n        </ion-button>\n      </div> \n    </ion-col>\n  </ion-row>\n</ion-header>\n\n<ion-content> \n   <div class=\"verticalheight width100\">\n    <ion-row class=\"ionrowborder width100\">\n      <ion-col size=\"2\" class=\"ioncolborderleft\">S.L</ion-col>\n      <ion-col size=\"5\" class=\"ioncolborderleft\">OuterId</ion-col>\n      <ion-col size=\"5\">Type</ion-col>\n    </ion-row>\n    <ion-row class=\"ionrowborder1 width100\" *ngFor=\"let data of this.movementDtoMain;let i=index;\" (click)=\"selectinnerid(data)\"  [ngStyle]=\"data.selected==true && {'background': '#ff7563'}\"> \n      <ion-col size=\"2\" class=\"ioncolborderleft\">{{i+1}}</ion-col>\n      <ion-col size=\"5\" class=\"ioncolborderleft\">{{data.OuterId}}</ion-col>\n      <ion-col size=\"5\">{{data.type}}</ion-col>\n    </ion-row>\n  </div>\n  <br>\n  \n</ion-content>\n<ion-footer>\n    <div class=\"btn-group\" style=\"float: left;\">\n      <!-- <ion-button class=\"ionbtn\" (click)=\"btnNew()\">\n        <ion-icon name=\"pencil-outline\"></ion-icon>\n\n      </ion-button> -->\n      <ion-button class=\"iongreenbutton\"  (click)=\"btnSave()\">\n        <ion-icon name=\"checkmark-outline\"></ion-icon>\n\n      </ion-button>\n    </div>\n    <div class=\"btn-group\" style=\"float: right;\">\n      <ion-button class=\"ionbtn ionredbutton\"  (click)=\"btnExit()\">\n        <ion-icon name=\"close-outline\"></ion-icon>\n      </ion-button>\n    </div>\n</ion-footer>");

/***/ })

}]);
//# sourceMappingURL=src_app_stockMangementSubfolders_movementfrom-dt-m_movementfrom-dt-m_module_ts.js.map