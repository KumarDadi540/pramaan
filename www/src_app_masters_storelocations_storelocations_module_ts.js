(self["webpackChunkhht"] = self["webpackChunkhht"] || []).push([["src_app_masters_storelocations_storelocations_module_ts"],{

/***/ 78511:
/*!*************************************************************************!*\
  !*** ./src/app/masters/storelocations/storelocations-routing.module.ts ***!
  \*************************************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "StorelocationsPageRoutingModule": () => (/* binding */ StorelocationsPageRoutingModule)
/* harmony export */ });
/* harmony import */ var tslib__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! tslib */ 64762);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @angular/core */ 37716);
/* harmony import */ var _angular_router__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @angular/router */ 39895);
/* harmony import */ var _storelocations_page__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./storelocations.page */ 88696);




const routes = [
    {
        path: '',
        component: _storelocations_page__WEBPACK_IMPORTED_MODULE_0__.StorelocationsPage
    }
];
let StorelocationsPageRoutingModule = class StorelocationsPageRoutingModule {
};
StorelocationsPageRoutingModule = (0,tslib__WEBPACK_IMPORTED_MODULE_1__.__decorate)([
    (0,_angular_core__WEBPACK_IMPORTED_MODULE_2__.NgModule)({
        imports: [_angular_router__WEBPACK_IMPORTED_MODULE_3__.RouterModule.forChild(routes)],
        exports: [_angular_router__WEBPACK_IMPORTED_MODULE_3__.RouterModule],
    })
], StorelocationsPageRoutingModule);



/***/ }),

/***/ 49263:
/*!*****************************************************************!*\
  !*** ./src/app/masters/storelocations/storelocations.module.ts ***!
  \*****************************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "StorelocationsPageModule": () => (/* binding */ StorelocationsPageModule)
/* harmony export */ });
/* harmony import */ var tslib__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! tslib */ 64762);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @angular/core */ 37716);
/* harmony import */ var _angular_common__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! @angular/common */ 38583);
/* harmony import */ var _angular_forms__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! @angular/forms */ 3679);
/* harmony import */ var _ionic_angular__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! @ionic/angular */ 80476);
/* harmony import */ var _storelocations_routing_module__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./storelocations-routing.module */ 78511);
/* harmony import */ var _storelocations_page__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./storelocations.page */ 88696);







let StorelocationsPageModule = class StorelocationsPageModule {
};
StorelocationsPageModule = (0,tslib__WEBPACK_IMPORTED_MODULE_2__.__decorate)([
    (0,_angular_core__WEBPACK_IMPORTED_MODULE_3__.NgModule)({
        imports: [
            _angular_common__WEBPACK_IMPORTED_MODULE_4__.CommonModule,
            _angular_forms__WEBPACK_IMPORTED_MODULE_5__.FormsModule,
            _ionic_angular__WEBPACK_IMPORTED_MODULE_6__.IonicModule,
            _storelocations_routing_module__WEBPACK_IMPORTED_MODULE_0__.StorelocationsPageRoutingModule,
            _angular_forms__WEBPACK_IMPORTED_MODULE_5__.ReactiveFormsModule
        ],
        declarations: [_storelocations_page__WEBPACK_IMPORTED_MODULE_1__.StorelocationsPage]
    })
], StorelocationsPageModule);



/***/ }),

/***/ 88696:
/*!***************************************************************!*\
  !*** ./src/app/masters/storelocations/storelocations.page.ts ***!
  \***************************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "StorelocationsPage": () => (/* binding */ StorelocationsPage)
/* harmony export */ });
/* harmony import */ var tslib__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! tslib */ 64762);
/* harmony import */ var _raw_loader_storelocations_page_html__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! !raw-loader!./storelocations.page.html */ 57015);
/* harmony import */ var _storelocations_page_scss__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./storelocations.page.scss */ 15839);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! @angular/core */ 37716);
/* harmony import */ var _angular_router__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! @angular/router */ 39895);
/* harmony import */ var _ionic_angular__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! @ionic/angular */ 80476);
/* harmony import */ var _services_sql_service__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ../../services/sql.service */ 24210);
/* harmony import */ var _editstorelocations_editstorelocations_page__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ../editstorelocations/editstorelocations.page */ 42732);
/* harmony import */ var _new_storelocation_new_storelocation_page__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ../new-storelocation/new-storelocation.page */ 52795);









