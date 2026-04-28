(self["webpackChunkhht"] = self["webpackChunkhht"] || []).push([["src_app_server-upload_server-upload_module_ts"],{

/***/ 53539:
/*!***************************************************************!*\
  !*** ./src/app/server-upload/server-upload-routing.module.ts ***!
  \***************************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "ServerUploadPageRoutingModule": () => (/* binding */ ServerUploadPageRoutingModule)
/* harmony export */ });
/* harmony import */ var tslib__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! tslib */ 64762);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @angular/core */ 37716);
/* harmony import */ var _angular_router__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @angular/router */ 39895);
/* harmony import */ var _server_upload_page__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./server-upload.page */ 35679);




const routes = [
    {
        path: '',
        component: _server_upload_page__WEBPACK_IMPORTED_MODULE_0__.ServerUploadPage
    }
];
let ServerUploadPageRoutingModule = class ServerUploadPageRoutingModule {
};
ServerUploadPageRoutingModule = (0,tslib__WEBPACK_IMPORTED_MODULE_1__.__decorate)([
    (0,_angular_core__WEBPACK_IMPORTED_MODULE_2__.NgModule)({
        imports: [_angular_router__WEBPACK_IMPORTED_MODULE_3__.RouterModule.forChild(routes)],
        exports: [_angular_router__WEBPACK_IMPORTED_MODULE_3__.RouterModule],
    })
], ServerUploadPageRoutingModule);



/***/ }),

/***/ 7663:
/*!*******************************************************!*\
  !*** ./src/app/server-upload/server-upload.module.ts ***!
  \*******************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "ServerUploadPageModule": () => (/* binding */ ServerUploadPageModule)
/* harmony export */ });
/* harmony import */ var tslib__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! tslib */ 64762);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @angular/core */ 37716);
/* harmony import */ var _angular_common__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! @angular/common */ 38583);
/* harmony import */ var _angular_forms__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! @angular/forms */ 3679);
/* harmony import */ var _ionic_angular__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! @ionic/angular */ 80476);
/* harmony import */ var _server_upload_routing_module__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./server-upload-routing.module */ 53539);
/* harmony import */ var _server_upload_page__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./server-upload.page */ 35679);







let ServerUploadPageModule = class ServerUploadPageModule {
};
ServerUploadPageModule = (0,tslib__WEBPACK_IMPORTED_MODULE_2__.__decorate)([
    (0,_angular_core__WEBPACK_IMPORTED_MODULE_3__.NgModule)({
        imports: [
            _angular_common__WEBPACK_IMPORTED_MODULE_4__.CommonModule,
            _angular_forms__WEBPACK_IMPORTED_MODULE_5__.FormsModule,
            _ionic_angular__WEBPACK_IMPORTED_MODULE_6__.IonicModule,
            _server_upload_routing_module__WEBPACK_IMPORTED_MODULE_0__.ServerUploadPageRoutingModule
        ],
        declarations: [_server_upload_page__WEBPACK_IMPORTED_MODULE_1__.ServerUploadPage]
    })
], ServerUploadPageModule);



/***/ }),

/***/ 35679:
/*!*****************************************************!*\
  !*** ./src/app/server-upload/server-upload.page.ts ***!
  \*****************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "ServerUploadPage": () => (/* binding */ ServerUploadPage)
/* harmony export */ });
/* harmony import */ var tslib__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! tslib */ 64762);
/* harmony import */ var _raw_loader_server_upload_page_html__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! !raw-loader!./server-upload.page.html */ 32019);
/* harmony import */ var _server_upload_page_scss__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./server-upload.page.scss */ 50794);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! @angular/core */ 37716);
/* harmony import */ var _angular_router__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! @angular/router */ 39895);
/* harmony import */ var _services_sql_service__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ../services/sql.service */ 24210);
/* harmony import */ var _services_hht_database_service__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ../services/hht-database.service */ 95601);
/* harmony import */ var _ionic_native_network_ngx__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! @ionic-native/network/ngx */ 75592);
/* harmony import */ var _services_loadercontroller_service__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! ../services/loadercontroller.service */ 27359);









