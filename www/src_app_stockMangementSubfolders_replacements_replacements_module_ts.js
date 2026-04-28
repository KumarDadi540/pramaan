(self["webpackChunkhht"] = self["webpackChunkhht"] || []).push([["src_app_stockMangementSubfolders_replacements_replacements_module_ts"],{

/***/ 6640:
/*!**************************************************************************************!*\
  !*** ./src/app/stockMangementSubfolders/replacements/replacements-routing.module.ts ***!
  \**************************************************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "ReplacementsPageRoutingModule": () => (/* binding */ ReplacementsPageRoutingModule)
/* harmony export */ });
/* harmony import */ var tslib__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! tslib */ 64762);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @angular/core */ 37716);
/* harmony import */ var _angular_router__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @angular/router */ 39895);
/* harmony import */ var _replacements_page__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./replacements.page */ 4220);




const routes = [
    {
        path: '',
        component: _replacements_page__WEBPACK_IMPORTED_MODULE_0__.ReplacementsPage
    }
];
let ReplacementsPageRoutingModule = class ReplacementsPageRoutingModule {
};
ReplacementsPageRoutingModule = (0,tslib__WEBPACK_IMPORTED_MODULE_1__.__decorate)([
    (0,_angular_core__WEBPACK_IMPORTED_MODULE_2__.NgModule)({
        imports: [_angular_router__WEBPACK_IMPORTED_MODULE_3__.RouterModule.forChild(routes)],
        exports: [_angular_router__WEBPACK_IMPORTED_MODULE_3__.RouterModule],
    })
], ReplacementsPageRoutingModule);



/***/ }),

/***/ 88016:
/*!******************************************************************************!*\
  !*** ./src/app/stockMangementSubfolders/replacements/replacements.module.ts ***!
  \******************************************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "ReplacementsPageModule": () => (/* binding */ ReplacementsPageModule)
/* harmony export */ });
/* harmony import */ var tslib__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! tslib */ 64762);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @angular/core */ 37716);
/* harmony import */ var _angular_common__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! @angular/common */ 38583);
/* harmony import */ var _angular_forms__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! @angular/forms */ 3679);
/* harmony import */ var _ionic_angular__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! @ionic/angular */ 80476);
/* harmony import */ var _replacements_routing_module__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./replacements-routing.module */ 6640);
/* harmony import */ var _replacements_page__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./replacements.page */ 4220);







let ReplacementsPageModule = class ReplacementsPageModule {
};
ReplacementsPageModule = (0,tslib__WEBPACK_IMPORTED_MODULE_2__.__decorate)([
    (0,_angular_core__WEBPACK_IMPORTED_MODULE_3__.NgModule)({
        imports: [
            _angular_common__WEBPACK_IMPORTED_MODULE_4__.CommonModule,
            _angular_forms__WEBPACK_IMPORTED_MODULE_5__.FormsModule,
            _ionic_angular__WEBPACK_IMPORTED_MODULE_6__.IonicModule,
            _replacements_routing_module__WEBPACK_IMPORTED_MODULE_0__.ReplacementsPageRoutingModule,
            _angular_forms__WEBPACK_IMPORTED_MODULE_5__.ReactiveFormsModule
        ],
        declarations: [_replacements_page__WEBPACK_IMPORTED_MODULE_1__.ReplacementsPage]
    })
], ReplacementsPageModule);



/***/ }),

/***/ 4220:
/*!****************************************************************************!*\
  !*** ./src/app/stockMangementSubfolders/replacements/replacements.page.ts ***!
  \****************************************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "ReplacementsPage": () => (/* binding */ ReplacementsPage)