let StorelocationsPage = class StorelocationsPage {
    constructor(router, sqlservice, Modal) {
        this.router = router;
        this.sqlservice = sqlservice;
        this.Modal = Modal;
        this.StoreLocations1 = [];
        this.selectedstore = '';
        this.stroelocationlength = "0";
    }
    ngOnInit() {
    }
    btnExit() {
        this.router.navigate(['/dashboard']);
    }
    loadData(event) {
        setTimeout(() => {
            console.log('Done');
            event.target.complete();
            // App logic to determine if all data is loaded
            // and disable the infinite scroll
            if (this.StoreLocationsdata.length == 1000) {
                event.target.disabled = true;
            }
        }, 500);
    }
    btnEdit() {
        return (0,tslib__WEBPACK_IMPORTED_MODULE_5__.__awaiter)(this, void 0, void 0, function* () {
            // alert(this.selectedstore);
            if (this.selectedstore == '') {
                alert("please select edit storeLocation.");
            }
            else {
                const modal = yield this.Modal.create({
                    component: _editstorelocations_editstorelocations_page__WEBPACK_IMPORTED_MODULE_3__.EditstorelocationsPage,
                    cssClass: 'mastersCreateUser',
                    componentProps: { value: this.selectedstore },
                });
                let dataReturned;
                //ondismiss parent page refresh  
                modal.onDidDismiss().then((modalData) => {
                    dataReturned = modalData.data;
                    console.log(dataReturned.dismissed);
                    this.ionViewWillEnter();
                });
                return yield modal.present();
            }
        });
    }
    ionViewWillEnter() {
        this.sqlservice.gettblStoreLocations().then((res) => {
            console.log(res);
            console.log(res.rows.item);
            if (res.rows.length == "0") {
                this.stroelocationlength = "0";
            }
            else {
                this.StoreLocations1 = [];
                for (let i = 0; i < res.rows.length; i++) {
                    console.log(res.rows.item(i));
                    this.StoreLocations1.push(res.rows.item(i));
                    if ((i + 1) == res.rows.length) {
                        this.StoreLocationsdata = this.StoreLocations1;
                        console.log(this.StoreLocations);
                        this.stroelocationlength = this.StoreLocationsdata.length;
                    }
                }
            }
        });
    }
    btnNew() {
        return (0,tslib__WEBPACK_IMPORTED_MODULE_5__.__awaiter)(this, void 0, void 0, function* () {
            const modal = yield this.Modal.create({
                component: _new_storelocation_new_storelocation_page__WEBPACK_IMPORTED_MODULE_4__.NewStorelocationPage,
                cssClass: 'mastersCreateUser'
            });
            let dataReturned;
            //ondismiss parent page refresh  
            modal.onDidDismiss().then((modalData) => {
                dataReturned = modalData.data;
                console.log(dataReturned.dismissed);
                this.ionViewWillEnter();
            });
            return yield modal.present();
        });
    }
    select(data) {
        console.log(data);
        console.log(this.StoreLocationsdata);
        this.StoreLocationsdata.map(e => {
            console.log(e.StoreLocationId == data.StoreLocationId);
            console.log(e.StoreLocationId, data.StoreLocationId);
            if (e.StoreLocationId == data.StoreLocationId) {
                if (e.selected == true) {
                    e.selected = false;
                    this.selectedstore = "";
                }
                else {
                    e.selected = true;
                    this.selectedstore = e.StoreLocationId;
                }
            }
            else {
                e.selected = false;
                // this.selectedstore="";        
            }
        });
    }
};
StorelocationsPage.ctorParameters = () => [
    { type: _angular_router__WEBPACK_IMPORTED_MODULE_6__.Router },
    { type: _services_sql_service__WEBPACK_IMPORTED_MODULE_2__.SqlService },
    { type: _ionic_angular__WEBPACK_IMPORTED_MODULE_7__.ModalController }
];
StorelocationsPage.propDecorators = {
    infiniteScroll: [{ type: _angular_core__WEBPACK_IMPORTED_MODULE_8__.ViewChild, args: [_ionic_angular__WEBPACK_IMPORTED_MODULE_7__.IonInfiniteScroll,] }]
};
StorelocationsPage = (0,tslib__WEBPACK_IMPORTED_MODULE_5__.__decorate)([
    (0,_angular_core__WEBPACK_IMPORTED_MODULE_8__.Component)({
        selector: 'app-storelocations',
        template: _raw_loader_storelocations_page_html__WEBPACK_IMPORTED_MODULE_0__.default,
        styles: [_storelocations_page_scss__WEBPACK_IMPORTED_MODULE_1__.default]
    })
], StorelocationsPage);



