(self["webpackChunkhht"] = self["webpackChunkhht"] || []).push([["src_app_day-statistics_day-statistics_module_ts"],{

/***/ 63394:
/*!*****************************************************************!*\
  !*** ./src/app/day-statistics/day-statistics-routing.module.ts ***!
  \*****************************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "DayStatisticsPageRoutingModule": () => (/* binding */ DayStatisticsPageRoutingModule)
/* harmony export */ });
/* harmony import */ var tslib__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! tslib */ 64762);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @angular/core */ 37716);
/* harmony import */ var _angular_router__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @angular/router */ 39895);
/* harmony import */ var _day_statistics_page__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./day-statistics.page */ 67922);




const routes = [
    {
        path: '',
        component: _day_statistics_page__WEBPACK_IMPORTED_MODULE_0__.DayStatisticsPage
    }
];
let DayStatisticsPageRoutingModule = class DayStatisticsPageRoutingModule {
};
DayStatisticsPageRoutingModule = (0,tslib__WEBPACK_IMPORTED_MODULE_1__.__decorate)([
    (0,_angular_core__WEBPACK_IMPORTED_MODULE_2__.NgModule)({
        imports: [_angular_router__WEBPACK_IMPORTED_MODULE_3__.RouterModule.forChild(routes)],
        exports: [_angular_router__WEBPACK_IMPORTED_MODULE_3__.RouterModule],
    })
], DayStatisticsPageRoutingModule);



/***/ }),

/***/ 8019:
/*!*********************************************************!*\
  !*** ./src/app/day-statistics/day-statistics.module.ts ***!
  \*********************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "DayStatisticsPageModule": () => (/* binding */ DayStatisticsPageModule)
/* harmony export */ });
/* harmony import */ var tslib__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! tslib */ 64762);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @angular/core */ 37716);
/* harmony import */ var _angular_common__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! @angular/common */ 38583);
/* harmony import */ var _angular_forms__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! @angular/forms */ 3679);
/* harmony import */ var _ionic_angular__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! @ionic/angular */ 80476);
/* harmony import */ var _day_statistics_routing_module__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./day-statistics-routing.module */ 63394);
/* harmony import */ var _day_statistics_page__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./day-statistics.page */ 67922);







let DayStatisticsPageModule = class DayStatisticsPageModule {
};
DayStatisticsPageModule = (0,tslib__WEBPACK_IMPORTED_MODULE_2__.__decorate)([
    (0,_angular_core__WEBPACK_IMPORTED_MODULE_3__.NgModule)({
        imports: [
            _angular_common__WEBPACK_IMPORTED_MODULE_4__.CommonModule,
            _angular_forms__WEBPACK_IMPORTED_MODULE_5__.FormsModule,
            _ionic_angular__WEBPACK_IMPORTED_MODULE_6__.IonicModule,
            _day_statistics_routing_module__WEBPACK_IMPORTED_MODULE_0__.DayStatisticsPageRoutingModule,
            _angular_forms__WEBPACK_IMPORTED_MODULE_5__.ReactiveFormsModule
        ],
        declarations: [_day_statistics_page__WEBPACK_IMPORTED_MODULE_1__.DayStatisticsPage],
        schemas: [_angular_core__WEBPACK_IMPORTED_MODULE_3__.CUSTOM_ELEMENTS_SCHEMA]
    })
], DayStatisticsPageModule);



/***/ }),

/***/ 67922:
/*!*******************************************************!*\
  !*** ./src/app/day-statistics/day-statistics.page.ts ***!
  \*******************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "DayStatisticsPage": () => (/* binding */ DayStatisticsPage)
