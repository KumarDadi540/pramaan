(self["webpackChunkhht"] = self["webpackChunkhht"] || []).push([["default-src_app_transactions_alertinbounddetails_alertinbounddetails_page_ts"],{

/***/ 80106:
/*!********************************************!*\
  !*** ./src/app/services/events.service.ts ***!
  \********************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "EventsService": () => (/* binding */ EventsService)
/* harmony export */ });
/* harmony import */ var tslib__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! tslib */ 64762);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @angular/core */ 37716);
/* harmony import */ var rxjs__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! rxjs */ 79765);



let EventsService = class EventsService {
    constructor() {
        this.Subject = new rxjs__WEBPACK_IMPORTED_MODULE_0__.Subject();
    }
    getObservable() {
        return this.Subject;
    }
    publishSomeData(data) {
        this.Subject.next(data);
    }
};
EventsService = (0,tslib__WEBPACK_IMPORTED_MODULE_1__.__decorate)([
    (0,_angular_core__WEBPACK_IMPORTED_MODULE_2__.Injectable)({
        providedIn: 'root'
    })
], EventsService);



/***/ }),

/***/ 9269:
/*!******************************************************************************!*\
  !*** ./src/app/transactions/alertinbounddetails/alertinbounddetails.page.ts ***!
  \******************************************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "AlertinbounddetailsPage": () => (/* binding */ AlertinbounddetailsPage)
/* harmony export */ });
/* harmony import */ var tslib__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! tslib */ 64762);
/* harmony import */ var _raw_loader_alertinbounddetails_page_html__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! !raw-loader!./alertinbounddetails.page.html */ 27542);
/* harmony import */ var _alertinbounddetails_page_scss__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./alertinbounddetails.page.scss */ 84425);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_9__ = __webpack_require__(/*! @angular/core */ 37716);
/* harmony import */ var _angular_forms__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! @angular/forms */ 3679);
/* harmony import */ var _ionic_angular__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! @ionic/angular */ 80476);
/* harmony import */ var src_app_services_sql_service__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! src/app/services/sql.service */ 24210);
/* harmony import */ var _ionic_native_network_ngx__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @ionic-native/network/ngx */ 75592);
/* harmony import */ var src_app_services_hht_database_service__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! src/app/services/hht-database.service */ 95601);
/* harmony import */ var _services_events_service__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! ../../services/events.service */ 80106);