/* harmony export */ });
/* harmony import */ var tslib__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! tslib */ 64762);
/* harmony import */ var _raw_loader_replacements_page_html__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! !raw-loader!./replacements.page.html */ 68266);
/* harmony import */ var _replacements_page_scss__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./replacements.page.scss */ 20634);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! @angular/core */ 37716);
/* harmony import */ var _angular_router__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! @angular/router */ 39895);
/* harmony import */ var _services_hht_database_service__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ../../services/hht-database.service */ 95601);
/* harmony import */ var _services_sql_service__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ../../services/sql.service */ 24210);
/* harmony import */ var _replacedetail_replacedetail_page__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ../replacedetail/replacedetail.page */ 70298);
/* harmony import */ var _ionic_angular__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! @ionic/angular */ 80476);









let ReplacementsPage = class ReplacementsPage {
    constructor(router, sqlservice, Modal, api) {
        this.router = router;
        this.sqlservice = sqlservice;
        this.Modal = Modal;
        this.api = api;
        this.SapId = '';
        this.checkdetails = [];
        this.OutBoundDetails1 = [];
        this.casecount = 0;
        this.Palletcount = 0;
        this.replacedetailsdata = [];
    }
    ngOnInit() {
    }
    btnExit() {
        this.router.navigate(['/stock-management']);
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
        this.sqlservice.gettblCodePrefixeswid(this.warehousedetails.Wid).then((warehousedata) => {
            this.HeaderPrefix = warehousedata.rows.item(0).HeaderPrefix;
            this.Header = warehousedata.rows.item(0).Header;
        });
    }
    checksapid() {
        if (this.SapId != '') {
            //step1: checking sapid in outbounddetails and main table
            console.log(this.SapId, "SapId");
            this.api.replacementsouterid({
                SapId: this.SapId
            }).subscribe((ressap) => {
                if (ressap.status == "success") {
                    this.api.replacementsOutBoundDetails({
                        SapId: this.SapId,
                        // WareHouseId:"A901"
                        WareHouseId: this.warehousedetails.Wid
                    }).subscribe((res) => {
                        localStorage.removeItem("replacedetails");
                        console.log(res.Data, "res");
                        if (res.Data != undefined) {
                            this.OutBoundDetails = res.Data[0].outbound.OutBoundDetailsData;
                            console.log(this.OutBoundDetails);
                            this.casecount = 0;
                            this.Palletcount = 0;
                            //step2: finding case and pallet count
                            for (let i = 0; i < this.OutBoundDetails.length; i++) {
                                console.log("OuterIdType", "1", "case");
                                if (this.OutBoundDetails[i].OuterIdType == "1") {
                                    this.casecount++;
                                }
                                else {
                                    this.Palletcount++;
                                }
                            }
                            // setp3: adding default Rtype value isnull to utbounddetails data
                            this.OutBoundDetails1 = [];
                            for (let data of this.OutBoundDetails) {
                                data["RType"] = '';
                                console.log(data);
                                this.OutBoundDetails1.push(data);
                                console.log(this.OutBoundDetails1);
                            }
                            this.show = true;
                        }
                        else {
                            alert(res.message);
                            this.SapId = '';
                        }
                    });
                }
                else {
                    alert("Data Already Exists");
                    this.SapId = '';
                }
            });
        }
        else {
            alert("Please Enter SapId.");
        }
    }
    selectdataofoption(ev, i, data) {
        console.log(ev);
        console.log(i);
        console.log(data);
        console.log(this.OutBoundDetails1);
        let index = i;
        if (ev.detail.value == "Damage") {
            this.OutBoundDetails1[i].RType = 1;
            console.log(this.OutBoundDetails1[i]);
            this.opendetailbox(this.OutBoundDetails1[i]);
        }
        else {
            this.OutBoundDetails1[i].RType = '';
            const items = JSON.parse(localStorage.getItem('replacedetails'));
            const filtered = items.filter(item => item.StoredOuterId !== this.OutBoundDetails1[i].OuterId);
            localStorage.setItem('replacedetails', JSON.stringify(filtered));
            this.replacedetailsdata = JSON.parse(localStorage.getItem("replacedetails"));
            console.log(this.OutBoundDetails1[i]);
        }
    }
    opendetailbox(data) {
        return (0,tslib__WEBPACK_IMPORTED_MODULE_5__.__awaiter)(this, void 0, void 0, function* () {
            const modal = yield this.Modal.create({
                component: _replacedetail_replacedetail_page__WEBPACK_IMPORTED_MODULE_4__.ReplacedetailPage,
                cssClass: 'alertpalletbounddetails',
                backdropDismiss: false,
                componentProps: { Data: data }
            });
            let dataReturned;
            //ondismiss parent page refresh  
            modal.onDidDismiss().then((modalData) => {
                console.log(modalData);
                dataReturned = modalData.data;
                console.log(dataReturned.dismissed);
                this.replacedetailsdata = JSON.parse(localStorage.getItem("replacedetails"));
                if (modalData.data.componentProps.notopen != "true") {
                }
                else {
                }
                // this.ionViewWillEnter();
            });
            modal.present();
        });
    }
    btnSubmit() {
        return (0,tslib__WEBPACK_IMPORTED_MODULE_5__.__awaiter)(this, void 0, void 0, function* () {
            let Rtypecount = 0;
            console.log(this.OutBoundDetails1);
            for (let i = 0; i < this.OutBoundDetails1.length; i++) {
                if (this.OutBoundDetails1[i].RType == 1) {
                    Rtypecount++;
                }
                if ((i + 1) == this.OutBoundDetails1.length) {
                    if (this.replacedetailsdata.length == Rtypecount) {
                        console.log(this.replacedetailsdata.length);
                        if (this.replacedetailsdata.length > 0) {
                            let j = this.OutBoundDetails1.length;
                            for (let k = 0; k < j; k++) {
                                let headernew = this.Header;
                                headernew = headernew + k;
                                console.log(headernew);
                                this.header = this.HeaderPrefix + headernew;
                                console.log(this.header, "this.headerthis.headerthis.header");
                                alert(this.header);
                                yield this.btnUpload(this.OutBoundDetails1[k], this.header);
                                if ((k + 1) == j) {
                                    this.sqlservice.updatecompanies(headernew + 1, this.warehousedetails.Wid);
                                    alert("Data Submitted.");
                                    this.SapId = '';
                                    this.OutBoundDetails1 = [];
                                    this.show = false;
                                    this.replacedetailsdata = [];
                                    localStorage.removeItem("replacedetails");
                                    this.ionViewWillEnter();
                                }
                            }
                        }
                        else {
                            alert("please select data.");
                        }
                    }
                    else {
                        alert("Please Enter Damaged OuterId.");
                    }
                }
            }
        });
    }
    btnUpload(data, header) {
        return (0,tslib__WEBPACK_IMPORTED_MODULE_5__.__awaiter)(this, void 0, void 0, function* () {
            if ((yield data.RType) == 1) {
                this.replacedetailsdata.map((e) => {
                    if (e.StoredOuterId == data.OuterId) {
                        this.api.replacementsreplacements({
                            SapId: this.SapId,
                            OuterId: data.OuterId,
                            zType: '1',
                            DamagedId: e.NewOuterId
                        }).subscribe((res) => {
                            console.log(res, "res");
                            if (res.status == "success") {
                                this.api.replacementsfinditemid({
                                    Id: data.OuterId,
                                    // WareHouseId:'A901'
                                    WareHouseId: this.warehousedetails.Wid
                                }).subscribe((resinbound) => {
                                    console.log(resinbound, "resinbound");
                                    if (resinbound.status == 'success') {
                                        this.itemid = resinbound.Data[0].ItemId;
                                        alert(header);
                                        this.userlogindetails = JSON.parse(localStorage.getItem("warehouseloginDetails"));
                                        let outerid = data.OuterId;
                                        let itemid = resinbound.Data[0].ItemId;
                                        var today = new Date();
                                        var date = today.getFullYear() + '-' + (today.getMonth() + 1) + '-' + today.getDate();
                                        var time = today.getHours() + ':' + today.getMinutes() + ':' + today.getSeconds();
                                        console.log(date + ' ' + time);
                                        this.createdon = date + ' ' + time;
                                        let dataserver = {
                                            Header: header,
                                            Itemid: itemid,
                                            PickDate: this.createdon,
                                            OuterId: outerid,
                                            UserName: this.userlogindetails.UserName,
                                            WareHouseId: this.warehousedetails.Wid,
                                            StoreLocation: this.warehousedetails.StoreLocation,
                                            InnerId: [data.OuterId]
                                        };
                                        console.log(dataserver, "dataserver");
                                        this.api.replacementsinbound(dataserver).subscribe((resi) => {
                                            console.log(resi, "resi");
                                        });
                                    }
                                });
                            }
                        });
                    }
                });
            }
            else {
            }
        });
    }
};
ReplacementsPage.ctorParameters = () => [
    { type: _angular_router__WEBPACK_IMPORTED_MODULE_6__.Router },
    { type: _services_sql_service__WEBPACK_IMPORTED_MODULE_3__.SqlService },
    { type: _ionic_angular__WEBPACK_IMPORTED_MODULE_7__.ModalController },
    { type: _services_hht_database_service__WEBPACK_IMPORTED_MODULE_2__.HhtDatabaseService }
];
ReplacementsPage = (0,tslib__WEBPACK_IMPORTED_MODULE_5__.__decorate)([
    (0,_angular_core__WEBPACK_IMPORTED_MODULE_8__.Component)({
        selector: 'app-replacements',
        template: _raw_loader_replacements_page_html__WEBPACK_IMPORTED_MODULE_0__.default,
        styles: [_replacements_page_scss__WEBPACK_IMPORTED_MODULE_1__.default]
    })
], ReplacementsPage);



