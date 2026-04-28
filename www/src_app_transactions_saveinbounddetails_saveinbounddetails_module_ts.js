(self["webpackChunkhht"] = self["webpackChunkhht"] || []).push([["src_app_transactions_saveinbounddetails_saveinbounddetails_module_ts"],{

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

/***/ 42624:
/*!**************************************************************************************!*\
  !*** ./src/app/transactions/saveinbounddetails/saveinbounddetails-routing.module.ts ***!
  \**************************************************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "SaveinbounddetailsPageRoutingModule": () => (/* binding */ SaveinbounddetailsPageRoutingModule)
/* harmony export */ });
/* harmony import */ var tslib__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! tslib */ 64762);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @angular/core */ 37716);
/* harmony import */ var _angular_router__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @angular/router */ 39895);
/* harmony import */ var _saveinbounddetails_page__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./saveinbounddetails.page */ 84845);




const routes = [
    {
        path: '',
        component: _saveinbounddetails_page__WEBPACK_IMPORTED_MODULE_0__.SaveinbounddetailsPage
    }
];
let SaveinbounddetailsPageRoutingModule = class SaveinbounddetailsPageRoutingModule {
};
SaveinbounddetailsPageRoutingModule = (0,tslib__WEBPACK_IMPORTED_MODULE_1__.__decorate)([
    (0,_angular_core__WEBPACK_IMPORTED_MODULE_2__.NgModule)({
        imports: [_angular_router__WEBPACK_IMPORTED_MODULE_3__.RouterModule.forChild(routes)],
        exports: [_angular_router__WEBPACK_IMPORTED_MODULE_3__.RouterModule],
    })
], SaveinbounddetailsPageRoutingModule);



/***/ }),

/***/ 11195:
/*!******************************************************************************!*\
  !*** ./src/app/transactions/saveinbounddetails/saveinbounddetails.module.ts ***!
  \******************************************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "SaveinbounddetailsPageModule": () => (/* binding */ SaveinbounddetailsPageModule)
/* harmony export */ });
/* harmony import */ var tslib__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! tslib */ 64762);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @angular/core */ 37716);
/* harmony import */ var _angular_common__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! @angular/common */ 38583);
/* harmony import */ var _angular_forms__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! @angular/forms */ 3679);
/* harmony import */ var _ionic_angular__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! @ionic/angular */ 80476);
/* harmony import */ var _saveinbounddetails_routing_module__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./saveinbounddetails-routing.module */ 42624);
/* harmony import */ var _saveinbounddetails_page__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./saveinbounddetails.page */ 84845);







let SaveinbounddetailsPageModule = class SaveinbounddetailsPageModule {
};
SaveinbounddetailsPageModule = (0,tslib__WEBPACK_IMPORTED_MODULE_2__.__decorate)([
    (0,_angular_core__WEBPACK_IMPORTED_MODULE_3__.NgModule)({
        imports: [
            _angular_common__WEBPACK_IMPORTED_MODULE_4__.CommonModule,
            _angular_forms__WEBPACK_IMPORTED_MODULE_5__.FormsModule,
            _ionic_angular__WEBPACK_IMPORTED_MODULE_6__.IonicModule,
            _saveinbounddetails_routing_module__WEBPACK_IMPORTED_MODULE_0__.SaveinbounddetailsPageRoutingModule
        ],
        declarations: [_saveinbounddetails_page__WEBPACK_IMPORTED_MODULE_1__.SaveinbounddetailsPage],
        schemas: [
            _angular_core__WEBPACK_IMPORTED_MODULE_3__.CUSTOM_ELEMENTS_SCHEMA
        ]
    })
], SaveinbounddetailsPageModule);



/***/ }),

/***/ 84845:
/*!****************************************************************************!*\
  !*** ./src/app/transactions/saveinbounddetails/saveinbounddetails.page.ts ***!
  \****************************************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "SaveinbounddetailsPage": () => (/* binding */ SaveinbounddetailsPage)
/* harmony export */ });
/* harmony import */ var tslib__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! tslib */ 64762);
/* harmony import */ var _raw_loader_saveinbounddetails_page_html__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! !raw-loader!./saveinbounddetails.page.html */ 63399);
/* harmony import */ var _saveinbounddetails_page_scss__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./saveinbounddetails.page.scss */ 16249);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! @angular/core */ 37716);
/* harmony import */ var _ionic_native_network_ngx__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @ionic-native/network/ngx */ 75592);
/* harmony import */ var _ionic_angular__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! @ionic/angular */ 80476);
/* harmony import */ var src_app_services_hht_database_service__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! src/app/services/hht-database.service */ 95601);
/* harmony import */ var _services_sql_service__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ../../services/sql.service */ 24210);
/* harmony import */ var _services_loadercontroller_service__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! ../../services/loadercontroller.service */ 27359);