let AlertinbounddetailsPage = class AlertinbounddetailsPage {
    constructor(formBuilder, sqlservice, network, api, Event, Modal) {
        this.formBuilder = formBuilder;
        this.sqlservice = sqlservice;
        this.network = network;
        this.api = api;
        this.Event = Event;
        this.Modal = Modal;
        this.hideinput = true;
        this.checkdetails = [];
        this.inneridpushtoarray = [];
        this.alertinboundform = this.formBuilder.group({
            inboundid: ['', _angular_forms__WEBPACK_IMPORTED_MODULE_6__.Validators.required]
        });
    }
    ngOnInit() {
    }
    submit() {
        return (0,tslib__WEBPACK_IMPORTED_MODULE_7__.__awaiter)(this, void 0, void 0, function* () {
            console.log(this.alertinboundform.value.inboundid);
            let str = this.alertinboundform.value.inboundid;
            let getlengthouterid = this.InnerIdPrefix.length;
            str = str.substring(getlengthouterid);
            console.log(str);
            let whole = this.alertinboundform.value.inboundid;
            let whole1 = whole.substring(0, getlengthouterid);
            console.log(whole1);
            if (whole1.toLowerCase() == this.InnerIdPrefix.toLowerCase() || whole1.toUpperCase() == this.InnerIdPrefix.toUpperCase()) {
                if (this.network.type != "none" && this.NetworkMode == "online") {
                    this.sqlservice.gettblInBoundDetail(this.alertinboundform.value.inboundid).then((res) => {
                        if (res.rows.length == "0") {
                            if (str > this.InnerIdStartNumber && str < this.InnerIdEndNumber) {
                                this.inneridpushtoarray = [];
                                debugger;
                                this.inneridLocaldata = JSON.parse(localStorage.getItem("inneridSavedLocal"));
                                if (this.inneridLocaldata == null || this.inneridLocaldata == '' || this.inneridLocaldata == undefined) {
                                    // let data= this.alertinboundform.value.inboundid;             
                                    let data = { innerid: this.alertinboundform.value.inboundid };
                                    this.inneridpushtoarray.push(data);
                                    this.api.checkinnerid({ tbInnerId: this.alertinboundform.value.inboundid
                                    }).subscribe((res) => {
                                        if (res.message == "Hologram not exit") {
                                            console.log(res, "resfromserver");
                                            localStorage.setItem("inneridSavedLocal", JSON.stringify(this.inneridpushtoarray));
                                            this.Modal.dismiss({
                                                'dismissed': true,
                                                componentProps: { notopen: "false" },
                                            });
                                        }
                                        else {
                                            alert(res.message);
                                            this.alertinboundform.controls["inboundid"].reset();
                                        }
                                    });
                                }
                                else {
                                    let countinnerid = JSON.parse(localStorage.getItem("inneridSavedLocal"));
                                    console.log(countinnerid);
                                    let ismatch = 0;
                                    for (let i = 0; i < countinnerid.length; i++) {
                                        console.log(countinnerid[i]);
                                        if (countinnerid[i].innerid == this.alertinboundform.value.inboundid) {
                                            ismatch = 1;
                                        }
                                        if ((i + 1) == countinnerid.length) {
                                            if (ismatch == 1) {
                                                alert("please enter different innerid.");
                                                this.alertinboundform.controls["inboundid"].reset();
                                            }
                                            else {
                                                let newinneridarray = [];
                                                for (let i = 0; i < countinnerid.length; i++) {
                                                    newinneridarray.push(countinnerid[i]);
                                                }
                                                let data = { innerid: this.alertinboundform.value.inboundid };
                                                // let data= this.alertinboundform.value.inboundid;              
                                                newinneridarray.push(data);
                                                console.log(newinneridarray);
                                                let newarry = newinneridarray;
                                                this.api.checkinnerid({ tbInnerId: this.alertinboundform.value.inboundid
                                                }).subscribe((res) => {
                                                    if (res.message == "Hologram not exit") {
                                                        console.log(res, "resfromserver");
                                                        localStorage.setItem("inneridSavedLocal", JSON.stringify(newarry));
                                                        this.Modal.dismiss({
                                                            'dismissed': true,
                                                            componentProps: { notopen: "false" },
                                                        });
                                                    }
                                                    else {
                                                        alert(res.message);
                                                    }
                                                });
                                            }
                                        }
                                    }
                                }
                            }
                            else {
                                alert("InnerId should be greater than InnerIdStartNumber and less than InnerIdEndNumber");
                                // this.alertinboundform.value.outerId.reset();  
                                this.alertinboundform.controls["inboundid"].reset();
                            }
                        }
                        else {
                            alert("Inner Id already exists");
                            this.alertinboundform.controls["inboundid"].reset();
                        }
                    });
                }
                else {
                    this.sqlservice.gettblInBoundDetail(this.alertinboundform.value.inboundid).then((res) => {
                        if (res.rows.length == "0") {
                            this.inneridpushtoarray = [];
                            if (str > this.InnerIdStartNumber && str < this.InnerIdEndNumber) {
                                this.inneridLocaldata = JSON.parse(localStorage.getItem("inneridSavedLocal"));
                                if (this.inneridLocaldata == null || this.inneridLocaldata == '' || this.inneridLocaldata == undefined) {
                                    let data = { innerid: this.alertinboundform.value.inboundid };
                                    this.inneridpushtoarray.push(data);
                                    localStorage.setItem("inneridSavedLocal", JSON.stringify(this.inneridpushtoarray));
                                    this.Modal.dismiss({
                                        'dismissed': true,
                                        componentProps: { notopen: "false" },
                                    });
                                }
                                else {
                                    let countinnerid = JSON.parse(localStorage.getItem("inneridSavedLocal"));
                                    console.log(countinnerid);
                                    let ismatch = 0;
                                    for (let i = 0; i < countinnerid.length; i++) {
                                        console.log(countinnerid[i]);
                                        if (countinnerid[i].innerid == this.alertinboundform.value.inboundid) {
                                            ismatch = 1;
                                        }
                                        if ((i + 1) == countinnerid.length) {
                                            if (ismatch == 1) {
                                                alert("please enter different innerid.");
                                                this.alertinboundform.controls["inboundid"].reset();
                                            }
                                            else {
                                                let newinneridarray = [];
                                                for (let i = 0; i < countinnerid.length; i++) {
                                                    newinneridarray.push(countinnerid[i]);
                                                }
                                                let data = { innerid: this.alertinboundform.value.inboundid };
                                                //  let data= this.alertinboundform.value.inboundid;             
                                                newinneridarray.push(data);
                                                console.log(newinneridarray);
                                                localStorage.setItem("inneridSavedLocal", JSON.stringify(newinneridarray));
                                                this.Modal.dismiss({
                                                    'dismissed': true,
                                                    componentProps: { notopen: "false" },
                                                });
                                            }
                                        }
                                    }
                                }
                            }
                            else {
                                alert("InnerId should be greater than InnerIdStartNumber and less than InnerIdEndNumber");
                                this.alertinboundform.controls["inboundid"].reset();
                            }
                        }
                        else {
                            alert("InnerId already exists");
                            this.alertinboundform.controls["inboundid"].reset();
                        }
                    });
                }
            }
            else {
                alert("Invalid Input Check Once.");
                this.alertinboundform.controls["inboundid"].reset();
            }
        });
    }
    close() {
        console.log(this.repeatcount);
        let countreduce = this.repeatcount - 1;
        console.log(countreduce);
        this.Modal.dismiss({
            'dismissed': true,
            componentProps: { notopen: "true" },
        });
    }
    ionViewWillEnter() {
        this.keyboardhide = localStorage.getItem("keyboardenable");
        // alert(this.keyboardhide);
        if (this.keyboardhide == "Yes") {
            this.hideinput = false;
            setTimeout(() => {
                this.myInput.setFocus();
            }, 500);
        }
        else {
            this.hideinput = true;
        }
        this.Event.getObservable().subscribe((data) => {
            console.log('Data received', data);
            if (data.keyboardenable == "Yes") {
                this.hideinput = false;
                setTimeout(() => {
                    this.myInput.setFocus();
                }, 500);
            }
            else if (data.keyboardenable == "No") {
                this.hideinput = true;
                this.hideinput = false;
                setTimeout(() => {
                    this.myInput.setFocus();
                }, 500);
            }
        });
        setTimeout(() => {
            this.myInput.setFocus();
        }, 500);
        console.log(this.network.type);
        this.keyboardhide = localStorage.getItem("keyboardenable");
        // alert(this.keyboardhide);
        // alert(this.keyboardhide);
        if (this.keyboardhide == null || this.keyboardhide == undefined || this.keyboardhide == '') {
            this.hideinput = true;
        }
        else {
            if (this.keyboardhide == "Yes") {
                this.hideinput = true;
            }
            else {
                this.hideinput = false;
            }
        }
        this.Event.getObservable().subscribe((data) => {
            console.log('Data received', data);
            if (data.keyboardenable == "Yes") {
                this.hideinput = true;
            }
            else {
                // this.hideinput=false;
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
                        this.ItemCodePrefix = e.ItemCodePrefix;
                        this.InnerIdPrefix = e.InnerIdPrefix;
                        this.OuterIdPrefix = e.OuterIdPrefix;
                        this.InnerIdStartNumber = e.InnerIdStartNumber;
                        this.InnerIdEndNumber = e.InnerIdEndNumber;
                        this.OuterIdStartNumber = e.OuterIdStartNumber;
                        this.OuterIdEndNumber = e.OuterIdEndNumber;
                        this.NetworkMode = e.NetworkMode;
                    }
                }
            }
        });
    }
    Tabclick(ev) {
        console.log(ev);
        ev.preventDefault();
        ev.stopPropagation();
    }
};
AlertinbounddetailsPage.ctorParameters = () => [
    { type: _angular_forms__WEBPACK_IMPORTED_MODULE_6__.FormBuilder },
    { type: src_app_services_sql_service__WEBPACK_IMPORTED_MODULE_2__.SqlService },
    { type: _ionic_native_network_ngx__WEBPACK_IMPORTED_MODULE_3__.Network },
    { type: src_app_services_hht_database_service__WEBPACK_IMPORTED_MODULE_4__.HhtDatabaseService },
    { type: _services_events_service__WEBPACK_IMPORTED_MODULE_5__.EventsService },
    { type: _ionic_angular__WEBPACK_IMPORTED_MODULE_8__.ModalController }
];
AlertinbounddetailsPage.propDecorators = {
    repeatcount: [{ type: _angular_core__WEBPACK_IMPORTED_MODULE_9__.Input }],
    myInput: [{ type: _angular_core__WEBPACK_IMPORTED_MODULE_9__.ViewChild, args: ['input',] }]
};
AlertinbounddetailsPage = (0,tslib__WEBPACK_IMPORTED_MODULE_7__.__decorate)([
    (0,_angular_core__WEBPACK_IMPORTED_MODULE_9__.Component)({
        selector: 'app-alertinbounddetails',
        template: _raw_loader_alertinbounddetails_page_html__WEBPACK_IMPORTED_MODULE_0__.default,
        styles: [_alertinbounddetails_page_scss__WEBPACK_IMPORTED_MODULE_1__.default]
    })
], AlertinbounddetailsPage);