/* harmony export */ });
/* harmony import */ var tslib__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! tslib */ 64762);
/* harmony import */ var _raw_loader_day_statistics_page_html__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! !raw-loader!./day-statistics.page.html */ 21914);
/* harmony import */ var _day_statistics_page_scss__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./day-statistics.page.scss */ 30875);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! @angular/core */ 37716);
/* harmony import */ var _angular_forms__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! @angular/forms */ 3679);
/* harmony import */ var _angular_router__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! @angular/router */ 39895);
/* harmony import */ var _services_sql_service__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ../services/sql.service */ 24210);
/* harmony import */ var _services_hht_database_service__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ../services/hht-database.service */ 95601);








let DayStatisticsPage = class DayStatisticsPage {
    constructor(formBuilder, router, SqlService, api) {
        this.formBuilder = formBuilder;
        this.router = router;
        this.SqlService = SqlService;
        this.api = api;
        this.datatablefinalData = [];
        this.products = [{
                productName: "product 1",
                date: "2021-08-04",
                source: "Device"
            },
            {
                productName: "product 2",
                date: "2021-08-04",
                source: "Device"
            }, {
                productName: "product 3",
                date: "2021-08-04",
                source: "Device"
            }, {
                productName: "product 4",
                date: "2021-08-04",
                source: "Device"
            }, {
                productName: "product 5",
                date: "2021-08-04",
                source: "Device"
            }];
        this.show = false;
        this.DSform = this.formBuilder.group({
            date: ['', _angular_forms__WEBPACK_IMPORTED_MODULE_4__.Validators.required],
            source: ['', _angular_forms__WEBPACK_IMPORTED_MODULE_4__.Validators.required]
        });
    }
    get errorControl() {
        return this.DSform.controls;
    }
    ngOnInit() {
    }
    ngAfterViewInit() {
        // this.barChartMethod();
    }
    // barChartMethod() {
    //   this.barChart = new Chart(this.barCanvas.nativeElement, {
    //     type: 'bar',
    //     data: {
    //       labels: ['BJP', 'INC', 'AAP', 'CPI', 'CPI-M', 'NCP'],
    //       datasets: [{
    //         label: '# of Votes',
    //         data: [200, 50, 30, 15, 20, 34],
    //         backgroundColor: [
    //           'rgba(255, 99, 132, 0.2)',
    //           'rgba(54, 162, 235, 0.2)',
    //           'rgba(255, 206, 86, 0.2)',
    //           'rgba(75, 192, 192, 0.2)',
    //           'rgba(153, 102, 255, 0.2)',
    //           'rgba(255, 159, 64, 0.2)'
    //         ],
    //         borderColor: [
    //           'rgba(255,99,132,1)',
    //           'rgba(54, 162, 235, 1)',
    //           'rgba(255, 206, 86, 1)',
    //           'rgba(75, 192, 192, 1)',
    //           'rgba(153, 102, 255, 1)',
    //           'rgba(255, 159, 64, 1)'
    //         ],
    //         borderWidth: 1
    //       }]
    //     },
    //     options: {
    //       scales: {
    //         yAxes: [{
    //           ticks: {
    //             beginAtZero: true
    //           }
    //         }]
    //       }
    //     }
    //   });
    // }
    selecttag(val) {
    }
    btnDisplay() {
        this.isSubmitted = true;
        if (this.DSform.valid) {
            if (this.DSform.value.source == "Device") {
                var today = new Date(this.DSform.value.date);
                var date = today.getFullYear() + '-' + (today.getMonth() + 1) + '-' + today.getDate();
                var time = today.getHours() + ':' + today.getMinutes() + ':' + today.getSeconds();
                let data1 = date + ' ' + time;
                var today1 = new Date(this.DSform.value.date);
                var date1 = today1.getFullYear() + '-' + (today1.getMonth() + 1) + '-' + today1.getDate();
                var time1 = today1.getHours() + ':' + today1.getMinutes() + ':' + today1.getSeconds();
                let data2 = date1 + ' ' + time1;
                console.log(data1, data2);
                let data3 = date + " 00:00:00";
                let data4 = date1 + " 23:59:00";
                this.SqlService.getCountofPallet(data3, data4, this.warehousedetails.Wid).then((resPallet) => {
                    this.CountPallet = resPallet.row.item(0).count;
                    this.show = true;
                });
                this.SqlService.getcountofinbound(data3, data4, this.warehousedetails.Wid).then((resInbound) => {
                    this.CountInbound = resInbound.row.item(0).count;
                    this.show = true;
                });
                this.SqlService.getcountofOutBound(data3, data4, this.warehousedetails.Wid).then((resOutbound) => {
                    this.CountOutBound = resOutbound.row.item(0).count;
                    this.show = true;
                });
            }
            else {
                var today = new Date(this.DSform.value.date);
                var date = today.getFullYear() + '-' + (today.getMonth() + 1) + '-' + today.getDate();
                var time = today.getHours() + ':' + today.getMinutes() + ':' + today.getSeconds();
                let data1 = date + ' ' + time;
                var today1 = new Date(this.DSform.value.date);
                var date1 = today1.getFullYear() + '-' + (today1.getMonth() + 1) + '-' + today1.getDate();
                var time1 = today1.getHours() + ':' + today1.getMinutes() + ':' + today1.getSeconds();
                let data2 = date1 + ' ' + time1;
                console.log(data1, data2);
                let data3 = date + " 00:00:00";
                let data4 = date1 + " 23:59:00";
                this.api.daystasticks({
                    FromPickDate: data3,
                    ToPickDate: data4,
                    WareHouseId: this.warehousedetails.Wid
                }
                //   {
                //     FromPickDate:"2021-11-20 00:00:00",
                //         ToPickDate:"2021-11-20 23:59:00",
                //         WareHouseId:"A702"
                // }
                ).subscribe((res) => {
                    console.log(res);
                    this.show = true;
                    this.CountInbound = res[0].tblInBooundMainData[0];
                    this.CountOutBound = res[1].tblOutBoundMainData[0];
                    this.CountPallet = res[2].tblPalletMainData[0];
                });
            }
        }
        else {
            alert("Please Select The Source.");
            return false;
        }
    }
    btnExit() {
        this.router.navigate(['/dashboard']);
    }
    ionViewWillEnter() {
        this.myDate = new Date().toString();
        this.warehousedetails = JSON.parse(localStorage.getItem("warehouse"));
    }
};
DayStatisticsPage.ctorParameters = () => [
    { type: _angular_forms__WEBPACK_IMPORTED_MODULE_4__.FormBuilder },
    { type: _angular_router__WEBPACK_IMPORTED_MODULE_5__.Router },
    { type: _services_sql_service__WEBPACK_IMPORTED_MODULE_2__.SqlService },
    { type: _services_hht_database_service__WEBPACK_IMPORTED_MODULE_3__.HhtDatabaseService }
];
DayStatisticsPage.propDecorators = {
    barCanvas: [{ type: _angular_core__WEBPACK_IMPORTED_MODULE_6__.ViewChild, args: ['barCanvas',] }]
};
DayStatisticsPage = (0,tslib__WEBPACK_IMPORTED_MODULE_7__.__decorate)([
    (0,_angular_core__WEBPACK_IMPORTED_MODULE_6__.Component)({
        selector: 'app-day-statistics',
        template: _raw_loader_day_statistics_page_html__WEBPACK_IMPORTED_MODULE_0__.default,
        styles: [_day_statistics_page_scss__WEBPACK_IMPORTED_MODULE_1__.default]
    })
], DayStatisticsPage);



