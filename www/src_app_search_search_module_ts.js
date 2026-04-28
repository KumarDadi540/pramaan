(self["webpackChunkhht"] = self["webpackChunkhht"] || []).push([["src_app_search_search_module_ts"],{

/***/ 19730:
/*!*************************************************!*\
  !*** ./src/app/search/search-routing.module.ts ***!
  \*************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "SearchPageRoutingModule": () => (/* binding */ SearchPageRoutingModule)
/* harmony export */ });
/* harmony import */ var tslib__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! tslib */ 64762);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @angular/core */ 37716);
/* harmony import */ var _angular_router__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @angular/router */ 39895);
/* harmony import */ var _search_page__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./search.page */ 75105);




const routes = [
    {
        path: '',
        component: _search_page__WEBPACK_IMPORTED_MODULE_0__.SearchPage
    }
];
let SearchPageRoutingModule = class SearchPageRoutingModule {
};
SearchPageRoutingModule = (0,tslib__WEBPACK_IMPORTED_MODULE_1__.__decorate)([
    (0,_angular_core__WEBPACK_IMPORTED_MODULE_2__.NgModule)({
        imports: [_angular_router__WEBPACK_IMPORTED_MODULE_3__.RouterModule.forChild(routes)],
        exports: [_angular_router__WEBPACK_IMPORTED_MODULE_3__.RouterModule],
    })
], SearchPageRoutingModule);



/***/ }),

/***/ 24682:
/*!*****************************************!*\
  !*** ./src/app/search/search.module.ts ***!
  \*****************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "SearchPageModule": () => (/* binding */ SearchPageModule)
/* harmony export */ });
/* harmony import */ var tslib__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! tslib */ 64762);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @angular/core */ 37716);
/* harmony import */ var _angular_common__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! @angular/common */ 38583);
/* harmony import */ var _angular_forms__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! @angular/forms */ 3679);
/* harmony import */ var _ionic_angular__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! @ionic/angular */ 80476);
/* harmony import */ var _search_routing_module__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./search-routing.module */ 19730);
/* harmony import */ var _search_page__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./search.page */ 75105);







let SearchPageModule = class SearchPageModule {
};
SearchPageModule = (0,tslib__WEBPACK_IMPORTED_MODULE_2__.__decorate)([
    (0,_angular_core__WEBPACK_IMPORTED_MODULE_3__.NgModule)({
        imports: [
            _angular_common__WEBPACK_IMPORTED_MODULE_4__.CommonModule,
            _angular_forms__WEBPACK_IMPORTED_MODULE_5__.FormsModule,
            _ionic_angular__WEBPACK_IMPORTED_MODULE_6__.IonicModule,
            _search_routing_module__WEBPACK_IMPORTED_MODULE_0__.SearchPageRoutingModule
        ],
        declarations: [_search_page__WEBPACK_IMPORTED_MODULE_1__.SearchPage]
    })
], SearchPageModule);



/***/ }),

/***/ 75105:
/*!***************************************!*\
  !*** ./src/app/search/search.page.ts ***!
  \***************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "SearchPage": () => (/* binding */ SearchPage)
/* harmony export */ });
/* harmony import */ var tslib__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! tslib */ 64762);
/* harmony import */ var _raw_loader_search_page_html__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! !raw-loader!./search.page.html */ 74173);
/* harmony import */ var _search_page_scss__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./search.page.scss */ 7802);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! @angular/core */ 37716);
/* harmony import */ var _angular_router__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! @angular/router */ 39895);
/* harmony import */ var _ionic_native_network_ngx__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @ionic-native/network/ngx */ 75592);
/* harmony import */ var _services_sql_service__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ../services/sql.service */ 24210);
/* harmony import */ var _services_hht_database_service__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ../services/hht-database.service */ 95601);
/* harmony import */ var _services_loadercontroller_service__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! ../services/loadercontroller.service */ 27359);