let ServerUploadPage = class ServerUploadPage {
    constructor(router, network, sqlservice, loder, api) {
        this.router = router;
        this.network = network;
        this.sqlservice = sqlservice;
        this.loder = loder;
        this.api = api;
        this.inboundmaincount1 = 0;
        this.palletmaincount1 = 0;
        this.outboundmaincount1 = 0;
        this.checkdetails = [];
    }
    ngOnInit() {
    }
    btnUpload() {
        if (this.network.type != "none") {
            this.loder.present();
            this.finalserveruploadinBMain = JSON.parse(localStorage.getItem("finalserveruploadinBMain"));
            console.log(this.finalserveruploadinBMain);
            if (this.finalserveruploadinBMain == null) {
                this.palletupload();
            }
            else {
                //  console.log(this.finalserveruploadinBMain.length)
                //debugger;
                // innerid data upload to serve
                for (let i = 0; i < this.finalserveruploadinBMain.length; i++) {
                    let inneridarray = [];
                    console.log(this.finalserveruploadinBMain[i].inneriddata, "checking");
                    for (let k = 0; k < this.finalserveruploadinBMain[i].inneriddata.length; k++) {
                        inneridarray.push(this.finalserveruploadinBMain[i].inneriddata[k].innerid);
                        if ((k + 1) == this.finalserveruploadinBMain[i].inneriddata.length) {
                            let dataserver = {
                                Header: this.finalserveruploadinBMain[i].inboundmain.Header,
                                Itemid: this.finalserveruploadinBMain[i].inboundmain.ItemId,
                                PickDate: this.finalserveruploadinBMain[i].inboundmain.PickDate,
                                OuterId: this.finalserveruploadinBMain[i].inboundmain.OuterId,
                                UserName: this.finalserveruploadinBMain[i].inboundmain.UserName,
                                WareHouseId: this.finalserveruploadinBMain[i].inboundmain.WareHouseId,
                                StoreLocation: this.finalserveruploadinBMain[i].inboundmain.StoreLocation,
                                InnerId: inneridarray
                            };
                            console.log(dataserver, "dataserver");
                            this.api.checkinboundmain(dataserver).subscribe((resfromserver) => {
                                console.log(resfromserver);
                                this.sqlservice.updateInboundMainonebyone(this.warehousedetails.Wid, this.finalserveruploadinBMain[i].inboundmain.Header);
                                //debugger;
                            });
                        }
                    }
                    if ((i + 1) == this.finalserveruploadinBMain.length) {
                        this.sqlservice.updateInboundMain(this.warehousedetails.Wid);
                        this.palletupload();
                        console.log("updated");
                    }
                }
            }
        }
        else {
            alert("Internet not connected.Please try again.");
        }
    }
    palletupload() {
        this.finalserveruploadpalletmain = JSON.parse(localStorage.getItem("finalserveruploadpalletMain"));
        console.log(this.finalserveruploadpalletmain);
        // console.log(this.finalserveruploadpalletmain.length);
        if (this.finalserveruploadpalletmain == null) {
            this.outboundupload();
        }
        else {
            //pallet data upload to server
            for (let i = 0; i < this.finalserveruploadpalletmain.length; i++) {
                let palletiddataarray = [];
                for (let k = 0; k < this.finalserveruploadpalletmain[i].palletiddata.length; k++) {
                    console.log(this.finalserveruploadpalletmain[i].palletiddata[k].OuterId);
                    palletiddataarray.push(this.finalserveruploadpalletmain[i].palletiddata[k].OuterId);
                    if ((k + 1) == this.finalserveruploadpalletmain[i].palletiddata.length) {
                        let dataserver = {
                            Header: this.finalserveruploadpalletmain[i].palletmain.Header,
                            PickDateTime: this.finalserveruploadpalletmain[i].palletmain.PickTEXT,
                            PalletId: this.finalserveruploadpalletmain[i].palletmain.PalletId,
                            UserName: this.finalserveruploadpalletmain[i].palletmain.UserName,
                            WareHouseId: this.finalserveruploadpalletmain[i].palletmain.WareHouseId,
                            StoreLocation: this.finalserveruploadpalletmain[i].palletmain.StoreLocation,
                            OuterId: palletiddataarray
                        };
                        console.log(dataserver, "dataserverpallet");
                        this.api.saveprocesspalletmain(dataserver).subscribe((resfromserver) => {
                            console.log(resfromserver);
                            this.sqlservice.updatePalletMainonebyone(this.warehousedetails.Wid, this.finalserveruploadpalletmain[i].palletmain.Header);
                        });
                    }
                }
                if ((i + 1) == this.finalserveruploadpalletmain.length) {
                    this.sqlservice.updatePalletMain(this.warehousedetails.Wid);
                    this.outboundupload();
                }
            }
        }
    }
    outboundupload() {
        //oubound data upload to server
        this.finalserveruploadOutboundmain = JSON.parse(localStorage.getItem("finalserveruploadoutboundmain"));
        console.log(this.finalserveruploadOutboundmain);
        // console.log(this.finalserveruploadOutboundmain.length);
        if (this.finalserveruploadOutboundmain == null) {
            this.loder.dismiss();
            this.ionViewWillEnter();
        }
        else {
            for (let i = 0; i < this.finalserveruploadOutboundmain.length; i++) {
                let outboundddataarray = [];
                for (let k = 0; k < this.finalserveruploadOutboundmain[i].outeriddata.length; k++) {
                    console.log(this.finalserveruploadOutboundmain[i].outeriddata[k].outerId);
                    outboundddataarray.push({ OuterId: this.finalserveruploadOutboundmain[i].outeriddata[k].outerId, OuterIdType: this.finalserveruploadOutboundmain[i].outeriddata[k].OuterIdType });
                    console.log(outboundddataarray);
                    console.log(this.finalserveruploadOutboundmain[i].outeriddata.length);
                    if ((k + 1) == this.finalserveruploadOutboundmain[i].outeriddata.length) {
                        console.log(this.finalserveruploadOutboundmain[i]);
                        console.log(this.finalserveruploadOutboundmain[i].outboundmain);
                        debugger;
                        let dataserver = {
                            Header: this.finalserveruploadOutboundmain[i].outboundmain.Header,
                            PickDateTime: this.finalserveruploadOutboundmain[i].outboundmain.PickTEXT,
                            SapId: this.finalserveruploadOutboundmain[i].outboundmain.SapId,
                            UserName: this.finalserveruploadOutboundmain[i].outboundmain.UserName,
                            TotalItems: this.finalserveruploadOutboundmain[i].outboundmain.TotalItems,
                            WareHouseId: this.finalserveruploadOutboundmain[i].outboundmain.WareHouseId,
                            StoreLocation: this.finalserveruploadOutboundmain[i].outboundmain.StoreLocation,
                            OuterDetail: outboundddataarray,
                            TotalPallets: this.finalserveruploadOutboundmain[i].outboundmain.TotalPallets,
                            TotalPackets: this.finalserveruploadOutboundmain[i].outboundmain.TotalPackets,
                        };
                        console.log(dataserver, "dataserverpallet");
                        this.api.saveoutbound(dataserver).subscribe((resfromserver) => {
                            console.log(resfromserver);
                            this.sqlservice.updateOutBoundMainonebyone(this.warehousedetails.Wid, this.finalserveruploadOutboundmain[i].outboundmain.Header);
                        });
                    }
                }
                if ((i + 1) == this.finalserveruploadOutboundmain.length) {
                    this.sqlservice.updateOutBoundMain(this.warehousedetails.Wid);
                    this.loder.dismiss();
                    this.ionViewWillEnter();
                    alert("Data Uploaded.");
                }
            }
        }
    }
    btnExit() {
        this.router.navigate(['/dashboard']);
    }
    ionViewWillEnter() {
        console.log("IONVIEWWILLENTER");
        this.warehousedetails = JSON.parse(localStorage.getItem("warehouse"));
        this.sqlservice.getcountofserveruploadinboundmain(this.warehousedetails.Wid).then((inboundmaincount) => {
            this.inboundmaincount = inboundmaincount.rows.item(0).count;
            console.log(inboundmaincount.rows.item(0).count);
            //debugger;
            if (this.inboundmaincount == 0) {
                this.inboundmaincount1 = 0;
            }
            else {
                this.inboundmaincount1 = this.inboundmaincount;
            }
        });
        this.sqlservice.getcountofserveruploadpalletdmain(this.warehousedetails.Wid).then((palletmaincount) => {
            this.palletmaincount = palletmaincount.rows.item(0).count;
            if (this.palletmaincount == 0) {
                this.palletmaincount1 = 0;
            }
            else {
                this.palletmaincount1 = this.palletmaincount;
            }
        });
        this.sqlservice.getcountofserveruploadoutboundmain(this.warehousedetails.Wid).then((outboundmaincount) => {
            this.outboundmaincount = outboundmaincount.rows.item(0).count;
            if (this.outboundmaincount == 0) {
                this.outboundmaincount1 = 0;
            }
            else {
                this.outboundmaincount1 = this.outboundmaincount;
            }
        });
        this.sqlservice.getdatafrominboundmainanddetails(this.warehousedetails.Wid).then((inboundmain) => {
            console.log(inboundmain);
            if (inboundmain.rows.length == "0") {
            }
            else {
                let sampleArr = [];
                for (let i = 0; i < inboundmain.rows.length; i++) {
                    console.log(inboundmain.rows.item(i), "bhavaniresserver");
                    this.sqlservice.getdatafrominboundmainanddetails1(inboundmain.rows.item(i).Header).then((inboundheaderres) => {
                        //debugger;
                        let inneriddata = [];
                        for (let k = 0; k < inboundheaderres.rows.length; k++) {
                            let innerid = {
                                innerid: inboundheaderres.rows.item(k).InnerId
                            };
                            inneriddata.push(innerid);
                            console.log(inneriddata);
                        }
                        let sampleData = {
                            "inboundmain": inboundmain.rows.item(i),
                            "inneriddata": inneriddata
                        };
                        sampleArr.push(sampleData);
                        console.log(sampleArr);
                        localStorage.setItem("finalserveruploadinBMain", JSON.stringify(sampleArr));
                    });
                    if ((i + 1) == inboundmain.rows.length) {
                        this.finalserveruploadinBMain = JSON.parse(localStorage.getItem("finalserveruploadinBMain"));
                        console.log(this.finalserveruploadinBMain);
                    }
                }
            }
        });
        this.sqlservice.getdatafrompalletmainanddetails(this.warehousedetails.Wid).then((palletmain) => {
            console.log(palletmain);
            if (palletmain.rows.length == "0") {
            }
            else {
                let sampleArr = [];
                for (let i = 0; i < palletmain.rows.length; i++) {
                    console.log(palletmain.rows.item(i).Header);
                    this.sqlservice.getdatafrompalletmainanddetails1(palletmain.rows.item(i).Header).then((palletheaderres) => {
                        //debugger;
                        let palletiddata = [];
                        for (let k = 0; k < palletheaderres.rows.length; k++) {
                            let OuterId = {
                                OuterId: palletheaderres.rows.item(k).OuterId
                            };
                            palletiddata.push(OuterId);
                            console.log(palletiddata);
                        }
                        let sampleData = {
                            "palletmain": palletmain.rows.item(i),
                            "palletiddata": palletiddata
                        };
                        sampleArr.push(sampleData);
                        console.log(sampleArr);
                        localStorage.setItem("finalserveruploadpalletMain", JSON.stringify(sampleArr));
                    });
                    if ((i + 1) == palletmain.rows.length) {
                        this.finalserveruploadpalletmain = JSON.parse(localStorage.getItem("finalserveruploadpalletMain"));
                        console.log(this.finalserveruploadpalletmain);
                    }
                }
            }
        });
        this.sqlservice.getdatafromoutboundmainanddetails(this.warehousedetails.Wid).then((outboundmain) => {
            console.log(outboundmain);
            debugger;
            console.log(outboundmain.rows.length);
            if (outboundmain.rows.length == "0") {
            }
            else {
                console.log(outboundmain.rows.length);
                let sampleArr = [];
                for (let i = 0; i < outboundmain.rows.length; i++) {
                    //debugger;
                    console.log(outboundmain.rows.item(i));
                    this.sqlservice.getdatafromoutboundmainanddetails1(outboundmain.rows.item(i).Header).then((outboundheaderres) => {
                        //debugger;
                        let outeriddata = [];
                        for (let k = 0; k < outboundheaderres.rows.length; k++) {
                            let outerId = {
                                outerId: outboundheaderres.rows.item(k).OuterId,
                                OuterIdType: outboundheaderres.rows.item(k).OuterIdType
                            };
                            outeriddata.push(outerId);
                            console.log(outeriddata);
                        }
                        let sampleData = {
                            "outboundmain": outboundmain.rows.item(i),
                            "outeriddata": outeriddata
                        };
                        sampleArr.push(sampleData);
                        console.log(sampleArr);
                        localStorage.setItem("finalserveruploadoutboundmain", JSON.stringify(sampleArr));
                    });
                    if ((i + 1) == outboundmain.rows.length) {
                        this.finalserveruploadinBMain = JSON.parse(localStorage.getItem("finalserveruploadinBMain"));
                        console.log(this.finalserveruploadinBMain);
                    }
                }
            }
        });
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
ServerUploadPage.ctorParameters = () => [
    { type: _angular_router__WEBPACK_IMPORTED_MODULE_6__.Router },
    { type: _ionic_native_network_ngx__WEBPACK_IMPORTED_MODULE_4__.Network },
    { type: _services_sql_service__WEBPACK_IMPORTED_MODULE_2__.SqlService },
    { type: _services_loadercontroller_service__WEBPACK_IMPORTED_MODULE_5__.LoadercontrollerService },
    { type: _services_hht_database_service__WEBPACK_IMPORTED_MODULE_3__.HhtDatabaseService }
];
ServerUploadPage = (0,tslib__WEBPACK_IMPORTED_MODULE_7__.__decorate)([
    (0,_angular_core__WEBPACK_IMPORTED_MODULE_8__.Component)({
        selector: 'app-server-upload',
        template: _raw_loader_server_upload_page_html__WEBPACK_IMPORTED_MODULE_0__.default,
        styles: [_server_upload_page_scss__WEBPACK_IMPORTED_MODULE_1__.default]
    })
], ServerUploadPage);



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

/***/ 50794:
/*!*******************************************************!*\
  !*** ./src/app/server-upload/server-upload.page.scss ***!
  \*******************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (__WEBPACK_DEFAULT_EXPORT__)
/* harmony export */ });
/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = (".title1 {\n  color: blue;\n  font-weight: bold;\n}\n\n.contentbg {\n  --background: aliceblue;\n}\n\n.boundTitles {\n  text-align: right;\n}\n\n.boundCount {\n  text-align: left;\n}\n\n.countBg {\n  background: blue;\n  padding: 12px;\n  width: 66px;\n  text-align: center;\n  margin: 0px;\n  color: white;\n  font-weight: bold;\n}\n\n.btn-group {\n  float: right;\n}\n\n.footerbg {\n  background: cornflowerblue;\n}\n/*# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbInNlcnZlci11cGxvYWQucGFnZS5zY3NzIl0sIm5hbWVzIjpbXSwibWFwcGluZ3MiOiJBQUFBO0VBQ0ksV0FBQTtFQUNBLGlCQUFBO0FBQ0o7O0FBQ0E7RUFDSSx1QkFBQTtBQUVKOztBQUFBO0VBQ0ksaUJBQUE7QUFHSjs7QUFEQTtFQUNJLGdCQUFBO0FBSUo7O0FBRkE7RUFDSSxnQkFBQTtFQUNBLGFBQUE7RUFDQSxXQUFBO0VBQ0Esa0JBQUE7RUFDQSxXQUFBO0VBQ0EsWUFBQTtFQUNBLGlCQUFBO0FBS0o7O0FBSEE7RUFDSSxZQUFBO0FBTUo7O0FBSkE7RUFDSSwwQkFBQTtBQU9KIiwiZmlsZSI6InNlcnZlci11cGxvYWQucGFnZS5zY3NzIiwic291cmNlc0NvbnRlbnQiOlsiLnRpdGxlMXtcbiAgICBjb2xvcjogYmx1ZTtcbiAgICBmb250LXdlaWdodDogYm9sZDsgXG59XG4uY29udGVudGJne1xuICAgIC0tYmFja2dyb3VuZDogYWxpY2VibHVlO1xufVxuLmJvdW5kVGl0bGVze1xuICAgIHRleHQtYWxpZ246IHJpZ2h0O1xufVxuLmJvdW5kQ291bnR7XG4gICAgdGV4dC1hbGlnbjogbGVmdDtcbn1cbi5jb3VudEJne1xuICAgIGJhY2tncm91bmQ6IGJsdWU7XG4gICAgcGFkZGluZzogMTJweDtcbiAgICB3aWR0aDogNjZweDtcbiAgICB0ZXh0LWFsaWduOiBjZW50ZXI7XG4gICAgbWFyZ2luOiAwcHg7XG4gICAgY29sb3I6IHdoaXRlO1xuICAgIGZvbnQtd2VpZ2h0OiBib2xkO1xufVxuLmJ0bi1ncm91cHtcbiAgICBmbG9hdDogcmlnaHQ7XG59XG4uZm9vdGVyYmd7XG4gICAgYmFja2dyb3VuZDogY29ybmZsb3dlcmJsdWU7XG59Il19 */");

