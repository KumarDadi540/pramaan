(self["webpackChunkhht"] = self["webpackChunkhht"] || []).push([["default-src_app_pallet_savepalletdetails_savepalletdetails_page_ts"],{

/***/ 55070:
/*!********************************************************************!*\
  !*** ./src/app/pallet/savepalletdetails/savepalletdetails.page.ts ***!
  \********************************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "SavepalletdetailsPage": () => (/* binding */ SavepalletdetailsPage)
/* harmony export */ });
/* harmony import */ var tslib__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! tslib */ 64762);
/* harmony import */ var _raw_loader_savepalletdetails_page_html__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! !raw-loader!./savepalletdetails.page.html */ 69570);
/* harmony import */ var _savepalletdetails_page_scss__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./savepalletdetails.page.scss */ 19290);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! @angular/core */ 37716);
/* harmony import */ var _ionic_native_network_ngx__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @ionic-native/network/ngx */ 75592);
/* harmony import */ var _services_sql_service__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ../../services/sql.service */ 24210);
/* harmony import */ var _ionic_angular__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! @ionic/angular */ 80476);
/* harmony import */ var _services_hht_database_service__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ../../services/hht-database.service */ 95601);
/* harmony import */ var _services_loadercontroller_service__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! ../../services/loadercontroller.service */ 27359);









let SavepalletdetailsPage = class SavepalletdetailsPage {
    constructor(network, modal, api, loadingservice, sqlservice) {
        this.network = network;
        this.modal = modal;
        this.api = api;
        this.loadingservice = loadingservice;
        this.sqlservice = sqlservice;
        this.value1 = [];
        this.checkdetails = [];
    }
    ngOnInit() {
    }
    btnYes() {
        this.loadingservice.present();
        if (this.network.type != "none" && this.NetworkMode == "online") {
            this.userlogindetails = JSON.parse(localStorage.getItem("warehouseloginDetails"));
            var today = new Date();
            var date = today.getFullYear() + '-' + (today.getMonth() + 1) + '-' + today.getDate();
            var time = today.getHours() + ':' + today.getMinutes() + ':' + today.getSeconds();
            console.log(date + ' ' + time);
            this.createdon = date + ' ' + time;
            let dataserver = {
                Header: this.header,
                OuterId: this.value1,
                PalletId: this.bottompalletId,
                PickDateTime: this.createdon,
                UserName: this.userlogindetails.UserName,
                WareHouseId: this.warehousedetails.Wid,
                StoreLocation: this.warehousedetails.StoreLocation
            };
            this.api.saveprocesspalletmain(dataserver).subscribe((resfinal) => {
                console.log(resfinal);
                // alert("saved...");
                let IsUpdated = 1;
                let outerid = this.bottompalletId;
                var today = new Date();
                var date = today.getFullYear() + '-' + (today.getMonth() + 1) + '-' + today.getDate();
                var time = today.getHours() + ':' + today.getMinutes() + ':' + today.getSeconds();
                console.log(date + ' ' + time);
                this.createdon = date + ' ' + time;
                this.sqlservice.inserttblpalletmain(this.header, this.createdon, outerid, this.warehousedetails.Wid, this.userlogindetails.UserName, this.warehousedetails.StoreLocation, IsUpdated).then((res) => {
                    debugger;
                    console.log(res);
                    console.log(res.insertId);
                    // let header=res.insertId;
                    for (let i = 0; i < this.value1.length; i++) {
                        console.log(this.value1[i], (i + 1));
                        this.sqlservice.inserttblPalletDetails(this.header, this.value1[i], (i + 1)).then((res) => {
                        });
                        if ((i + 1) == this.value1.length) {
                            this.loadingservice.dismiss();
                            this.sqlservice.updatecompanies(this.Header + 1, this.warehousedetails.Wid);
                            localStorage.removeItem("palletdatasavedlocal");
                            this.modal.dismiss({
                                'dismissed': true,
                                componentProps: { clearouterid: "true" },
                            });
                        }
                    }
                });
            }, err => {
                this.loadingservice.dismiss();
                alert("Please Try Again.");
            });
        }
        else {
            this.userlogindetails = JSON.parse(localStorage.getItem("warehouseloginDetails"));
            let IsUpdated = 0;
            let outerid = this.bottompalletId;
            var today = new Date();
            var date = today.getFullYear() + '-' + (today.getMonth() + 1) + '-' + today.getDate();
            var time = today.getHours() + ':' + today.getMinutes() + ':' + today.getSeconds();
            console.log(date + ' ' + time);
            this.createdon = date + ' ' + time;
            this.sqlservice.inserttblpalletmain(this.header, this.createdon, outerid, this.warehousedetails.Wid, this.userlogindetails.UserName, this.warehousedetails.StoreLocation, IsUpdated).then((res) => {
                debugger;
                console.log(res);
                console.log(res.insertId);
                //  let header=res.insertId; 
                for (let i = 0; i < this.value1.length; i++) {
                    this.sqlservice.inserttblPalletDetails(this.header, this.value1[i], (i + 1)).then((res) => {
                    });
                    if ((i + 1) == this.value1.length) {
                        // alert("saved..."); 
                        this.loadingservice.dismiss();
                        localStorage.removeItem("palletdatasavedlocal");
                        this.sqlservice.updatecompanies(this.Header + 1, this.warehousedetails.Wid);
                        this.modal.dismiss({
                            'dismissed': true,
                            componentProps: { clearouterid: "true" },
                        });
                    }
                }
            });
        }
    }
    btnNo() {
        this.modal.dismiss({
            'dismissed': true
        });
    }
    ionViewWillEnter() {
        this.warehousedetails = JSON.parse(localStorage.getItem("warehouse"));
        this.inneridlength = JSON.parse(this.value);
        this.length = this.inneridlength.length;
        for (let i = 0; i < this.length; i++) {
            this.value1.push(this.inneridlength[i].palletid);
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
        });
    }
};
SavepalletdetailsPage.ctorParameters = () => [
    { type: _ionic_native_network_ngx__WEBPACK_IMPORTED_MODULE_2__.Network },
    { type: _ionic_angular__WEBPACK_IMPORTED_MODULE_6__.ModalController },
    { type: _services_hht_database_service__WEBPACK_IMPORTED_MODULE_4__.HhtDatabaseService },
    { type: _services_loadercontroller_service__WEBPACK_IMPORTED_MODULE_5__.LoadercontrollerService },
    { type: _services_sql_service__WEBPACK_IMPORTED_MODULE_3__.SqlService }
];
SavepalletdetailsPage.propDecorators = {
    value: [{ type: _angular_core__WEBPACK_IMPORTED_MODULE_7__.Input }],
    bottompalletId: [{ type: _angular_core__WEBPACK_IMPORTED_MODULE_7__.Input }]
};
SavepalletdetailsPage = (0,tslib__WEBPACK_IMPORTED_MODULE_8__.__decorate)([
    (0,_angular_core__WEBPACK_IMPORTED_MODULE_7__.Component)({
        selector: 'app-savepalletdetails',
        template: _raw_loader_savepalletdetails_page_html__WEBPACK_IMPORTED_MODULE_0__.default,
        styles: [_savepalletdetails_page_scss__WEBPACK_IMPORTED_MODULE_1__.default]
    })
], SavepalletdetailsPage);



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