let SearchPage = class SearchPage {
    constructor(router, network, api, LoadingService, sqlservice) {
        this.router = router;
        this.network = network;
        this.api = api;
        this.LoadingService = LoadingService;
        this.sqlservice = sqlservice;
        this.datapush = [];
        this.datapush3 = [];
        this.datapush2 = [];
        this.searchtext = '';
    }
    ngOnInit() {
    }
    btnExit() {
        this.router.navigate(['/dashboard']);
    }
    search(ev) {
        this.datapush = [];
        console.log(ev);
        if (this.searchtext != '') {
            this.LoadingService.present();
            if (this.network.type != "none" && this.NetworkMode == "online") {
                this.api.searchdata({
                    Id: ev,
                    WareHouseId: this.warehousedetails.Wid
                }).subscribe((res) => {
                    console.log(res);
                    if (res.status == "success") {
                        this.LoadingService.dismiss();
                        for (let i = 0; i < res.DetailsData.length; i++) {
                            this.datapush.push(res.DetailsData[i]);
                            if ((i + 1) == res.DetailsData.length) {
                                this.datapusharray = this.datapush;
                            }
                        }
                    }
                    else {
                        this.LoadingService.dismiss();
                        alert("Data Not Exists.");
                    }
                });
            }
            else {
                this.LoadingService.present();
                this.sqlservice.gettblPalletMainsearch(ev, this.warehousedetails.Wid).then((res1) => {
                    if (res1.rows.length == "0") {
                        this.secondapi(ev);
                    }
                    else {
                        for (let i = 0; i < res1.rows.length; i++) {
                            if ((i + 1) == res1.rows.length) {
                                this.sqlservice.gettblPalletMainsearch1(res1.rows.item(0).Header).then((res) => {
                                    for (let k = 0; k < res.rows.length; k++) {
                                        this.datapush.push(res.rows.item(k));
                                        if ((k + 1) == res.rows.length) {
                                            this.LoadingService.dismiss();
                                            this.datapusharray = this.datapush;
                                        }
                                    }
                                });
                            }
                        }
                    }
                });
            }
        }
        else {
            alert("Please Enter Data.");
        }
    }
    secondapi(ev) {
        this.sqlservice.getdatafromtablinboundandsearch(ev, this.warehousedetails.Wid).then((res1) => {
            if (res1.rows.length == "0") {
                this.sqlservice.getdatafromtablinboundandsearch1(ev, this.warehousedetails.Wid).then((res1) => {
                    if (res1.rows.length == "0") {
                        this.LoadingService.dismiss();
                        alert("Data Not Exists.");
                    }
                    else {
                        for (let i = 0; i < res1.rows.length; i++) {
                            if ((i + 1) == res1.rows.length) {
                                this.sqlservice.getdatafromdetailsheader(res1.rows.item(0).Header).then((res) => {
                                    for (let k = 0; k < res.rows.length; k++) {
                                        this.datapush.push(res.rows.item(k));
                                        if ((k + 1) == res.rows.length) {
                                            this.LoadingService.dismiss();
                                            this.datapusharray = this.datapush;
                                        }
                                    }
                                });
                            }
                        }
                    }
                });
            }
            else {
                for (let i = 0; i < res1.rows.length; i++) {
                    if ((i + 1) == res1.rows.length) {
                        this.sqlservice.getdatafromdetailsheader(res1.rows.item(0).Header).then((res) => {
                            for (let k = 0; k < res.rows.length; k++) {
                                this.datapush.push(res.rows.item(k));
                                if ((k + 1) == res.rows.length) {
                                    this.LoadingService.dismiss();
                                    this.datapusharray = this.datapush;
                                }
                            }
                        });
                    }
                }
            }
        });
    }
    ionViewWillEnter() {
        this.warehousedetails = JSON.parse(localStorage.getItem("warehouse"));
        this.sqlservice.gettblCodePrefixesbywarehouseid(this.warehousedetails.Wid).then((res) => {
            console.log(res.rows.length);
            if (res.rows.length == "0") {
                this.checkdetails = [];
            }
            else {
                this.checkdetails = [];
                for (var i = 0; i < res.rows.length; i++) {
                    console.log(res.rows.item(i));
                    this.checkdetails.push(res.rows.item(i));
                    if ((i + 1) == res.rows.length) {
                        this.detailscodeprefix = this.checkdetails[0];
                        let e = this.detailscodeprefix;
                        this.NetworkMode = e.NetworkMode;
                    }
                }
            }
        });
    }
};
SearchPage.ctorParameters = () => [
    { type: _angular_router__WEBPACK_IMPORTED_MODULE_6__.Router },
    { type: _ionic_native_network_ngx__WEBPACK_IMPORTED_MODULE_2__.Network },
    { type: _services_hht_database_service__WEBPACK_IMPORTED_MODULE_4__.HhtDatabaseService },
    { type: _services_loadercontroller_service__WEBPACK_IMPORTED_MODULE_5__.LoadercontrollerService },
    { type: _services_sql_service__WEBPACK_IMPORTED_MODULE_3__.SqlService }
];
SearchPage = (0,tslib__WEBPACK_IMPORTED_MODULE_7__.__decorate)([
    (0,_angular_core__WEBPACK_IMPORTED_MODULE_8__.Component)({
        selector: 'app-search',
        template: _raw_loader_search_page_html__WEBPACK_IMPORTED_MODULE_0__.default,
        styles: [_search_page_scss__WEBPACK_IMPORTED_MODULE_1__.default]
    })
], SearchPage);