let SaveinbounddetailsPage = class SaveinbounddetailsPage {
    constructor(network, sqlservice, api, loadingservice, modal) {
        this.network = network;
        this.sqlservice = sqlservice;
        this.api = api;
        this.loadingservice = loadingservice;
        this.modal = modal;
        this.value1 = [];
        this.checkdetails = [];
        this.header = "";
    }
    ngOnInit() {
    }
    btnYes() {
        this.loadingservice.present();
        if (this.network.type != "none" && this.NetworkMode == "online") {
            this.userlogindetails = JSON.parse(localStorage.getItem("warehouseloginDetails"));
            let outerid = this.outerid;
            let itemid = localStorage.getItem("productid");
            var today = new Date();
            var date = today.getFullYear() + '-' + (today.getMonth() + 1) + '-' + today.getDate();
            var time = today.getHours() + ':' + today.getMinutes() + ':' + today.getSeconds();
            console.log(date + ' ' + time);
            this.createdon = date + ' ' + time;
            let dataserver = {
                Header: this.header,
                Itemid: itemid,
                PickDate: this.createdon,
                OuterId: outerid,
                UserName: this.userlogindetails.UserName,
                WareHouseId: this.warehousedetails.Wid,
                StoreLocation: this.warehousedetails.StoreLocation,
                InnerId: this.value1
            };
            console.log(dataserver);
            debugger;
            this.api.checkinboundmain(dataserver).subscribe((resfromserver) => {
                console.log(resfromserver);
                let IsUpdated = 1;
                debugger;
                this.sqlservice.inserttblInBoundMain(this.header, itemid, outerid, this.warehousedetails.Wid, this.userlogindetails.UserName, this.warehousedetails.StoreLocation, IsUpdated).then((res) => {
                    debugger;
                    console.log(res);
                    console.log(res.insertId);
                    // let header=res.insertId;
                    for (let i = 0; i < this.value1.length; i++) {
                        console.log(this.header, this.value1[i], (i + 1));
                        this.sqlservice.inserttblInBoundDetail(this.header, this.value1[i], (i + 1)).then((res) => {
                        }).catch((err) => {
                            console.log(err);
                        });
                        if ((i + 1) == this.value1.length) {
                            this.loadingservice.dismiss();
                            this.sqlservice.updatecompanies(this.Header + 1, this.warehousedetails.Wid);
                            let sessioncount = Number(this.data) + 1;
                            console.log(sessioncount);
                            localStorage.removeItem("inneridSavedLocal");
                            localStorage.setItem("sessioncount", JSON.stringify(sessioncount));
                            this.modal.dismiss({
                                'dismissed': true,
                                componentProps: { clearouterid: "true" },
                            });
                        }
                    }
                }).catch((err) => {
                    console.log(err);
                });
            }, err => {
                this.loadingservice.dismiss();
                alert("Please Try Again.");
            });
        }
        else {
            this.userlogindetails = JSON.parse(localStorage.getItem("warehouseloginDetails"));
            let IsUpdated = 0;
            let outerid = this.outerid;
            let itemid = localStorage.getItem("productid");
            debugger;
            this.sqlservice.inserttblInBoundMain(this.header, itemid, outerid, this.warehousedetails.Wid, this.userlogindetails.UserName, this.warehousedetails.StoreLocation, IsUpdated).then((res) => {
                debugger;
                console.log(res);
                console.log(res.insertId);
                //  let header=res.insertId; 
                for (let i = 0; i < this.value1.length; i++) {
                    debugger;
                    this.sqlservice.inserttblInBoundDetail(this.header, this.value1[i], (i + 1)).then((res) => {
                    }).catch((err) => {
                        console.log(err);
                    });
                    if ((i + 1) == this.value1.length) {
                        // alert("saved...");
                        this.loadingservice.dismiss();
                        let sessioncount = Number(this.data) + 1;
                        console.log(sessioncount);
                        localStorage.removeItem("inneridSavedLocal");
                        localStorage.setItem("sessioncount", JSON.stringify(sessioncount));
                        this.sqlservice.updatecompanies(this.Header + 1, this.warehousedetails.Wid);
                        this.modal.dismiss({
                            'dismissed': true,
                            componentProps: { clearouterid: "true" },
                        });
                    }
                }
            }).catch((err) => {
                console.log(err);
            });
        }
    }
    btnNo() {
        this.modal.dismiss({
            'dismissed': true,
            componentProps: { Notopenionviewwillenter: "true" },
        });
    }
    ionViewWillEnter() {
        // this.button.el.focus();
        console.log(JSON.parse(this.value));
        this.inneridlength = JSON.parse(this.value);
        this.length = this.inneridlength.length;
        console.log(this.length, "this.value.length");
        console.log(this.network.type);
        this.warehousedetails = JSON.parse(localStorage.getItem("warehouse"));
        console.log(this.warehousedetails, "this.warehousedetails");
        for (let i = 0; i < this.length; i++) {
            this.value1.push(this.inneridlength[i].innerid);
            console.log(this.value1);
        }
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
        this.sqlservice.gettblCodePrefixeswid(this.warehousedetails.Wid).then((warehousedata) => {
            this.HeaderPrefix = warehousedata.rows.item(0).HeaderPrefix;
            this.Header = warehousedata.rows.item(0).Header;
            this.header = this.HeaderPrefix + this.Header;
            // this.txt = this.HeaderPrefix;
            // this.numb = this.txt.match(/\d/g);
            // this.numb = this.numb.join("");
            // console.log(this.numb);
            // this.header=this.numb;
            console.log(this.header + 1);
        });
    }
};
SaveinbounddetailsPage.ctorParameters = () => [
    { type: _ionic_native_network_ngx__WEBPACK_IMPORTED_MODULE_2__.Network },
    { type: _services_sql_service__WEBPACK_IMPORTED_MODULE_4__.SqlService },
    { type: src_app_services_hht_database_service__WEBPACK_IMPORTED_MODULE_3__.HhtDatabaseService },
    { type: _services_loadercontroller_service__WEBPACK_IMPORTED_MODULE_5__.LoadercontrollerService },
    { type: _ionic_angular__WEBPACK_IMPORTED_MODULE_6__.ModalController }
];
SaveinbounddetailsPage.propDecorators = {
    value: [{ type: _angular_core__WEBPACK_IMPORTED_MODULE_7__.Input }],
    data: [{ type: _angular_core__WEBPACK_IMPORTED_MODULE_7__.Input }],
    outerid: [{ type: _angular_core__WEBPACK_IMPORTED_MODULE_7__.Input }],
    button: [{ type: _angular_core__WEBPACK_IMPORTED_MODULE_7__.ViewChild, args: [_ionic_angular__WEBPACK_IMPORTED_MODULE_6__.IonButton,] }]
};
SaveinbounddetailsPage = (0,tslib__WEBPACK_IMPORTED_MODULE_8__.__decorate)([
    (0,_angular_core__WEBPACK_IMPORTED_MODULE_7__.Component)({
        selector: 'app-saveinbounddetails',
        template: _raw_loader_saveinbounddetails_page_html__WEBPACK_IMPORTED_MODULE_0__.default,
        styles: [_saveinbounddetails_page_scss__WEBPACK_IMPORTED_MODULE_1__.default]
    })
], SaveinbounddetailsPage);



