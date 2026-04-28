(self["webpackChunkhht"] = self["webpackChunkhht"] || []).push([["src_app_masters_products_products_module_ts"],{

/***/ 58801:
/*!*************************************************************!*\
  !*** ./src/app/masters/products/products-routing.module.ts ***!
  \*************************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "ProductsPageRoutingModule": () => (/* binding */ ProductsPageRoutingModule)
/* harmony export */ });
/* harmony import */ var tslib__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! tslib */ 64762);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @angular/core */ 37716);
/* harmony import */ var _angular_router__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @angular/router */ 39895);
/* harmony import */ var _products_page__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./products.page */ 34385);




const routes = [
    {
        path: '',
        component: _products_page__WEBPACK_IMPORTED_MODULE_0__.ProductsPage
    }
];
let ProductsPageRoutingModule = class ProductsPageRoutingModule {
};
ProductsPageRoutingModule = (0,tslib__WEBPACK_IMPORTED_MODULE_1__.__decorate)([
    (0,_angular_core__WEBPACK_IMPORTED_MODULE_2__.NgModule)({
        imports: [_angular_router__WEBPACK_IMPORTED_MODULE_3__.RouterModule.forChild(routes)],
        exports: [_angular_router__WEBPACK_IMPORTED_MODULE_3__.RouterModule],
    })
], ProductsPageRoutingModule);



/***/ }),

/***/ 8820:
/*!*****************************************************!*\
  !*** ./src/app/masters/products/products.module.ts ***!
  \*****************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "ProductsPageModule": () => (/* binding */ ProductsPageModule)
/* harmony export */ });
/* harmony import */ var tslib__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! tslib */ 64762);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! @angular/core */ 37716);
/* harmony import */ var _angular_common__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! @angular/common */ 38583);
/* harmony import */ var _angular_forms__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! @angular/forms */ 3679);
/* harmony import */ var _ionic_angular__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! @ionic/angular */ 80476);
/* harmony import */ var _products_routing_module__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./products-routing.module */ 58801);
/* harmony import */ var _products_page__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./products.page */ 34385);
/* harmony import */ var ng2_search_filter__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ng2-search-filter */ 44981);








let ProductsPageModule = class ProductsPageModule {
};
ProductsPageModule = (0,tslib__WEBPACK_IMPORTED_MODULE_3__.__decorate)([
    (0,_angular_core__WEBPACK_IMPORTED_MODULE_4__.NgModule)({
        imports: [
            _angular_common__WEBPACK_IMPORTED_MODULE_5__.CommonModule,
            _angular_forms__WEBPACK_IMPORTED_MODULE_6__.FormsModule,
            _ionic_angular__WEBPACK_IMPORTED_MODULE_7__.IonicModule,
            _products_routing_module__WEBPACK_IMPORTED_MODULE_0__.ProductsPageRoutingModule,
            ng2_search_filter__WEBPACK_IMPORTED_MODULE_2__.Ng2SearchPipeModule,
            _angular_forms__WEBPACK_IMPORTED_MODULE_6__.ReactiveFormsModule
        ],
        declarations: [_products_page__WEBPACK_IMPORTED_MODULE_1__.ProductsPage]
    })
], ProductsPageModule);



/***/ }),

/***/ 34385:
/*!***************************************************!*\
  !*** ./src/app/masters/products/products.page.ts ***!
  \***************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "ProductsPage": () => (/* binding */ ProductsPage)
/* harmony export */ });
/* harmony import */ var tslib__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! tslib */ 64762);
/* harmony import */ var _raw_loader_products_page_html__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! !raw-loader!./products.page.html */ 51184);
/* harmony import */ var _products_page_scss__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./products.page.scss */ 20899);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_9__ = __webpack_require__(/*! @angular/core */ 37716);
/* harmony import */ var _angular_router__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! @angular/router */ 39895);
/* harmony import */ var _ionic_angular__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! @ionic/angular */ 80476);
/* harmony import */ var src_app_services_hht_database_service__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! src/app/services/hht-database.service */ 95601);
/* harmony import */ var src_app_services_loadercontroller_service__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! src/app/services/loadercontroller.service */ 27359);
/* harmony import */ var _services_sql_service__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ../../services/sql.service */ 24210);
/* harmony import */ var _editproduct_editproduct_page__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! ../editproduct/editproduct.page */ 70874);