/***/ }),

/***/ 84425:
/*!********************************************************************************!*\
  !*** ./src/app/transactions/alertinbounddetails/alertinbounddetails.page.scss ***!
  \********************************************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (__WEBPACK_DEFAULT_EXPORT__)
/* harmony export */ });
/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = ("\n/*# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbXSwibmFtZXMiOltdLCJtYXBwaW5ncyI6IiIsImZpbGUiOiJhbGVydGluYm91bmRkZXRhaWxzLnBhZ2Uuc2NzcyJ9 */");

/***/ }),

/***/ 27542:
/*!**********************************************************************************************************************!*\
  !*** ./node_modules/raw-loader/dist/cjs.js!./src/app/transactions/alertinbounddetails/alertinbounddetails.page.html ***!
  \**********************************************************************************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (__WEBPACK_DEFAULT_EXPORT__)
/* harmony export */ });
/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = ("<ion-header >\n  <ion-toolbar class=\"toolbarbg\">\n    <ion-title >Details</ion-title>\n  </ion-toolbar>\n</ion-header>\n\n<ion-content>\n  <form [formGroup]=\"alertinboundform\">\n    <div>\n    <ion-row>\n      <ion-col size=\"9\">\n      <!-- <ion-input type=\"text\"\n       class=\"width100 ionselectborder\" PlaceHolder=\"Enter InnerId\" *ngIf=\"this.hideinput\" hideKeyboard #input  (keyup.enter)=\"submit()\" formControlName=\"inboundid\">\n       </ion-input>\n       <ion-input type=\"text\"\n       class=\"width100 ionselectborder\" *ngIf=\"!this.hideinput\" #input  (keyup.enter)=\"submit()\" formControlName=\"inboundid\" >\n       </ion-input> -->\n       <ion-input type=\"text\"\n       class=\"width100 ionselectborder\"  *ngIf=\"this.hideinput\" hideKeyboard (keydown.Tab)=\"Tabclick($event)\"  #input  (keyup.enter)=\"submit()\" formControlName=\"inboundid\" >\n       </ion-input>\n       <ion-input type=\"text\"\n       class=\"width100 ionselectborder\" *ngIf=\"!this.hideinput\"  #input (keydown.Tab)=\"Tabclick($event)\"  (keyup.enter)=\"submit()\" formControlName=\"inboundid\" >\n       </ion-input>\n      </ion-col>\n      <ion-col size=\"3\">\n        <ion-button class=\"ionbtn ionredbutton\"  (click)=\"close()\">\n          <ion-icon name=\"close-outline\"></ion-icon>  \n        </ion-button>\n        <!-- <p class=\"close\" (click)=\"close()\">\n        <ion-icon class=\"iconfontsize\" name=\"close\"></ion-icon>\n      </p> -->\n      </ion-col>\n    </ion-row>\n  </div>\n  </form>\n</ion-content>\n");

/***/ })

}]);
//# sourceMappingURL=default-src_app_transactions_alertinbounddetails_alertinbounddetails_page_ts.js.map