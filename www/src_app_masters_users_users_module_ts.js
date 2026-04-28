(self["webpackChunkhht"] = self["webpackChunkhht"] || []).push([["src_app_masters_users_users_module_ts"],{

/***/ 16999:
/*!*******************************************************!*\
  !*** ./src/app/masters/users/users-routing.module.ts ***!
  \*******************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "UsersPageRoutingModule": () => (/* binding */ UsersPageRoutingModule)
/* harmony export */ });
/* harmony import */ var tslib__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! tslib */ 64762);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @angular/core */ 37716);
/* harmony import */ var _angular_router__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @angular/router */ 39895);
/* harmony import */ var _users_page__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./users.page */ 61730);




const routes = [
    {
        path: '',
        component: _users_page__WEBPACK_IMPORTED_MODULE_0__.UsersPage
    }
];
let UsersPageRoutingModule = class UsersPageRoutingModule {
};
UsersPageRoutingModule = (0,tslib__WEBPACK_IMPORTED_MODULE_1__.__decorate)([
    (0,_angular_core__WEBPACK_IMPORTED_MODULE_2__.NgModule)({
        imports: [_angular_router__WEBPACK_IMPORTED_MODULE_3__.RouterModule.forChild(routes)],
        exports: [_angular_router__WEBPACK_IMPORTED_MODULE_3__.RouterModule],
    })
], UsersPageRoutingModule);



/***/ }),

/***/ 86535:
/*!***********************************************!*\
  !*** ./src/app/masters/users/users.module.ts ***!
  \***********************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "UsersPageModule": () => (/* binding */ UsersPageModule)
/* harmony export */ });
/* harmony import */ var tslib__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! tslib */ 64762);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @angular/core */ 37716);
/* harmony import */ var _angular_common__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! @angular/common */ 38583);
/* harmony import */ var _angular_forms__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! @angular/forms */ 3679);
/* harmony import */ var _ionic_angular__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! @ionic/angular */ 80476);
/* harmony import */ var _users_routing_module__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./users-routing.module */ 16999);
/* harmony import */ var _users_page__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./users.page */ 61730);







let UsersPageModule = class UsersPageModule {
};
UsersPageModule = (0,tslib__WEBPACK_IMPORTED_MODULE_2__.__decorate)([
    (0,_angular_core__WEBPACK_IMPORTED_MODULE_3__.NgModule)({
        imports: [
            _angular_common__WEBPACK_IMPORTED_MODULE_4__.CommonModule,
            _angular_forms__WEBPACK_IMPORTED_MODULE_5__.FormsModule,
            _ionic_angular__WEBPACK_IMPORTED_MODULE_6__.IonicModule,
            _users_routing_module__WEBPACK_IMPORTED_MODULE_0__.UsersPageRoutingModule,
            _angular_forms__WEBPACK_IMPORTED_MODULE_5__.ReactiveFormsModule
        ],
        declarations: [_users_page__WEBPACK_IMPORTED_MODULE_1__.UsersPage]
    })
], UsersPageModule);



/***/ }),

/***/ 61730:
/*!*********************************************!*\
  !*** ./src/app/masters/users/users.page.ts ***!
  \*********************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "UsersPage": () => (/* binding */ UsersPage)
/* harmony export */ });
/* harmony import */ var tslib__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! tslib */ 64762);
/* harmony import */ var _raw_loader_users_page_html__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! !raw-loader!./users.page.html */ 44978);
/* harmony import */ var _users_page_scss__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./users.page.scss */ 90474);
/* harmony import */ var _ionic_angular__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! @ionic/angular */ 80476);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! @angular/core */ 37716);
/* harmony import */ var _angular_router__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! @angular/router */ 39895);
/* harmony import */ var _new_user_new_user_page__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ../new-user/new-user.page */ 11265);
/* harmony import */ var _services_sql_service__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ../../services/sql.service */ 24210);
/* harmony import */ var _edituser_edituser_page__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ../edituser/edituser.page */ 70318);









