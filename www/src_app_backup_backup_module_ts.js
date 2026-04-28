(self["webpackChunkhht"] = self["webpackChunkhht"] || []).push([["src_app_backup_backup_module_ts"],{

/***/ 2082:
/*!*************************************************!*\
  !*** ./src/app/backup/backup-routing.module.ts ***!
  \*************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "BackupPageRoutingModule": () => (/* binding */ BackupPageRoutingModule)
/* harmony export */ });
/* harmony import */ var tslib__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! tslib */ 64762);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @angular/core */ 37716);
/* harmony import */ var _angular_router__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @angular/router */ 39895);
/* harmony import */ var _backup_page__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./backup.page */ 6613);




const routes = [
    {
        path: '',
        component: _backup_page__WEBPACK_IMPORTED_MODULE_0__.BackupPage
    }
];
let BackupPageRoutingModule = class BackupPageRoutingModule {
};
BackupPageRoutingModule = (0,tslib__WEBPACK_IMPORTED_MODULE_1__.__decorate)([
    (0,_angular_core__WEBPACK_IMPORTED_MODULE_2__.NgModule)({
        imports: [_angular_router__WEBPACK_IMPORTED_MODULE_3__.RouterModule.forChild(routes)],
        exports: [_angular_router__WEBPACK_IMPORTED_MODULE_3__.RouterModule],
    })
], BackupPageRoutingModule);



/***/ }),

/***/ 86896:
/*!*****************************************!*\
  !*** ./src/app/backup/backup.module.ts ***!
  \*****************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "BackupPageModule": () => (/* binding */ BackupPageModule)
/* harmony export */ });
/* harmony import */ var tslib__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! tslib */ 64762);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @angular/core */ 37716);
/* harmony import */ var _angular_common__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! @angular/common */ 38583);
/* harmony import */ var _angular_forms__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! @angular/forms */ 3679);
/* harmony import */ var _ionic_angular__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! @ionic/angular */ 80476);
/* harmony import */ var _backup_routing_module__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./backup-routing.module */ 2082);
/* harmony import */ var _backup_page__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./backup.page */ 6613);







let BackupPageModule = class BackupPageModule {
};
BackupPageModule = (0,tslib__WEBPACK_IMPORTED_MODULE_2__.__decorate)([
    (0,_angular_core__WEBPACK_IMPORTED_MODULE_3__.NgModule)({
        imports: [
            _angular_common__WEBPACK_IMPORTED_MODULE_4__.CommonModule,
            _angular_forms__WEBPACK_IMPORTED_MODULE_5__.FormsModule,
            _ionic_angular__WEBPACK_IMPORTED_MODULE_6__.IonicModule,
            _backup_routing_module__WEBPACK_IMPORTED_MODULE_0__.BackupPageRoutingModule
        ],
        declarations: [_backup_page__WEBPACK_IMPORTED_MODULE_1__.BackupPage]
    })
], BackupPageModule);



/***/ }),

/***/ 6613:
/*!***************************************!*\
  !*** ./src/app/backup/backup.page.ts ***!
  \***************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "BackupPage": () => (/* binding */ BackupPage)
/* harmony export */ });
/* harmony import */ var tslib__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! tslib */ 64762);
/* harmony import */ var _raw_loader_backup_page_html__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! !raw-loader!./backup.page.html */ 5961);
/* harmony import */ var _backup_page_scss__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./backup.page.scss */ 77249);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! @angular/core */ 37716);
/* harmony import */ var _angular_router__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! @angular/router */ 39895);
/* harmony import */ var _ionic_native_sqlite_db_copy_ngx__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @ionic-native/sqlite-db-copy/ngx */ 31799);
/* harmony import */ var _ionic_native_file_ngx__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @ionic-native/file/ngx */ 20138);
/* harmony import */ var _ionic_native_sqlite_porter_ngx__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! @ionic-native/sqlite-porter/ngx */ 15855);








