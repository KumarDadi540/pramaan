(self["webpackChunkhht"] = self["webpackChunkhht"] || []).push([["default-src_app_services_hht-database_service_ts"],{

/***/ 40205:
/*!**********************************************************************!*\
  !*** ./node_modules/rxjs/_esm2015/internal/observable/throwError.js ***!
  \**********************************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "throwError": () => (/* binding */ throwError)
/* harmony export */ });
/* harmony import */ var _Observable__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ../Observable */ 69165);

function throwError(error, scheduler) {
    if (!scheduler) {
        return new _Observable__WEBPACK_IMPORTED_MODULE_0__.Observable(subscriber => subscriber.error(error));
    }
    else {
        return new _Observable__WEBPACK_IMPORTED_MODULE_0__.Observable(subscriber => scheduler.schedule(dispatch, 0, { error, subscriber }));
    }
}
function dispatch({ error, subscriber }) {
    subscriber.error(error);
}
//# sourceMappingURL=throwError.js.map

/***/ }),

/***/ 95601:
/*!**************************************************!*\
  !*** ./src/app/services/hht-database.service.ts ***!
  \**************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "HhtDatabaseService": () => (/* binding */ HhtDatabaseService)
/* harmony export */ });
/* harmony import */ var tslib__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! tslib */ 64762);
/* harmony import */ var _angular_common_http__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @angular/common/http */ 91841);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! @angular/core */ 37716);
/* harmony import */ var rxjs__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! rxjs */ 40205);
/* harmony import */ var rxjs_operators__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! rxjs/operators */ 88002);
/* harmony import */ var rxjs_operators__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! rxjs/operators */ 5304);
/* harmony import */ var _sql_service__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./sql.service */ 24210);