/***/ }),

/***/ 32019:
/*!*********************************************************************************************!*\
  !*** ./node_modules/raw-loader/dist/cjs.js!./src/app/server-upload/server-upload.page.html ***!
  \*********************************************************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (__WEBPACK_DEFAULT_EXPORT__)
/* harmony export */ });
/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = ("\n<ion-content>\n  <div class=\"bgAuth\">\n   <ion-row style=\"padding-top: 30%;\">\n     \n     <ion-col size=\"12\"><h1 class=\"title1 ion-text-center\">Server Upload</h1></ion-col>\n   </ion-row>\n   <br><br>\n   <ion-row>\n     <ion-col class=\"boundTitles\"><p>In bound:</p></ion-col>\n     <ion-col class=\"boundCount\"><p class=\"countBg\">{{this.inboundmaincount1}}</p></ion-col>\n   </ion-row>\n   <ion-row>\n    <ion-col class=\"boundTitles\"><p>Pallets:</p></ion-col>\n    <ion-col class=\"boundCount\"><p class=\"countBg\">{{this.palletmaincount1}}</p></ion-col>\n   </ion-row>\n   <ion-row>\n    <ion-col class=\"boundTitles\"><p>Out bound</p></ion-col>\n    <ion-col class=\"boundCount\"><p class=\"countBg\">{{this.outboundmaincount1}}</p></ion-col>\n   </ion-row>\n  </div>\n</ion-content>\n<ion-footer>\n  <ion-toolbar>\n  <div class=\"btn-group\" style=\"float:right;\">\n    <ion-button class=\"ionbtn iongreenbutton\" (click)=\"btnUpload()\">\n      <ion-icon name=\"cloud-upload-outline\"></ion-icon>\n    </ion-button>\n    <ion-button class=\"ionbtn1 ionredbutton\" (click)=\"btnExit()\">\n      <ion-icon name=\"close-outline\"></ion-icon>\n\n    </ion-button>\n  </div>\n</ion-toolbar>\n</ion-footer>");

/***/ })

}]);
//# sourceMappingURL=src_app_server-upload_server-upload_module_ts.js.map