/***/ }),

/***/ 30875:
/*!*********************************************************!*\
  !*** ./src/app/day-statistics/day-statistics.page.scss ***!
  \*********************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (__WEBPACK_DEFAULT_EXPORT__)
/* harmony export */ });
/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = ("\n/*# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbXSwibmFtZXMiOltdLCJtYXBwaW5ncyI6IiIsImZpbGUiOiJkYXktc3RhdGlzdGljcy5wYWdlLnNjc3MifQ== */");

/***/ }),

/***/ 21914:
/*!***********************************************************************************************!*\
  !*** ./node_modules/raw-loader/dist/cjs.js!./src/app/day-statistics/day-statistics.page.html ***!
  \***********************************************************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (__WEBPACK_DEFAULT_EXPORT__)
/* harmony export */ });
/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = ("<ion-header>\n  <ion-toolbar class=\"toolbarbg\">\n    <ion-title>Day Statistics</ion-title>\n  </ion-toolbar>\n  <form [formGroup]=\"DSform\">\n    <ion-row>\n      <ion-col class=\"padding\" size=\"4\">\n        <!-- <p class=\"alignment\" style=\"text-align: left;padding-left: 8px;\">Date:</p> -->\n        <ion-datetime palceholder='Date' displayFormat=\"YYYY-MMM-DD\" formControlName=\"date\" placeholder=\"Select Date\"  disable value='{{this.myDate}}'></ion-datetime> \n      </ion-col>\n      <ion-col size=\"8\" >\n        <!-- <p class=\"alignment\" style=\"text-align: left;padding-left: 8px;\">Source:</p> -->\n        <ion-select class=\"width100 ionselectborder\" formControlName=\"source\" (ionChange)=\"selecttag($event)\"  [(ngModel)]=\"SeletedProductName\"  multiple=\"false\" [selectedText]=\"SeletedProductName\" [ngModelOptions]=\"{standalone: true}\" placeholder=\"choose source\"> \n          <ion-select-option value=\"Device\">Device</ion-select-option>\n          <ion-select-option value=\"Server\">Server</ion-select-option>\n        </ion-select>\n      </ion-col>\n    </ion-row>\n\n    <div class=\"ion-text-right errormsg\" *ngIf=\"isSubmitted && errorControl.date.errors?.required\">\n      Please select date.\n    </div>\n    <div class=\"ion-text-right errormsg\" *ngIf=\"isSubmitted && errorControl.source.errors?.required\">\n      Please select source.\n    </div>\n  </form>  \n</ion-header>\n\n<ion-content>\n \n   \n   \n\n  <div class=\"verticalheight\" *ngIf=\"this.show\">\n    <ion-row class=\"ionrowborder\">\n      <ion-col size=\"8\" class=\"ioncolborderleft\">Type</ion-col>\n      <ion-col size=\"4\">Count</ion-col>\n    </ion-row>\n    <ion-row class=\"ionrowborder1 width100\"> \n      <ion-col size='8' class=\"ioncolborderleft\">InBound</ion-col>\n      <ion-col size=\"4\">{{this.CountInbound}}</ion-col>\n    </ion-row>\n    <ion-row class=\"ionrowborder1 width100\"> \n      <ion-col size='8' class=\"ioncolborderleft\">Pallet</ion-col>\n      <ion-col size=\"4\">{{this.CountPallet}}</ion-col>\n    </ion-row>\n    <ion-row class=\"ionrowborder1 width100\"> \n      <ion-col size='8' class=\"ioncolborderleft\">OutBound</ion-col>\n      <ion-col size=\"4\">{{this.CountOutBound}}</ion-col>\n    </ion-row>\n  </div>\n\n</ion-content>\n<ion-footer>\n\n  <div class=\"btn-group\" style=\"float: left;\">\n    <ion-button class=\"ionbtn1 iongreenbutton\"  (click)=\"btnDisplay()\">\n      <ion-icon name=\"checkmark-outline\"></ion-icon>\n\n    </ion-button>\n  </div>\n  <div class=\"btn-group\" style=\"float: right;\">\n    <ion-button class=\"ionbtn ionredbutton\"  (click)=\"btnExit()\">\n      <ion-icon name=\"close-outline\"></ion-icon>\n\n    </ion-button>\n  </div>\n</ion-footer>\n");

/***/ })

}]);
//# sourceMappingURL=src_app_day-statistics_day-statistics_module_ts.js.map