/***/ }),

/***/ 20634:
/*!******************************************************************************!*\
  !*** ./src/app/stockMangementSubfolders/replacements/replacements.page.scss ***!
  \******************************************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (__WEBPACK_DEFAULT_EXPORT__)
/* harmony export */ });
/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = (".contentbg {\n  --background:antiquewhite ;\n}\n\n.ionbtn1 {\n  float: right;\n}\n\n.bgcolor {\n  background: white;\n}\n\n.footerbg {\n  background: antiquewhite;\n}\n\n.replacementsBtn {\n  background: green;\n}\n/*# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbInJlcGxhY2VtZW50cy5wYWdlLnNjc3MiXSwibmFtZXMiOltdLCJtYXBwaW5ncyI6IkFBQUE7RUFDSSwwQkFBQTtBQUNKOztBQUNBO0VBQ0ksWUFBQTtBQUVKOztBQUFBO0VBQ0ksaUJBQUE7QUFHSjs7QUFEQTtFQUNJLHdCQUFBO0FBSUo7O0FBRkE7RUFDRyxpQkFBQTtBQUtIIiwiZmlsZSI6InJlcGxhY2VtZW50cy5wYWdlLnNjc3MiLCJzb3VyY2VzQ29udGVudCI6WyIuY29udGVudGJne1xuICAgIC0tYmFja2dyb3VuZDphbnRpcXVld2hpdGVcbn1cbi5pb25idG4xe1xuICAgIGZsb2F0OiByaWdodDtcbn1cbi5iZ2NvbG9ye1xuICAgIGJhY2tncm91bmQ6IHdoaXRlO1xufVxuLmZvb3RlcmJne1xuICAgIGJhY2tncm91bmQ6IGFudGlxdWV3aGl0ZTtcbn0gICBcbi5yZXBsYWNlbWVudHNCdG57XG4gICBiYWNrZ3JvdW5kIDogZ3JlZW5cbn1cbi5tYXJrRGFtYWdle1xuLy8gICAgYmFja2dyb3VuZCA6cmVkO1xuLy8gICAgcGFkZGluZzogN3B4IDEwcHg7XG59Il19 */");