let ProductsPage = class ProductsPage {
    constructor(router, alertController, Modal, sqlservice, api, loaderservice) {
        this.router = router;
        this.alertController = alertController;
        this.Modal = Modal;
        this.sqlservice = sqlservice;
        this.api = api;
        this.loaderservice = loaderservice;
        this.length = 0;
        this.productsdata = [];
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
            if (this.Products.length == 1000) {
                event.target.disabled = true;
            }
        }, 500);
    }
    btnEdit() {
        return (0,tslib__WEBPACK_IMPORTED_MODULE_6__.__awaiter)(this, void 0, void 0, function* () {
            if (this.selecteddata == '') {
                alert("please select edit storeLocation.");
            }
            else {
                const modal = yield this.Modal.create({
                    component: _editproduct_editproduct_page__WEBPACK_IMPORTED_MODULE_5__.EditproductPage,
                    cssClass: 'editproductpage',
                    componentProps: { value: JSON.stringify(this.selecteddata) },
                });
                let dataReturned;
                //ondismiss parent page refresh  
                modal.onDidDismiss().then((modalData) => {
                    dataReturned = modalData.data;
                    console.log(dataReturned.dismissed);
                    if (modalData.data.componentProps.closebtn == "true") {
                    }
                    else {
                        this.ionViewWillEnter();
                    }
                });
                return yield modal.present();
            }
        });
    }
    btnImport() {
        this.sqlservice.getcountofproducts().then((rescount) => {
            console.log(rescount.rows.item(0).count, "rescount.rows.count");
            if (rescount.rows.item(0).count == "0") {
                this.loaderservice.present();
                this.sqlservice.deletetblproducts().then((delres) => {
                    this.api.getProducts().subscribe((res) => {
                        console.log(res);
                        if (res.status == "success") {
                            this.Products = res.products;
                            this.length = this.Products.length;
                            debugger;
                            for (let i = 0; i < this.length; i++) {
                                console.log(this.Products[i]);
                                this.sqlservice.inserttblproducts(this.Products[i]).then((res) => {
                                });
                                if ((i + 1) == this.length) {
                                    // this.ionViewWillEnter();
                                    alert("Products Imported Successfully..");
                                    this.loaderservice.dismiss();
                                }
                            }
                        }
                    }, err => {
                        console.log(err);
                        this.loaderservice.dismiss();
                    });
                });
            }
            else {
                this.loaderservice.present();
                this.api.getProducts().subscribe((res) => {
                    console.log(res.products);
                    if (res.status == "success") {
                        this.Products = res.products;
                        this.Productsforcompare = res.products;
                        this.length = this.Products.length;
                        // remove same data from two arrays
                        const array1 = this.Productsforcompare;
                        const array2 = this.Productsnewcompare2;
                        const array3 = array1.filter(entry1 => !array2.some(entry2 => entry1.ProductID === entry2.ProductId));
                        console.log(array3);
                        // end remove same data from two arrays
                        if (array3.length == "0") {
                            console.log("Bhavani");
                            this.loaderservice.dismiss();
                        }
                        else {
                            for (let i = 0; i < array3.length; i++) {
                                console.log(array3[i]);
                                this.sqlservice.inserttblproducts(array3[i]).then((res) => {
                                });
                                if ((i + 1) == array3.length) {
                                    // this.ionViewWillEnter();
                                    alert("Products Imported Successfully..");
                                    this.loaderservice.dismiss();
                                }
                            }
                        }
                    }
                    else {
                        this.loaderservice.dismiss();
                    }
                }, err => {
                    console.log(err);
                    this.loaderservice.dismiss();
                });
            }
        });
    }
    ionViewWillEnter() {
        this.loaderservice.present();
        this.sqlservice.gettblproducts().then((res) => {
            if (res.rows.length == "0") {
                this.Products = [];
                this.loaderservice.dismiss();
            }
            else {
                this.productsdata = [];
                for (var i = 0; i < res.rows.length; i++) {
                    this.productsdata.push(res.rows.item(i));
                    if (res.rows.length == (i + 1)) {
                        this.Products = this.productsdata;
                        this.Productsnewcompare2 = this.productsdata;
                        this.length = res.rows.length;
                        this.loaderservice.dismiss();
                    }
                }
            }
        });
    }
    select(data) {
        this.Products.map((e) => {
            if (e.ProductCode == data.ProductCode) {
                if (e.selected == true) {
                    e.selected = false;
                    this.selecteddata = '';
                }
                else {
                    e.selected = true;
                    this.selecteddata = e;
                    console.log(this.selecteddata, "this.selecteddata");
                }
            }
            else {
                e.selected = false;
            }
        });
    }
    btnimportalert() {
        return (0,tslib__WEBPACK_IMPORTED_MODULE_6__.__awaiter)(this, void 0, void 0, function* () {
            const alert = yield this.alertController.create({
                header: 'Import?',
                buttons: [{
                        text: 'cancel'
                    }, {
                        text: 'ok',
                        handler: () => {
                            this.btnImport();
                        }
                    }]
            });
            yield alert.present();
        });
    }
};
ProductsPage.ctorParameters = () => [
    { type: _angular_router__WEBPACK_IMPORTED_MODULE_7__.Router },
    { type: _ionic_angular__WEBPACK_IMPORTED_MODULE_8__.AlertController },
    { type: _ionic_angular__WEBPACK_IMPORTED_MODULE_8__.ModalController },
    { type: _services_sql_service__WEBPACK_IMPORTED_MODULE_4__.SqlService },
    { type: src_app_services_hht_database_service__WEBPACK_IMPORTED_MODULE_2__.HhtDatabaseService },
    { type: src_app_services_loadercontroller_service__WEBPACK_IMPORTED_MODULE_3__.LoadercontrollerService }
];
ProductsPage.propDecorators = {
    infiniteScroll: [{ type: _angular_core__WEBPACK_IMPORTED_MODULE_9__.ViewChild, args: [_ionic_angular__WEBPACK_IMPORTED_MODULE_8__.IonInfiniteScroll,] }]
};
ProductsPage = (0,tslib__WEBPACK_IMPORTED_MODULE_6__.__decorate)([
    (0,_angular_core__WEBPACK_IMPORTED_MODULE_9__.Component)({
        selector: 'app-products',
        template: _raw_loader_products_page_html__WEBPACK_IMPORTED_MODULE_0__.default,
        styles: [_products_page_scss__WEBPACK_IMPORTED_MODULE_1__.default]
    })
], ProductsPage);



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