/***/ }),

/***/ 15839:
/*!*****************************************************************!*\
  !*** ./src/app/masters/storelocations/storelocations.page.scss ***!
  \*****************************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (__WEBPACK_DEFAULT_EXPORT__)
/* harmony export */ });
/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = ("\n/*# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbXSwibmFtZXMiOltdLCJtYXBwaW5ncyI6IiIsImZpbGUiOiJzdG9yZWxvY2F0aW9ucy5wYWdlLnNjc3MifQ== */");

/***/ }),

/***/ 57015:
/*!*******************************************************************************************************!*\
  !*** ./node_modules/raw-loader/dist/cjs.js!./src/app/masters/storelocations/storelocations.page.html ***!
  \*******************************************************************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (__WEBPACK_DEFAULT_EXPORT__)
/* harmony export */ });
/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = ("<ion-header>\n  <ion-toolbar class=\"toolbarbg\">\n    <ion-title>Store Locations</ion-title>\n  </ion-toolbar>\n  <!-- <ion-toolbar> -->\n<div>\n  <ion-row class=\"ionrowborder\">\n    <ion-col size=\"6\" class=\"ioncolborderleft\">S.L</ion-col>\n    <ion-col size=\"6\">Description</ion-col>\n  </ion-row>\n</div>\n  <!-- </ion-toolbar> -->\n</ion-header>\n\n<ion-content> \n  <!-- <ion-infinite-scroll threshold=\"100px\" (ionInfinite)=\"loadData($event)\">\n    <ion-infinite-scroll-content\n      loadingSpinner=\"bubbles\"\n      loadingText=\"Loading more data...\"> -->\n      <ion-row class=\"ionrowborder1\" (click)=\"select(data)\" *ngFor=\"let data of this.StoreLocationsdata\"  [ngStyle]=\"data.selected==true && {'background': '#ff7563'}\">\n        <ion-col size=\"6\" class=\"ioncolborderleft\">{{data.StoreLocation}}</ion-col>\n        <ion-col size=\"6\">{{data.Description}}</ion-col>\n      </ion-row>\n    <!-- </ion-infinite-scroll-content>\n  </ion-infinite-scroll>  -->\n</ion-content>\n<ion-footer>\n  <ion-row>\n    <p>Total Store Locations: {{this.stroelocationlength}} </p>\n  </ion-row>\n    <div class=\"btn-group\" style=\"float: left;\">\n      <ion-button class=\"ionbtn fontsizebtn\"  (click)=\"btnNew()\">\n        <ion-icon name=\"pencil-outline\"></ion-icon>\n\n      </ion-button>\n     <ion-button class=\"ionbtn1 iongreenbutton\" (click)=\"btnEdit()\">\n      <ion-icon name=\"create-outline\"></ion-icon>\n\n     </ion-button>\n    </div>\n    <div class=\"btn-group\" style=\"float: right;\">\n      <ion-button class=\"ionbtn ionredbutton\"   (click)=\"btnExit()\">\n        <ion-icon name=\"close-outline\"></ion-icon>\n\n      </ion-button>\n    </div>\n</ion-footer>");

/***/ })

}]);
//# sourceMappingURL=src_app_masters_storelocations_storelocations_module_ts.js.map