/***/ }),

/***/ 68266:
/*!********************************************************************************************************************!*\
  !*** ./node_modules/raw-loader/dist/cjs.js!./src/app/stockMangementSubfolders/replacements/replacements.page.html ***!
  \********************************************************************************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (__WEBPACK_DEFAULT_EXPORT__)
/* harmony export */ });
/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = ("<ion-header>\n  <ion-toolbar class=\"toolbarbg\">\n    <ion-title>Replacements</ion-title>\n  </ion-toolbar>\n  <ion-row>\n     <ion-col size=\"12\">\n      <ion-input [(ngModel)]=\"this.SapId\" placeholder=\"Enter SAPID\" (keyup.enter)=\"checksapid()\" class=\"ionselectborder bgcolor\"   type=\"text\">\n      </ion-input> \n    </ion-col>\n  </ion-row>\n \n  </ion-header>\n\n  <ion-content>\n    <div *ngIf=\"this.show\">\n      <ion-row class=\"ionrowborder width100\"> \n        <ion-col size=\"2\" class=\"ioncolborderleft\">S.No</ion-col>\n        <ion-col size=\"5\" class=\"ioncolborderleft\">OuterId</ion-col>\n        <ion-col size=\"5\">Select</ion-col>\n        \n      </ion-row>\n      <ion-row class=\"ionrowborder1 width100\" *ngFor=\"let data of this.OutBoundDetails1;let i=index;\"> \n        <ion-col size=\"2\" class=\"ioncolborderleft\">{{i+1}}</ion-col>\n        <ion-col size=\"5\" class=\"ioncolborderleft\">{{data.OuterId}}</ion-col>\n        <ion-col size=\"5\">\n          <ion-select placeholder=\"select\" (ionChange)=\"selectdataofoption($event,i,data)\">\n            <ion-select-option value=\"Damage\">Damage</ion-select-option>\n            <ion-select-option value=\"None\">None</ion-select-option>\n         \n          </ion-select>\n        </ion-col>\n      </ion-row>\n    </div>\n   <div [hidden]=\"!this.replacedetailsdata.length\">\n     <br>\n     <p>Mark as Damaged</p>\n    <ion-row class=\"ionrowborder width100\"> \n      <ion-col size=\"2\" class=\"ioncolborderleft\">S.No</ion-col>\n      <ion-col size=\"10\" class=\"ioncolborderleft\">OuterId</ion-col>\n       </ion-row>\n    <ion-row class=\"ionrowborder1 width100\" *ngFor=\"let data of this.replacedetailsdata;let i=index;\"> \n      <ion-col size=\"2\" class=\"ioncolborderleft\">{{i+1}}</ion-col>\n      <ion-col size=\"10\" class=\"ioncolborderleft\">{{data.NewOuterId}}</ion-col>\n      \n    </ion-row>\n   </div>\n    </ion-content>\n    <ion-footer>\n      <ion-row>\n        <ion-col>\n          Total Case: {{this.casecount}}\n        </ion-col>\n        <ion-col style=\"text-align: right;\">\n          Total Pallet: {{this.Palletcount}}\n        </ion-col>\n      </ion-row>       \n      <div class=\"btn-group\" style=\"padding-right: 7px;\"> \n        <ion-button class=\"iongreenbutton\" (click)=\"btnSubmit()\" > \n           <ion-icon name=\"checkmark-outline\"></ion-icon>\n          </ion-button>\n        \n        <ion-button (click)=\"btnExit()\" style=\"float:right;\"  class=\"ionredbutton\">\n          <ion-icon name=\"close-outline\"></ion-icon>\n    \n        </ion-button>\n      </div>\n\n    </ion-footer>");

/***/ })

}]);
//# sourceMappingURL=src_app_stockMangementSubfolders_replacements_replacements_module_ts.js.map