/***/ }),

/***/ 16249:
/*!******************************************************************************!*\
  !*** ./src/app/transactions/saveinbounddetails/saveinbounddetails.page.scss ***!
  \******************************************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (__WEBPACK_DEFAULT_EXPORT__)
/* harmony export */ });
/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = ("\n/*# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbXSwibmFtZXMiOltdLCJtYXBwaW5ncyI6IiIsImZpbGUiOiJzYXZlaW5ib3VuZGRldGFpbHMucGFnZS5zY3NzIn0= */");

/***/ }),

/***/ 63399:
/*!********************************************************************************************************************!*\
  !*** ./node_modules/raw-loader/dist/cjs.js!./src/app/transactions/saveinbounddetails/saveinbounddetails.page.html ***!
  \********************************************************************************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (__WEBPACK_DEFAULT_EXPORT__)
/* harmony export */ });
/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = ("<ion-header >\n  <ion-toolbar class=\"toolbarbg\">\n    <ion-title >Inbound</ion-title>\n  </ion-toolbar>\n</ion-header>\n\n<ion-content>\n  <ion-row>\n    <!-- <ion-col size=\"3\"></ion-col> -->\n    <ion-col><h3 style=\"text-align: center;font-weight:bold;\">Save?</h3></ion-col>\n  </ion-row>\n \n <p style=\"text-align: center;\">\n   <ion-button (keyup.enter)=\"btnYes()\" class=\"btnText iongreenbutton\" (click)=\"btnYes()\">\n    <ion-icon name=\"checkmark-outline\"></ion-icon>\n\n   </ion-button>\n   <ion-button class=\"btnText ionredbutton\" (click)=\"btnNo()\">\n\n    <ion-icon name=\"close-outline\"></ion-icon>\n\n   </ion-button>\n </p>\n</ion-content>\n");

/***/ })

}]);
//# sourceMappingURL=src_app_transactions_saveinbounddetails_saveinbounddetails_module_ts.js.map