let UsersPage = class UsersPage {
    constructor(router, newModal, Modal, sqlservice) {
        this.router = router;
        this.newModal = newModal;
        this.Modal = Modal;
        this.sqlservice = sqlservice;
        this.users = [];
        this.usersdata = [];
        this.count = 0;
    }
    ngOnInit() {
    }
    ionViewWillEnter() {
        this.sqlservice.getuserscount().then((res) => {
            this.count = res.rows.item(0).count;
            console.log(this.count, "this.count");
        });
        this.sqlservice.getallUsers().then((res) => {
            console.log(res);
            this.users = [];
            for (var i = 0; i < res.rows.length; i++) {
                console.log(i, "i");
                let data = {
                    UserName: res.rows.item(i).UserName,
                    UserId: res.rows.item(i).UserId,
                    IsActive: res.rows.item(i).IsActive,
                    UserCreatedDate: res.rows.item(i).UserCreatedDate,
                    UserType: res.rows.item(i).UserType,
                    PInBound: res.rows.item(i).PInBound,
                    PPallet: res.rows.item(i).PPallet,
                    POutBound: res.rows.item(i).POutBound,
                    PSU: res.rows.item(i).PSU,
                    PSA: res.rows.item(i).PSA,
                    PP: res.rows.item(i).PP,
                    PPB: res.rows.item(i).PPB,
                    PRET: res.rows.item(i).PRET,
                    ManagerId: res.rows.item(i).ManagerId,
                    UserPWD: res.rows.item(i).UserPWD
                };
                console.log(data, "data");
                this.users.push(data);
                console.log(this.users, "users");
                if (i == res.rows.length - 1) {
                    this.usersdata = this.users;
                }
            }
        });
    }
    btnNew() {
        return (0,tslib__WEBPACK_IMPORTED_MODULE_5__.__awaiter)(this, void 0, void 0, function* () {
            const modal = yield this.newModal.create({
                component: _new_user_new_user_page__WEBPACK_IMPORTED_MODULE_2__.NewUserPage,
                cssClass: 'mastersCreateUser1'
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
    select(user) {
        this.usersdata.map((e) => {
            console.log(e.UserId, user.UserId);
            if (e.UserId == user.UserId) {
                console.log(e);
                if (e.selected == true) {
                    e.selected = false;
                    this.selecteduser = "";
                }
                else {
                    e.selected = true;
                    this.selecteduser = e;
                }
            }
            else {
                e.selected = false;
            }
        });
    }
    btnEdit() {
        return (0,tslib__WEBPACK_IMPORTED_MODULE_5__.__awaiter)(this, void 0, void 0, function* () {
            console.log(this.selecteduser);
            if (this.selecteduser == undefined) {
                alert("please select user.");
            }
            else {
                console.log(this.selecteduser);
                console.log(JSON.stringify(this.selecteduser));
                const modal = yield this.Modal.create({
                    component: _edituser_edituser_page__WEBPACK_IMPORTED_MODULE_4__.EdituserPage,
                    cssClass: 'mastersCreateUser',
                    componentProps: { value: JSON.stringify(this.selecteduser) },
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
    btnAccess() {
    }
    btnExit() {
        this.router.navigate(['/dashboard']);
    }
};
UsersPage.ctorParameters = () => [
    { type: _angular_router__WEBPACK_IMPORTED_MODULE_6__.Router },
    { type: _ionic_angular__WEBPACK_IMPORTED_MODULE_7__.ModalController },
    { type: _ionic_angular__WEBPACK_IMPORTED_MODULE_7__.ModalController },
    { type: _services_sql_service__WEBPACK_IMPORTED_MODULE_3__.SqlService }
];
UsersPage = (0,tslib__WEBPACK_IMPORTED_MODULE_5__.__decorate)([
    (0,_angular_core__WEBPACK_IMPORTED_MODULE_8__.Component)({
        selector: 'app-users',
        template: _raw_loader_users_page_html__WEBPACK_IMPORTED_MODULE_0__.default,
        styles: [_users_page_scss__WEBPACK_IMPORTED_MODULE_1__.default]
    })
], UsersPage);



/***/ }),

/***/ 90474:
/*!***********************************************!*\
  !*** ./src/app/masters/users/users.page.scss ***!
  \***********************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (__WEBPACK_DEFAULT_EXPORT__)
/* harmony export */ });
/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = (".userTitle {\n  text-align: center;\n  background: cornflowerblue;\n  margin: 0px;\n  font-weight: bold;\n}\n\n.table-container {\n  overflow-x: auto;\n  min-height: 100%;\n  border: solid 1px;\n}\n\ntable {\n  width: 100%;\n}\n\n.tableheading {\n  background: blue;\n}\n\n.th {\n  text-align: left;\n  color: white;\n  padding: 9px;\n  border: solid 1px black;\n}\n\n.td {\n  padding: 5px;\n  border: solid 1px;\n}\n/*# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbInVzZXJzLnBhZ2Uuc2NzcyJdLCJuYW1lcyI6W10sIm1hcHBpbmdzIjoiQUFBQTtFQUNJLGtCQUFBO0VBQ0EsMEJBQUE7RUFDQSxXQUFBO0VBQ0EsaUJBQUE7QUFDSjs7QUFDQTtFQUNJLGdCQUFBO0VBQ0EsZ0JBQUE7RUFDQSxpQkFBQTtBQUVKOztBQUFBO0VBQ0EsV0FBQTtBQUdBOztBQURBO0VBQ0ksZ0JBQUE7QUFJSjs7QUFGQTtFQUNJLGdCQUFBO0VBQ0EsWUFBQTtFQUNBLFlBQUE7RUFDQSx1QkFBQTtBQUtKOztBQUhBO0VBQ0ksWUFBQTtFQUNBLGlCQUFBO0FBTUoiLCJmaWxlIjoidXNlcnMucGFnZS5zY3NzIiwic291cmNlc0NvbnRlbnQiOlsiLnVzZXJUaXRsZXtcbiAgICB0ZXh0LWFsaWduOiBjZW50ZXI7XG4gICAgYmFja2dyb3VuZDogY29ybmZsb3dlcmJsdWU7XG4gICAgbWFyZ2luOiAwcHg7XG4gICAgZm9udC13ZWlnaHQ6IGJvbGQ7XG59XG4udGFibGUtY29udGFpbmVyIHtcbiAgICBvdmVyZmxvdy14OiBhdXRvO1xuICAgIG1pbi1oZWlnaHQ6IDEwMCU7XG4gICAgYm9yZGVyOiBzb2xpZCAxcHg7XG59XG50YWJsZSB7XG53aWR0aDogMTAwJTtcbn1cbi50YWJsZWhlYWRpbmd7XG4gICAgYmFja2dyb3VuZDogYmx1ZTtcbn1cbi50aHtcbiAgICB0ZXh0LWFsaWduOiBsZWZ0O1xuICAgIGNvbG9yOiB3aGl0ZTtcbiAgICBwYWRkaW5nOiA5cHg7XG4gICAgYm9yZGVyOiBzb2xpZCAxcHggYmxhY2s7XG59XG4udGR7XG4gICAgcGFkZGluZzogNXB4O1xuICAgIGJvcmRlcjogc29saWQgMXB4IDtcbn1cbiAiXX0= */");

/***/ }),

/***/ 44978:
/*!*************************************************************************************!*\
  !*** ./node_modules/raw-loader/dist/cjs.js!./src/app/masters/users/users.page.html ***!
  \*************************************************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (__WEBPACK_DEFAULT_EXPORT__)
/* harmony export */ });
/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = ("<ion-header>\n  <ion-toolbar class=\"toolbarbg\">\n    <ion-title>Users</ion-title>\n  </ion-toolbar>\n  </ion-header>\n<ion-content>\n \n<div class=\"table-container\">\n  <table>\n    <tr class=\"tableheading\">\n      <th class=\"th\">\n        User Name\n      </th>\n      <th class=\"th\">User Type</th> \n    </tr>\n    <tr *ngFor=\"let user of this.usersdata\"  (click)=\"select(user)\"  [ngStyle]=\"user.selected==true && {'background': '#ff7563'}\">\n      <td class=\"td\">{{user.UserName}}</td>\n      <td class=\"td\">{{user.UserType}}</td>\n    </tr>\n    \n  </table>\n</div>\n\n\n</ion-content>\n<ion-footer>\n \n  \n  <ion-row>\n    <p>Total Users: {{this.count}} </p>\n  </ion-row>\n  <div class=\"btn-group\" style=\"float: left;\">\n    <ion-button (click)=\"btnNew()\"  class=\"fontsizebtn\"> \n      <ion-icon name=\"pencil-outline\"></ion-icon>\n    </ion-button>\n    <ion-button (click)=\"btnEdit()\" class=\"ionbtn1 iongreenbutton\">\n      <ion-icon name=\"create-outline\"></ion-icon>\n    </ion-button>\n    <!-- <ion-button (click)=\"btnAccess()\" class=\"ionbtn1\">Access</ion-button> -->\n  </div>\n  <div class=\"btn-group\" style=\"float: right;\">\n    <ion-button class=\"ionredbutton\" (click)=\"btnExit()\">\n      <ion-icon name=\"close-outline\"></ion-icon>\n    </ion-button>\n  </div>\n</ion-footer>\n");

/***/ })

}]);
//# sourceMappingURL=src_app_masters_users_users_module_ts.js.map