let BackupPage = class BackupPage {
    constructor(router, file, sqliteporter, sqliteDbCopy) {
        this.router = router;
        this.file = file;
        this.sqliteporter = sqliteporter;
        this.sqliteDbCopy = sqliteDbCopy;
    }
    ngOnInit() {
    }
    btnExit() {
        this.router.navigate(['/dashboard']);
    }
    copydatabase() {
        //  let db="HHT.db";
        //  let db = window.openDa
        // //  openDatabase('Test', '1.0', 'TestDB', 1 * 1024);
        //  this.sqliteporter.exportDbToJson(db).then((res:any)=>{
        //    console.log(res);
        //  })
        // this.file.checkDir(this.file.dataDirectory, 'mydir').then((res:any)=> {
        //   console.log('Directory exists');
        // }).catch((err:any)=>{      
        //   console.log('no Directory exists');
        // }) 
        console.log(this.file.dataDirectory);
        alert(this.file.dataDirectory);
        // this.file.writeFile(this.file.dataDirectory, filename, JSON.stringify(object), {replace:true})
        this.sqliteDbCopy.copyDbToStorage('HHT.db', 2, this.file.dataDirectory, true)
            .then((res) => console.log(res))
            .catch((error) => console.error(error));
    }
};
BackupPage.ctorParameters = () => [
    { type: _angular_router__WEBPACK_IMPORTED_MODULE_5__.Router },
    { type: _ionic_native_file_ngx__WEBPACK_IMPORTED_MODULE_3__.File },
    { type: _ionic_native_sqlite_porter_ngx__WEBPACK_IMPORTED_MODULE_4__.SQLitePorter },
    { type: _ionic_native_sqlite_db_copy_ngx__WEBPACK_IMPORTED_MODULE_2__.SqliteDbCopy }
];
BackupPage = (0,tslib__WEBPACK_IMPORTED_MODULE_6__.__decorate)([
    (0,_angular_core__WEBPACK_IMPORTED_MODULE_7__.Component)({
        selector: 'app-backup',
        template: _raw_loader_backup_page_html__WEBPACK_IMPORTED_MODULE_0__.default,
        styles: [_backup_page_scss__WEBPACK_IMPORTED_MODULE_1__.default]
    })
], BackupPage);



/***/ }),

/***/ 77249:
/*!*****************************************!*\
  !*** ./src/app/backup/backup.page.scss ***!
  \*****************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (__WEBPACK_DEFAULT_EXPORT__)
/* harmony export */ });
/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = (".backupbtn {\n  text-transform: none;\n  width: 12pc;\n  font-weight: bold;\n  --background:green ;\n}\n/*# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbImJhY2t1cC5wYWdlLnNjc3MiXSwibmFtZXMiOltdLCJtYXBwaW5ncyI6IkFBQUE7RUFDSSxvQkFBQTtFQUNBLFdBQUE7RUFDQSxpQkFBQTtFQUNBLG1CQUFBO0FBQ0oiLCJmaWxlIjoiYmFja3VwLnBhZ2Uuc2NzcyIsInNvdXJjZXNDb250ZW50IjpbIi5iYWNrdXBidG57XG4gICAgdGV4dC10cmFuc2Zvcm06IG5vbmU7XG4gICAgd2lkdGg6IDEycGM7XG4gICAgZm9udC13ZWlnaHQ6IGJvbGQ7XG4gICAgLS1iYWNrZ3JvdW5kOmdyZWVuXG59Il19 */");

/***/ }),

/***/ 5961:
/*!*******************************************************************************!*\
  !*** ./node_modules/raw-loader/dist/cjs.js!./src/app/backup/backup.page.html ***!
  \*******************************************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (__WEBPACK_DEFAULT_EXPORT__)
/* harmony export */ });
/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = ("<ion-header>\n  <ion-toolbar class=\"toolbarbg\">\n    <ion-title>Backup</ion-title>\n  </ion-toolbar>\n\n</ion-header>\n\n<ion-content>\n<p style=\"text-align: center;\">\n  <ion-button (click)=\"copydatabase()\" class=\"backupbtn\">\n    Backup\n   </ion-button>\n</p>\n  \n</ion-content>\n\n<ion-footer>\n\n  <div class=\"btn-group\" style=\"float: right;\">\n    <ion-button class=\"ionbtn\"  (click)=\"btnExit()\">Exit</ion-button>\n  </div>\n</ion-footer>");

/***/ })

}]);
//# sourceMappingURL=src_app_backup_backup_module_ts.js.map