/***/ 19290:
/*!**********************************************************************!*\
  !*** ./src/app/pallet/savepalletdetails/savepalletdetails.page.scss ***!
  \**********************************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (__WEBPACK_DEFAULT_EXPORT__)
/* harmony export */ });
/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = ("\n/*# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbXSwibmFtZXMiOltdLCJtYXBwaW5ncyI6IiIsImZpbGUiOiJzYXZlcGFsbGV0ZGV0YWlscy5wYWdlLnNjc3MifQ== */");

/***/ }),

/***/ 69570:
/*!************************************************************************************************************!*\
  !*** ./node_modules/raw-loader/dist/cjs.js!./src/app/pallet/savepalletdetails/savepalletdetails.page.html ***!
  \************************************************************************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (__WEBPACK_DEFAULT_EXPORT__)
/* harmony export */ });
/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = ("<ion-header >\n  <ion-toolbar class=\"toolbarbg\">\n    <ion-title >Pallet Packaging</ion-title>\n  </ion-toolbar>\n</ion-header>\n\n<ion-content>\n  <ion-row>\n    <!-- <ion-col size=\"3\"></ion-col> -->\n    <ion-col><h3 style=\"text-align: center;font-weight:bold;\">Save?</h3></ion-col>\n  </ion-row>\n \n <p style=\"text-align: center;\">\n   <ion-button class=\"btnText iongreenbutton\" (keyup.enter)=\"btnYes()\" (click)=\"btnYes()\">\n    <ion-icon name=\"checkmark-outline\"></ion-icon>\n  </ion-button>\n   <ion-button class=\"btnText ionredbutton\" (click)=\"btnNo()\">\n    <ion-icon name=\"close-outline\"></ion-icon>\n   </ion-button>\n </p>\n</ion-content>\n");

/***/ })

}]);
//# sourceMappingURL=default-src_app_pallet_savepalletdetails_savepalletdetails_page_ts.js.map