/***/ 20899:
/*!*****************************************************!*\
  !*** ./src/app/masters/products/products.page.scss ***!
  \*****************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (__WEBPACK_DEFAULT_EXPORT__)
/* harmony export */ });
/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = ("\n/*# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbXSwibmFtZXMiOltdLCJtYXBwaW5ncyI6IiIsImZpbGUiOiJwcm9kdWN0cy5wYWdlLnNjc3MifQ== */");

/***/ }),

/***/ 51184:
/*!*******************************************************************************************!*\
  !*** ./node_modules/raw-loader/dist/cjs.js!./src/app/masters/products/products.page.html ***!
  \*******************************************************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (__WEBPACK_DEFAULT_EXPORT__)
/* harmony export */ });
/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = ("<ion-header>\n  <ion-toolbar class=\"toolbarbg\">\n    <ion-title>Products</ion-title>\n  </ion-toolbar>\n  <ion-toolbar>\n    <ion-searchbar class=\"serach\" placeholder=\"Filter Products\" [(ngModel)]=\"term\" animated=\"true\"></ion-searchbar>\n  </ion-toolbar>\n\n    <div>\n  <ion-row class=\"ionrowborder\">\n    <ion-col size=\"8\" class=\"ioncolborderleft\">Product</ion-col>\n    <ion-col size=\"4\">Code</ion-col>\n  </ion-row>\n</div>\n</ion-header>\n\n<ion-content> \n  <!-- <ion-infinite-scroll threshold=\"100px\" (ionInfinite)=\"loadData($event)\">\n    <ion-infinite-scroll-content\n      loadingSpinner=\"bubbles\"\n      loadingText=\"Loading more data...\"> -->\n      <ion-row class=\"ionrowborder1\" *ngFor=\"let product of Products | filter:term\" (click)=\"select(product)\" [ngStyle]=\"product.selected==true && {'background': '#ff7563'}\">\n        <ion-col size=\"8\" class=\"ioncolborderleft\">{{product.ProductName}}</ion-col>\n        <ion-col size=\"4\">{{product.ProductCode}}</ion-col>\n      </ion-row>\n    <!-- </ion-infinite-scroll-content>\n  </ion-infinite-scroll>  -->\n</ion-content>\n<ion-footer>\n  <ion-row>\n    <p>Total Products: {{this.length}}</p>\n  </ion-row>\n    <div class=\"btn-group\" style=\"float: left;\">\n      <ion-button class=\"ionbtn fontsizebtn\" (click)=\"btnEdit()\">\n        <ion-icon name=\"create-outline\"></ion-icon>\n\n      </ion-button>\n      <ion-button class=\"ionbtn1 iongreenbutton\"  (click)=\"btnimportalert()\">\n        <ion-icon name=\"download-outline\"></ion-icon>\n      </ion-button>\n    </div>\n    <div class=\"btn-group\" style=\"float: right;\">\n      <ion-button class=\"ionbtn ionredbutton\"  (click)=\"btnExit()\">\n        <ion-icon name=\"close-outline\"></ion-icon>\n      </ion-button>\n    </div>\n</ion-footer>");

/***/ })

}]);
//# sourceMappingURL=src_app_masters_products_products_module_ts.js.map