/***/ }),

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

/***/ 7802:
/*!*****************************************!*\
  !*** ./src/app/search/search.page.scss ***!
  \*****************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (__WEBPACK_DEFAULT_EXPORT__)
/* harmony export */ });
/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = (".contentbg {\n  --background:#9c3dcc8a ;\n}\n\n.ionbtn1 {\n  float: right;\n}\n\n.bgcolor {\n  background: white;\n}\n\n.footerbg {\n  background: cornsilk;\n}\n/*# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbInNlYXJjaC5wYWdlLnNjc3MiXSwibmFtZXMiOltdLCJtYXBwaW5ncyI6IkFBQUE7RUFDSSx1QkFBQTtBQUNKOztBQUNBO0VBQ0ksWUFBQTtBQUVKOztBQUFBO0VBQ0ksaUJBQUE7QUFHSjs7QUFEQTtFQUNJLG9CQUFBO0FBSUoiLCJmaWxlIjoic2VhcmNoLnBhZ2Uuc2NzcyIsInNvdXJjZXNDb250ZW50IjpbIi5jb250ZW50Ymd7XG4gICAgLS1iYWNrZ3JvdW5kOiM5YzNkY2M4YVxufVxuLmlvbmJ0bjF7XG4gICAgZmxvYXQ6IHJpZ2h0O1xufVxuLmJnY29sb3J7XG4gICAgYmFja2dyb3VuZDogd2hpdGU7XG59XG4uZm9vdGVyYmd7XG4gICAgYmFja2dyb3VuZDogY29ybnNpbGs7XG59Il19 */");

/***/ }),

/***/ 74173:
/*!*******************************************************************************!*\
  !*** ./node_modules/raw-loader/dist/cjs.js!./src/app/search/search.page.html ***!
  \*******************************************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (__WEBPACK_DEFAULT_EXPORT__)
/* harmony export */ });
/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = ("<ion-header>\n  <ion-toolbar class=\"toolbarbg\">\n    <ion-title>Search</ion-title>\n  </ion-toolbar>\n  </ion-header>\n<ion-content>\n<ion-row>\n  <ion-col size=\"4\"><p style=\"text-align: center;\">Input / Search</p></ion-col>\n  <ion-col size=\"8\">\n    <ion-input  class=\"ionselectborder bgcolor\" [(ngModel)]='searchtext' (keyup.enter)=\"search(this.searchtext)\"  type=\"text\">\n   </ion-input>   \n  </ion-col>\n</ion-row>\n<div>  \n  <ion-row class=\"ionrowborder1 width100\" *ngFor=\"let data of this.datapusharray;let i=index;\"> \n    <ion-col size=\"2\" class=\"ioncolborderleft\">{{i}}</ion-col>\n    <ion-col size=\"5\" *ngIf=\"data.OuterId\">{{data.OuterId}}</ion-col>\n    <ion-col size=\"5\" *ngIf=\"data.InnerId\">{{data.InnerId}}</ion-col>\n  </ion-row> \n</div>\n</ion-content>\n<ion-footer class=\"footerbg\">\n  <div class=\"btn-group\" style=\"padding-right: 7px;\">\n      <ion-button (click)=\"btnExit()\"  class=\"ionbtn1 ionredbutton\">\n        <ion-icon name=\"close-outline\"></ion-icon>\n      </ion-button>\n  </div>\n</ion-footer>");

/***/ })

}]);
//# sourceMappingURL=src_app_search_search_module_ts.js.map