let HhtDatabaseService = class HhtDatabaseService {
    constructor(http, sqlservice) {
        this.http = http;
        this.sqlservice = sqlservice;
        // Live
        // API_HOST: string="https://pramaan.kmbs.co.in/hht/api";
        // Testing
        this.API_HOST = 'https://pramaan.kmbs.co.in/api';
        // development database
        // this.API_HOST= "http://3.108.227.168/hht/api";
        //production datatbase
        //this.API_HOST= "http://45.114.246.101/hht/api";
        // this.API_HOST= "http://45.114.246.101/hht/api";
    }
    // getproducts
    getProducts() {
        const reqHeader = new _angular_common_http__WEBPACK_IMPORTED_MODULE_1__.HttpHeaders();
        reqHeader.append('Content-Type', 'application/json');
        return this.http.get(`${this.API_HOST}/products/`).pipe((0,rxjs_operators__WEBPACK_IMPORTED_MODULE_2__.map)((res) => res), (0,rxjs_operators__WEBPACK_IMPORTED_MODULE_3__.catchError)(this.errorHandler));
    }
    getProductsbyname() {
        const reqHeader = new _angular_common_http__WEBPACK_IMPORTED_MODULE_1__.HttpHeaders();
        reqHeader.append('Content-Type', 'application/json');
        return this.http.get(`${this.API_HOST}/products/getName/`).pipe((0,rxjs_operators__WEBPACK_IMPORTED_MODULE_2__.map)((res) => res), (0,rxjs_operators__WEBPACK_IMPORTED_MODULE_3__.catchError)(this.errorHandler));
    }
    // checking innerid available in inbounddetails(inner id validations);
    checkinnerid(formdata) {
        const reqHeader = new _angular_common_http__WEBPACK_IMPORTED_MODULE_1__.HttpHeaders();
        reqHeader.append('Content-Type', 'application/json');
        return this.http.post(`${this.API_HOST}/inbounddetail/`, formdata).pipe((0,rxjs_operators__WEBPACK_IMPORTED_MODULE_2__.map)((res) => res), (0,rxjs_operators__WEBPACK_IMPORTED_MODULE_3__.catchError)(this.errorHandler));
    }
    // save process inboundmain and inboundetail api
    checkinboundmain(formdata) {
        const reqHeader = new _angular_common_http__WEBPACK_IMPORTED_MODULE_1__.HttpHeaders();
        reqHeader.append('Content-Type', 'application/json');
        return this.http.post(`${this.API_HOST}/inboundmain/`, formdata, { headers: reqHeader }).pipe((0,rxjs_operators__WEBPACK_IMPORTED_MODULE_2__.map)((res) => res), (0,rxjs_operators__WEBPACK_IMPORTED_MODULE_3__.catchError)(this.errorHandler));
    }
    //check outerinboundmain and pallet validation api
    checkouteridvalidationforinbound(formdata) {
        const reqHeader = new _angular_common_http__WEBPACK_IMPORTED_MODULE_1__.HttpHeaders();
        reqHeader.append('Content-Type', 'application/json');
        return this.http
            .post(`${this.API_HOST}/inboundmain/checkoi/`, formdata)
            .pipe((0,rxjs_operators__WEBPACK_IMPORTED_MODULE_2__.map)((res) => res), (0,rxjs_operators__WEBPACK_IMPORTED_MODULE_3__.catchError)(this.errorHandler));
    }
    //wharehouse code checking
    checkwharehosue(formdata) {
        const reqHeader = new _angular_common_http__WEBPACK_IMPORTED_MODULE_1__.HttpHeaders();
        reqHeader.append('Content-Type', 'application/json');
        return this.http.post(`${this.API_HOST}/checkwh/`, formdata).pipe((0,rxjs_operators__WEBPACK_IMPORTED_MODULE_2__.map)((res) => res), (0,rxjs_operators__WEBPACK_IMPORTED_MODULE_3__.catchError)(this.errorHandler));
    }
    // save process palletmain and palletdetails api
    saveprocesspalletmain(formdata) {
        const reqHeader = new _angular_common_http__WEBPACK_IMPORTED_MODULE_1__.HttpHeaders();
        reqHeader.append('Content-Type', 'application/json');
        return this.http.post(`${this.API_HOST}/pallet/update/`, formdata).pipe((0,rxjs_operators__WEBPACK_IMPORTED_MODULE_2__.map)((res) => res), (0,rxjs_operators__WEBPACK_IMPORTED_MODULE_3__.catchError)(this.errorHandler));
    }
    // checking palletid lost or damage in server
    checkpalletiddamage(formdata) {
        const reqHeader = new _angular_common_http__WEBPACK_IMPORTED_MODULE_1__.HttpHeaders();
        reqHeader.append('Content-Type', 'application/json');
        return this.http.post(`${this.API_HOST}/pallet/checkibm/`, formdata).pipe((0,rxjs_operators__WEBPACK_IMPORTED_MODULE_2__.map)((res) => res), (0,rxjs_operators__WEBPACK_IMPORTED_MODULE_3__.catchError)(this.errorHandler));
    }
    // checking palletid exist on inboundmain
    checkpalletidinboundmain(formdata) {
        const reqHeader = new _angular_common_http__WEBPACK_IMPORTED_MODULE_1__.HttpHeaders();
        reqHeader.append('Content-Type', 'application/json');
        return this.http
            .post(`${this.API_HOST}/pallet/checkouterid/`, formdata)
            .pipe((0,rxjs_operators__WEBPACK_IMPORTED_MODULE_2__.map)((res) => res), (0,rxjs_operators__WEBPACK_IMPORTED_MODULE_3__.catchError)(this.errorHandler));
    }
    // checking palletid in tblPalletDetails
    checkpalletidinpalletdetails(formdata) {
        const reqHeader = new _angular_common_http__WEBPACK_IMPORTED_MODULE_1__.HttpHeaders();
        reqHeader.append('Content-Type', 'application/json');
        return this.http
            .post(`${this.API_HOST}/pallet/checkscannedid/`, formdata)
            .pipe((0,rxjs_operators__WEBPACK_IMPORTED_MODULE_2__.map)((res) => res), (0,rxjs_operators__WEBPACK_IMPORTED_MODULE_3__.catchError)(this.errorHandler));
    }
    //checking pallet id not oresent in the outbounddetails table
    checkpalletidinoutbound(formdata) {
        const reqHeader = new _angular_common_http__WEBPACK_IMPORTED_MODULE_1__.HttpHeaders();
        reqHeader.append('Content-Type', 'application/json');
        return this.http
            .post(`${this.API_HOST}/pallet/checkidinobd/`, formdata)
            .pipe((0,rxjs_operators__WEBPACK_IMPORTED_MODULE_2__.map)((res) => res), (0,rxjs_operators__WEBPACK_IMPORTED_MODULE_3__.catchError)(this.errorHandler));
    }
    //checking palletid is available in tblpalletmain
    checkpalletidpalletmain(formdata) {
        const reqHeader = new _angular_common_http__WEBPACK_IMPORTED_MODULE_1__.HttpHeaders();
        reqHeader.append('Content-Type', 'application/json');
        return this.http
            .post(`${this.API_HOST}/pallet/checkouteridpallet/`, formdata)
            .pipe((0,rxjs_operators__WEBPACK_IMPORTED_MODULE_2__.map)((res) => res), (0,rxjs_operators__WEBPACK_IMPORTED_MODULE_3__.catchError)(this.errorHandler));
    }
    // outbound related api's
    // checking sapid
    sapid(formdata) {
        const reqHeader = new _angular_common_http__WEBPACK_IMPORTED_MODULE_1__.HttpHeaders();
        reqHeader.append('Content-Type', 'application/json');
        return this.http.post(`${this.API_HOST}/outbound/fetchsap/`, formdata).pipe((0,rxjs_operators__WEBPACK_IMPORTED_MODULE_2__.map)((res) => res), (0,rxjs_operators__WEBPACK_IMPORTED_MODULE_3__.catchError)(this.errorHandler));
    }
    // outbound3 checking pallet breakage in pallet
    checkbreakagepalletinOutbound(formdata) {
        const reqHeader = new _angular_common_http__WEBPACK_IMPORTED_MODULE_1__.HttpHeaders();
        reqHeader.append('Content-Type', 'application/json');
        return this.http
            .post(`${this.API_HOST}/outbound/checksidbp/`, formdata)
            .pipe((0,rxjs_operators__WEBPACK_IMPORTED_MODULE_2__.map)((res) => res), (0,rxjs_operators__WEBPACK_IMPORTED_MODULE_3__.catchError)(this.errorHandler));
    }
    //outbound4 checking breakage inbound
    checkbreakageinboundinOutbound(formdata) {
        const reqHeader = new _angular_common_http__WEBPACK_IMPORTED_MODULE_1__.HttpHeaders();
        reqHeader.append('Content-Type', 'application/json');
        return this.http
            .post(`${this.API_HOST}/outbound/checksidob/`, formdata)
            .pipe((0,rxjs_operators__WEBPACK_IMPORTED_MODULE_2__.map)((res) => res), (0,rxjs_operators__WEBPACK_IMPORTED_MODULE_3__.catchError)(this.errorHandler));
    }
    //outbound6 pallet break
    checkpalletbreakchildinOutbound(formdata) {
        const reqHeader = new _angular_common_http__WEBPACK_IMPORTED_MODULE_1__.HttpHeaders();
        reqHeader.append('Content-Type', 'application/json');
        return this.http
            .post(`${this.API_HOST}/outbound/checksidob/`, formdata)
            .pipe((0,rxjs_operators__WEBPACK_IMPORTED_MODULE_2__.map)((res) => res), (0,rxjs_operators__WEBPACK_IMPORTED_MODULE_3__.catchError)(this.errorHandler));
    }
    //outbound 7 checkexcess/
    checkexcess(formdata) {
        const reqHeader = new _angular_common_http__WEBPACK_IMPORTED_MODULE_1__.HttpHeaders();
        reqHeader.append('Content-Type', 'application/json');
        return this.http
            .post(`${this.API_HOST}/outbound/checkexcess/`, formdata)
            .pipe((0,rxjs_operators__WEBPACK_IMPORTED_MODULE_2__.map)((res) => res), (0,rxjs_operators__WEBPACK_IMPORTED_MODULE_3__.catchError)(this.errorHandler));
    }
    //Checkdatainpallet
    palletdatacheckingonoutbound(formdata) {
        const reqHeader = new _angular_common_http__WEBPACK_IMPORTED_MODULE_1__.HttpHeaders();
        reqHeader.append('Content-Type', 'application/json');
        return this.http
            .post(`${this.API_HOST}/outbound/OuterIdcheckinginpallet/`, formdata)
            .pipe((0,rxjs_operators__WEBPACK_IMPORTED_MODULE_2__.map)((res) => res), (0,rxjs_operators__WEBPACK_IMPORTED_MODULE_3__.catchError)(this.errorHandler));
    }
    //Checkdatainbound
    inbounddatacheckingonoutbound(formdata) {
        const reqHeader = new _angular_common_http__WEBPACK_IMPORTED_MODULE_1__.HttpHeaders();
        reqHeader.append('Content-Type', 'application/json');
        return this.http
            .post(`${this.API_HOST}/outbound/inboundchecking/`, formdata)
            .pipe((0,rxjs_operators__WEBPACK_IMPORTED_MODULE_2__.map)((res) => res), (0,rxjs_operators__WEBPACK_IMPORTED_MODULE_3__.catchError)(this.errorHandler));
    }
    //checking outbound/outeridbreak/
    OuterIdBreak(formdata) {
        const reqHeader = new _angular_common_http__WEBPACK_IMPORTED_MODULE_1__.HttpHeaders();
        reqHeader.append('Content-Type', 'application/json');
        return this.http
            .post(`${this.API_HOST}/outbound/outeridbreak/`, formdata)
            .pipe((0,rxjs_operators__WEBPACK_IMPORTED_MODULE_2__.map)((res) => res), (0,rxjs_operators__WEBPACK_IMPORTED_MODULE_3__.catchError)(this.errorHandler));
    }
    // Check product compatibility with SAPID
    checkPwithsapid(formdata) {
        const reqHeader = new _angular_common_http__WEBPACK_IMPORTED_MODULE_1__.HttpHeaders();
        reqHeader.append('Content-Type', 'application/json');
        return this.http
            .post(`${this.API_HOST}/outbound/checkcompactible/`, formdata)
            .pipe((0,rxjs_operators__WEBPACK_IMPORTED_MODULE_2__.map)((res) => res), (0,rxjs_operators__WEBPACK_IMPORTED_MODULE_3__.catchError)(this.errorHandler));
    }
    // Check for already outbound items
    //7th point
    checkoutbound(formdata) {
        const reqHeader = new _angular_common_http__WEBPACK_IMPORTED_MODULE_1__.HttpHeaders();
        reqHeader.append('Content-Type', 'application/json');
        return this.http
            .post(`${this.API_HOST}/outbound/checkitem/`, formdata)
            .pipe((0,rxjs_operators__WEBPACK_IMPORTED_MODULE_2__.map)((res) => res), (0,rxjs_operators__WEBPACK_IMPORTED_MODULE_3__.catchError)(this.errorHandler));
    }
    // new outbound api's
    newapiforoutbound(formdata) {
        const reqHeader = new _angular_common_http__WEBPACK_IMPORTED_MODULE_1__.HttpHeaders();
        reqHeader.append('Content-Type', 'application/json');
        return this.http
            .post(`${this.API_HOST}/outbound/checkouterid/`, formdata)
            .pipe((0,rxjs_operators__WEBPACK_IMPORTED_MODULE_2__.map)((res) => res), (0,rxjs_operators__WEBPACK_IMPORTED_MODULE_3__.catchError)(this.errorHandler));
    }
    deletepalletreleateddata(formdata) {
        const reqHeader = new _angular_common_http__WEBPACK_IMPORTED_MODULE_1__.HttpHeaders();
        reqHeader.append('Content-Type', 'application/json');
        return this.http
            .post(`${this.API_HOST}/outbound/deletepallet/`, formdata)
            .pipe((0,rxjs_operators__WEBPACK_IMPORTED_MODULE_2__.map)((res) => res), (0,rxjs_operators__WEBPACK_IMPORTED_MODULE_3__.catchError)(this.errorHandler));
    }
    // for checking data already exists in outboundmain based on
    getdetailsforoutbound(formdata) {
        const reqHeader = new _angular_common_http__WEBPACK_IMPORTED_MODULE_1__.HttpHeaders();
        reqHeader.append('Content-Type', 'application/json');
        return this.http
            .post(`${this.API_HOST}/outbound/getrecordsbyid/`, formdata)
            .pipe((0,rxjs_operators__WEBPACK_IMPORTED_MODULE_2__.map)((res) => res), (0,rxjs_operators__WEBPACK_IMPORTED_MODULE_3__.catchError)(this.errorHandler));
    }
    getlocalstoragedata(formdata) {
        const reqHeader = new _angular_common_http__WEBPACK_IMPORTED_MODULE_1__.HttpHeaders();
        reqHeader.append('Content-Type', 'application/json');
        return this.http
            // .post(`${this.API_HOST}/getlocalstoredata/`, formdata)
            .post(`${this.API_HOST}/getlocalstoragedata/`, formdata)
            .pipe((0,rxjs_operators__WEBPACK_IMPORTED_MODULE_2__.map)((res) => res), (0,rxjs_operators__WEBPACK_IMPORTED_MODULE_3__.catchError)(this.errorHandler));
    }
    deletelocalstoragedata(formdata) {
        const reqHeader = new _angular_common_http__WEBPACK_IMPORTED_MODULE_1__.HttpHeaders();
        reqHeader.append('Content-Type', 'application/json');
        return this.http
            // .post(`${this.API_HOST}/getlocalstoredata/`, formdata)
            .post(`${this.API_HOST}/inboundmain/deleteinbound/`, formdata)
            .pipe((0,rxjs_operators__WEBPACK_IMPORTED_MODULE_2__.map)((res) => res), (0,rxjs_operators__WEBPACK_IMPORTED_MODULE_3__.catchError)(this.errorHandler));
    }
    saveoutbound(formdata) {
        const reqHeader = new _angular_common_http__WEBPACK_IMPORTED_MODULE_1__.HttpHeaders();
        reqHeader.append('Content-Type', 'application/json');
        return this.http.post(`${this.API_HOST}/outbound/save/`, formdata).pipe((0,rxjs_operators__WEBPACK_IMPORTED_MODULE_2__.map)((res) => res), (0,rxjs_operators__WEBPACK_IMPORTED_MODULE_3__.catchError)(this.errorHandler));
    }
    saveoutbound1(formdata) {
        const reqHeader = new _angular_common_http__WEBPACK_IMPORTED_MODULE_1__.HttpHeaders();
        reqHeader.append('Content-Type', 'application/json');
        return this.http
            .post(`${this.API_HOST}/autoaccept/autoacceptsave/`, formdata)
            .pipe((0,rxjs_operators__WEBPACK_IMPORTED_MODULE_2__.map)((res) => res), (0,rxjs_operators__WEBPACK_IMPORTED_MODULE_3__.catchError)(this.errorHandler));
    }
    checkingouteridinpallet(formdata) {
        const reqHeader = new _angular_common_http__WEBPACK_IMPORTED_MODULE_1__.HttpHeaders();
        reqHeader.append('Content-Type', 'application/json');
        return this.http
            .post(`${this.API_HOST}/pallet/checkingouteridininbound/`, formdata)
            .pipe((0,rxjs_operators__WEBPACK_IMPORTED_MODULE_2__.map)((res) => res), (0,rxjs_operators__WEBPACK_IMPORTED_MODULE_3__.catchError)(this.errorHandler));
    }
    sapidchecking(formdata) {
        const reqHeader = new _angular_common_http__WEBPACK_IMPORTED_MODULE_1__.HttpHeaders();
        reqHeader.append('Content-Type', 'application/json');
        return this.http.post(`${this.API_HOST}/outbound/sapid/`, formdata).pipe((0,rxjs_operators__WEBPACK_IMPORTED_MODULE_2__.map)((res) => res), (0,rxjs_operators__WEBPACK_IMPORTED_MODULE_3__.catchError)(this.errorHandler));
    }
    sapidchecking1(formdata) {
        const reqHeader = new _angular_common_http__WEBPACK_IMPORTED_MODULE_1__.HttpHeaders();
        reqHeader.append('Content-Type', 'application/json');
        return this.http
            .post(`${this.API_HOST}/outbound/sapidcheckone/`, formdata)
            .pipe((0,rxjs_operators__WEBPACK_IMPORTED_MODULE_2__.map)((res) => res), (0,rxjs_operators__WEBPACK_IMPORTED_MODULE_3__.catchError)(this.errorHandler));
    }
    sapidcheckinginalltables(formdata) {
        const reqHeader = new _angular_common_http__WEBPACK_IMPORTED_MODULE_1__.HttpHeaders();
        reqHeader.append('Content-Type', 'application/json');
        return this.http
            .post(`${this.API_HOST}/outbound/checkrecord/`, formdata)
            .pipe((0,rxjs_operators__WEBPACK_IMPORTED_MODULE_2__.map)((res) => res), (0,rxjs_operators__WEBPACK_IMPORTED_MODULE_3__.catchError)(this.errorHandler));
    }
    insertingpartnerInboundData(formdata) {
        const reqHeader = new _angular_common_http__WEBPACK_IMPORTED_MODULE_1__.HttpHeaders();
        reqHeader.append('Content-Type', 'application/json');
        return this.http
            .post(`${this.API_HOST}/partner/PartnerInboundMain/`, formdata)
            .pipe((0,rxjs_operators__WEBPACK_IMPORTED_MODULE_2__.map)((res) => res), (0,rxjs_operators__WEBPACK_IMPORTED_MODULE_3__.catchError)(this.errorHandler));
    }
    destinationuser(formdata) {
        const reqHeader = new _angular_common_http__WEBPACK_IMPORTED_MODULE_1__.HttpHeaders();
        reqHeader.append('Content-Type', 'application/json');
        return this.http
            .post(`${this.API_HOST}/partner/destinationuser/`, formdata)
            .pipe((0,rxjs_operators__WEBPACK_IMPORTED_MODULE_2__.map)((res) => res), (0,rxjs_operators__WEBPACK_IMPORTED_MODULE_3__.catchError)(this.errorHandler));
    }
    stockacceptance(formdata) {
        const reqHeader = new _angular_common_http__WEBPACK_IMPORTED_MODULE_1__.HttpHeaders();
        reqHeader.append('Content-Type', 'application/json');
        return this.http
            .post(`${this.API_HOST}/stockacceptance/checksapid/`, formdata)
            .pipe((0,rxjs_operators__WEBPACK_IMPORTED_MODULE_2__.map)((res) => res), (0,rxjs_operators__WEBPACK_IMPORTED_MODULE_3__.catchError)(this.errorHandler));
    }
    updateDestinationWHID(formdata) {
        const reqHeader = new _angular_common_http__WEBPACK_IMPORTED_MODULE_1__.HttpHeaders();
        reqHeader.append('Content-Type', 'application/json');
        return this.http
            .post(`${this.API_HOST}/stockacceptance/updateDestinationWHID/`, formdata)
            .pipe((0,rxjs_operators__WEBPACK_IMPORTED_MODULE_2__.map)((res) => res), (0,rxjs_operators__WEBPACK_IMPORTED_MODULE_3__.catchError)(this.errorHandler));
    }
    inboundmainregister(formdata) {
        const reqHeader = new _angular_common_http__WEBPACK_IMPORTED_MODULE_1__.HttpHeaders();
        reqHeader.append('Content-Type', 'application/json');
        return this.http
            .post(`${this.API_HOST}/reports/getrecordsbydate/`, formdata)
            .pipe((0,rxjs_operators__WEBPACK_IMPORTED_MODULE_2__.map)((res) => res), (0,rxjs_operators__WEBPACK_IMPORTED_MODULE_3__.catchError)(this.errorHandler));
    }
    OutBoundmainregister(formdata) {
        const reqHeader = new _angular_common_http__WEBPACK_IMPORTED_MODULE_1__.HttpHeaders();
        reqHeader.append('Content-Type', 'application/json');
        return this.http
            .post(`${this.API_HOST}/reports/OutboundMainregister/`, formdata)
            .pipe((0,rxjs_operators__WEBPACK_IMPORTED_MODULE_2__.map)((res) => res), (0,rxjs_operators__WEBPACK_IMPORTED_MODULE_3__.catchError)(this.errorHandler));
    }
    Palletmainregister(formdata) {
        const reqHeader = new _angular_common_http__WEBPACK_IMPORTED_MODULE_1__.HttpHeaders();
        reqHeader.append('Content-Type', 'application/json');
        return this.http
            .post(`${this.API_HOST}/reports/palletMainregister/`, formdata)
            .pipe((0,rxjs_operators__WEBPACK_IMPORTED_MODULE_2__.map)((res) => res), (0,rxjs_operators__WEBPACK_IMPORTED_MODULE_3__.catchError)(this.errorHandler));
    }
    UpdateIsaccepted(formdata) {
        const reqHeader = new _angular_common_http__WEBPACK_IMPORTED_MODULE_1__.HttpHeaders();
        reqHeader.append('Content-Type', 'application/json');
        return this.http
            .post(`${this.API_HOST}/stockacceptance/updateOutBoundisone/`, formdata)
            .pipe((0,rxjs_operators__WEBPACK_IMPORTED_MODULE_2__.map)((res) => res), (0,rxjs_operators__WEBPACK_IMPORTED_MODULE_3__.catchError)(this.errorHandler));
    }
    uploadpallet(formdata) {
        const reqHeader = new _angular_common_http__WEBPACK_IMPORTED_MODULE_1__.HttpHeaders();
        reqHeader.append('Content-Type', 'application/json');
        // return this.http.post(`${this.API_HOST}/stockacceptance/uploadpallet/`,formdata)
        return this.http.post(`${this.API_HOST}/stockacceptance/uploadpalletdata/`, formdata)
            .pipe((0,rxjs_operators__WEBPACK_IMPORTED_MODULE_2__.map)((res) => res), (0,rxjs_operators__WEBPACK_IMPORTED_MODULE_3__.catchError)(this.errorHandler));
    }
    uploadinboundmain(formdata) {
        const reqHeader = new _angular_common_http__WEBPACK_IMPORTED_MODULE_1__.HttpHeaders();
        reqHeader.append('Content-Type', 'application/json');
        // return this.http.post(`${this.API_HOST}/stockacceptance/uploadinboundmain/`,formdata)
        return this.http.post(`${this.API_HOST}/stockacceptance/uploadinboundmain/`, formdata)
            .pipe((0,rxjs_operators__WEBPACK_IMPORTED_MODULE_2__.map)((res) => res), (0,rxjs_operators__WEBPACK_IMPORTED_MODULE_3__.catchError)(this.errorHandler));
    }
    outboundcancelationdata(formdata) {
        const reqHeader = new _angular_common_http__WEBPACK_IMPORTED_MODULE_1__.HttpHeaders();
        reqHeader.append('Content-Type', 'application/json');
        return this.http
            .post(`${this.API_HOST}/reports/getoutboundmainbywhid/`, formdata)
            .pipe((0,rxjs_operators__WEBPACK_IMPORTED_MODULE_2__.map)((res) => res), (0,rxjs_operators__WEBPACK_IMPORTED_MODULE_3__.catchError)(this.errorHandler));
    }
    deleteoutbound(formdata) {
        const reqHeader = new _angular_common_http__WEBPACK_IMPORTED_MODULE_1__.HttpHeaders();
        reqHeader.append('Content-Type', 'application/json');
        return this.http
            .post(`${this.API_HOST}/reports/deleteoutbound/`, formdata)
            .pipe((0,rxjs_operators__WEBPACK_IMPORTED_MODULE_2__.map)((res) => res), (0,rxjs_operators__WEBPACK_IMPORTED_MODULE_3__.catchError)(this.errorHandler));
    }
    // excess set-off
    getexcesssetoff(formdata) {
        const reqHeader = new _angular_common_http__WEBPACK_IMPORTED_MODULE_1__.HttpHeaders();
        reqHeader.append('Content-Type', 'application/json');
        return this.http
            .post(`${this.API_HOST}/excessetoff/getrecordbysapid/`, formdata)
            .pipe((0,rxjs_operators__WEBPACK_IMPORTED_MODULE_2__.map)((res) => res), (0,rxjs_operators__WEBPACK_IMPORTED_MODULE_3__.catchError)(this.errorHandler));
    }
    updatepalletstnnumber(formdata) {
        const reqHeader = new _angular_common_http__WEBPACK_IMPORTED_MODULE_1__.HttpHeaders();
        reqHeader.append('Content-Type', 'application/json');
        return this.http
            .post(`${this.API_HOST}/excessetoff/updatepalletstn/`, formdata)
            .pipe((0,rxjs_operators__WEBPACK_IMPORTED_MODULE_2__.map)((res) => res), (0,rxjs_operators__WEBPACK_IMPORTED_MODULE_3__.catchError)(this.errorHandler));
    }
    updateinboundstnnumber(formdata) {
        const reqHeader = new _angular_common_http__WEBPACK_IMPORTED_MODULE_1__.HttpHeaders();
        reqHeader.append('Content-Type', 'application/json');
        return this.http
            .post(`${this.API_HOST}/excessetoff/updateinboundstn/`, formdata)
            .pipe((0,rxjs_operators__WEBPACK_IMPORTED_MODULE_2__.map)((res) => res), (0,rxjs_operators__WEBPACK_IMPORTED_MODULE_3__.catchError)(this.errorHandler));
    }
    excessshort(formdata) {
        const reqHeader = new _angular_common_http__WEBPACK_IMPORTED_MODULE_1__.HttpHeaders();
        reqHeader.append('Content-Type', 'application/json');
        return this.http
            .post(`${this.API_HOST}/excessshort/checkrtype/`, formdata)
            .pipe((0,rxjs_operators__WEBPACK_IMPORTED_MODULE_2__.map)((res) => res), (0,rxjs_operators__WEBPACK_IMPORTED_MODULE_3__.catchError)(this.errorHandler));
    }
    excessshortupdateinbound(formdata) {
        const reqHeader = new _angular_common_http__WEBPACK_IMPORTED_MODULE_1__.HttpHeaders();
        reqHeader.append('Content-Type', 'application/json');
        return this.http
            .post(`${this.API_HOST}/excessshort/updateinboundrtype/`, formdata)
            .pipe((0,rxjs_operators__WEBPACK_IMPORTED_MODULE_2__.map)((res) => res), (0,rxjs_operators__WEBPACK_IMPORTED_MODULE_3__.catchError)(this.errorHandler));
    }
    excessshortupdatepallet(formdata) {
        const reqHeader = new _angular_common_http__WEBPACK_IMPORTED_MODULE_1__.HttpHeaders();
        reqHeader.append('Content-Type', 'application/json');
        return this.http
            .post(`${this.API_HOST}/excessshort/updatepalletrtype/`, formdata)
            .pipe((0,rxjs_operators__WEBPACK_IMPORTED_MODULE_2__.map)((res) => res), (0,rxjs_operators__WEBPACK_IMPORTED_MODULE_3__.catchError)(this.errorHandler));
    }
    // pallet breakage
    getpalletbreakagedata(formdata) {
        const reqHeader = new _angular_common_http__WEBPACK_IMPORTED_MODULE_1__.HttpHeaders();
        reqHeader.append('Content-Type', 'application/json');
        return this.http
            .post(`${this.API_HOST}/palletbreakage/getpalletsbypalletid/`, formdata)
            .pipe((0,rxjs_operators__WEBPACK_IMPORTED_MODULE_2__.map)((res) => res), (0,rxjs_operators__WEBPACK_IMPORTED_MODULE_3__.catchError)(this.errorHandler));
    }
    deletepalletbreakagedata(formdata) {
        const reqHeader = new _angular_common_http__WEBPACK_IMPORTED_MODULE_1__.HttpHeaders();
        reqHeader.append('Content-Type', 'application/json');
        return this.http
            .post(`${this.API_HOST}/palletbreakage/deletepallet/`, formdata)
            .pipe((0,rxjs_operators__WEBPACK_IMPORTED_MODULE_2__.map)((res) => res), (0,rxjs_operators__WEBPACK_IMPORTED_MODULE_3__.catchError)(this.errorHandler));
    }
    //end pallet breakage
    outboundresgetdetails(formdata) {
        const reqHeader = new _angular_common_http__WEBPACK_IMPORTED_MODULE_1__.HttpHeaders();
        reqHeader.append('Content-Type', 'application/json');
        return this.http
            .post(`${this.API_HOST}/outbound/getrecordsbyid/`, formdata)
            .pipe((0,rxjs_operators__WEBPACK_IMPORTED_MODULE_2__.map)((res) => res), (0,rxjs_operators__WEBPACK_IMPORTED_MODULE_3__.catchError)(this.errorHandler));
    }
    //auto accept
    autoaccept(formdata) {
        const reqHeader = new _angular_common_http__WEBPACK_IMPORTED_MODULE_1__.HttpHeaders();
        reqHeader.append('Content-Type', 'application/json');
        return this.http.post(`${this.API_HOST}/autoaccept/`, formdata).pipe((0,rxjs_operators__WEBPACK_IMPORTED_MODULE_2__.map)((res) => res), (0,rxjs_operators__WEBPACK_IMPORTED_MODULE_3__.catchError)(this.errorHandler));
    }
    // get data of DtoMain
    GetDtoMain(formdata) {
        const reqHeader = new _angular_common_http__WEBPACK_IMPORTED_MODULE_1__.HttpHeaders();
        reqHeader.append('Content-Type', 'application/json');
        return this.http
            .post(`${this.API_HOST}/changertypeintools/DtoMain/`, formdata)
            .pipe((0,rxjs_operators__WEBPACK_IMPORTED_MODULE_2__.map)((res) => res), (0,rxjs_operators__WEBPACK_IMPORTED_MODULE_3__.catchError)(this.errorHandler));
    }
    //get data of MaintoD
    GetMaintoD(formdata) {
        const reqHeader = new _angular_common_http__WEBPACK_IMPORTED_MODULE_1__.HttpHeaders();
        reqHeader.append('Content-Type', 'application/json');
        return this.http
            .post(`${this.API_HOST}/changertypeintools/MaintoD/`, formdata)
            .pipe((0,rxjs_operators__WEBPACK_IMPORTED_MODULE_2__.map)((res) => res), (0,rxjs_operators__WEBPACK_IMPORTED_MODULE_3__.catchError)(this.errorHandler));
    }
    //update data DtoMain Inbound
    updateDtoMainInbound(formdata) {
        const reqHeader = new _angular_common_http__WEBPACK_IMPORTED_MODULE_1__.HttpHeaders();
        reqHeader.append('Content-Type', 'application/json');
        return this.http
            .post(`${this.API_HOST}/changertypeintools/updateDtoMainInbound/`, formdata)
            .pipe((0,rxjs_operators__WEBPACK_IMPORTED_MODULE_2__.map)((res) => res), (0,rxjs_operators__WEBPACK_IMPORTED_MODULE_3__.catchError)(this.errorHandler));
    }
    //update data DtoMain Pallet
    updateDtoMainPallet(formdata) {
        const reqHeader = new _angular_common_http__WEBPACK_IMPORTED_MODULE_1__.HttpHeaders();
        reqHeader.append('Content-Type', 'application/json');
        return this.http
            .post(`${this.API_HOST}/changertypeintools/updateDtoMainPallet/`, formdata)
            .pipe((0,rxjs_operators__WEBPACK_IMPORTED_MODULE_2__.map)((res) => res), (0,rxjs_operators__WEBPACK_IMPORTED_MODULE_3__.catchError)(this.errorHandler));
    }
    //update data MaintoD Inbound
    updateMaintoDinbound(formdata) {
        const reqHeader = new _angular_common_http__WEBPACK_IMPORTED_MODULE_1__.HttpHeaders();
        reqHeader.append('Content-Type', 'application/json');
        return this.http
            .post(`${this.API_HOST}/changertypeintools/updateMaintoDInbound/`, formdata)
            .pipe((0,rxjs_operators__WEBPACK_IMPORTED_MODULE_2__.map)((res) => res), (0,rxjs_operators__WEBPACK_IMPORTED_MODULE_3__.catchError)(this.errorHandler));
    }
    //update data MaintoD Pallet
    updateMaintoDpallet(formdata) {
        const reqHeader = new _angular_common_http__WEBPACK_IMPORTED_MODULE_1__.HttpHeaders();
        reqHeader.append('Content-Type', 'application/json');
        return this.http
            .post(`${this.API_HOST}/changertypeintools/updateMaintoDPallet/`, formdata)
            .pipe((0,rxjs_operators__WEBPACK_IMPORTED_MODULE_2__.map)((res) => res), (0,rxjs_operators__WEBPACK_IMPORTED_MODULE_3__.catchError)(this.errorHandler));
    }
    //flush stock
    flushstockstep1(formdata) {
        const reqHeader = new _angular_common_http__WEBPACK_IMPORTED_MODULE_1__.HttpHeaders();
        reqHeader.append('Content-Type', 'application/json');
        return this.http
            .post(`${this.API_HOST}/changertypeintools/flushstock/checkflushstock/`, formdata)
            .pipe((0,rxjs_operators__WEBPACK_IMPORTED_MODULE_2__.map)((res) => res), (0,rxjs_operators__WEBPACK_IMPORTED_MODULE_3__.catchError)(this.errorHandler));
    }
    flushstockstep2(formdata) {
        const reqHeader = new _angular_common_http__WEBPACK_IMPORTED_MODULE_1__.HttpHeaders();
        reqHeader.append('Content-Type', 'application/json');
        return this.http
            .post(`${this.API_HOST}/changertypeintools/flushstock/getflushdata/`, formdata)
            .pipe((0,rxjs_operators__WEBPACK_IMPORTED_MODULE_2__.map)((res) => res), (0,rxjs_operators__WEBPACK_IMPORTED_MODULE_3__.catchError)(this.errorHandler));
    }
    updateinboundflush(formdata) {
        const reqHeader = new _angular_common_http__WEBPACK_IMPORTED_MODULE_1__.HttpHeaders();
        reqHeader.append('Content-Type', 'application/json');
        return this.http
            .post(`${this.API_HOST}/changertypeintools/flushstock/updateinbound/`, formdata)
            .pipe((0,rxjs_operators__WEBPACK_IMPORTED_MODULE_2__.map)((res) => res), (0,rxjs_operators__WEBPACK_IMPORTED_MODULE_3__.catchError)(this.errorHandler));
    }
    updatepalletflush(formdata) {
        const reqHeader = new _angular_common_http__WEBPACK_IMPORTED_MODULE_1__.HttpHeaders();
        reqHeader.append('Content-Type', 'application/json');
        return this.http
            .post(`${this.API_HOST}/changertypeintools/flushstock/updatepallet/`, formdata)
            .pipe((0,rxjs_operators__WEBPACK_IMPORTED_MODULE_2__.map)((res) => res), (0,rxjs_operators__WEBPACK_IMPORTED_MODULE_3__.catchError)(this.errorHandler));
    }
    autoacceptouteridchecking(formdata) {
        const reqHeader = new _angular_common_http__WEBPACK_IMPORTED_MODULE_1__.HttpHeaders();
        reqHeader.append('Content-Type', 'application/json');
        return this.http
            .post(`${this.API_HOST}/autoaccept/checkouterid/`, formdata)
            .pipe((0,rxjs_operators__WEBPACK_IMPORTED_MODULE_2__.map)((res) => res), (0,rxjs_operators__WEBPACK_IMPORTED_MODULE_3__.catchError)(this.errorHandler));
    }
    daystasticks(formdata) {
        const reqHeader = new _angular_common_http__WEBPACK_IMPORTED_MODULE_1__.HttpHeaders();
        reqHeader.append('Content-Type', 'application/json');
        return this.http.post(`${this.API_HOST}/daystatistics/`, formdata).pipe((0,rxjs_operators__WEBPACK_IMPORTED_MODULE_2__.map)((res) => res), (0,rxjs_operators__WEBPACK_IMPORTED_MODULE_3__.catchError)(this.errorHandler));
    }
    //whreturns apis
    WHreturns(formdata) {
        const reqHeader = new _angular_common_http__WEBPACK_IMPORTED_MODULE_1__.HttpHeaders();
        reqHeader.append('Content-Type', 'application/json');
        return this.http.post(`${this.API_HOST}/whreturns/`, formdata).pipe((0,rxjs_operators__WEBPACK_IMPORTED_MODULE_2__.map)((res) => res), (0,rxjs_operators__WEBPACK_IMPORTED_MODULE_3__.catchError)(this.errorHandler));
    }
    WHreturnsSave(formdata) {
        const reqHeader = new _angular_common_http__WEBPACK_IMPORTED_MODULE_1__.HttpHeaders();
        reqHeader.append('Content-Type', 'application/json');
        return this.http
            .post(`${this.API_HOST}/whreturns/Returnssave/`, formdata)
            .pipe((0,rxjs_operators__WEBPACK_IMPORTED_MODULE_2__.map)((res) => res), (0,rxjs_operators__WEBPACK_IMPORTED_MODULE_3__.catchError)(this.errorHandler));
    }
    updatestnininbound(formdata) {
        const reqHeader = new _angular_common_http__WEBPACK_IMPORTED_MODULE_1__.HttpHeaders();
        reqHeader.append('Content-Type', 'application/json');
        return this.http
            .post(`${this.API_HOST}/whreturns/updateinbstn/`, formdata)
            .pipe((0,rxjs_operators__WEBPACK_IMPORTED_MODULE_2__.map)((res) => res), (0,rxjs_operators__WEBPACK_IMPORTED_MODULE_3__.catchError)(this.errorHandler));
    }
    updatestnnumberinpallet(formdata) {
        const reqHeader = new _angular_common_http__WEBPACK_IMPORTED_MODULE_1__.HttpHeaders();
        reqHeader.append('Content-Type', 'application/json');
        return this.http
            .post(`${this.API_HOST}/whreturns/updatepalletstn/`, formdata)
            .pipe((0,rxjs_operators__WEBPACK_IMPORTED_MODULE_2__.map)((res) => res), (0,rxjs_operators__WEBPACK_IMPORTED_MODULE_3__.catchError)(this.errorHandler));
    }
    checksapinreturns(formdata) {
        const reqHeader = new _angular_common_http__WEBPACK_IMPORTED_MODULE_1__.HttpHeaders();
        reqHeader.append('Content-Type', 'application/json');
        return this.http
            .post(`${this.API_HOST}/whreturns/checksapidintblreturnsmain/`, formdata)
            .pipe((0,rxjs_operators__WEBPACK_IMPORTED_MODULE_2__.map)((res) => res), (0,rxjs_operators__WEBPACK_IMPORTED_MODULE_3__.catchError)(this.errorHandler));
    }
    stockledger(formdata) {
        const reqHeader = new _angular_common_http__WEBPACK_IMPORTED_MODULE_1__.HttpHeaders();
        reqHeader.append('Content-Type', 'application/json');
        return this.http.post(`${this.API_HOST}/storedprocedure/`, formdata).pipe((0,rxjs_operators__WEBPACK_IMPORTED_MODULE_2__.map)((res) => res), (0,rxjs_operators__WEBPACK_IMPORTED_MODULE_3__.catchError)(this.errorHandler));
    }
    stockOpening(formdata) {
        const reqHeader = new _angular_common_http__WEBPACK_IMPORTED_MODULE_1__.HttpHeaders();
        reqHeader.append('Content-Type', 'application/json');
        return this.http
            .post(`${this.API_HOST}/storedprocedure/stockopening/`, formdata)
            .pipe((0,rxjs_operators__WEBPACK_IMPORTED_MODULE_2__.map)((res) => res), (0,rxjs_operators__WEBPACK_IMPORTED_MODULE_3__.catchError)(this.errorHandler));
    }
    // search data
    searchdata(formdata) {
        const reqHeader = new _angular_common_http__WEBPACK_IMPORTED_MODULE_1__.HttpHeaders();
        reqHeader.append('Content-Type', 'application/json');
        return this.http.post(`${this.API_HOST}/search/searchdata/`, formdata).pipe((0,rxjs_operators__WEBPACK_IMPORTED_MODULE_2__.map)((res) => res), (0,rxjs_operators__WEBPACK_IMPORTED_MODULE_3__.catchError)(this.errorHandler));
    }
    // etod
    getPalletetod(formdata) {
        const reqHeader = new _angular_common_http__WEBPACK_IMPORTED_MODULE_1__.HttpHeaders();
        reqHeader.append('Content-Type', 'application/json');
        return this.http
            .post(`${this.API_HOST}/changertypeintools/EtoD/`, formdata)
            .pipe((0,rxjs_operators__WEBPACK_IMPORTED_MODULE_2__.map)((res) => res), (0,rxjs_operators__WEBPACK_IMPORTED_MODULE_3__.catchError)(this.errorHandler));
    }
    getinboundetod(formdata) {
        const reqHeader = new _angular_common_http__WEBPACK_IMPORTED_MODULE_1__.HttpHeaders();
        reqHeader.append('Content-Type', 'application/json');
        return this.http
            .post(`${this.API_HOST}/changertypeintools/EtoD/inbounddata/`, formdata)
            .pipe((0,rxjs_operators__WEBPACK_IMPORTED_MODULE_2__.map)((res) => res), (0,rxjs_operators__WEBPACK_IMPORTED_MODULE_3__.catchError)(this.errorHandler));
    }
    checkoutboundetod(formdata) {
        const reqHeader = new _angular_common_http__WEBPACK_IMPORTED_MODULE_1__.HttpHeaders();
        reqHeader.append('Content-Type', 'application/json');
        return this.http
            .post(`${this.API_HOST}/changertypeintools/EtoD/outboundchecking/`, formdata)
            .pipe((0,rxjs_operators__WEBPACK_IMPORTED_MODULE_2__.map)((res) => res), (0,rxjs_operators__WEBPACK_IMPORTED_MODULE_3__.catchError)(this.errorHandler));
    }
    updatepalletetod(formdata) {
        const reqHeader = new _angular_common_http__WEBPACK_IMPORTED_MODULE_1__.HttpHeaders();
        reqHeader.append('Content-Type', 'application/json');
        return this.http
            .post(`${this.API_HOST}/changertypeintools/EtoD/updatepallet/`, formdata)
            .pipe((0,rxjs_operators__WEBPACK_IMPORTED_MODULE_2__.map)((res) => res), (0,rxjs_operators__WEBPACK_IMPORTED_MODULE_3__.catchError)(this.errorHandler));
    }
    updateinboundetod(formdata) {
        const reqHeader = new _angular_common_http__WEBPACK_IMPORTED_MODULE_1__.HttpHeaders();
        reqHeader.append('Content-Type', 'application/json');
        return this.http
            .post(`${this.API_HOST}/changertypeintools/EtoD/updateinbound/`, formdata)
            .pipe((0,rxjs_operators__WEBPACK_IMPORTED_MODULE_2__.map)((res) => res), (0,rxjs_operators__WEBPACK_IMPORTED_MODULE_3__.catchError)(this.errorHandler));
    }
    dcidc(formdata) {
        const reqHeader = new _angular_common_http__WEBPACK_IMPORTED_MODULE_1__.HttpHeaders();
        reqHeader.append('Content-Type', 'application/json');
        return this.http.post(`${this.API_HOST}/DCIDC/`, formdata).pipe((0,rxjs_operators__WEBPACK_IMPORTED_MODULE_2__.map)((res) => res), (0,rxjs_operators__WEBPACK_IMPORTED_MODULE_3__.catchError)(this.errorHandler));
    }
    dcidcchecksapinreturns(formdata) {
        const reqHeader = new _angular_common_http__WEBPACK_IMPORTED_MODULE_1__.HttpHeaders();
        reqHeader.append('Content-Type', 'application/json');
        return this.http
            .post(`${this.API_HOST}/DCIDC/checksapidintblreturnsmain/`, formdata)
            .pipe((0,rxjs_operators__WEBPACK_IMPORTED_MODULE_2__.map)((res) => res), (0,rxjs_operators__WEBPACK_IMPORTED_MODULE_3__.catchError)(this.errorHandler));
    }
    dcidcWHreturnsSave(formdata) {
        const reqHeader = new _angular_common_http__WEBPACK_IMPORTED_MODULE_1__.HttpHeaders();
        reqHeader.append('Content-Type', 'application/json');
        return this.http.post(`${this.API_HOST}/DCIDC/Returnssave/`, formdata).pipe((0,rxjs_operators__WEBPACK_IMPORTED_MODULE_2__.map)((res) => res), (0,rxjs_operators__WEBPACK_IMPORTED_MODULE_3__.catchError)(this.errorHandler));
    }
    deidcupdatestnnumberinpallet(formdata) {
        const reqHeader = new _angular_common_http__WEBPACK_IMPORTED_MODULE_1__.HttpHeaders();
        reqHeader.append('Content-Type', 'application/json');
        return this.http
            .post(`${this.API_HOST}/DCIDC/updatepalletstn/`, formdata)
            .pipe((0,rxjs_operators__WEBPACK_IMPORTED_MODULE_2__.map)((res) => res), (0,rxjs_operators__WEBPACK_IMPORTED_MODULE_3__.catchError)(this.errorHandler));
    }
    dcidcupdatestnininbound(formdata) {
        const reqHeader = new _angular_common_http__WEBPACK_IMPORTED_MODULE_1__.HttpHeaders();
        reqHeader.append('Content-Type', 'application/json');
        return this.http
            .post(`${this.API_HOST}/DCIDC/updateinbstn/`, formdata)
            .pipe((0,rxjs_operators__WEBPACK_IMPORTED_MODULE_2__.map)((res) => res), (0,rxjs_operators__WEBPACK_IMPORTED_MODULE_3__.catchError)(this.errorHandler));
    }
    dcidc1updatestnininbound(formdata) {
        const reqHeader = new _angular_common_http__WEBPACK_IMPORTED_MODULE_1__.HttpHeaders();
        reqHeader.append('Content-Type', 'application/json');
        return this.http
            .post(`${this.API_HOST}/DCIDC/updateinbstndirect/`, formdata)
            .pipe((0,rxjs_operators__WEBPACK_IMPORTED_MODULE_2__.map)((res) => res), (0,rxjs_operators__WEBPACK_IMPORTED_MODULE_3__.catchError)(this.errorHandler));
    }
    deidc1updatestnnumberinpallet(formdata) {
        const reqHeader = new _angular_common_http__WEBPACK_IMPORTED_MODULE_1__.HttpHeaders();
        reqHeader.append('Content-Type', 'application/json');
        return this.http
            .post(`${this.API_HOST}/DCIDC/updatepalletstndirect/`, formdata)
            .pipe((0,rxjs_operators__WEBPACK_IMPORTED_MODULE_2__.map)((res) => res), (0,rxjs_operators__WEBPACK_IMPORTED_MODULE_3__.catchError)(this.errorHandler));
    }
    // replacements
    replacementschecksapid(formdata) {
        const reqHeader = new _angular_common_http__WEBPACK_IMPORTED_MODULE_1__.HttpHeaders();
        reqHeader.append('Content-Type', 'application/json');
        return this.http
            .post(`${this.API_HOST}/replacements/checksapid/`, formdata)
            .pipe((0,rxjs_operators__WEBPACK_IMPORTED_MODULE_2__.map)((res) => res), (0,rxjs_operators__WEBPACK_IMPORTED_MODULE_3__.catchError)(this.errorHandler));
    }
    replacementsOutBoundDetails(formdata) {
        const reqHeader = new _angular_common_http__WEBPACK_IMPORTED_MODULE_1__.HttpHeaders();
        reqHeader.append('Content-Type', 'application/json');
        return this.http
            .post(`${this.API_HOST}/replacements/OutBoundDetails/`, formdata)
            .pipe((0,rxjs_operators__WEBPACK_IMPORTED_MODULE_2__.map)((res) => res), (0,rxjs_operators__WEBPACK_IMPORTED_MODULE_3__.catchError)(this.errorHandler));
    }
    replacementsouterid(formdata) {
        const reqHeader = new _angular_common_http__WEBPACK_IMPORTED_MODULE_1__.HttpHeaders();
        reqHeader.append('Content-Type', 'application/json');
        return this.http
            .post(`${this.API_HOST}/replacements/OuterIdValidation/`, formdata)
            .pipe((0,rxjs_operators__WEBPACK_IMPORTED_MODULE_2__.map)((res) => res), (0,rxjs_operators__WEBPACK_IMPORTED_MODULE_3__.catchError)(this.errorHandler));
    }
    replacementsreplacements(formdata) {
        const reqHeader = new _angular_common_http__WEBPACK_IMPORTED_MODULE_1__.HttpHeaders();
        reqHeader.append('Content-Type', 'application/json');
        return this.http
            .post(`${this.API_HOST}/replacements/Replacements/`, formdata)
            .pipe((0,rxjs_operators__WEBPACK_IMPORTED_MODULE_2__.map)((res) => res), (0,rxjs_operators__WEBPACK_IMPORTED_MODULE_3__.catchError)(this.errorHandler));
    }
    replacementsinbound(formdata) {
        const reqHeader = new _angular_common_http__WEBPACK_IMPORTED_MODULE_1__.HttpHeaders();
        reqHeader.append('Content-Type', 'application/json');
        return this.http
            .post(`${this.API_HOST}/replacements/InBound/`, formdata)
            .pipe((0,rxjs_operators__WEBPACK_IMPORTED_MODULE_2__.map)((res) => res), (0,rxjs_operators__WEBPACK_IMPORTED_MODULE_3__.catchError)(this.errorHandler));
    }
    replacementsfinditemid(formdata) {
        const reqHeader = new _angular_common_http__WEBPACK_IMPORTED_MODULE_1__.HttpHeaders();
        reqHeader.append('Content-Type', 'application/json');
        return this.http
            .post(`${this.API_HOST}/replacements/inbounddetailsfecth/`, formdata)
            .pipe((0,rxjs_operators__WEBPACK_IMPORTED_MODULE_2__.map)((res) => res), (0,rxjs_operators__WEBPACK_IMPORTED_MODULE_3__.catchError)(this.errorHandler));
    }
    errorHandler(error) {
        console.log('RESULT:::', error);
        return (0,rxjs__WEBPACK_IMPORTED_MODULE_4__.throwError)(error);
    }
};
HhtDatabaseService.ctorParameters = () => [
    { type: _angular_common_http__WEBPACK_IMPORTED_MODULE_1__.HttpClient },
    { type: _sql_service__WEBPACK_IMPORTED_MODULE_0__.SqlService }
];
HhtDatabaseService = (0,tslib__WEBPACK_IMPORTED_MODULE_5__.__decorate)([
    (0,_angular_core__WEBPACK_IMPORTED_MODULE_6__.Injectable)({
        providedIn: 'root',
    })
], HhtDatabaseService);



/***/ })

}]);
//# sourceMappingURL=default-src_app_services_hht-database_service_ts.js.map