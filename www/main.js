(self["webpackChunkhht"] = self["webpackChunkhht"] || []).push([["main"],{

/***/ 98255:
/*!*******************************************************!*\
  !*** ./$_lazy_route_resources/ lazy namespace object ***!
  \*******************************************************/
/***/ ((module) => {

function webpackEmptyAsyncContext(req) {
	// Here Promise.resolve().then() is used instead of new Promise() to prevent
	// uncaught exception popping up in devtools
	return Promise.resolve().then(() => {
		var e = new Error("Cannot find module '" + req + "'");
		e.code = 'MODULE_NOT_FOUND';
		throw e;
	});
}
webpackEmptyAsyncContext.keys = () => ([]);
webpackEmptyAsyncContext.resolve = webpackEmptyAsyncContext;
webpackEmptyAsyncContext.id = 98255;
module.exports = webpackEmptyAsyncContext;

/***/ }),

/***/ 90158:
/*!***************************************!*\
  !*** ./src/app/app-routing.module.ts ***!
  \***************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "AppRoutingModule": () => (/* binding */ AppRoutingModule)
/* harmony export */ });
/* harmony import */ var tslib__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! tslib */ 64762);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @angular/core */ 37716);
/* harmony import */ var _angular_router__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @angular/router */ 39895);



const routes = [
    {
        path: '',
        redirectTo: 'warehouse-selection',
        pathMatch: 'full'
    },
    // {
    //   path: '',
    //   redirectTo: 'tabs',
    //   pathMatch: 'full'
    // },
    // {
    //   path:'tabs',
    //   component: TabscomponentComponent
    // },
    {
        path: 'warehouse-selection',
        loadChildren: () => Promise.all(/*! import() */[__webpack_require__.e("common"), __webpack_require__.e("src_app_warehouses_warehouse-selection_warehouse-selection_module_ts")]).then(__webpack_require__.bind(__webpack_require__, /*! ./warehouses/warehouse-selection/warehouse-selection.module */ 53441)).then(m => m.WarehouseSelectionPageModule)
    },
    {
        path: 'create-warehouse',
        loadChildren: () => Promise.all(/*! import() */[__webpack_require__.e("default-src_app_services_hht-database_service_ts"), __webpack_require__.e("src_app_warehouses_create-warehouse_create-warehouse_module_ts")]).then(__webpack_require__.bind(__webpack_require__, /*! ./warehouses/create-warehouse/create-warehouse.module */ 21700)).then(m => m.CreateWarehousePageModule)
    },
    {
        path: 'create-warehouse-alert',
        loadChildren: () => Promise.all(/*! import() */[__webpack_require__.e("common"), __webpack_require__.e("src_app_warehouses_alerts_create-warehouse-alert_create-warehouse-alert_module_ts")]).then(__webpack_require__.bind(__webpack_require__, /*! ./warehouses/alerts/create-warehouse-alert/create-warehouse-alert.module */ 96666)).then(m => m.CreateWarehouseAlertPageModule)
    },
    {
        path: 'login-warehouse',
        loadChildren: () => __webpack_require__.e(/*! import() */ "src_app_warehouses_login-warehouse_login-warehouse_module_ts").then(__webpack_require__.bind(__webpack_require__, /*! ./warehouses/login-warehouse/login-warehouse.module */ 10051)).then(m => m.LoginWarehousePageModule)
    },
    {
        path: 'dashboard',
        loadChildren: () => __webpack_require__.e(/*! import() */ "src_app_dashboard_dashboard_module_ts").then(__webpack_require__.bind(__webpack_require__, /*! ./dashboard/dashboard.module */ 34814)).then(m => m.DashboardPageModule)
    },
    {
        path: 'users',
        loadChildren: () => Promise.all(/*! import() */[__webpack_require__.e("common"), __webpack_require__.e("src_app_masters_users_users_module_ts")]).then(__webpack_require__.bind(__webpack_require__, /*! ./masters/users/users.module */ 86535)).then(m => m.UsersPageModule)
    },
    {
        path: 'new-user',
        loadChildren: () => Promise.all(/*! import() */[__webpack_require__.e("common"), __webpack_require__.e("src_app_masters_new-user_new-user_module_ts")]).then(__webpack_require__.bind(__webpack_require__, /*! ./masters/new-user/new-user.module */ 4634)).then(m => m.NewUserPageModule)
    },
    {
        path: 'products',
        loadChildren: () => Promise.all(/*! import() */[__webpack_require__.e("default-src_app_services_hht-database_service_ts"), __webpack_require__.e("common"), __webpack_require__.e("src_app_masters_products_products_module_ts")]).then(__webpack_require__.bind(__webpack_require__, /*! ./masters/products/products.module */ 8820)).then(m => m.ProductsPageModule)
    },
    {
        path: 'storelocations',
        loadChildren: () => Promise.all(/*! import() */[__webpack_require__.e("common"), __webpack_require__.e("src_app_masters_storelocations_storelocations_module_ts")]).then(__webpack_require__.bind(__webpack_require__, /*! ./masters/storelocations/storelocations.module */ 49263)).then(m => m.StorelocationsPageModule)
    },
    {
        path: 'permissions',
        loadChildren: () => __webpack_require__.e(/*! import() */ "src_app_permissions_permissions_module_ts").then(__webpack_require__.bind(__webpack_require__, /*! ./permissions/permissions.module */ 31969)).then(m => m.PermissionsPageModule)
    },
    {
        path: 'setup',
        loadChildren: () => __webpack_require__.e(/*! import() */ "src_app_masters_setup_setup_module_ts").then(__webpack_require__.bind(__webpack_require__, /*! ./masters/setup/setup.module */ 85625)).then(m => m.SetupPageModule)
    },
    {
        path: 'new-storelocation',
        loadChildren: () => Promise.all(/*! import() */[__webpack_require__.e("common"), __webpack_require__.e("src_app_masters_new-storelocation_new-storelocation_module_ts")]).then(__webpack_require__.bind(__webpack_require__, /*! ./masters/new-storelocation/new-storelocation.module */ 96746)).then(m => m.NewStorelocationPageModule)
    },
    {
        path: 'alert-new-storelocation',
        loadChildren: () => Promise.all(/*! import() */[__webpack_require__.e("common"), __webpack_require__.e("src_app_masters_alert-new-storelocation_alert-new-storelocation_module_ts")]).then(__webpack_require__.bind(__webpack_require__, /*! ./masters/alert-new-storelocation/alert-new-storelocation.module */ 6052)).then(m => m.AlertNewStorelocationPageModule)
    },
    {
        path: 'alert-new-storelocation',
        loadChildren: () => Promise.all(/*! import() */[__webpack_require__.e("common"), __webpack_require__.e("src_app_masters_alert-new-storelocation_alert-new-storelocation_module_ts")]).then(__webpack_require__.bind(__webpack_require__, /*! ./masters/alert-new-storelocation/alert-new-storelocation.module */ 6052)).then(m => m.AlertNewStorelocationPageModule)
    },
    {
        path: 'inbound',
        loadChildren: () => Promise.all(/*! import() */[__webpack_require__.e("default-src_app_services_hht-database_service_ts"), __webpack_require__.e("default-src_app_transactions_alertinbounddetails_alertinbounddetails_page_ts"), __webpack_require__.e("src_app_transactions_inbound_inbound_module_ts")]).then(__webpack_require__.bind(__webpack_require__, /*! ./transactions/inbound/inbound.module */ 25524)).then(m => m.InboundPageModule)
    },
    {
        path: 'alertinbounddetails',
        loadChildren: () => Promise.all(/*! import() */[__webpack_require__.e("default-src_app_services_hht-database_service_ts"), __webpack_require__.e("default-src_app_transactions_alertinbounddetails_alertinbounddetails_page_ts"), __webpack_require__.e("src_app_transactions_alertinbounddetails_alertinbounddetails_module_ts")]).then(__webpack_require__.bind(__webpack_require__, /*! ./transactions/alertinbounddetails/alertinbounddetails.module */ 77560)).then(m => m.AlertinbounddetailsPageModule)
    },
    {
        path: 'stockledger',
        loadChildren: () => Promise.all(/*! import() */[__webpack_require__.e("default-src_app_services_hht-database_service_ts"), __webpack_require__.e("src_app_stockledger_stockledger_module_ts")]).then(__webpack_require__.bind(__webpack_require__, /*! ./stockledger/stockledger.module */ 49514)).then(m => m.StockledgerPageModule)
    },
    {
        path: 'stock-management',
        loadChildren: () => __webpack_require__.e(/*! import() */ "src_app_stock-management_stock-management_module_ts").then(__webpack_require__.bind(__webpack_require__, /*! ./stock-management/stock-management.module */ 20814)).then(m => m.StockManagementPageModule)
    },
    {
        path: 'day-statistics',
        loadChildren: () => Promise.all(/*! import() */[__webpack_require__.e("default-src_app_services_hht-database_service_ts"), __webpack_require__.e("src_app_day-statistics_day-statistics_module_ts")]).then(__webpack_require__.bind(__webpack_require__, /*! ./day-statistics/day-statistics.module */ 8019)).then(m => m.DayStatisticsPageModule)
    },
    {
        path: 'server-upload',
        loadChildren: () => Promise.all(/*! import() */[__webpack_require__.e("default-src_app_services_hht-database_service_ts"), __webpack_require__.e("src_app_server-upload_server-upload_module_ts")]).then(__webpack_require__.bind(__webpack_require__, /*! ./server-upload/server-upload.module */ 7663)).then(m => m.ServerUploadPageModule)
    },
    {
        path: 'backup',
        loadChildren: () => __webpack_require__.e(/*! import() */ "src_app_backup_backup_module_ts").then(__webpack_require__.bind(__webpack_require__, /*! ./backup/backup.module */ 86896)).then(m => m.BackupPageModule)
    },
    {
        path: 'pallet',
        loadChildren: () => Promise.all(/*! import() */[__webpack_require__.e("default-src_app_services_hht-database_service_ts"), __webpack_require__.e("default-src_app_pallet_addpalletdetails_addpalletdetails_page_ts"), __webpack_require__.e("default-src_app_pallet_savepalletdetails_savepalletdetails_page_ts"), __webpack_require__.e("src_app_pallet_pallet_pallet_module_ts")]).then(__webpack_require__.bind(__webpack_require__, /*! ./pallet/pallet/pallet.module */ 57222)).then(m => m.PalletPageModule)
    },
    {
        path: 'addpalletdetails',
        loadChildren: () => Promise.all(/*! import() */[__webpack_require__.e("default-src_app_services_hht-database_service_ts"), __webpack_require__.e("default-src_app_pallet_addpalletdetails_addpalletdetails_page_ts"), __webpack_require__.e("src_app_pallet_addpalletdetails_addpalletdetails_module_ts")]).then(__webpack_require__.bind(__webpack_require__, /*! ./pallet/addpalletdetails/addpalletdetails.module */ 80482)).then(m => m.AddpalletdetailsPageModule)
    },
    {
        path: 'savepalletdetails',
        loadChildren: () => Promise.all(/*! import() */[__webpack_require__.e("default-src_app_services_hht-database_service_ts"), __webpack_require__.e("default-src_app_pallet_savepalletdetails_savepalletdetails_page_ts"), __webpack_require__.e("src_app_pallet_savepalletdetails_savepalletdetails_module_ts")]).then(__webpack_require__.bind(__webpack_require__, /*! ./pallet/savepalletdetails/savepalletdetails.module */ 42687)).then(m => m.SavepalletdetailsPageModule)
    },
    {
        path: 'saveinbounddetails',
        loadChildren: () => Promise.all(/*! import() */[__webpack_require__.e("default-src_app_services_hht-database_service_ts"), __webpack_require__.e("src_app_transactions_saveinbounddetails_saveinbounddetails_module_ts")]).then(__webpack_require__.bind(__webpack_require__, /*! ./transactions/saveinbounddetails/saveinbounddetails.module */ 11195)).then(m => m.SaveinbounddetailsPageModule)
    },
    {
        path: 'search',
        loadChildren: () => Promise.all(/*! import() */[__webpack_require__.e("default-src_app_services_hht-database_service_ts"), __webpack_require__.e("src_app_search_search_module_ts")]).then(__webpack_require__.bind(__webpack_require__, /*! ./search/search.module */ 24682)).then(m => m.SearchPageModule)
    },
    {
        path: 'replacements',
        loadChildren: () => Promise.all(/*! import() */[__webpack_require__.e("default-src_app_services_hht-database_service_ts"), __webpack_require__.e("common"), __webpack_require__.e("src_app_stockMangementSubfolders_replacements_replacements_module_ts")]).then(__webpack_require__.bind(__webpack_require__, /*! ./stockMangementSubfolders/replacements/replacements.module */ 88016)).then(m => m.ReplacementsPageModule)
    },
    {
        path: 'stock-acceptance',
        loadChildren: () => Promise.all(/*! import() */[__webpack_require__.e("default-src_app_services_hht-database_service_ts"), __webpack_require__.e("src_app_masters_stock-acceptance_stock-acceptance_module_ts")]).then(__webpack_require__.bind(__webpack_require__, /*! ./masters/stock-acceptance/stock-acceptance.module */ 90730)).then(m => m.StockAcceptancePageModule)
    },
    {
        path: 'outbound',
        loadChildren: () => Promise.all(/*! import() */[__webpack_require__.e("default-src_app_services_hht-database_service_ts"), __webpack_require__.e("default-src_app_outbound_outbounddetails_outbounddetails_page_ts"), __webpack_require__.e("default-src_app_outbound_saveoutbound_saveoutbound_page_ts"), __webpack_require__.e("src_app_outbound_outbound_outbound_module_ts")]).then(__webpack_require__.bind(__webpack_require__, /*! ./outbound/outbound/outbound.module */ 96468)).then(m => m.OutboundPageModule)
    },
    {
        path: 'outbounddetails',
        loadChildren: () => Promise.all(/*! import() */[__webpack_require__.e("default-src_app_services_hht-database_service_ts"), __webpack_require__.e("default-src_app_outbound_outbounddetails_outbounddetails_page_ts"), __webpack_require__.e("src_app_outbound_outbounddetails_outbounddetails_module_ts")]).then(__webpack_require__.bind(__webpack_require__, /*! ./outbound/outbounddetails/outbounddetails.module */ 3336)).then(m => m.OutbounddetailsPageModule)
    },
    {
        path: 'saveoutbound',
        loadChildren: () => Promise.all(/*! import() */[__webpack_require__.e("default-src_app_services_hht-database_service_ts"), __webpack_require__.e("default-src_app_outbound_saveoutbound_saveoutbound_page_ts"), __webpack_require__.e("src_app_outbound_saveoutbound_saveoutbound_module_ts")]).then(__webpack_require__.bind(__webpack_require__, /*! ./outbound/saveoutbound/saveoutbound.module */ 79060)).then(m => m.SaveoutboundPageModule)
    },
    {
        path: 'excess-or-short',
        loadChildren: () => Promise.all(/*! import() */[__webpack_require__.e("default-src_app_services_hht-database_service_ts"), __webpack_require__.e("src_app_stockMangementSubfolders_excess-or-short_excess-or-short_module_ts")]).then(__webpack_require__.bind(__webpack_require__, /*! ./stockMangementSubfolders/excess-or-short/excess-or-short.module */ 72699)).then(m => m.ExcessOrShortPageModule)
    },
    {
        path: 'pallet-register',
        loadChildren: () => Promise.all(/*! import() */[__webpack_require__.e("default-src_app_services_hht-database_service_ts"), __webpack_require__.e("src_app_reports_pallet-register_pallet-register_module_ts")]).then(__webpack_require__.bind(__webpack_require__, /*! ./reports/pallet-register/pallet-register.module */ 7545)).then(m => m.PalletRegisterPageModule)
    },
    {
        path: 'excess-set-off',
        loadChildren: () => Promise.all(/*! import() */[__webpack_require__.e("default-src_app_services_hht-database_service_ts"), __webpack_require__.e("src_app_stockMangementSubfolders_excess-set-off_excess-set-off_module_ts")]).then(__webpack_require__.bind(__webpack_require__, /*! ./stockMangementSubfolders/excess-set-off/excess-set-off.module */ 62049)).then(m => m.ExcessSetOffPageModule)
    },
    {
        path: 'less-set-off',
        loadChildren: () => __webpack_require__.e(/*! import() */ "src_app_stockMangementSubfolders_less-set-off_less-set-off_module_ts").then(__webpack_require__.bind(__webpack_require__, /*! ./stockMangementSubfolders/less-set-off/less-set-off.module */ 38097)).then(m => m.LessSetOffPageModule)
    },
    {
        path: 'dc-or-idcreturns',
        loadChildren: () => Promise.all(/*! import() */[__webpack_require__.e("default-src_app_services_hht-database_service_ts"), __webpack_require__.e("src_app_stockMangementSubfolders_dc-or-idcreturns_dc-or-idcreturns_module_ts")]).then(__webpack_require__.bind(__webpack_require__, /*! ./stockMangementSubfolders/dc-or-idcreturns/dc-or-idcreturns.module */ 27941)).then(m => m.DcOrIdcreturnsPageModule)
    },
    {
        path: 'partner-dc-returns',
        loadChildren: () => __webpack_require__.e(/*! import() */ "src_app_stockMangementSubfolders_alerts_partner-dc-returns_partner-dc-returns_module_ts").then(__webpack_require__.bind(__webpack_require__, /*! ./stockMangementSubfolders/alerts/partner-dc-returns/partner-dc-returns.module */ 68143)).then(m => m.PartnerDcReturnsPageModule)
    },
    {
        path: 'editstorelocations',
        loadChildren: () => Promise.all(/*! import() */[__webpack_require__.e("common"), __webpack_require__.e("src_app_masters_editstorelocations_editstorelocations_module_ts")]).then(__webpack_require__.bind(__webpack_require__, /*! ./masters/editstorelocations/editstorelocations.module */ 62953)).then(m => m.EditstorelocationsPageModule)
    },
    {
        path: 'editproduct',
        loadChildren: () => Promise.all(/*! import() */[__webpack_require__.e("common"), __webpack_require__.e("src_app_masters_editproduct_editproduct_module_ts")]).then(__webpack_require__.bind(__webpack_require__, /*! ./masters/editproduct/editproduct.module */ 55534)).then(m => m.EditproductPageModule)
    },
    {
        path: 'edituser',
        loadChildren: () => Promise.all(/*! import() */[__webpack_require__.e("common"), __webpack_require__.e("src_app_masters_edituser_edituser_module_ts")]).then(__webpack_require__.bind(__webpack_require__, /*! ./masters/edituser/edituser.module */ 10088)).then(m => m.EdituserPageModule)
    },
    {
        path: 'palletbreakage',
        loadChildren: () => Promise.all(/*! import() */[__webpack_require__.e("default-src_app_services_hht-database_service_ts"), __webpack_require__.e("src_app_palletbreakage_palletbreakage_module_ts")]).then(__webpack_require__.bind(__webpack_require__, /*! ./palletbreakage/palletbreakage.module */ 4838)).then(m => m.PalletbreakagePageModule)
    },
    {
        path: 'inboundregister',
        loadChildren: () => Promise.all(/*! import() */[__webpack_require__.e("default-src_app_services_hht-database_service_ts"), __webpack_require__.e("src_app_reports_inboundregister_inboundregister_module_ts")]).then(__webpack_require__.bind(__webpack_require__, /*! ./reports/inboundregister/inboundregister.module */ 90357)).then(m => m.InboundregisterPageModule)
    },
    {
        path: 'outboundregister',
        loadChildren: () => Promise.all(/*! import() */[__webpack_require__.e("default-src_app_services_hht-database_service_ts"), __webpack_require__.e("src_app_reports_outboundregister_outboundregister_module_ts")]).then(__webpack_require__.bind(__webpack_require__, /*! ./reports/outboundregister/outboundregister.module */ 81050)).then(m => m.OutboundregisterPageModule)
    },
    {
        path: 'lostdamageregister',
        loadChildren: () => Promise.all(/*! import() */[__webpack_require__.e("default-src_app_services_hht-database_service_ts"), __webpack_require__.e("src_app_reports_lostdamageregister_lostdamageregister_module_ts")]).then(__webpack_require__.bind(__webpack_require__, /*! ./reports/lostdamageregister/lostdamageregister.module */ 61851)).then(m => m.LostdamageregisterPageModule)
    },
    {
        path: 'breakageregister',
        loadChildren: () => __webpack_require__.e(/*! import() */ "src_app_reports_breakageregister_breakageregister_module_ts").then(__webpack_require__.bind(__webpack_require__, /*! ./reports/breakageregister/breakageregister.module */ 23178)).then(m => m.BreakageregisterPageModule)
    },
    {
        path: 'outboundcancelation',
        loadChildren: () => Promise.all(/*! import() */[__webpack_require__.e("default-src_app_services_hht-database_service_ts"), __webpack_require__.e("src_app_reports_outboundcancelation_outboundcancelation_module_ts")]).then(__webpack_require__.bind(__webpack_require__, /*! ./reports/outboundcancelation/outboundcancelation.module */ 94563)).then(m => m.OutboundcancelationPageModule)
    },
    {
        path: 'autooutbound',
        loadChildren: () => Promise.all(/*! import() */[__webpack_require__.e("default-src_app_services_hht-database_service_ts"), __webpack_require__.e("src_app_autooutbound_autooutbound_module_ts")]).then(__webpack_require__.bind(__webpack_require__, /*! ./autooutbound/autooutbound.module */ 24684)).then(m => m.AutooutboundPageModule)
    },
    {
        path: 'movementfrom-mt-d',
        loadChildren: () => Promise.all(/*! import() */[__webpack_require__.e("default-src_app_services_hht-database_service_ts"), __webpack_require__.e("common"), __webpack_require__.e("src_app_stockMangementSubfolders_movementfrom-mt-d_movementfrom-mt-d_module_ts")]).then(__webpack_require__.bind(__webpack_require__, /*! ./stockMangementSubfolders/movementfrom-mt-d/movementfrom-mt-d.module */ 96633)).then(m => m.MovementfromMtDPageModule)
    },
    {
        path: 'movementfrom-dt-m',
        loadChildren: () => Promise.all(/*! import() */[__webpack_require__.e("default-src_app_services_hht-database_service_ts"), __webpack_require__.e("common"), __webpack_require__.e("src_app_stockMangementSubfolders_movementfrom-dt-m_movementfrom-dt-m_module_ts")]).then(__webpack_require__.bind(__webpack_require__, /*! ./stockMangementSubfolders/movementfrom-dt-m/movementfrom-dt-m.module */ 69161)).then(m => m.MovementfromDtMPageModule)
    },
    {
        path: 'alert-dto-main',
        loadChildren: () => Promise.all(/*! import() */[__webpack_require__.e("default-src_app_services_hht-database_service_ts"), __webpack_require__.e("common"), __webpack_require__.e("src_app_stockMangementSubfolders_alert-dto-main_alert-dto-main_module_ts")]).then(__webpack_require__.bind(__webpack_require__, /*! ./stockMangementSubfolders/alert-dto-main/alert-dto-main.module */ 50610)).then(m => m.AlertDtoMainPageModule)
    },
    {
        path: 'alert-mainto-d',
        loadChildren: () => Promise.all(/*! import() */[__webpack_require__.e("default-src_app_services_hht-database_service_ts"), __webpack_require__.e("common"), __webpack_require__.e("src_app_stockMangementSubfolders_alert-mainto-d_alert-mainto-d_module_ts")]).then(__webpack_require__.bind(__webpack_require__, /*! ./stockMangementSubfolders/alert-mainto-d/alert-mainto-d.module */ 82821)).then(m => m.AlertMaintoDPageModule)
    },
    {
        path: 'flushstock',
        loadChildren: () => Promise.all(/*! import() */[__webpack_require__.e("default-src_app_services_hht-database_service_ts"), __webpack_require__.e("common"), __webpack_require__.e("src_app_stockMangementSubfolders_flushstock_flushstock_module_ts")]).then(__webpack_require__.bind(__webpack_require__, /*! ./stockMangementSubfolders/flushstock/flushstock.module */ 18182)).then(m => m.FlushstockPageModule)
    },
    {
        path: 'flushdetails',
        loadChildren: () => Promise.all(/*! import() */[__webpack_require__.e("default-src_app_services_hht-database_service_ts"), __webpack_require__.e("common"), __webpack_require__.e("src_app_stockMangementSubfolders_flushdetails_flushdetails_module_ts")]).then(__webpack_require__.bind(__webpack_require__, /*! ./stockMangementSubfolders/flushdetails/flushdetails.module */ 45183)).then(m => m.FlushdetailsPageModule)
    },
    {
        path: 'whreturns',
        loadChildren: () => Promise.all(/*! import() */[__webpack_require__.e("default-src_app_services_hht-database_service_ts"), __webpack_require__.e("src_app_stockMangementSubfolders_whreturns_whreturns_module_ts")]).then(__webpack_require__.bind(__webpack_require__, /*! ./stockMangementSubfolders/whreturns/whreturns.module */ 32957)).then(m => m.WhreturnsPageModule)
    },
    {
        path: 'stocketod',
        loadChildren: () => Promise.all(/*! import() */[__webpack_require__.e("default-src_app_services_hht-database_service_ts"), __webpack_require__.e("src_app_stockMangementSubfolders_stocketod_stocketod_module_ts")]).then(__webpack_require__.bind(__webpack_require__, /*! ./stockMangementSubfolders/stocketod/stocketod.module */ 93926)).then(m => m.StocketodPageModule)
    },
    {
        path: 'replacedetail',
        loadChildren: () => Promise.all(/*! import() */[__webpack_require__.e("default-src_app_services_hht-database_service_ts"), __webpack_require__.e("common"), __webpack_require__.e("src_app_stockMangementSubfolders_replacedetail_replacedetail_module_ts")]).then(__webpack_require__.bind(__webpack_require__, /*! ./stockMangementSubfolders/replacedetail/replacedetail.module */ 11250)).then(m => m.ReplacedetailPageModule)
    }
];
let AppRoutingModule = class AppRoutingModule {
};
AppRoutingModule = (0,tslib__WEBPACK_IMPORTED_MODULE_0__.__decorate)([
    (0,_angular_core__WEBPACK_IMPORTED_MODULE_1__.NgModule)({
        imports: [
            _angular_router__WEBPACK_IMPORTED_MODULE_2__.RouterModule.forRoot(routes, { preloadingStrategy: _angular_router__WEBPACK_IMPORTED_MODULE_2__.PreloadAllModules })
        ],
        exports: [_angular_router__WEBPACK_IMPORTED_MODULE_2__.RouterModule]
    })
], AppRoutingModule);



/***/ }),

/***/ 55041:
/*!**********************************!*\
  !*** ./src/app/app.component.ts ***!
  \**********************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "AppComponent": () => (/* binding */ AppComponent)
/* harmony export */ });
/* harmony import */ var tslib__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! tslib */ 64762);
/* harmony import */ var _raw_loader_app_component_html__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! !raw-loader!./app.component.html */ 91106);
/* harmony import */ var _app_component_scss__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./app.component.scss */ 43069);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! @angular/core */ 37716);
/* harmony import */ var _ionic_angular__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! @ionic/angular */ 80476);
/* harmony import */ var _services_sql_service__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ./services/sql.service */ 24210);
/* harmony import */ var _angular_router__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! @angular/router */ 39895);
/* harmony import */ var _angular_common__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! @angular/common */ 38583);
/* harmony import */ var ionic_keyboard_assist__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ionic-keyboard-assist */ 84853);









let AppComponent = class AppComponent {
    constructor(sqlservice, keyboardAssist, alertController, route, location, modal, platform) {
        this.sqlservice = sqlservice;
        this.keyboardAssist = keyboardAssist;
        this.alertController = alertController;
        this.route = route;
        this.location = location;
        this.modal = modal;
        this.platform = platform;
        this.initializeApp();
    }
    initializeApp() {
        this.platform.ready().then(() => {
            document.body.setAttribute('data-theme', 'light');
            document.body.classList.toggle('dark', false);
        });
        this.keyboardAssist.init();
        var today = new Date();
        var date = today.getFullYear() + '-' + (today.getMonth() + 1) + '-' + today.getDate();
        var time = today.getHours() + ':' + today.getMinutes() + ':' + today.getSeconds();
        console.log(date + ' ' + time);
        localStorage.removeItem("Login");
        this.platform.backButton.subscribeWithPriority(-1, () => {
            debugger;
            console.log(this.route.url);
            if (this.route.url == "/dashboard") {
                this.presentAlertConfirm();
            }
            else if (this.route.url == "/warehouse-selection") {
                this.presentAlertConfirm();
            }
            else {
                this.modal.dismiss({
                    'dismissed': true,
                });
            }
        });
        this.platform.ready().then(() => {
            // this.LoginHistory = JSON.parse(localStorage.getItem("Login"));
            // if (this.LoginHistory == "" || this.LoginHistory == undefined || this.LoginHistory == null) {
            //   this.route.navigateByUrl('/warehouse-selection',{ skipLocationChange: true })
            // }else{
            //   if(this.LoginHistory=="Yes"){
            //     this.route.navigateByUrl('/dashboard',{ replaceUrl: true })
            //   }
            // }  
            this.sqlservice.createDatabase();
        });
    }
    ngAfterViewInit() {
        // this.backButtonSubscription = this.platform.backButton.subscribe(() => {
        //  this.presentAlertConfirm();
        // });
    }
    presentAlertConfirm() {
        return (0,tslib__WEBPACK_IMPORTED_MODULE_3__.__awaiter)(this, void 0, void 0, function* () {
            const alert = yield this.alertController.create({
                header: 'Quit?',
                buttons: [
                    {
                        text: 'Cancel',
                        role: 'cancel',
                        cssClass: 'secondary',
                        handler: (blah) => {
                            console.log('Confirm Cancel: blah');
                        }
                    },
                    {
                        text: 'Okay',
                        handler: () => {
                            navigator['app'].exitApp();
                        }
                    }
                ]
            });
            yield alert.present();
        });
    }
    ngOnDestroy() {
        // this.backButtonSubscription.unsubscribe();
    }
};
AppComponent.ctorParameters = () => [
    { type: _services_sql_service__WEBPACK_IMPORTED_MODULE_2__.SqlService },
    { type: ionic_keyboard_assist__WEBPACK_IMPORTED_MODULE_4__.IonicKeyboardAssist },
    { type: _ionic_angular__WEBPACK_IMPORTED_MODULE_5__.AlertController },
    { type: _angular_router__WEBPACK_IMPORTED_MODULE_6__.Router },
    { type: _angular_common__WEBPACK_IMPORTED_MODULE_7__.Location },
    { type: _ionic_angular__WEBPACK_IMPORTED_MODULE_5__.ModalController },
    { type: _ionic_angular__WEBPACK_IMPORTED_MODULE_5__.Platform }
];
AppComponent = (0,tslib__WEBPACK_IMPORTED_MODULE_3__.__decorate)([
    (0,_angular_core__WEBPACK_IMPORTED_MODULE_8__.Component)({
        selector: 'app-root',
        template: _raw_loader_app_component_html__WEBPACK_IMPORTED_MODULE_0__.default,
        styles: [_app_component_scss__WEBPACK_IMPORTED_MODULE_1__.default]
    })
], AppComponent);



/***/ }),

/***/ 36747:
/*!*******************************!*\
  !*** ./src/app/app.module.ts ***!
  \*******************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "AppModule": () => (/* binding */ AppModule)
/* harmony export */ });
/* harmony import */ var tslib__WEBPACK_IMPORTED_MODULE_14__ = __webpack_require__(/*! tslib */ 64762);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_15__ = __webpack_require__(/*! @angular/core */ 37716);
/* harmony import */ var _angular_platform_browser__WEBPACK_IMPORTED_MODULE_16__ = __webpack_require__(/*! @angular/platform-browser */ 39075);
/* harmony import */ var _angular_router__WEBPACK_IMPORTED_MODULE_22__ = __webpack_require__(/*! @angular/router */ 39895);
/* harmony import */ var _ionic_angular__WEBPACK_IMPORTED_MODULE_17__ = __webpack_require__(/*! @ionic/angular */ 80476);
/* harmony import */ var _app_routing_module__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./app-routing.module */ 90158);
/* harmony import */ var _app_component__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./app.component */ 55041);
/* harmony import */ var _ionic_native_sqlite_ngx__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @ionic-native/sqlite/ngx */ 70283);
/* harmony import */ var _angular_common_http__WEBPACK_IMPORTED_MODULE_19__ = __webpack_require__(/*! @angular/common/http */ 91841);
/* harmony import */ var ng2_search_filter__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ng2-search-filter */ 44981);
/* harmony import */ var _ionic_native_network_ngx__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! @ionic-native/network/ngx */ 75592);
/* harmony import */ var _ionic_native_sqlite_db_copy_ngx__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! @ionic-native/sqlite-db-copy/ngx */ 31799);
/* harmony import */ var _ionic_native_file_ngx__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! @ionic-native/file/ngx */ 20138);
/* harmony import */ var _ionic_native_sqlite_porter_ngx__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! @ionic-native/sqlite-porter/ngx */ 15855);
/* harmony import */ var _ionic_native_keyboard_ngx__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! @ionic-native/keyboard/ngx */ 4329);
/* harmony import */ var _input_scroll_directive__WEBPACK_IMPORTED_MODULE_9__ = __webpack_require__(/*! ./input-scroll.directive */ 59609);
/* harmony import */ var hide_keyboard__WEBPACK_IMPORTED_MODULE_20__ = __webpack_require__(/*! hide-keyboard */ 59745);
/* harmony import */ var ionic_keyboard_assist__WEBPACK_IMPORTED_MODULE_21__ = __webpack_require__(/*! ionic-keyboard-assist */ 84853);
/* harmony import */ var _integer_input_directive_directive__WEBPACK_IMPORTED_MODULE_10__ = __webpack_require__(/*! ./integer-input-directive.directive */ 85839);
/* harmony import */ var _popoverM_module__WEBPACK_IMPORTED_MODULE_11__ = __webpack_require__(/*! ./popoverM.module */ 64382);
/* harmony import */ var _ionic_storage_angular__WEBPACK_IMPORTED_MODULE_18__ = __webpack_require__(/*! @ionic/storage-angular */ 54925);
/* harmony import */ var _ionic_native_file_chooser_ngx__WEBPACK_IMPORTED_MODULE_12__ = __webpack_require__(/*! @ionic-native/file-chooser/ngx */ 81953);
/* harmony import */ var _ionic_native_file_path_ngx__WEBPACK_IMPORTED_MODULE_13__ = __webpack_require__(/*! @ionic-native/file-path/ngx */ 59865);













// import { File } from '@awesome-cordova-plugins/file/ngx';











let AppModule = class AppModule {
};
AppModule = (0,tslib__WEBPACK_IMPORTED_MODULE_14__.__decorate)([
    (0,_angular_core__WEBPACK_IMPORTED_MODULE_15__.NgModule)({
        declarations: [_app_component__WEBPACK_IMPORTED_MODULE_1__.AppComponent, _input_scroll_directive__WEBPACK_IMPORTED_MODULE_9__.InputScrollDirective, _integer_input_directive_directive__WEBPACK_IMPORTED_MODULE_10__.IntegerInputDirectiveDirective],
        entryComponents: [],
        imports: [_angular_platform_browser__WEBPACK_IMPORTED_MODULE_16__.BrowserModule,
            _ionic_angular__WEBPACK_IMPORTED_MODULE_17__.IonicModule.forRoot({
                scrollPadding: false,
                scrollAssist: false
            }),
            //  mode:'md',
            //  scrollPadding: false,
            //  scrollAssist: true,
            _ionic_storage_angular__WEBPACK_IMPORTED_MODULE_18__.IonicStorageModule.forRoot(),
            _app_routing_module__WEBPACK_IMPORTED_MODULE_0__.AppRoutingModule, _angular_common_http__WEBPACK_IMPORTED_MODULE_19__.HttpClientModule,
            ng2_search_filter__WEBPACK_IMPORTED_MODULE_3__.Ng2SearchPipeModule,
            hide_keyboard__WEBPACK_IMPORTED_MODULE_20__.HideKeyboardModule,
            _popoverM_module__WEBPACK_IMPORTED_MODULE_11__.SharedModuleNew
        ],
        providers: [ionic_keyboard_assist__WEBPACK_IMPORTED_MODULE_21__.IonicKeyboardAssist, _ionic_native_keyboard_ngx__WEBPACK_IMPORTED_MODULE_8__.Keyboard, _ionic_native_sqlite_ngx__WEBPACK_IMPORTED_MODULE_2__.SQLite, _ionic_native_sqlite_db_copy_ngx__WEBPACK_IMPORTED_MODULE_5__.SqliteDbCopy, _ionic_native_sqlite_porter_ngx__WEBPACK_IMPORTED_MODULE_7__.SQLitePorter, _ionic_native_file_ngx__WEBPACK_IMPORTED_MODULE_6__.File, _ionic_native_network_ngx__WEBPACK_IMPORTED_MODULE_4__.Network, _ionic_native_file_chooser_ngx__WEBPACK_IMPORTED_MODULE_12__.FileChooser, _ionic_native_file_path_ngx__WEBPACK_IMPORTED_MODULE_13__.FilePath,
            { provide: _angular_router__WEBPACK_IMPORTED_MODULE_22__.RouteReuseStrategy, useClass: _ionic_angular__WEBPACK_IMPORTED_MODULE_17__.IonicRouteStrategy },
        ],
        bootstrap: [_app_component__WEBPACK_IMPORTED_MODULE_1__.AppComponent]
    })
], AppModule);



/***/ }),

/***/ 59609:
/*!*******************************************!*\
  !*** ./src/app/input-scroll.directive.ts ***!
  \*******************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "InputScrollDirective": () => (/* binding */ InputScrollDirective)
/* harmony export */ });
/* harmony import */ var tslib__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! tslib */ 64762);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @angular/core */ 37716);
/* harmony import */ var _ionic_angular__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @ionic/angular */ 80476);



let InputScrollDirective = class InputScrollDirective {
    constructor(elementRef, platform) {
        this.platform = platform;
        if (this.platform.is('android')) {
            this.elementRef = elementRef;
        }
    }
    onFocus(evt) {
        if (evt && this.elementRef) {
            setTimeout(() => {
                this.elementRef.nativeElement.scrollIntoView({ behavior: 'smooth', block: 'center' });
            }, 300); // 300 is keyboard open time
        }
    }
};
InputScrollDirective.ctorParameters = () => [
    { type: _angular_core__WEBPACK_IMPORTED_MODULE_0__.ElementRef },
    { type: _ionic_angular__WEBPACK_IMPORTED_MODULE_1__.Platform }
];
InputScrollDirective.propDecorators = {
    onFocus: [{ type: _angular_core__WEBPACK_IMPORTED_MODULE_0__.HostListener, args: ['ionFocus', ['$event.target'],] }]
};
InputScrollDirective = (0,tslib__WEBPACK_IMPORTED_MODULE_2__.__decorate)([
    (0,_angular_core__WEBPACK_IMPORTED_MODULE_0__.Directive)({
        selector: '[appInputScroll]'
    })
], InputScrollDirective);



/***/ }),

/***/ 85839:
/*!******************************************************!*\
  !*** ./src/app/integer-input-directive.directive.ts ***!
  \******************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "IntegerInputDirectiveDirective": () => (/* binding */ IntegerInputDirectiveDirective)
/* harmony export */ });
/* harmony import */ var tslib__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! tslib */ 64762);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @angular/core */ 37716);


let IntegerInputDirectiveDirective = class IntegerInputDirectiveDirective {
    constructor() { }
    onInput(event) {
        const pattern = /[0-9]/; // without ., for integer only
        let inputChar = String.fromCharCode(event.which ? event.which : event.keyCode);
        if (!pattern.test(inputChar)) {
            // invalid character, prevent input
            event.preventDefault();
            return false;
        }
        return true;
    }
};
IntegerInputDirectiveDirective.ctorParameters = () => [];
IntegerInputDirectiveDirective.propDecorators = {
    onInput: [{ type: _angular_core__WEBPACK_IMPORTED_MODULE_0__.HostListener, args: ['keypress', ['$event'],] }]
};
IntegerInputDirectiveDirective = (0,tslib__WEBPACK_IMPORTED_MODULE_1__.__decorate)([
    (0,_angular_core__WEBPACK_IMPORTED_MODULE_0__.Directive)({
        selector: '[appIntegerInputDirective]'
    })
], IntegerInputDirectiveDirective);



/***/ }),

/***/ 88345:
/*!************************************************!*\
  !*** ./src/app/popover1/popover1.component.ts ***!
  \************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "Popover1Component": () => (/* binding */ Popover1Component)
/* harmony export */ });
/* harmony import */ var tslib__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! tslib */ 64762);
/* harmony import */ var _raw_loader_popover1_component_html__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! !raw-loader!./popover1.component.html */ 4840);
/* harmony import */ var _popover1_component_scss__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./popover1.component.scss */ 81493);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! @angular/core */ 37716);
/* harmony import */ var _ionic_angular__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @ionic/angular */ 80476);
/* harmony import */ var _angular_router__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @angular/router */ 39895);






let Popover1Component = class Popover1Component {
    constructor(route, poppover) {
        this.route = route;
        this.poppover = poppover;
    }
    ngOnInit() { }
    open(ev) {
        this.poppover.dismiss();
        if (ev == '1') {
            this.route.navigate(["/inbound"]);
        }
        else if (ev == "2") {
            this.route.navigate(["/pallet"]);
        }
        else if (ev == "3") {
            this.route.navigate(["/outbound"]);
        }
        else if (ev == "4") {
            this.route.navigate(["/autooutbound"]);
        }
        else if (ev == "5") {
            this.route.navigate(["/palletbreakage"]);
        }
    }
};
Popover1Component.ctorParameters = () => [
    { type: _angular_router__WEBPACK_IMPORTED_MODULE_2__.Router },
    { type: _ionic_angular__WEBPACK_IMPORTED_MODULE_3__.PopoverController }
];
Popover1Component = (0,tslib__WEBPACK_IMPORTED_MODULE_4__.__decorate)([
    (0,_angular_core__WEBPACK_IMPORTED_MODULE_5__.Component)({
        selector: 'app-popover1',
        template: _raw_loader_popover1_component_html__WEBPACK_IMPORTED_MODULE_0__.default,
        styles: [_popover1_component_scss__WEBPACK_IMPORTED_MODULE_1__.default]
    })
], Popover1Component);



/***/ }),

/***/ 70488:
/*!************************************************!*\
  !*** ./src/app/popover2/popover2.component.ts ***!
  \************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "Popover2Component": () => (/* binding */ Popover2Component)
/* harmony export */ });
/* harmony import */ var tslib__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! tslib */ 64762);
/* harmony import */ var _raw_loader_popover2_component_html__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! !raw-loader!./popover2.component.html */ 90214);
/* harmony import */ var _popover2_component_scss__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./popover2.component.scss */ 3495);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! @angular/core */ 37716);
/* harmony import */ var _angular_router__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @angular/router */ 39895);
/* harmony import */ var _ionic_angular__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @ionic/angular */ 80476);






let Popover2Component = class Popover2Component {
    constructor(route, poppover) {
        this.route = route;
        this.poppover = poppover;
    }
    ngOnInit() { }
    open(ev) {
        this.poppover.dismiss();
        if (ev == '1') {
            this.route.navigate(["/inboundregister"]);
        }
        else if (ev == "2") {
            this.route.navigate(["/pallet-register"]);
        }
        else if (ev == "3") {
            this.route.navigate(["/outboundregister"]);
        }
        else if (ev == "4") {
            this.route.navigate(["/lostdamageregister"]);
        }
        else if (ev == "5") {
            this.route.navigate(["/breakageregister"]);
        }
        else if (ev == "6") {
            this.route.navigate(["/outboundcancelation"]);
        }
    }
};
Popover2Component.ctorParameters = () => [
    { type: _angular_router__WEBPACK_IMPORTED_MODULE_2__.Router },
    { type: _ionic_angular__WEBPACK_IMPORTED_MODULE_3__.PopoverController }
];
Popover2Component = (0,tslib__WEBPACK_IMPORTED_MODULE_4__.__decorate)([
    (0,_angular_core__WEBPACK_IMPORTED_MODULE_5__.Component)({
        selector: 'app-popover2',
        template: _raw_loader_popover2_component_html__WEBPACK_IMPORTED_MODULE_0__.default,
        styles: [_popover2_component_scss__WEBPACK_IMPORTED_MODULE_1__.default]
    })
], Popover2Component);



/***/ }),

/***/ 64382:
/*!************************************!*\
  !*** ./src/app/popoverM.module.ts ***!
  \************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "SharedModuleNew": () => (/* binding */ SharedModuleNew)
/* harmony export */ });
/* harmony import */ var tslib__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! tslib */ 64762);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! @angular/core */ 37716);
/* harmony import */ var _angular_common__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! @angular/common */ 38583);
/* harmony import */ var _ionic_angular__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! @ionic/angular */ 80476);
/* harmony import */ var _popover_popover_component__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./popover/popover.component */ 58446);
/* harmony import */ var _popover1_popover1_component__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./popover1/popover1.component */ 88345);
/* harmony import */ var _popover2_popover2_component__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ./popover2/popover2.component */ 70488);







let SharedModuleNew = class SharedModuleNew {
};
SharedModuleNew = (0,tslib__WEBPACK_IMPORTED_MODULE_3__.__decorate)([
    (0,_angular_core__WEBPACK_IMPORTED_MODULE_4__.NgModule)({
        declarations: [
            _popover_popover_component__WEBPACK_IMPORTED_MODULE_0__.PopoverComponent,
            _popover1_popover1_component__WEBPACK_IMPORTED_MODULE_1__.Popover1Component,
            _popover2_popover2_component__WEBPACK_IMPORTED_MODULE_2__.Popover2Component
        ],
        imports: [
            _angular_common__WEBPACK_IMPORTED_MODULE_5__.CommonModule,
            _ionic_angular__WEBPACK_IMPORTED_MODULE_6__.IonicModule
        ],
        exports: [
            _popover_popover_component__WEBPACK_IMPORTED_MODULE_0__.PopoverComponent,
            _popover1_popover1_component__WEBPACK_IMPORTED_MODULE_1__.Popover1Component,
            _popover2_popover2_component__WEBPACK_IMPORTED_MODULE_2__.Popover2Component
        ],
        schemas: [
            _angular_core__WEBPACK_IMPORTED_MODULE_4__.CUSTOM_ELEMENTS_SCHEMA
        ]
    })
], SharedModuleNew);



/***/ }),

/***/ 58446:
/*!**********************************************!*\
  !*** ./src/app/popover/popover.component.ts ***!
  \**********************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "PopoverComponent": () => (/* binding */ PopoverComponent)
/* harmony export */ });
/* harmony import */ var tslib__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! tslib */ 64762);
/* harmony import */ var _raw_loader_popover_component_html__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! !raw-loader!./popover.component.html */ 8401);
/* harmony import */ var _popover_component_scss__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./popover.component.scss */ 51692);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! @angular/core */ 37716);
/* harmony import */ var _angular_router__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @angular/router */ 39895);
/* harmony import */ var _ionic_angular__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @ionic/angular */ 80476);






let PopoverComponent = class PopoverComponent {
    constructor(route, poppover) {
        this.route = route;
        this.poppover = poppover;
    }
    ngOnInit() { }
    open(ev) {
        this.poppover.dismiss();
        if (ev == '1') {
            this.route.navigate(["/users"]);
        }
        else if (ev == "2") {
            this.route.navigate(["/products"]);
        }
        else if (ev == "3") {
            this.route.navigate(["/storelocations"]);
        }
        else if (ev == "4") {
            this.route.navigate(["/stock-acceptance"]);
        }
        else if (ev == "5") {
            this.route.navigate(["/setup"]);
        }
    }
};
PopoverComponent.ctorParameters = () => [
    { type: _angular_router__WEBPACK_IMPORTED_MODULE_2__.Router },
    { type: _ionic_angular__WEBPACK_IMPORTED_MODULE_3__.PopoverController }
];
PopoverComponent = (0,tslib__WEBPACK_IMPORTED_MODULE_4__.__decorate)([
    (0,_angular_core__WEBPACK_IMPORTED_MODULE_5__.Component)({
        selector: 'app-popover',
        template: _raw_loader_popover_component_html__WEBPACK_IMPORTED_MODULE_0__.default,
        styles: [_popover_component_scss__WEBPACK_IMPORTED_MODULE_1__.default]
    })
], PopoverComponent);



/***/ }),

/***/ 24210:
/*!*****************************************!*\
  !*** ./src/app/services/sql.service.ts ***!
  \*****************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "SqlService": () => (/* binding */ SqlService)
/* harmony export */ });
/* harmony import */ var tslib__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! tslib */ 64762);
/* harmony import */ var _angular_common_http__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @angular/common/http */ 91841);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! @angular/core */ 37716);
/* harmony import */ var _ionic_native_sqlite_ngx__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @ionic-native/sqlite/ngx */ 70283);
/* harmony import */ var _ionic_angular__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @ionic/angular */ 80476);





let SqlService = class SqlService {
    constructor(http, sqlite, platform) {
        this.http = http;
        this.sqlite = sqlite;
        this.platform = platform;
        this.databasename = "HHT.db";
        this.defaultuser = [];
        var today = new Date();
        var date = today.getFullYear() + '-' + (today.getMonth() + 1) + '-' + today.getDate();
        var time = today.getHours() + ':' + today.getMinutes() + ':' + today.getSeconds();
        //console.log(date + ' '+ time);
        this.createdon = date + ' ' + time;
        this.defaultuser = [
            { UserName: "super",
                UserPWD: "123",
                UserType: "super"
            },
            { UserName: "operator",
                UserPWD: "123",
                UserType: "operator"
            },
        ];
    }
    createDatabase() {
        return this.platform.ready()
            .then((readySource) => {
            return this.sqlite.create({
                name: 'HHT.db',
                location: 'default'
            }).then((db) => {
                this.dbName = db;
                this.users();
                this.companies();
                this.tblCodePrefixes();
                this.tblproducts();
                this.tblStoreLocations();
                this.tblInBoundMain();
                this.tblInBoundDetail();
                this.tblOutBoundMain();
                this.tblOutBoundDetail();
                this.tblPalletMain();
                this.tblPalletDetails();
                this.tblBreakages();
                this.tbloutboundstoreate();
                return this.dbName;
            }).catch((error) => {
                return Promise.reject(error.message || error);
            });
        });
    }
    destoryDatabase() {
        this.sqlite.deleteDatabase({ name: this.databasename, location: 'default' });
    }
    users() {
        // debugger;
        return new Promise((resolve, reject) => {
            let query = "CREATE TABLE IF NOT EXISTS 'tblUsers' (UserId INTEGER NOT NULL PRIMARY KEY,UserName TEXT(20) NOT NULL,UserPWD TEXT(20) NOT NULL,IsActive INTEGER NOT NULL,UserCreatedDate TEXT,UserType TEXT,PInBound INTEGER,PPallet INTEGER,POutBound INTEGER,PSU INTEGER,PSA INTEGER,PP INTEGER,PPB INTEGER,PRET INTEGER,ManagerId INTEGER)";
            this.dbName.executeSql(query, []).then((res) => {
                resolve(res);
                //console.log(res,"usersdbres");
                //console.log(this.defaultuser,"users api calling");     
                for (let users of this.defaultuser) {
                    //console.log("this.users");
                    var today = new Date();
                    var date = today.getFullYear() + '-' + (today.getMonth() + 1) + '-' + today.getDate();
                    var time = today.getHours() + ':' + today.getMinutes() + ':' + today.getSeconds();
                    //console.log(date + ' '+ time);
                    this.createdon = date + ' ' + time;
                    users["UserCreatedDate"] = this.createdon;
                    //console.log(users,"usersloop");
                    this.insertUsersdefault(users);
                }
            }).catch((err) => {
                reject(err);
            });
        });
    }
    updateuser(UserId, Userpassword) {
        return new Promise((resolve, reject) => {
            let query = "UPDATE 'tblUsers' SET  UserPWD='" + Userpassword + "' where UserId='" + UserId + "'";
            this.dbName.executeSql(query, []).then((res) => {
                resolve(res);
            }).catch((err) => {
                reject(err);
            });
        });
    }
    insertUsersdefault(users) {
        this.getUsers(users.UserName, users.UserPWD).then((res) => {
            if (res.rows.length == "0") {
                let isactive = 1;
                return new Promise((resolve, reject) => {
                    let query = "INSERT INTO tblUsers(UserName,UserPWD,UserCreatedDate,IsActive,UserType) VALUES('" + users.UserName + "','" + users.UserPWD + "','" + users.UserCreatedDate + "', '" + isactive + "','" + users.UserType + "')";
                    //console.log(query,"insertUsersdefault")
                    this.dbName.executeSql(query, []).then((res) => {
                        resolve(res);
                    }).catch((err) => {
                        reject(err);
                    });
                });
            }
            for (var i = 0; i < res.rows.length; i++) {
                console.log(res.rows.item(i), "don't insert");
            }
        });
    }
    insertNewuserdata(users) {
        var today = new Date();
        var date = today.getFullYear() + '-' + (today.getMonth() + 1) + '-' + today.getDate();
        var time = today.getHours() + ':' + today.getMinutes() + ':' + today.getSeconds();
        this.createdon = date + ' ' + time;
        return new Promise((resolve, reject) => {
            let query = "INSERT INTO tblUsers(UserName,UserPWD,UserCreatedDate,IsActive,UserType,ManagerId) VALUES('" + users.UserName + "','" + users.UserPWD + "','" + this.createdon + "', '" + users.IsActive + "','" + users.UserType + "','" + users.ManagerId + "')";
            //console.log(query,"insertUsersdefault")
            this.dbName.executeSql(query, []).then((res) => {
                resolve(res);
            }).catch((err) => {
                reject(err);
            });
        });
    }
    getUsers(UserName, UserPWD) {
        return new Promise((resolve, reject) => {
            // this.dbName.open().then(() => { 
            let query = "SELECT * FROM 'tblUsers' where UserName='" + UserName + "' COLLATE NOCASE and UserPWD='" + UserPWD + "' COLLATE NOCASE limit 1 ";
            //////console.log(query)
            this.dbName.executeSql(query, []).then((res) => {
                resolve(res);
            }).catch((err) => {
                //////console.log(err);
                reject(err);
            });
        });
    }
    getUsersDwithUserName(UserName) {
        console.log(UserName);
        return new Promise((resolve, reject) => {
            let query = "SELECT * FROM 'tblUsers' where UserName='" + UserName + "'  COLLATE NOCASE";
            this.dbName.executeSql(query, []).then((res) => {
                resolve(res);
            }).catch((err) => {
                reject(err);
            });
        });
        // })
    }
    getallUsers() {
        return new Promise((resolve, reject) => {
            // this.dbName.open().then(() => { 
            let query = "SELECT * FROM 'tblUsers'";
            this.dbName.executeSql(query, []).then((res) => {
                resolve(res);
            }).catch((err) => {
                reject(err);
            });
        });
        // })
    }
    getallUsers1(ProductID) {
        return new Promise((resolve, reject) => {
            // this.dbName.open().then(() => { 
            let query = "SELECT * FROM 'tblUsers' where ProductID!='" + ProductID + "'";
            this.dbName.executeSql(query, []).then((res) => {
                resolve(res);
            }).catch((err) => {
                reject(err);
            });
        });
        // })
    }
    getuserscount() {
        return new Promise((resolve, reject) => {
            this.dbName.open().then(() => {
                let query = "SELECT COUNT(*) as count FROM 'tblUsers'";
                this.dbName.executeSql(query, []).then((res) => {
                    resolve(res);
                }).catch((err) => {
                    reject(err);
                });
            });
        });
    }
    // Companies table
    companies() {
        return new Promise((resolve, reject) => {
            let query = "CREATE TABLE IF NOT EXISTS 'Companies' (Id INTEGER NOT NULL PRIMARY KEY,WHName TEXT(100),WHAddress TEXT(100), Wid TEXT(20),WHPath TEXT(500),HeaderPrefix TEXT(2),WHMode INTEGER,StoreLocation TEXT(50))";
            this.dbName.executeSql(query, []).then((res) => {
                resolve(res);
            }).catch((err) => {
                reject(err);
            });
        });
    }
    updatecompanies(header, Wid) {
        return new Promise((resolve, reject) => {
            let query = "UPDATE 'tblCodePrefixes' SET Header='" + header + "' where WareHouseId='" + Wid + "'";
            console.log(query);
            this.dbName.executeSql(query, []).then((res) => {
                resolve(res);
            }).catch((err) => {
                reject(err);
            });
        });
    }
    insertNewcompanie(comanie) {
        return new Promise((resolve, reject) => {
            let query = "INSERT INTO Companies(WHName,WHAddress,HeaderPrefix,Wid,StoreLocation) VALUES('" + comanie.name + "','" + comanie.area + "','" + comanie.hprefix + "', '" + comanie.code + "','" + comanie.sl + "')";
            this.dbName.executeSql(query, []).then((res) => {
                resolve(res);
            }).catch((err) => {
                reject(err);
            });
        });
    }
    getcompaniesdeatilsbyname(name, code) {
        return new Promise((resolve, reject) => {
            // this.dbName.open().then(() => { 
            let query = "SELECT * FROM 'Companies' where WHName='" + name + "' and Wid='" + code + "'";
            this.dbName.executeSql(query, []).then((res) => {
                resolve(res);
            }).catch((err) => {
                reject(err);
            });
        });
    }
    getcompanies(code) {
        return new Promise((resolve, reject) => {
            let query = "SELECT * FROM 'Companies' where Wid='" + code + "'";
            this.dbName.executeSql(query, []).then((res) => {
                resolve(res);
            }).catch((err) => {
                reject(err);
            });
        });
    }
    getallcompaniesdeatils() {
        return new Promise((resolve, reject) => {
            // this.dbName.open().then(() => { 
            let query = "SELECT * FROM 'Companies'";
            this.dbName.executeSql(query, []).then((res) => {
                resolve(res);
            }).catch((err) => {
                reject(err);
            });
        });
    }
    //  tblCodePrefixes table
    tblCodePrefixes() {
        // header changed integer to unique primary key 
        return new Promise((resolve, reject) => {
            let query = "CREATE TABLE IF NOT EXISTS 'tblCodePrefixes' (Id INTEGER PRIMARY KEY,HeaderPrefix TEXT(2),Header INTEGER ,WareHouseId TEXT(20),ItemCodeHasPrefix TEXT,ItemCodePrefix TEXT(10),InnerIdPrefix TEXT(2),OuterIdPrefix TEXT(2),InnerIdStartNumber NUMERIC(18,0),InnerIdEndNumber NUMERIC(18,0),OuterIdStartNumber NUMERIC(18,0),OuterIdEndNumber NUMBERIC(18,0),NetworkMode TEXT)";
            this.dbName.executeSql(query, []).then((res) => {
                resolve(res);
            }).catch((err) => {
                reject(err);
            });
        });
    }
    gettblCodePrefixeswid(Wid) {
        // header changed integer to unique primary key 
        return new Promise((resolve, reject) => {
            let query = "SELECT * FROM 'tblCodePrefixes'  where WareHouseId='" + Wid + "'";
            this.dbName.executeSql(query, []).then((res) => {
                resolve(res);
            }).catch((err) => {
                reject(err);
            });
        });
    }
    inserttblCodePrefixes(values) {
        return new Promise((resolve, reject) => {
            debugger;
            let header = 1;
            let query = "INSERT INTO tblCodePrefixes(HeaderPrefix,Header,WareHouseId,ItemCodeHasPrefix,ItemCodePrefix,InnerIdPrefix,OuterIdPrefix,InnerIdStartNumber,InnerIdEndNumber,OuterIdStartNumber,OuterIdEndNumber,NetworkMode) VALUES('" + values.HeaderPrefix + "','" + header + "','" + values.WareHouseId + "','" + values.ischeckedprefix + "','" + values.ichp + "','" + values.inneridprefix + "','" + values.outeridprefix + "','" + values.inneridseriesstart + "','" + values.inneridseriesend + "','" + values.outeridseriesstart + "','" + values.outeridseriesend + "','" + values.networkmode + "')";
            this.dbName.executeSql(query, []).then((res) => {
                resolve(res);
            }).catch((err) => {
                reject(err);
            });
            // this.getMaxHeader().then((res:any)=>{
            //   if(res.rows.length=="0"){
            //    let header=1;
            //     let query = "INSERT INTO tblCodePrefixes(HeaderPrefix,Header,WareHouseId,ItemCodeHasPrefix,ItemCodePrefix,InnerIdPrefix,OuterIdPrefix,InnerIdStartNumber,InnerIdEndNumber,OuterIdStartNumber,OuterIdEndNumber,NetworkMode) VALUES('"+values.HeaderPrefix+"','"+header+"','"+values.WareHouseId+"','"+values.ischeckedprefix+"','"+values.ichp+"','"+values.inneridprefix+"','"+values.outeridprefix+"','"+values. inneridseriesstart+"','"+values. inneridseriesend+"','"+values.outeridseriesstart+"','"+values.outeridseriesend+"','"+values.networkmode+"')";
            //      this.dbName.executeSql(query, []).then((res) => {
            //       resolve(res);
            //     }).catch((err) => {
            //       reject(err);
            //     })     
            //   }else{
            //     debugger;
            //     let count=res.rows.item(0).Header;
            //    let header=count+1;
            //    console.log(header);
            //      let query = "INSERT INTO tblCodePrefixes(HeaderPrefix,Header,WareHouseId,ItemCodeHasPrefix,ItemCodePrefix,InnerIdPrefix,OuterIdPrefix,InnerIdStartNumber,InnerIdEndNumber,OuterIdStartNumber,OuterIdEndNumber,NetworkMode) VALUES('"+values.HeaderPrefix+"','"+header+"','"+values.WareHouseId+"','"+values.ischeckedprefix+"','"+values.ichp+"','"+values.inneridprefix+"','"+values.outeridprefix+"','"+values. inneridseriesstart+"','"+values. inneridseriesend+"','"+values.outeridseriesstart+"','"+values.outeridseriesend+"','"+values.networkmode+"')";
            //     this.dbName.executeSql(query, []).then((res) => {
            //       resolve(res);
            //     }).catch((err) => {
            //       reject(err);
            //     })     
            //   }
            // }) 
        });
    }
    getMaxHeader() {
        return new Promise((resolve, reject) => {
            this.dbName.open().then(() => {
                let query = "SELECT * FROM 'tblCodePrefixes' ORDER BY Header DESC limit 1";
                this.dbName.executeSql(query, []).then((res) => {
                    resolve(res);
                }).catch((err) => {
                    reject(err);
                });
            });
        });
    }
    gettblCodePrefixes() {
        return new Promise((resolve, reject) => {
            // this.dbName.open().then(() => { 
            let query = "SELECT * FROM 'tblCodePrefixes'";
            this.dbName.executeSql(query, []).then((res) => {
                resolve(res);
            }).catch((err) => {
                reject(err);
            });
        });
    }
    gettblCodePrefixesbywarehouseid(WareHouseId) {
        return new Promise((resolve, reject) => {
            // this.dbName.open().then(() => { 
            let query = "SELECT * FROM 'tblCodePrefixes' where WareHouseId='" + WareHouseId + "'";
            this.dbName.executeSql(query, []).then((res) => {
                resolve(res);
            }).catch((err) => {
                reject(err);
            });
        });
    }
    updatetblCodePrefixesbywarehouseid(values) {
        return new Promise((resolve, reject) => {
            // this.dbName.open().then(() => { 
            let query = "UPDATE 'tblCodePrefixes' SET   HeaderPrefix='" + values.HeaderPrefix + "',ItemCodeHasPrefix='" + values.ischeckedprefix + "',ItemCodePrefix='" + values.ichp + "',InnerIdPrefix='" + values.inneridprefix + "',OuterIdPrefix='" + values.outeridprefix + "',InnerIdStartNumber='" + values.inneridseriesstart + "',InnerIdEndNumber='" + values.inneridseriesend + "',OuterIdStartNumber='" + values.outeridseriesstart + "',OuterIdEndNumber='" + values.outeridseriesend + "',NetworkMode='" + values.networkmode + "' where WareHouseId='" + values.WareHouseId + "'";
            //////console.log(query)
            this.dbName.executeSql(query, []).then((res) => {
                resolve(res);
            }).catch((err) => {
                //////console.log(err);
                reject(err);
            });
        });
    }
    //tblproducts table
    tblproducts() {
        return new Promise((resolve, reject) => {
            let query = "CREATE TABLE IF NOT EXISTS 'tblProducts' (ProductId NUMERIC(18,0) NOT NULL,ProductName TEXT(250) NOT NULL,ProductCode TEXT(20),UOM TEXT(10),ProductHierarchy TEXT(100),CategoryId INTEGER,ChildCount INTEGER)";
            this.dbName.executeSql(query, []).then((res) => {
                resolve(res);
                this.tblproductsunique();
            }).catch((err) => {
                reject(err);
            });
        });
    }
    updatetblproducts(product, ProductName, ProductCode, ChildCount) {
        return new Promise((resolve, reject) => {
            let query = "UPDATE 'tblProducts' SET ProductName='" + ProductName + "',ProductCode='" + ProductCode + "',ChildCount='" + ChildCount + "' where ProductId='" + product + "'";
            //console.log(query);
            this.dbName.executeSql(query, []).then((res) => {
                resolve(res);
                this.tblproductsunique();
            }).catch((err) => {
                reject(err);
            });
        });
    }
    inserttblproducts(product) {
        let prdouctname = product.ProductName.replace(/\'/g, "''");
        //console.log(prdouctname);
        let childcount = product.ChildCount;
        let childcount1;
        if (childcount == 0 || childcount == null) {
            childcount1 = 1;
        }
        else {
            childcount1 = childcount;
        }
        // console.log(childcount1);
        return new Promise((resolve, reject) => {
            let query = "INSERT INTO tblProducts(ProductId,ProductName,ProductCode,CategoryID,ChildCount,ProductHierarchy) VALUES('" + product.ProductID + "','" + prdouctname + "','" + product.ProductCode + "','" + product.CategoryID + "', '" + childcount1 + "','" + product.ProductHierarchy + "')";
            console.log(query, "insertUsersdefault");
            this.dbName.executeSql(query, []).then((res) => {
                resolve(res);
            }).catch((err) => {
                reject(err);
            });
        });
    }
    gettblproducts() {
        return new Promise((resolve, reject) => {
            // this.dbName.open().then(() => { 
            let query = "SELECT * FROM 'tblProducts'";
            //////console.log(query)
            this.dbName.executeSql(query, []).then((res) => {
                resolve(res);
            }).catch((err) => {
                //////console.log(err);
                reject(err);
            });
        });
    }
    gettblproductsOBPN() {
        return new Promise((resolve, reject) => {
            // this.dbName.open().then(() => { 
            // let query = "SELECT * FROM 'tblProducts' ORDER BY ProductName";
            let query = "SELECT * FROM 'tblProducts'";
            //////console.log(query)
            this.dbName.executeSql(query, []).then((res) => {
                resolve(res);
            }).catch((err) => {
                //////console.log(err);
                reject(err);
            });
        });
    }
    gettblproductsbyproductid(productid) {
        return new Promise((resolve, reject) => {
            // this.dbName.open().then(() => { 
            let query = "SELECT * FROM 'tblProducts' where ProductId='" + productid + "'";
            //////console.log(query)
            this.dbName.executeSql(query, []).then((res) => {
                resolve(res);
            }).catch((err) => {
                //////console.log(err);
                reject(err);
            });
        });
    }
    deletetblproducts() {
        return new Promise((resolve, reject) => {
            // this.dbName.open().then(() => { 
            let query = "DELETE FROM 'tblProducts'";
            //////console.log(query)
            this.dbName.executeSql(query, []).then((res) => {
                resolve(res);
            }).catch((err) => {
                //////console.log(err);
                reject(err);
            });
        });
    }
    tblproductsunique() {
        return new Promise((resolve, reject) => {
            let query = "CREATE IF NOT EXISTS  UNIQUE INDEX UQ__tblProducts__000000000000002B ON tblProducts (ProductId ASC)";
            this.dbName.executeSql(query, []).then((res) => {
                resolve(res);
            }).catch((err) => {
                reject(err);
            });
        });
    }
    //tblStoreLocations table
    tblStoreLocations() {
        return new Promise((resolve, reject) => {
            let query = "CREATE TABLE IF NOT EXISTS 'tblStoreLocations' (StoreLocationId INTEGER PRIMARY KEY,StoreLocation TEXT(50),Plant TEXT(20),Description TEXT(50))";
            this.dbName.executeSql(query, []).then((res) => {
                resolve(res);
                this.tblStoreLocationsunique();
            }).catch((err) => {
                reject(err);
            });
        });
    }
    gettblStoreLocations() {
        return new Promise((resolve, reject) => {
            let query = "SELECT * FROM 'tblStoreLocations'";
            this.dbName.executeSql(query, []).then((res) => {
                resolve(res);
            }).catch((err) => {
                reject(err);
            });
        });
    }
    gettblStoreLocationsbyid(StoreLocationId) {
        return new Promise((resolve, reject) => {
            let query = "SELECT * FROM 'tblStoreLocations' where StoreLocationId='" + StoreLocationId + "'";
            this.dbName.executeSql(query, []).then((res) => {
                resolve(res);
            }).catch((err) => {
                reject(err);
            });
        });
    }
    edittblStoreLocations(StoreLocationId, storelocation, desc) {
        //console.log(StoreLocationId,storelocation,desc);
        return new Promise((resolve, reject) => {
            let query = "UPDATE 'tblStoreLocations' SET StoreLocation='" + storelocation + "' , Description='" + desc + "' WHERE StoreLocationId='" + StoreLocationId + "'";
            //console.log(query);
            this.dbName.executeSql(query, []).then((res) => {
                resolve(res);
            }).catch((err) => {
                reject(err);
            });
        });
    }
    createStoreLocations(storelocation, desc) {
        return new Promise((resolve, reject) => {
            let query = "INSERT INTO tblStoreLocations(StoreLocation,Description) VALUES('" + storelocation + "','" + desc + "')";
            this.dbName.executeSql(query, []).then((res) => {
                resolve(res);
            }).catch((err) => {
                reject(err);
            });
        });
    }
    checkstorelocation(storelocation) {
        return new Promise((resolve, reject) => {
            let query = "SELECT * FROM tblStoreLocations WHERE StoreLocation='" + storelocation + "'";
            this.dbName.executeSql(query, []).then((res) => {
                resolve(res);
            }).catch((err) => {
                reject(err);
            });
        });
    }
    tblStoreLocationsunique() {
        return new Promise((resolve, reject) => {
            let query = "CREATE IF NOT EXISTS  UNIQUE INDEX UQ__tblStoreLocations__000000000000014D ON tblStoreLocations (StoreLocation ASC)";
            this.dbName.executeSql(query, []).then((res) => {
                resolve(res);
            }).catch((err) => {
                reject(err);
            });
        });
    }
    //tblInBoundMain table
    tblInBoundMain() {
        return new Promise((resolve, reject) => {
            let query = "CREATE TABLE IF NOT EXISTS 'tblInBoundMain'(Header TEXT,ItemId NUMERIC(18,0) NOT NULL,PickDate TEXT NOT NULL,OuterId TEXT(15) NOT NULL,UserName TEXT(50),WareHouseId TEXT(20),IsUpdated INTEGER,StoreLocation TEXT(50),IsReturned INTEGER,ReturnDate TEXT,STNNumber TEXT(20))";
            debugger;
            console.log(query);
            this.dbName.executeSql(query, []).then((res) => {
                resolve(res);
                this.tblInBoundMainunique();
            }).catch((err) => {
                reject(err);
            });
        });
    }
    GetDataInboundMain(OuterId) {
        return new Promise((resolve, reject) => {
            let query = "Select * from 'tblInBoundMain' where OuterId='" + OuterId + "' COLLATE NOCASE";
            this.dbName.executeSql(query, []).then((res) => {
                resolve(res);
            }).catch((err) => {
                reject(err);
            });
        });
    }
    GetDataInboundMainHeader(Header) {
        return new Promise((resolve, reject) => {
            let query = "Select * from 'tblInBoundMain' where Header='" + Header + "' COLLATE NOCASE";
            this.dbName.executeSql(query, []).then((res) => {
                resolve(res);
            }).catch((err) => {
                reject(err);
            });
        });
    }
    gettblInBoundMainisreturned(OuterId, Wid) {
        return new Promise((resolve, reject) => {
            let query = "select * from 'tblInBoundMain' where IsReturned='1' and WareHouseId='" + Wid + "' and OuterId='" + OuterId + "' COLLATE NOCASE";
            this.dbName.executeSql(query, []).then((res) => {
                resolve(res);
                this.tblInBoundMainunique();
            }).catch((err) => {
                reject(err);
            });
        });
    }
    gettblPalletMainisreturned(OuterId, Wid) {
        return new Promise((resolve, reject) => {
            let query = "select * from 'tblPalletMain' where IsReturned='1'  and PalletId='" + OuterId + "' COLLATE NOCASE and WareHouseId='" + Wid + "'";
            this.dbName.executeSql(query, []).then((res) => {
                resolve(res);
                this.tblInBoundMainunique();
            }).catch((err) => {
                reject(err);
            });
        });
    }
    checkingoutboundwithinboundproduct(ItemId) {
        return new Promise((resolve, reject) => {
            let query = "select * from 'tblInBoundMain' left join 'tblProducts' on tblInBoundMain.ItemId=tblProducts.ItemId where tblInBoundMain.ItemId='" + ItemId + "'";
            this.dbName.executeSql(query, []).then((res) => {
                resolve(res);
                this.tblInBoundMainunique();
            }).catch((err) => {
                reject(err);
            });
        });
    }
    updateInboundMain(Wid) {
        debugger;
        return new Promise((resolve, reject) => {
            let query = "update 'tblInBoundMain' set IsUpdated='1' where IsUpdated='0' and WareHouseId='" + Wid + "'";
            console.log(query);
            this.dbName.executeSql(query, []).then((res) => {
                resolve(res);
            }).catch((err) => {
                debugger;
                reject(err);
                console.log(err);
            });
        });
    }
    updateInboundMainonebyone(Wid, Header) {
        debugger;
        return new Promise((resolve, reject) => {
            let query = "update 'tblInBoundMain' set IsUpdated='1' where IsUpdated='0' and WareHouseId='" + Wid + "' and Header='" + Header + "'";
            console.log(query);
            this.dbName.executeSql(query, []).then((res) => {
                resolve(res);
            }).catch((err) => {
                debugger;
                reject(err);
                console.log(err);
            });
        });
    }
    inserttblInBoundMain(header, itemid, outerid, warehouseid, username, storelocation, IsUpdated) {
        var today = new Date();
        var date = today.getFullYear() + '-' + (today.getMonth() + 1) + '-' + today.getDate();
        var time = today.getHours() + ':' + today.getMinutes() + ':' + today.getSeconds();
        //console.log(date + ' '+ time);
        this.createdon = date + ' ' + time;
        return new Promise((resolve, reject) => {
            let query = "INSERT INTO tblInBoundMain(Header,ItemId,OuterId,UserName,WareHouseId,StoreLocation,IsUpdated,PickDate) VALUES('" + header + "','" + itemid + "','" + outerid + "','" + username + "','" + warehouseid + "','" + storelocation + "','" + IsUpdated + "','" + this.createdon + "')";
            //console.log(query);
            this.dbName.executeSql(query, []).then((res) => {
                resolve(res);
            }).catch((err) => {
                reject(err);
            });
        });
    }
    gettblinBoundMain(outerId) {
        return new Promise((resolve, reject) => {
            // this.dbName.open().then(() => { 
            let query = "SELECT * FROM 'tblInBoundMain' where OuterId='" + outerId + "' COLLATE NOCASE";
            //////console.log(query)
            this.dbName.executeSql(query, []).then((res) => {
                resolve(res);
            }).catch((err) => {
                //////console.log(err);
                reject(err);
            });
        });
    }
    gettblinBoundMainoutbound(outerId, Wid) {
        return new Promise((resolve, reject) => {
            // this.dbName.open().then(() => { 
            let query = "SELECT * FROM 'tblInBoundMain' where OuterId='" + outerId + "' COLLATE NOCASE and WareHouseId='" + Wid + "'";
            //////console.log(query)
            this.dbName.executeSql(query, []).then((res) => {
                resolve(res);
            }).catch((err) => {
                //////console.log(err);
                reject(err);
            });
        });
    }
    gettblinBoundMainDetail(outerId) {
        return new Promise((resolve, reject) => {
            // this.dbName.open().then(() => { 
            let query = "SELECT * FROM 'tblInBoundDetail' where InnerId='" + outerId + "' COLLATE NOCASE";
            //////console.log(query)
            this.dbName.executeSql(query, []).then((res) => {
                resolve(res);
            }).catch((err) => {
                //////console.log(err);
                reject(err);
            });
        });
    }
    gettblinBoundMainDetailoutbound(outerId, Wid) {
        return new Promise((resolve, reject) => {
            // this.dbName.open().then(() => { 
            let query = "SELECT * FROM 'tblInBoundDetail' left join 'tblInBoundMain' on tblInBoundDetail.Header=tblInboundDetail.Header where tblInBoundDetail.InnerId='" + outerId + "' COLLATE NOCASE and tblInBoundDetail.WareHouseId='" + Wid + "'";
            //////console.log(query)
            this.dbName.executeSql(query, []).then((res) => {
                resolve(res);
            }).catch((err) => {
                //////console.log(err);
                reject(err);
            });
        });
    }
    getMaxHeadertblinboundMain() {
        return new Promise((resolve, reject) => {
            this.dbName.open().then(() => {
                let query = "SELECT * FROM 'tblInBoundMain' ORDER BY Header DESC  limit 1";
                this.dbName.executeSql(query, []).then((res) => {
                    resolve(res);
                }).catch((err) => {
                    reject(err);
                });
            });
        });
    }
    tblInBoundMainunique() {
        return new Promise((resolve, reject) => {
            let query = "CREATE IF NOT EXISTS  UNIQUE INDEX UQ__tblInBoundMain__000000000000000E ON tblInBoundMain (Header ASC)";
            this.dbName.executeSql(query, []).then((res) => {
                resolve(res);
            }).catch((err) => {
                reject(err);
            });
        });
    }
    //tblInBoundDetail table
    tblInBoundDetail() {
        return new Promise((resolve, reject) => {
            let query = "CREATE TABLE IF NOT EXISTS 'tblInBoundDetail' (Header TEXT,InnerId TEXT(15) NOT NULL,DetailId INTEGER,RType INTEGER,RDescription TEXT(100),RDate TEXT,RHeader TEXT(10),IsReturned INTEGER,ReturnDate TEXT)";
            this.dbName.executeSql(query, []).then((res) => {
                resolve(res);
            }).catch((err) => {
                reject(err);
            });
        });
    }
    inserttblInBoundDetail(header, innerid, detailid) {
        this.warehousedetails = JSON.parse(localStorage.getItem("warehouse"));
        return new Promise((resolve, reject) => {
            let query = "INSERT INTO tblInBoundDetail(Header,InnerId,DetailId) VALUES('" + header + "','" + innerid + "','" + detailid + "')";
            //console.log(query,"insertUsersdefault")
            this.dbName.executeSql(query, []).then((res) => {
                resolve(res);
            }).catch((err) => {
                reject(err);
            });
        });
    }
    gettblInBoundDetail(InnerId) {
        return new Promise((resolve, reject) => {
            // this.dbName.open().then(() => { 
            let query = "SELECT * FROM 'tblInBoundDetail' where InnerId='" + InnerId + "' COLLATE NOCASE";
            //////console.log(query)
            this.dbName.executeSql(query, []).then((res) => {
                resolve(res);
            }).catch((err) => {
                //////console.log(err);
                reject(err);
            });
        });
    }
    getdatafromtablinboundandinbounddetails(outerid, wid) {
        return new Promise((resolve, reject) => {
            let query = "SELECT * FROM 'tblInBoundMain' left join 'tblInBoundDetail' on tblInBoundMain.Header=tblInBoundDetail.Header  where tblInBoundMain.OuterId='" + outerid + "' COLLATE NOCASE and tblInBoundDetail.RType='1' or tblInBoundDetail.RType='2' and tblInBoundMain.WareHouseId='" + wid + "' ";
            this.dbName.executeSql(query, []).then((res) => {
                resolve(res);
            }).catch((err) => {
                reject(err);
            });
        });
    }
    getdatafromtablinboundandinbounddetailss(outerid) {
        return new Promise((resolve, reject) => {
            let query = "SELECT * FROM 'tblInBoundMain' left join 'tblInBoundDetail' on tblInBoundMain.Header=tblInBoundDetail.Header  where tblInBoundMain.OuterId='" + outerid + "' COLLATE NOCASE and tblInBoundDetail.RType='1' or tblInBoundDetail.RType='2'";
            this.dbName.executeSql(query, []).then((res) => {
                resolve(res);
            }).catch((err) => {
                reject(err);
            });
        });
    }
    getdatafromtablinboundandinbounddetails1(outerid) {
        return new Promise((resolve, reject) => {
            let query = "SELECT * FROM 'tblInBoundMain' left join 'tblInBoundDetail' on tblInBoundMain.Header=tblInBoundDetail.Header  where tblInBoundDetail.InnerId='" + outerid + "'  COLLATE NOCASE or tblInBoundMain.OuterId= '" + outerid + "'   COLLATE NOCASE";
            this.dbName.executeSql(query, []).then((res) => {
                resolve(res);
            }).catch((err) => {
                reject(err);
            });
        });
    }
    getheadercountininnerids(header) {
        return new Promise((resolve, reject) => {
            let query = "SELECT * FROM 'tblInBoundDetail'  where Header='" + header + "'";
            //console.log(query);
            this.dbName.executeSql(query, []).then((res) => {
                resolve(res);
            }).catch((err) => {
                reject(err);
            });
        });
    }
    checkininneridsinoutbound(OuterId) {
        return new Promise((resolve, reject) => {
            let query = "SELECT * FROM 'tblOutboundDetail'  where OuterId ='" + OuterId + "'";
            //console.log(query);
            this.dbName.executeSql(query, []).then((res) => {
                resolve(res);
            }).catch((err) => {
                reject(err);
            });
        });
    }
    getheaderInboundMain(header) {
        return new Promise((resolve, reject) => {
            let query = "SELECT * FROM 'tblInBoundMain'  where Header='" + header + "'";
            //console.log(query);
            this.dbName.executeSql(query, []).then((res) => {
                resolve(res);
            }).catch((err) => {
                reject(err);
            });
        });
    }
    getheadercountinpalletOuterids(header) {
        return new Promise((resolve, reject) => {
            let query = "SELECT * FROM 'tblPalletDetails'  where Header='" + header + "'";
            this.dbName.executeSql(query, []).then((res) => {
                resolve(res);
            }).catch((err) => {
                reject(err);
            });
        });
    }
    //tblOutBoundMain table
    tblOutBoundMain() {
        return new Promise((resolve, reject) => {
            let query = "CREATE TABLE IF NOT EXISTS 'tblOutBoundMain' (Header TEXT NOT NULL,SapId TEXT(100) NOT NULL,PickTEXT TEXT NOT NULL, TotalPallets INTEGER NOT NULL,TotalPackets INTEGER NOT NULL, TotalItems INTEGER NOT NULL,IsAccepted INTEGER,IsUpdated INTEGER,UserName TEXT(50),WareHouseId TEXT(20),StoreLocation TEXT(50))";
            this.dbName.executeSql(query, []).then((res) => {
                resolve(res);
            }).catch((err) => {
                reject(err);
            });
        });
    }
    inserttblOutBoundMain(data) {
        return new Promise((resolve, reject) => {
            let query = "INSERT INTO tblOutBoundMain(Header,SapId,PickText,TotalPallets,TotalPackets,TotalItems,IsAccepted,IsUpdated,UserName,WareHouseId,StoreLocation) VALUES('" + data.Header + "','" + data.SapId + "','" + data.PickText + "','" + data.TotalPallets + "','" + data.TotalPackets + "','" + data.TotalItems + "','0','" + data.IsUpdated + "','" + data.UserName + "','" + data.WareHouseId + "','" + data.StoreLocation + "')";
            //console.log(query);
            this.dbName.executeSql(query, []).then((res) => {
                resolve(res);
            }).catch((err) => {
                reject(err);
            });
        });
    }
    GettblOutBoundDetail(OuterId, Wid, Storelocation) {
        return new Promise((resolve, reject) => {
            let query = "select * from 'tblOutBoundDetail' left join 'tblOutBoundMain' on tblOutBoundMain.Header=tblOutBoundDetail.Header where tblOutBoundMain.StoreLocation='" + Storelocation + "' and  tblOutBoundMain.WareHouseId='" + Wid + "' and tblOutBoundDetail.OuterId='" + OuterId + "'  COLLATE NOCASE";
            this.dbName.executeSql(query, []).then((res) => {
                resolve(res);
            }).catch((err) => {
                reject(err);
            });
        });
    }
    //tblOutBoundDetail table
    tblOutBoundDetail() {
        return new Promise((resolve, reject) => {
            let query = "CREATE TABLE IF NOT EXISTS 'tblOutBoundDetail' (Header TEXT NOT NULL,OuterId TEXT(15) NOT NULL,OuterIdType INTEGER NOT NULL,DetailId INTEGER NOT NULL)";
            this.dbName.executeSql(query, []).then((res) => {
                resolve(res);
            }).catch((err) => {
                reject(err);
            });
        });
    }
    getOutBoundDetail(OuterId, WareHouseId) {
        console.log(WareHouseId);
        return new Promise((resolve, reject) => {
            let query = "SELECT * FROM 'tblOutBoundDetail' left join 'tblOutBoundMain' on tblOutBoundMain.Header=tblOutBoundDetail.Header  WHERE tblOutBoundMain.WareHouseId='" + WareHouseId + "' and tblOutBoundDetail.OuterId='" + OuterId + "' COLLATE NOCASE";
            this.dbName.executeSql(query, []).then((res) => {
                resolve(res);
            }).catch((err) => {
                reject(err);
            });
        });
    }
    inserttblOutboundDetail(header, outerid, outeridtype, detailid) {
        return new Promise((resolve, reject) => {
            let query = "INSERT INTO tblOutBoundDetail(Header,OuterId,OuterIdType,DetailId) VALUES('" + header + "','" + outerid + "','" + outeridtype + "','" + detailid + "')";
            //console.log(query,"insertUsersdefault")
            this.dbName.executeSql(query, []).then((res) => {
                resolve(res);
            }).catch((err) => {
                reject(err);
            });
        });
    }
    gettblOutBoundDetail(OuterId) {
        return new Promise((resolve, reject) => {
            // this.dbName.open().then(() => { 
            let query = "SELECT * FROM 'tblOutBoundDetail' where OuterId='" + OuterId + "'  COLLATE NOCASE";
            //////console.log(query)
            this.dbName.executeSql(query, []).then((res) => {
                resolve(res);
            }).catch((err) => {
                //////console.log(err);
                reject(err);
            });
        });
    }
    // tblPalletMain table
    tblPalletMain() {
        return new Promise((resolve, reject) => {
            let query = "CREATE TABLE IF NOT EXISTS 'tblPalletMain' (Header TEXT,PickTEXT TEXT NOT NULL,PalletId TEXT(15),WareHouseId TEXT(20),IsUpdated INTEGER,UserName TEXT(50),StoreLocation TEXT(50),IsReturned INTEGER,ReturnDate TEXT,STNNumber TEXT(20))";
            this.dbName.executeSql(query, []).then((res) => {
                resolve(res);
            }).catch((err) => {
                reject(err);
            });
        });
    }
    getdatafromtablpalletanddetails(outerid, Wid) {
        return new Promise((resolve, reject) => {
            let query = "SELECT * FROM 'tblPalletMain' left join 'tblPalletDetails' on tblPalletMain.Header=tblPalletDetails.Header  where tblPalletMain.PalletId='" + outerid + "' COLLATE NOCASE and tblPalletDetails.RType='1' or tblPalletDetails.RType='2' and tblPalletMain.WareHouseId='" + Wid + "'";
            this.dbName.executeSql(query, []).then((res) => {
                resolve(res);
            }).catch((err) => {
                reject(err);
            });
        });
    }
    getdatafromtablpalletanddetails1(outerid, Wid) {
        return new Promise((resolve, reject) => {
            let query = "SELECT * FROM 'tblPalletMain' left join 'tblPalletDetails' on tblPalletMain.Header=tblPalletDetails.Header  where tblPalletMain.PalletId='" + outerid + "' and tblPalletMain.WareHouseId='" + Wid + "'";
            console.log(query);
            this.dbName.executeSql(query, []).then((res) => {
                resolve(res);
            }).catch((err) => {
                reject(err);
            });
        });
    }
    inserttblpalletmain(header, picktext, outerid, wid, username, storelocation, isupdated) {
        return new Promise((resolve, reject) => {
            let query = "INSERT INTO tblPalletMain(Header,PickTEXT,PalletId,WareHouseId,IsUpdated,UserName,StoreLocation) VALUES('" + header + "','" + picktext + "','" + outerid + "','" + wid + "','" + isupdated + "', '" + username + "','" + storelocation + "')";
            //console.log(query,"insertUsersdefault")
            this.dbName.executeSql(query, []).then((res) => {
                resolve(res);
            }).catch((err) => {
                reject(err);
            });
        });
    }
    gettblPalletMain(outerId) {
        return new Promise((resolve, reject) => {
            let query = "SELECT * FROM 'tblPalletMain' where PalletId='" + outerId + "' COLLATE NOCASE";
            this.dbName.executeSql(query, []).then((res) => {
                resolve(res);
            }).catch((err) => {
                reject(err);
            });
        });
    }
    gettblPalletMainsearch(outerId, Wid) {
        return new Promise((resolve, reject) => {
            let query = "SELECT * FROM 'tblPalletMain' where WareHouseId='" + Wid + "' and PalletId='" + outerId + "' COLLATE NOCASE";
            this.dbName.executeSql(query, []).then((res) => {
                resolve(res);
            }).catch((err) => {
                reject(err);
            });
        });
    }
    gettblPalletMainsearch1(Header) {
        return new Promise((resolve, reject) => {
            let query = "SELECT * FROM 'tblPalletDetails' where Header='" + Header + "'";
            this.dbName.executeSql(query, []).then((res) => {
                resolve(res);
            }).catch((err) => {
                reject(err);
            });
        });
    }
    getdatafromtablinboundandsearch(outerid, Wid) {
        return new Promise((resolve, reject) => {
            let query = "SELECT * FROM 'tblInBoundMain' where  WareHouseId='" + Wid + "' and OuterId= '" + outerid + "' COLLATE NOCASE";
            this.dbName.executeSql(query, []).then((res) => {
                resolve(res);
            }).catch((err) => {
                reject(err);
            });
        });
    }
    getdatafromtablinboundandsearch1(outerid, Wid) {
        return new Promise((resolve, reject) => {
            let query = "SELECT * FROM 'tblInBoundDetail' left join 'tblInBoundMain' where  tblInBoundMain.WareHouseId='" + Wid + "' and tblInBoundDetail.InnerId= '" + outerid + "' COLLATE NOCASE";
            this.dbName.executeSql(query, []).then((res) => {
                resolve(res);
            }).catch((err) => {
                reject(err);
            });
        });
    }
    getdatafromdetailsheader(Header) {
        return new Promise((resolve, reject) => {
            let query = "SELECT * FROM 'tblInBoundDetail' where Header='" + Header + "'";
            this.dbName.executeSql(query, []).then((res) => {
                resolve(res);
            }).catch((err) => {
                reject(err);
            });
        });
    }
    gettblPalletMainpalletid(Header) {
        return new Promise((resolve, reject) => {
            let query = "SELECT * FROM 'tblPalletMain' where Header='" + Header + "'";
            this.dbName.executeSql(query, []).then((res) => {
                resolve(res);
            }).catch((err) => {
                reject(err);
            });
        });
    }
    gettblPalletMainoutbound(outerId, Wid) {
        return new Promise((resolve, reject) => {
            let query = "SELECT * FROM 'tblPalletMain' where PalletId='" + outerId + "' COLLATE NOCASE and WareHouseId='" + Wid + "' COLLATE NOCASE";
            this.dbName.executeSql(query, []).then((res) => {
                resolve(res);
            }).catch((err) => {
                reject(err);
            });
        });
    }
    //kumar 2022-07-29
    gettblPalletdata(outerId, Wid, SapId, date) {
        return new Promise((resolve, reject) => {
            let query = "select distinct '" + SapId + "' as SapID, PalletId,tblInBoundMain.OuterId,InnerId,'" + date + "' as date from tblPalletMain Inner Join tblPalletDetails on tblPalletDetails.Header = tblPalletMain.Header Inner Join tblInBoundMain on tblInBoundMain.OuterId = tblPalletDetails.OuterId Inner Join tblInBoundDetail on tblInBoundDetail.Header = tblInBoundMain.Header where tblPalletMain.PalletId ='" + outerId + "' and tblPalletMain.WareHouseId ='" + Wid + "' COLLATE NOCASE";
            this.dbName.executeSql(query, []).then((res) => {
                resolve(res);
            }).catch((err) => {
                reject(err);
            });
        });
    }
    gettblPalletMainDetail(outerId) {
        return new Promise((resolve, reject) => {
            let query = "SELECT * FROM 'tblPalletDetails' where OuterId='" + outerId + "' COLLATE NOCASE";
            this.dbName.executeSql(query, []).then((res) => {
                resolve(res);
            }).catch((err) => {
                reject(err);
            });
        });
    }
    gettblPalletMainDetailoutbound(outerId, Wid) {
        return new Promise((resolve, reject) => {
            let query = "SELECT * FROM 'tblPalletDetails' left join 'tblPalletMain' on tblPalletMain.Header=tblPalletDetails.Header where tblPalletDetails.OuterId='" + outerId + "' and tblPalletMain.WareHouseId='" + Wid + "' COLLATE NOCASE";
            this.dbName.executeSql(query, []).then((res) => {
                resolve(res);
            }).catch((err) => {
                reject(err);
            });
        });
    }
    getdatatbloutboundmainanddetails(outerId) {
        return new Promise((resolve, reject) => {
            let query = "SELECT * FROM 'tblOutBoundDetail' where OuterId='" + outerId + "' COLLATE NOCASE";
            this.dbName.executeSql(query, []).then((res) => {
                resolve(res);
            }).catch((err) => {
                reject(err);
            });
        });
    }
    gettblPalletMainandRtpe(outerId, WareHouseId) {
        return new Promise((resolve, reject) => {
            let query = "select * from 'tblPalletMain' left Join 'tblPalletDetails'  on tblPalletMain.Header=tblPalletDetails.Header where WareHouseId='" + WareHouseId + "' and PalletId='" + outerId + "' COLLATE NOCASE and Rtype='4'";
            this.dbName.executeSql(query, []).then((res) => {
                resolve(res);
            }).catch((err) => {
                reject(err);
            });
        });
    }
    gettblInBoundMainandRtpe(outerId, WareHouseId) {
        return new Promise((resolve, reject) => {
            let query = "select * from 'tblInBoundMain' left Join 'tblInBoundDetail'  on tblInBoundMain.Header=tblInBoundDetail.Header where WareHouseId='" + WareHouseId + "' and OuterId='" + outerId + "' COLLATE NOCASE and Rtype='4'";
            this.dbName.executeSql(query, []).then((res) => {
                resolve(res);
            }).catch((err) => {
                reject(err);
            });
        });
    }
    updatePalletMain(Wid) {
        return new Promise((resolve, reject) => {
            let query = "UPDATE 'tblPalletMain' SET IsUpdated='1' WHERE IsUpdated='0' and WareHouseId='" + Wid + "'";
            this.dbName.executeSql(query, []).then((res) => {
                resolve(res);
            }).catch((err) => {
                reject(err);
            });
        });
    }
    updatePalletMainonebyone(Wid, Header) {
        return new Promise((resolve, reject) => {
            let query = "UPDATE 'tblPalletMain' SET IsUpdated='1' WHERE IsUpdated='0' and WareHouseId='" + Wid + "' and  Header='" + Header + "'";
            this.dbName.executeSql(query, []).then((res) => {
                resolve(res);
            }).catch((err) => {
                reject(err);
            });
        });
    }
    updateOutBoundMain(Wid) {
        return new Promise((resolve, reject) => {
            let query = "UPDATE 'tblOutBoundMain' SET IsUpdated='1' WHERE IsUpdated='0' and WareHouseId='" + Wid + "'";
            console.log(query);
            this.dbName.executeSql(query, []).then((res) => {
                resolve(res);
            }).catch((err) => {
                reject(err);
            });
        });
    }
    updateOutBoundMainonebyone(Wid, Header) {
        return new Promise((resolve, reject) => {
            let query = "UPDATE 'tblOutBoundMain' SET IsUpdated='1' WHERE IsUpdated='0' and WareHouseId='" + Wid + "' and Header='" + Header + "'";
            console.log(query);
            this.dbName.executeSql(query, []).then((res) => {
                resolve(res);
            }).catch((err) => {
                reject(err);
            });
        });
    }
    //  tblPalletDetails table
    tblPalletDetails() {
        return new Promise((resolve, reject) => {
            let query = "CREATE TABLE IF NOT EXISTS 'tblPalletDetails' (Header TEXT,OuterId TEXT(15) NOT NULL,DetailId INTEGER,RType INTEGER,RDescription TEXT(100),RDate TEXT,RHeader TEXT(10))";
            this.dbName.executeSql(query, []).then((res) => {
                resolve(res);
            }).catch((err) => {
                reject(err);
            });
        });
    }
    inserttblPalletDetails(Header, OuterId, DetailId) {
        return new Promise((resolve, reject) => {
            let query = "INSERT INTO tblPalletDetails(Header,OuterId,DetailId) VALUES('" + Header + "','" + OuterId + "','" + DetailId + "')";
            //console.log(query,"insertUsersdefault")
            this.dbName.executeSql(query, []).then((res) => {
                resolve(res);
            }).catch((err) => {
                reject(err);
            });
        });
    }
    getPalletDetails(outerid) {
        return new Promise((resolve, reject) => {
            let query = "SELECT * FROM 'tblPalletDetails' WHERE OuterId='" + outerid + "'  COLLATE NOCASE";
            this.dbName.executeSql(query, []).then((res) => {
                resolve(res);
            }).catch((err) => {
                reject(err);
            });
        });
    }
    getPalletDetailsheader(Header) {
        return new Promise((resolve, reject) => {
            let query = "SELECT * FROM 'tblPalletMain' WHERE Header='" + Header + "'";
            this.dbName.executeSql(query, []).then((res) => {
                resolve(res);
            }).catch((err) => {
                reject(err);
            });
        });
    }
    fororderdetailsPalletDetails(Header) {
        return new Promise((resolve, reject) => {
            let query = "SELECT OuterId FROM 'tblPalletDetails' WHERE Header='" + Header + "'  COLLATE NOCASE";
            this.dbName.executeSql(query, []).then((res) => {
                resolve(res);
            }).catch((err) => {
                reject(err);
            });
        });
    }
    fororderdetailsPalletMain(Header) {
        return new Promise((resolve, reject) => {
            let query = "SELECT * FROM 'tblPalletMain' WHERE Header='" + Header + "'";
            this.dbName.executeSql(query, []).then((res) => {
                resolve(res);
            }).catch((err) => {
                reject(err);
            });
        });
    }
    fororderdetailsInboundDetails(Header) {
        return new Promise((resolve, reject) => {
            let query = "SELECT * FROM 'tblInBoundDetail' WHERE Header='" + Header + "'";
            this.dbName.executeSql(query, []).then((res) => {
                resolve(res);
            }).catch((err) => {
                reject(err);
            });
        });
    }
    checkInboundDetailsinouttable(Header) {
        return new Promise((resolve, reject) => {
            let query = "SELECT * FROM 'TbloutboundDetail' WHERE Outerid in ( select InnerId from TblInboundDetail where Header = '" + Header + "') COLLATE NOCASE";
            this.dbName.executeSql(query, []).then((res) => {
                resolve(res);
            }).catch((err) => {
                reject(err);
            });
        });
    }
    fororderdetailsInBoundMain(Header) {
        return new Promise((resolve, reject) => {
            let query = "SELECT * FROM 'tblInBoundMain' WHERE Header='" + Header + "'";
            this.dbName.executeSql(query, []).then((res) => {
                resolve(res);
            }).catch((err) => {
                reject(err);
            });
        });
    }
    //  fororderdetailsOutBoundMain(WareHouseId){
    //   return new Promise((resolve, reject) => {
    //     let query = "SELECT * FROM 'tblOutBoundDetail' left join 'tblOutBoundMain' on tblOutBoundMain.Header=tblOutBoundDetail.Header where tblOutBoundMain.WareHouseId='"+WareHouseId+"'";
    //            this.dbName.executeSql(query,[]).then((res) => {
    //       resolve(res);  
    //     }).catch((err) => {
    //       reject(err);
    //     })  
    //  })
    //  }  
    // kumar 28-07-2022
    fororderdetailsOutBoundMain(WareHouseId, Outerid) {
        return new Promise((resolve, reject) => {
            let query = "SELECT * FROM 'tblOutBoundDetail' left join 'tblOutBoundMain' on tblOutBoundMain.Header=tblOutBoundDetail.Header where tblOutBoundMain.WareHouseId='" + WareHouseId + "' and tblOutBoundDetail.Outerid = '" + Outerid + "'";
            this.dbName.executeSql(query, []).then((res) => {
                resolve(res);
            }).catch((err) => {
                reject(err);
            });
        });
    }
    fororderdetailsOutBoundMaind(WareHouseId, Header) {
        return new Promise((resolve, reject) => {
            let query = "SELECT * FROM 'tblOutBoundDetail' Inner Join 'tblOutBoundMain' on tblOutBoundMain.Header=tblOutBoundDetail.Header where tblOutBoundMain.WareHouseId='" + WareHouseId + "' and tblOutBoundDetail.Outerid in (Select OuterId From tblPalletDetails where Header = '" + Header + "') ";
            this.dbName.executeSql(query, []).then((res) => {
                resolve(res);
            }).catch((err) => {
                reject(err);
            });
        });
    }
    getPalletDetailscheckrtype(outerid) {
        return new Promise((resolve, reject) => {
            let query = "SELECT * FROM 'tblPalletDetails' WHERE Rtype='1' 0r Rtype='2' and OuterId='" + outerid + "' COLLATE NOCASE";
            this.dbName.executeSql(query, []).then((res) => {
                resolve(res);
            }).catch((err) => {
                reject(err);
            });
        });
    }
    getInboundData(outerid, WareHouseId, SapId) {
        return new Promise((resolve, reject) => {
            let query = "SELECT OuterId,InnerId," + SapId + " as SapID," + new Date() + " as date,'null' as PalletId FROM 'tblInBoundDetail' inner join 'tblInBoundMain' on tblInBoundMain.header=tblInBoundDetail.header where OuterId='" + outerid + "' and tblInBoundMain.WareHouseId='" + WareHouseId + "' COLLATE NOCASE";
            this.dbName.executeSql(query, []).then((res) => {
                resolve(res);
            }).catch((err) => {
                reject(err);
            });
        });
    }
    deletePalletDetailsData(Header) {
        return new Promise((resolve, reject) => {
            let query = "DELETE FROM 'tblPalletDetails' WHERE Header='" + Header + "'";
            //console.log(query,"insertUsersdefault")
            this.dbName.executeSql(query, []).then((res) => {
                resolve(res);
            }).catch((err) => {
                reject(err);
            });
        });
    }
    deletePalletMainData(Header) {
        return new Promise((resolve, reject) => {
            let query = "DELETE FROM 'tblPalletMain' WHERE Header='" + Header + "'";
            //console.log(query,"insertUsersdefault")
            this.dbName.executeSql(query, []).then((res) => {
                resolve(res);
            }).catch((err) => {
                reject(err);
            });
        });
    }
    //  tblBreakages table
    tblBreakages() {
        return new Promise((resolve, reject) => {
            let query = "CREATE TABLE IF NOT EXISTS 'tblBreakages' (BreakageId TEXT(15),BreakageType INTEGER,InnerId TEXT(20),PickTEXT TEXT NOT NULL)";
            this.dbName.executeSql(query, []).then((res) => {
                resolve(res);
            }).catch((err) => {
                reject(err);
            });
        });
    }
    //  tbloutboundstoreate table
    tbloutboundstoreate() {
        return new Promise((resolve, reject) => {
            let query = "CREATE TABLE IF NOT EXISTS 'tbloutboundstoreate' (sapid INTEGER,palletid TEXT(15) collate nocase,outerid TEXT(15) collate nocase,innerid TEXT(15) collate nocase,date TEXT(100) NOT NULL)";
            this.dbName.executeSql(query, []).then((res) => {
                resolve(res);
            }).catch((err) => {
                console.log(err);
                reject(err);
            });
        });
    }
    //  tbloutboundstoreate table
    getsaplocaldata(sapid) {
        return new Promise((resolve, reject) => {
            // let query = "select distinct palletid as OutboundId,'pallet' as type from tbloutboundstoreate where sapid = '"+sapid+"' and palletid is not null union all select distinct outerid as OutboundId,'case' as type from tbloutboundstoreate where sapid = '"+sapid+"' and palletid is null";
            //       this.dbName.executeSql(query,[]).then((res) => {
            let query = " select * from (select DISTINCT outerid as 'OutboundId','case' as 'type' from tbloutboundstoreate where sapid = '" + sapid + "' and (palletid is null or palletid = 'undefined') UNION ALL select distinct palletid as 'OutboundId','pallet' as 'type' from tbloutboundstoreate where sapid = '" + sapid + "') z where z.OutboundId <> 'undefined'";
            this.dbName.executeSql(query, []).then((res) => {
                resolve(res);
            }).catch((err) => {
                console.log(err);
                reject(err);
            });
        });
    }
    palletcount(sapid) {
        return new Promise((resolve, reject) => {
            let query = "select * from (Select DISTINCT palletid from tbloutboundstoreate where sapid = '" + sapid + "' and (palletid is not null or palletid != 'undefined')) z where z.palletid <> 'undefined' ";
            // let query = "Select palletid from tbloutboundstoreate ";
            this.dbName.executeSql(query, []).then((res) => {
                resolve(res);
                console.log(res, 'palltC');
            }).catch((err) => {
                console.log(err, 'errPalltCnt');
                reject(err);
            });
        });
    }
    casecount(sapid) {
        return new Promise((resolve, reject) => {
            let query = "Select DISTINCT outerid as palletid from tbloutboundstoreate where sapid = '" + sapid + "' and palletid is not null";
            // let query = "Select outerid as palletid from tbloutboundstoreate ";
            this.dbName.executeSql(query, []).then((res) => {
                resolve(res);
                console.log(res, 'caseC');
            }).catch((err) => {
                console.log(err);
                reject(err);
            });
        });
    }
    getlocalstoredata(sapid, outerId) {
        return new Promise((resolve, reject) => {
            // this.dbName.executeSql("DELETE FROM 'tbloutboundstoreate'",[]).then((resdel) => {
            let query = "SELECT * FROM 'tbloutboundstoreate' where sapid = '" + sapid + "' and (palletid='" + outerId + "' or outerid = '" + outerId + "' or innerid = '" + outerId + "')  COLLATE NOCASE";
            this.dbName.executeSql(query, []).then((res) => {
                resolve(res);
            }).catch((err) => {
                reject(err);
            });
            //  })
        });
    }
    deletelocalstoredata(sapid, outerId) {
        return new Promise((resolve, reject) => {
            // this.dbName.executeSql("DELETE FROM 'tbloutboundstoreate'",[]).then((resdel) => {
            let query = "DELETE FROM 'tbloutboundstoreate' where sapid = '" + sapid + "' and (palletid='" + outerId + "' or outerid = '" + outerId + "' or innerid = '" + outerId + "')  COLLATE NOCASE";
            this.dbName.executeSql(query, []).then((res) => {
                resolve(res);
            }).catch((err) => {
                reject(err);
            });
            //  })
        });
    }
    ////////TEst
    getlocalstoredataN(sapid, outerId) {
        return new Promise((resolve, reject) => {
            let query = "SELECT * FROM 'tbloutboundstoreate' ";
            this.dbName.executeSql(query, []).then((res) => {
                resolve(res);
            }).catch((err) => {
                reject(err);
            });
            //  })
        });
    }
    inslocalstoredata(rows) {
        let row_data = [];
        for (var i = 0; i < rows.length; i++) {
            row_data.push("('" + rows.item(i).SapID + "','" + rows.item(i).PalletId + "','" + rows.item(i).OuterId + "','" + rows.item(i).InnerId + "','" + rows.item(i).date + "')");
        }
        let t = row_data.join(",");
        return new Promise((resolve, reject) => {
            let query = "INSERT INTO tbloutboundstoreate(sapid,palletid,outerid,innerid,date) VALUES" + t + "";
            console.log(query, "-tbloutboundstoreate");
            this.dbName.executeSql(query, []).then((res) => {
                resolve(res);
                console.log(res, 'swam-res');
            }).catch((err) => {
                console.log(err, 'swam');
                reject(err);
            });
        });
    }
    inslocalstoredata2(rows) {
        let row_data = [];
        for (var i = 0; i < rows.length; i++) {
            row_data.push("('" + rows[i].Sapid + "','" + rows[i].PalletId + "','" + rows[i].OuterId + "','" + rows[i].InnerId + "','" + rows[i].Date + "')");
        }
        let t = row_data.join(",");
        return new Promise((resolve, reject) => {
            let query = "INSERT INTO tbloutboundstoreate(sapid,palletid,outerid,innerid,date) VALUES" + t + "";
            console.log(query, "-tbloutboundstoreate");
            this.dbName.executeSql(query, []).then((res) => {
                console.log(res);
                resolve(res);
            }, (err) => {
                console.log(err);
            }).catch((err) => {
                console.log(err);
                reject(err);
            });
        });
    }
    //  inslocalstoredata(sapid,palletid,outerid,innerid,date){
    //   return new Promise((resolve, reject) => {
    //     let query = "INSERT INTO tbloutboundstoreate(sapid,palletid,outerid,innerid,date) VALUES('"+sapid+"','"+palletid+"','"+outerid+"','"+innerid+"','"+date+"')";
    //            this.dbName.executeSql(query,[]).then((res) => {
    //       resolve(res);  
    //     }).catch((err) => {
    //       reject(err);
    //     })  
    //  })
    //  }
    InserttblBreakages(BreakageId, Date, Type, InnerId) {
        return new Promise((resolve, reject) => {
            let query = "INSERT INTO tblBreakages(BreakageId,BreakageType,PickTEXT,InnerId) VALUES('" + BreakageId + "','" + Type + "','" + Date + "','" + InnerId + "')";
            this.dbName.executeSql(query, []).then((res) => {
                resolve(res);
            }).catch((err) => {
                reject(err);
            });
        });
    }
    InserttblBreakages1(BreakageId, Date, InnerId) {
        return new Promise((resolve, reject) => {
            let query = "INSERT INTO tblBreakages(BreakageId,BreakageType,PickTEXT,InnerId) VALUES('" + BreakageId + "','case','" + Date + "','" + InnerId + "')";
            this.dbName.executeSql(query, []).then((res) => {
                resolve(res);
            }).catch((err) => {
                reject(err);
            });
        });
    }
    gettblBreakages(outerId) {
        return new Promise((resolve, reject) => {
            let query = "SELECT * FROM 'tblBreakages' where BreakageId='" + outerId + "'  COLLATE NOCASE";
            this.dbName.executeSql(query, []).then((res) => {
                resolve(res);
            }).catch((err) => {
                reject(err);
            });
        });
    }
    //server upload pending count calculation
    getcountofserveruploadinboundmain(WareHouseId) {
        return new Promise((resolve, reject) => {
            this.dbName.open().then(() => {
                let query = "SELECT COUNT(*) as count FROM 'tblInBoundMain' where IsUpdated='0' and WareHouseId='" + WareHouseId + "'";
                this.dbName.executeSql(query, []).then((res) => {
                    resolve(res);
                }).catch((err) => {
                    ////////console.log(err);
                    reject(err);
                });
            });
        });
    }
    getcountofserveruploadpalletdmain(WareHouseId) {
        return new Promise((resolve, reject) => {
            this.dbName.open().then(() => {
                let query = "SELECT COUNT(*) as count FROM 'tblPalletMain' where IsUpdated='0' and WareHouseId='" + WareHouseId + "'";
                this.dbName.executeSql(query, []).then((res) => {
                    resolve(res);
                }).catch((err) => {
                    ////////console.log(err);
                    reject(err);
                });
            });
        });
    }
    getcountofserveruploadoutboundmain(WareHouseId) {
        return new Promise((resolve, reject) => {
            this.dbName.open().then(() => {
                let query = "SELECT COUNT(*) as count FROM 'tblOutBoundMain' where IsUpdated='0' and WareHouseId='" + WareHouseId + "'";
                this.dbName.executeSql(query, []).then((res) => {
                    resolve(res);
                }).catch((err) => {
                    ////////console.log(err);
                    reject(err);
                });
            });
        });
    }
    //getting server upload records
    getdatafrominboundmainanddetails(WareHouseId) {
        return new Promise((resolve, reject) => {
            let query = "SELECT * FROM 'tblInBoundMain' where IsUpdated='0' and WareHouseId='" + WareHouseId + "'";
            this.dbName.executeSql(query, []).then((res) => {
                resolve(res);
            }).catch((err) => {
                reject(err);
            });
        });
    }
    getdatafrominboundmainanddetails1(header) {
        return new Promise((resolve, reject) => {
            let query = "SELECT * FROM 'tblInBoundDetail' where Header='" + header + "'";
            this.dbName.executeSql(query, []).then((res) => {
                resolve(res);
            }).catch((err) => {
                reject(err);
            });
        });
    }
    getdatafrompalletmainanddetails(WareHouseId) {
        return new Promise((resolve, reject) => {
            let query = "SELECT * FROM 'tblPalletMain'  where IsUpdated='0' and WareHouseId='" + WareHouseId + "'";
            this.dbName.executeSql(query, []).then((res) => {
                resolve(res);
            }).catch((err) => {
                reject(err);
            });
        });
    }
    getdatafrompalletmainanddetails1(header) {
        return new Promise((resolve, reject) => {
            let query = "SELECT * FROM 'tblPalletDetails' where Header='" + header + "'";
            this.dbName.executeSql(query, []).then((res) => {
                resolve(res);
            }).catch((err) => {
                reject(err);
            });
        });
    }
    getdatafromoutboundmainanddetails(WareHouseId) {
        return new Promise((resolve, reject) => {
            let query = "SELECT * FROM 'tblOutBoundMain' where IsUpdated='0' and WareHouseId='" + WareHouseId + "'";
            this.dbName.executeSql(query, []).then((res) => {
                resolve(res);
            }).catch((err) => {
                reject(err);
            });
        });
    }
    getdatafromoutboundmainanddetails1(header) {
        return new Promise((resolve, reject) => {
            let query = "SELECT * FROM 'tblOutBoundDetail' where Header='" + header + "'";
            this.dbName.executeSql(query, []).then((res) => {
                resolve(res);
            }).catch((err) => {
                reject(err);
            });
        });
    }
    // reports 
    inboundregister(value, value1, Wid) {
        return new Promise((resolve, reject) => {
            let query = "SELECT * FROM 'tblInBoundMain' left join 'tblProducts' on tblProducts.ProductId=tblInBoundMain.ItemId  where  tblInBoundMain.WareHouseId='" + Wid + "' and tblInBoundMain.PickDate >= '" + value + "' and tblInBoundMain.PickDate <= '" + value1 + "'";
            this.dbName.executeSql(query, []).then((res) => {
                resolve(res);
            }).catch((err) => {
                reject(err);
            });
        });
    }
    palletregister(value, value1, Wid) {
        return new Promise((resolve, reject) => {
            let query = "SELECT * FROM 'tblPalletMain' where  WareHouseId='" + Wid + "' and  PickTEXT >= '" + value + "' and PickTEXT <= '" + value1 + "'";
            this.dbName.executeSql(query, []).then((res) => {
                resolve(res);
            }).catch((err) => {
                reject(err);
            });
        });
    }
    outBoundregister(value, value1, Wid) {
        return new Promise((resolve, reject) => {
            let query = "SELECT * FROM 'tblOutBoundMain' where   WareHouseId='" + Wid + "' and PickTEXT >= '" + value + "' and PickTEXT <= '" + value1 + "'";
            this.dbName.executeSql(query, []).then((res) => {
                resolve(res);
            }).catch((err) => {
                reject(err);
            });
        });
    }
    breakageregister(value, value1, Wid) {
        return new Promise((resolve, reject) => {
            let query = "SELECT * FROM 'tblBreakages' where WareHouseId='" + Wid + "' and PickTEXT >= '" + value + "' and PickTEXT <= '" + value1 + "'";
            this.dbName.executeSql(query, []).then((res) => {
                resolve(res);
            }).catch((err) => {
                reject(err);
            });
        });
    }
    // outbound cancellation
    outBoundcancelationgetdata(Wid, sapid) {
        return new Promise((resolve, reject) => {
            let query = "SELECT * FROM 'tblOutBoundMain' where WareHouseId='" + Wid + "' and SapId='" + sapid + "'";
            this.dbName.executeSql(query, []).then((res) => {
                resolve(res);
            }).catch((err) => {
                reject(err);
            });
        });
    }
    outBoundcancelationdelete(Header) {
        return new Promise((resolve, reject) => {
            let query = "DELETE FROM 'tblOutBoundMain' where Header='" + Header + "'";
            this.dbName.executeSql(query, []).then((res) => {
                resolve(res);
            }).catch((err) => {
                reject(err);
            });
        });
    }
    outBoundcancelationdelete1(Header) {
        return new Promise((resolve, reject) => {
            let query = "DELETE FROM 'tblOutBoundDetail' where Header='" + Header + "'";
            this.dbName.executeSql(query, []).then((res) => {
                resolve(res);
            }).catch((err) => {
                reject(err);
            });
        });
    }
    // excess set-off
    outBoundcheckingexcess(sapid, wid) {
        return new Promise((resolve, reject) => {
            let query = "SELECT * FROM 'tblOutBoundMain' where WareHouseId='" + wid + "' and SapId='" + sapid + "'";
            this.dbName.executeSql(query, []).then((res) => {
                resolve(res);
            }).catch((err) => {
                reject(err);
            });
        });
    }
    outBoundcheckingexcessheader(Header) {
        return new Promise((resolve, reject) => {
            let query = "SELECT * FROM 'tblOutBoundDetail' where Header='" + Header + "'";
            this.dbName.executeSql(query, []).then((res) => {
                resolve(res);
            }).catch((err) => {
                reject(err);
            });
        });
    }
    palletmainexcesschecking(Outerid) {
        return new Promise((resolve, reject) => {
            let query = "SELECT * FROM 'tblPalletMain' left join 'tblPalletDetails' on tblPalletMain.Header=tblPalletDetails.Header where tblPalletMain.PalletId='" + Outerid + "' and tblPalletDetails.RType='4'";
            this.dbName.executeSql(query, []).then((res) => {
                resolve(res);
            }).catch((err) => {
                reject(err);
            });
        });
    }
    palletdetailsexcesschecking(Outerid) {
        return new Promise((resolve, reject) => {
            let query = "SELECT * FROM 'tblPalletDetails' left join 'tblPalletMain' on tblPalletMain.Header=tblPalletDetails.Header where tblPalletDetails.OuterId='" + Outerid + "' and tblPalletDetails.RType='4'";
            this.dbName.executeSql(query, []).then((res) => {
                resolve(res);
            }).catch((err) => {
                reject(err);
            });
        });
    }
    inboundmainexcesschecking(Outerid) {
        return new Promise((resolve, reject) => {
            // let query = "SELECT * FROM 'tblInBoundMain' left join 'tblInBoundDetail' on tblInBoundMain.Header=tblInBoundDetail.Header where tblInBoundMain.OuterId='"+Outerid+"' and tblInBoundDetail.RType='4'"; 
            let query = "SELECT * FROM 'tblInBoundMain' left join 'tblInBoundDetail' on tblInBoundMain.Header=tblInBoundDetail.Header where tblInBoundMain.OuterId='" + Outerid + "' and tblInBoundDetail.RType='4'";
            this.dbName.executeSql(query, []).then((res) => {
                resolve(res);
            }).catch((err) => {
                reject(err);
            });
        });
    }
    inbounddetailsexcesschecking(Outerid) {
        return new Promise((resolve, reject) => {
            let query = "SELECT * FROM 'tblInBoundDetail' left join 'tblInBoundMain' on tblInBoundMain.Header=tblInBoundDetail.Header where tblInBoundDetail.InnerId='" + Outerid + "' and tblInBoundDetail.RType='4'";
            this.dbName.executeSql(query, []).then((res) => {
                resolve(res);
            }).catch((err) => {
                reject(err);
            });
        });
    }
    updateinboundrtypeandstnnumber(STNNo, Header) {
        return new Promise((resolve, reject) => {
            let query = "UPDATE  'tblInBoundMain' SET STNNumber='" + STNNo + "' where Header='" + Header + "' ";
            this.dbName.executeSql(query, []).then((res) => {
                resolve(res);
            }).catch((err) => {
                reject(err);
            });
        });
    }
    updateinboundrtypeand4(Header) {
        return new Promise((resolve, reject) => {
            let query = "UPDATE  'tblInBoundDetail' SET RType='0' where RType='4' and Header='" + Header + "' ";
            this.dbName.executeSql(query, []).then((res) => {
                resolve(res);
            }).catch((err) => {
                reject(err);
            });
        });
    }
    updatepalletrtypeandstnnumber(STNNo, Header) {
        return new Promise((resolve, reject) => {
            let query = "UPDATE  'tblPalletMain' SET STNNumber='" + STNNo + "' where Header='" + Header + "' ";
            this.dbName.executeSql(query, []).then((res) => {
                resolve(res);
            }).catch((err) => {
                reject(err);
            });
        });
    }
    updatePalletrtypeand4(Header) {
        return new Promise((resolve, reject) => {
            let query = "UPDATE  'tblPalletDetails' SET RType='0' where RType='4' and Header='" + Header + "' ";
            this.dbName.executeSql(query, []).then((res) => {
                resolve(res);
            }).catch((err) => {
                reject(err);
            });
        });
    }
    //excess-short
    getexcessshortinbound(Wid) {
        return new Promise((resolve, reject) => {
            let query = "SELECT * FROM 'tblInBoundMain'  where WareHouseId='" + Wid + "'";
            this.dbName.executeSql(query, []).then((res) => {
                resolve(res);
            }).catch((err) => {
                reject(err);
            });
        });
    }
    getexcessshortinbounddetails(Header) {
        return new Promise((resolve, reject) => {
            let query = "SELECT * FROM 'tblInBoundDetail'  where  RType='4' and Header='" + Header + "'";
            this.dbName.executeSql(query, []).then((res) => {
                resolve(res);
            }).catch((err) => {
                reject(err);
            });
        });
    }
    getexcessshortpallet(Wid) {
        return new Promise((resolve, reject) => {
            let query = "SELECT * FROM 'tblPalletMain'  where WareHouseId='" + Wid + "'";
            this.dbName.executeSql(query, []).then((res) => {
                resolve(res);
            }).catch((err) => {
                reject(err);
            });
        });
    }
    getexcessshortpalletdetails(Header) {
        return new Promise((resolve, reject) => {
            let query = "SELECT * FROM 'tblPalletDetails'  where  RType='4' and Header='" + Header + "'";
            this.dbName.executeSql(query, []).then((res) => {
                resolve(res);
            }).catch((err) => {
                reject(err);
            });
        });
    }
    updateexcessinbound(Header) {
        return new Promise((resolve, reject) => {
            let query = "update 'tblInBoundDetail' set RType='0' where  RType='4' and Header='" + Header + "'";
            this.dbName.executeSql(query, []).then((res) => {
                resolve(res);
            }).catch((err) => {
                reject(err);
            });
        });
    }
    updateexcessPallet(Header) {
        return new Promise((resolve, reject) => {
            let query = "update 'tblPalletDetails' set RType='0' where  RType='4' and Header='" + Header + "'";
            this.dbName.executeSql(query, []).then((res) => {
                resolve(res);
            }).catch((err) => {
                reject(err);
            });
        });
    }
    getcountofproducts() {
        return new Promise((resolve, reject) => {
            this.dbName.open().then(() => {
                let query = "SELECT COUNT(*) as count FROM 'tblProducts'";
                this.dbName.executeSql(query, []).then((res) => {
                    resolve(res);
                }).catch((err) => {
                    reject(err);
                });
            });
        });
    }
    getCountofPallet(value, value1, Wid) {
        return new Promise((resolve, reject) => {
            let query = "SELECT COUNT(*) as count  FROM 'tblPalletMain' where  WareHouseId='" + Wid + "' and  PickTEXT >= '" + value + "' and PickTEXT <= '" + value1 + "'";
            this.dbName.executeSql(query, []).then((res) => {
                resolve(res);
            }).catch((err) => {
                reject(err);
            });
        });
    }
    getcountofOutBound(value, value1, Wid) {
        return new Promise((resolve, reject) => {
            let query = "SELECT COUNT(*) as count  FROM 'tblOutBoundMain' where   WareHouseId='" + Wid + "' and PickTEXT >= '" + value + "' and PickTEXT <= '" + value1 + "'";
            this.dbName.executeSql(query, []).then((res) => {
                resolve(res);
            }).catch((err) => {
                reject(err);
            });
        });
    }
    getcountofinbound(value, value1, Wid) {
        return new Promise((resolve, reject) => {
            let query = "SELECT COUNT(*) as count  FROM 'tblInBoundMain' where   WareHouseId='" + Wid + "' and PickTEXT >= '" + value + "' and PickTEXT <= '" + value1 + "'";
            this.dbName.executeSql(query, []).then((res) => {
                resolve(res);
            }).catch((err) => {
                reject(err);
            });
        });
    }
};
SqlService.ctorParameters = () => [
    { type: _angular_common_http__WEBPACK_IMPORTED_MODULE_1__.HttpClient },
    { type: _ionic_native_sqlite_ngx__WEBPACK_IMPORTED_MODULE_0__.SQLite },
    { type: _ionic_angular__WEBPACK_IMPORTED_MODULE_2__.Platform }
];
SqlService = (0,tslib__WEBPACK_IMPORTED_MODULE_3__.__decorate)([
    (0,_angular_core__WEBPACK_IMPORTED_MODULE_4__.Injectable)({
        providedIn: 'root'
    })
], SqlService);



/***/ }),

/***/ 92340:
/*!*****************************************!*\
  !*** ./src/environments/environment.ts ***!
  \*****************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "environment": () => (/* binding */ environment)
/* harmony export */ });
// This file can be replaced during build by using the `fileReplacements` array.
// `ng build --prod` replaces `environment.ts` with `environment.prod.ts`.
// The list of file replacements can be found in `angular.json`.
const environment = {
    production: false
};
/*
 * For easier debugging in development mode, you can import the following file
 * to ignore zone related error stack frames such as `zone.run`, `zoneDelegate.invokeTask`.
 *
 * This import should be commented out in production mode because it will have a negative impact
 * on performance if an error is thrown.
 */
// import 'zone.js/dist/zone-error';  // Included with Angular CLI.


/***/ }),

/***/ 14431:
/*!*********************!*\
  !*** ./src/main.ts ***!
  \*********************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @angular/core */ 37716);
/* harmony import */ var _angular_platform_browser_dynamic__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @angular/platform-browser-dynamic */ 24608);
/* harmony import */ var _app_app_module__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./app/app.module */ 36747);
/* harmony import */ var _environments_environment__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./environments/environment */ 92340);




if (_environments_environment__WEBPACK_IMPORTED_MODULE_1__.environment.production) {
    (0,_angular_core__WEBPACK_IMPORTED_MODULE_2__.enableProdMode)();
}
(0,_angular_platform_browser_dynamic__WEBPACK_IMPORTED_MODULE_3__.platformBrowserDynamic)().bootstrapModule(_app_app_module__WEBPACK_IMPORTED_MODULE_0__.AppModule)
    .catch(err => console.log(err));


/***/ }),

/***/ 50863:
/*!******************************************************************************************************************************************!*\
  !*** ./node_modules/@ionic/core/dist/esm/ lazy ^\.\/.*\.entry\.js$ include: \.entry\.js$ exclude: \.system\.entry\.js$ namespace object ***!
  \******************************************************************************************************************************************/
/***/ ((module, __unused_webpack_exports, __webpack_require__) => {

var map = {
	"./ion-action-sheet.entry.js": [
		47321,
		"common",
		"node_modules_ionic_core_dist_esm_ion-action-sheet_entry_js"
	],
	"./ion-alert.entry.js": [
		36108,
		"common",
		"node_modules_ionic_core_dist_esm_ion-alert_entry_js"
	],
	"./ion-app_8.entry.js": [
		31489,
		"common",
		"node_modules_ionic_core_dist_esm_ion-app_8_entry_js"
	],
	"./ion-avatar_3.entry.js": [
		10305,
		"common",
		"node_modules_ionic_core_dist_esm_ion-avatar_3_entry_js"
	],
	"./ion-back-button.entry.js": [
		15830,
		"common",
		"node_modules_ionic_core_dist_esm_ion-back-button_entry_js"
	],
	"./ion-backdrop.entry.js": [
		37757,
		"node_modules_ionic_core_dist_esm_ion-backdrop_entry_js"
	],
	"./ion-button_2.entry.js": [
		30392,
		"common",
		"node_modules_ionic_core_dist_esm_ion-button_2_entry_js"
	],
	"./ion-card_5.entry.js": [
		66911,
		"common",
		"node_modules_ionic_core_dist_esm_ion-card_5_entry_js"
	],
	"./ion-checkbox.entry.js": [
		30937,
		"common",
		"node_modules_ionic_core_dist_esm_ion-checkbox_entry_js"
	],
	"./ion-chip.entry.js": [
		78695,
		"common",
		"node_modules_ionic_core_dist_esm_ion-chip_entry_js"
	],
	"./ion-col_3.entry.js": [
		16034,
		"node_modules_ionic_core_dist_esm_ion-col_3_entry_js"
	],
	"./ion-datetime_3.entry.js": [
		68837,
		"common",
		"node_modules_ionic_core_dist_esm_ion-datetime_3_entry_js"
	],
	"./ion-fab_3.entry.js": [
		34195,
		"common",
		"node_modules_ionic_core_dist_esm_ion-fab_3_entry_js"
	],
	"./ion-img.entry.js": [
		41709,
		"node_modules_ionic_core_dist_esm_ion-img_entry_js"
	],
	"./ion-infinite-scroll_2.entry.js": [
		33087,
		"node_modules_ionic_core_dist_esm_ion-infinite-scroll_2_entry_js"
	],
	"./ion-input.entry.js": [
		84513,
		"common",
		"node_modules_ionic_core_dist_esm_ion-input_entry_js"
	],
	"./ion-item-option_3.entry.js": [
		58056,
		"common",
		"node_modules_ionic_core_dist_esm_ion-item-option_3_entry_js"
	],
	"./ion-item_8.entry.js": [
		10862,
		"common",
		"node_modules_ionic_core_dist_esm_ion-item_8_entry_js"
	],
	"./ion-loading.entry.js": [
		7509,
		"common",
		"node_modules_ionic_core_dist_esm_ion-loading_entry_js"
	],
	"./ion-menu_3.entry.js": [
		76272,
		"common",
		"node_modules_ionic_core_dist_esm_ion-menu_3_entry_js"
	],
	"./ion-modal.entry.js": [
		71855,
		"common",
		"node_modules_ionic_core_dist_esm_ion-modal_entry_js"
	],
	"./ion-nav_2.entry.js": [
		38708,
		"common",
		"node_modules_ionic_core_dist_esm_ion-nav_2_entry_js"
	],
	"./ion-popover.entry.js": [
		23527,
		"common",
		"node_modules_ionic_core_dist_esm_ion-popover_entry_js"
	],
	"./ion-progress-bar.entry.js": [
		24694,
		"common",
		"node_modules_ionic_core_dist_esm_ion-progress-bar_entry_js"
	],
	"./ion-radio_2.entry.js": [
		19222,
		"common",
		"node_modules_ionic_core_dist_esm_ion-radio_2_entry_js"
	],
	"./ion-range.entry.js": [
		25277,
		"common",
		"node_modules_ionic_core_dist_esm_ion-range_entry_js"
	],
	"./ion-refresher_2.entry.js": [
		39921,
		"common",
		"node_modules_ionic_core_dist_esm_ion-refresher_2_entry_js"
	],
	"./ion-reorder_2.entry.js": [
		83122,
		"common",
		"node_modules_ionic_core_dist_esm_ion-reorder_2_entry_js"
	],
	"./ion-ripple-effect.entry.js": [
		51602,
		"node_modules_ionic_core_dist_esm_ion-ripple-effect_entry_js"
	],
	"./ion-route_4.entry.js": [
		45174,
		"common",
		"node_modules_ionic_core_dist_esm_ion-route_4_entry_js"
	],
	"./ion-searchbar.entry.js": [
		7895,
		"common",
		"node_modules_ionic_core_dist_esm_ion-searchbar_entry_js"
	],
	"./ion-segment_2.entry.js": [
		76164,
		"common",
		"node_modules_ionic_core_dist_esm_ion-segment_2_entry_js"
	],
	"./ion-select_3.entry.js": [
		20592,
		"common",
		"node_modules_ionic_core_dist_esm_ion-select_3_entry_js"
	],
	"./ion-slide_2.entry.js": [
		27162,
		"node_modules_ionic_core_dist_esm_ion-slide_2_entry_js"
	],
	"./ion-spinner.entry.js": [
		81374,
		"common",
		"node_modules_ionic_core_dist_esm_ion-spinner_entry_js"
	],
	"./ion-split-pane.entry.js": [
		97896,
		"node_modules_ionic_core_dist_esm_ion-split-pane_entry_js"
	],
	"./ion-tab-bar_2.entry.js": [
		25043,
		"common",
		"node_modules_ionic_core_dist_esm_ion-tab-bar_2_entry_js"
	],
	"./ion-tab_2.entry.js": [
		77802,
		"common",
		"node_modules_ionic_core_dist_esm_ion-tab_2_entry_js"
	],
	"./ion-text.entry.js": [
		29072,
		"common",
		"node_modules_ionic_core_dist_esm_ion-text_entry_js"
	],
	"./ion-textarea.entry.js": [
		32191,
		"common",
		"node_modules_ionic_core_dist_esm_ion-textarea_entry_js"
	],
	"./ion-toast.entry.js": [
		40801,
		"common",
		"node_modules_ionic_core_dist_esm_ion-toast_entry_js"
	],
	"./ion-toggle.entry.js": [
		67110,
		"common",
		"node_modules_ionic_core_dist_esm_ion-toggle_entry_js"
	],
	"./ion-virtual-scroll.entry.js": [
		10431,
		"node_modules_ionic_core_dist_esm_ion-virtual-scroll_entry_js"
	]
};
function webpackAsyncContext(req) {
	if(!__webpack_require__.o(map, req)) {
		return Promise.resolve().then(() => {
			var e = new Error("Cannot find module '" + req + "'");
			e.code = 'MODULE_NOT_FOUND';
			throw e;
		});
	}

	var ids = map[req], id = ids[0];
	return Promise.all(ids.slice(1).map(__webpack_require__.e)).then(() => {
		return __webpack_require__(id);
	});
}
webpackAsyncContext.keys = () => (Object.keys(map));
webpackAsyncContext.id = 50863;
module.exports = webpackAsyncContext;

/***/ }),

/***/ 43069:
/*!************************************!*\
  !*** ./src/app/app.component.scss ***!
  \************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (__WEBPACK_DEFAULT_EXPORT__)
/* harmony export */ });
/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = (".btn-group button {\n  background-color: cornflowerblue;\n  /* Green background */\n  border: 1px solid black;\n  /* Green border */\n  color: white;\n  /* White text */\n  padding: 7px 20px;\n  /* Some padding */\n  cursor: pointer;\n  /* Pointer/hand icon */\n  float: left;\n  /* Float the buttons side by side */\n  font-weight: bold;\n  font-size: 15px;\n}\n\n.ionbtn1 {\n  margin-left: 10px;\n}\n\nion-grid {\n  min-height: 100%;\n}\n\n/* Clear floats (clearfix hack) */\n\n.btn-group:after {\n  content: \"\";\n  clear: both;\n  display: table;\n}\n\n/* Add a background color on hover */\n\n.btn-group button:hover {\n  background-color: blue;\n}\n\n.ionselectborder {\n  border: 1px solid #666666;\n}\n\n.ionrowborder {\n  border: 1px solid #666666;\n  text-align: left;\n  background: blue;\n  color: #fff;\n}\n\n.ionrowborder1 {\n  border: 1px solid #666666;\n  text-align: left;\n}\n\n.ioncolborderleft {\n  border-right: 1px solid #666666;\n}\n\n.borderdate {\n  border: 1px solid #666666;\n}\n\n.searchbar-input-container.sc-ion-searchbar-md {\n  border: 1px solid #666666;\n}\n\n.serach {\n  margin-bottom: 10px;\n}\n\n.toolbarbg {\n  --background: #000!important;\n  color: #fff;\n}\n\n.btndashboard {\n  width: 23%;\n}\n\n.btndashboard1 {\n  width: 31%;\n}\n\n.btngroup100 {\n  width: 100%;\n}\n\n.errormsg {\n  color: red;\n}\n\n.margintop {\n  margin-top: 8px;\n}\n\n.width100 {\n  width: 100% !important;\n}\n\n.verticalheight {\n  height: 80%;\n  overflow-y: scroll;\n  margin-bottom: 100px;\n}\n\n.bottominputlogin {\n  position: fixed;\n  width: 100%;\n  bottom: 0px;\n}\n\n.bottominput {\n  position: fixed;\n  width: 100%;\n  background: #fff;\n  bottom: 105px;\n}\n\n.close {\n  margin-top: 0px;\n  background: red;\n  text-align: center;\n  padding: 8px;\n}\n\n.iconfontsize {\n  font-size: 16px;\n}\n\n.keyboardheight {\n  height: 30px;\n}\n\n.borderbreakage {\n  border: 1px solid #000;\n  height: 100%;\n}\n\n.borderfordate {\n  border: 1px solid #000;\n}\n\n.widthoflogin {\n  margin-left: 2.5%;\n  width: 95%;\n}\n\n.bgAuth {\n  top: 0;\n  left: 0;\n  width: 100%;\n  height: 100%;\n  color: #fff;\n  background-image: linear-gradient(to bottom, #3880ff, #f5f6f9);\n}\n\n.loginPara {\n  margin: 4px;\n  text-align: left;\n  color: #fff;\n  font-weight: bold;\n}\n\n.title {\n  font-weight: bold;\n  color: #fff;\n  padding-top: 18%;\n}\n\n.footertitle {\n  background: #000;\n  color: white;\n  text-align: center;\n  margin: 0%;\n  padding: 10px;\n}\n\n.texttranform1 {\n  text-transform: none;\n  color: #f5f6f9;\n  width: 30%;\n  --background: #3a81ff;\n  --border-radius: 50px;\n  font-size: 16px;\n}\n\n.border-radius {\n  border-radius: 50px;\n  color: #000;\n}\n\n.ionredbutton {\n  --background:red;\n  font-size: 20px;\n  font-weight: bold;\n}\n\n.iongreenbutton {\n  --background:green;\n  font-size: 20px;\n  font-weight: bold;\n}\n\n.fontsizebtn {\n  font-size: 20px;\n}\n\n.textright {\n  text-align: right;\n}\n\n.popover-content.sc-ion-popover-md {\n  border-radius: 4px !important;\n  top: auto !important;\n}\n/*# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbImFwcC5jb21wb25lbnQuc2NzcyJdLCJuYW1lcyI6W10sIm1hcHBpbmdzIjoiQUFDQztFQUNDLGdDQUFBO0VBQWtDLHFCQUFBO0VBQ2xDLHVCQUFBO0VBQXlCLGlCQUFBO0VBQ3pCLFlBQUE7RUFBYyxlQUFBO0VBQ2QsaUJBQUE7RUFBbUIsaUJBQUE7RUFDbkIsZUFBQTtFQUFpQixzQkFBQTtFQUNqQixXQUFBO0VBQWEsbUNBQUE7RUFDYixpQkFBQTtFQUNBLGVBQUE7QUFNRjs7QUFBQTtFQUNFLGlCQUFBO0FBR0Y7O0FBQUE7RUFDRSxnQkFBQTtBQUdGOztBQUFBLGlDQUFBOztBQUNBO0VBQ0UsV0FBQTtFQUNBLFdBQUE7RUFDQSxjQUFBO0FBR0Y7O0FBQUEsb0NBQUE7O0FBQ0E7RUFDRSxzQkFBQTtBQUdGOztBQURBO0VBQ0UseUJBQUE7QUFJRjs7QUFEQTtFQUNJLHlCQUFBO0VBQ0EsZ0JBQUE7RUFDQSxnQkFBQTtFQUNBLFdBQUE7QUFJSjs7QUFGQTtFQUNFLHlCQUFBO0VBQ0EsZ0JBQUE7QUFLRjs7QUFIQTtFQUNJLCtCQUFBO0FBTUo7O0FBSkE7RUFDRSx5QkFBQTtBQU9GOztBQUpBO0VBQ0UseUJBQUE7QUFPRjs7QUFKQTtFQUNFLG1CQUFBO0FBT0Y7O0FBSkE7RUFDRSw0QkFBQTtFQUNBLFdBQUE7QUFPRjs7QUFMQTtFQUNFLFVBQUE7QUFRRjs7QUFOQTtFQUNFLFVBQUE7QUFTRjs7QUFQQTtFQUNFLFdBQUE7QUFVRjs7QUFSQTtFQUNFLFVBQUE7QUFXRjs7QUFUQTtFQUNFLGVBQUE7QUFZRjs7QUFWQTtFQUNFLHNCQUFBO0FBYUY7O0FBWEE7RUFDRSxXQUFBO0VBQ0Esa0JBQUE7RUFDQSxvQkFBQTtBQWNGOztBQVpBO0VBQ0UsZUFBQTtFQUNBLFdBQUE7RUFDQSxXQUFBO0FBZUY7O0FBYkE7RUFDRSxlQUFBO0VBQ0EsV0FBQTtFQUNBLGdCQUFBO0VBQ0EsYUFBQTtBQWdCRjs7QUFkQTtFQUNFLGVBQUE7RUFDQSxlQUFBO0VBQ0Esa0JBQUE7RUFDQSxZQUFBO0FBaUJGOztBQWZBO0VBQ0UsZUFBQTtBQWtCRjs7QUFoQkE7RUFDRSxZQUFBO0FBbUJGOztBQWpCQTtFQUNFLHNCQUFBO0VBQ0EsWUFBQTtBQW9CRjs7QUFsQkE7RUFDRSxzQkFBQTtBQXFCRjs7QUFuQkE7RUFFRSxpQkFBQTtFQUNFLFVBQUE7QUFxQko7O0FBbEJBO0VBQ00sTUFBQTtFQUNBLE9BQUE7RUFDQSxXQUFBO0VBQ0EsWUFBQTtFQUNBLFdBQUE7RUFDQSw4REFBQTtBQXFCTjs7QUFuQkU7RUFDRSxXQUFBO0VBQ0EsZ0JBQUE7RUFDQSxXQUFBO0VBQ0EsaUJBQUE7QUFzQko7O0FBcEJBO0VBQ0UsaUJBQUE7RUFDQSxXQUFBO0VBQ0EsZ0JBQUE7QUF1QkY7O0FBckJBO0VBQ0UsZ0JBQUE7RUFDQSxZQUFBO0VBQ0Esa0JBQUE7RUFDQSxVQUFBO0VBQ0EsYUFBQTtBQXdCRjs7QUF0QkE7RUFDRSxvQkFBQTtFQUNBLGNBQUE7RUFDQSxVQUFBO0VBQ0EscUJBQUE7RUFDQSxxQkFBQTtFQUNBLGVBQUE7QUF5QkY7O0FBdkJBO0VBQ0UsbUJBQUE7RUFDQSxXQUFBO0FBMEJGOztBQXhCQTtFQUNFLGdCQUFBO0VBQ0EsZUFBQTtFQUNBLGlCQUFBO0FBMkJGOztBQXhCQTtFQUNFLGtCQUFBO0VBQ0EsZUFBQTtFQUNBLGlCQUFBO0FBMkJGOztBQXhCQTtFQUNFLGVBQUE7QUEyQkY7O0FBekJBO0VBQ0UsaUJBQUE7QUE0QkY7O0FBckJBO0VBQ0UsNkJBQUE7RUFFQSxvQkFBQTtBQXVCRiIsImZpbGUiOiJhcHAuY29tcG9uZW50LnNjc3MiLCJzb3VyY2VzQ29udGVudCI6WyJcbiAuYnRuLWdyb3VwIGJ1dHRvbiB7XG4gIGJhY2tncm91bmQtY29sb3I6IGNvcm5mbG93ZXJibHVlOyAvKiBHcmVlbiBiYWNrZ3JvdW5kICovXG4gIGJvcmRlcjogMXB4IHNvbGlkIGJsYWNrOyAvKiBHcmVlbiBib3JkZXIgKi9cbiAgY29sb3I6IHdoaXRlOyAvKiBXaGl0ZSB0ZXh0ICovXG4gIHBhZGRpbmc6IDdweCAyMHB4OyAvKiBTb21lIHBhZGRpbmcgKi9cbiAgY3Vyc29yOiBwb2ludGVyOyAvKiBQb2ludGVyL2hhbmQgaWNvbiAqL1xuICBmbG9hdDogbGVmdDsgLyogRmxvYXQgdGhlIGJ1dHRvbnMgc2lkZSBieSBzaWRlICovXG4gIGZvbnQtd2VpZ2h0OiBib2xkO1xuICBmb250LXNpemU6IDE1cHg7XG59XG5cbi5idG4tZ3JvdXAgYnV0dG9uOm5vdCg6bGFzdC1jaGlsZCkge1xuICAvLyBib3JkZXItcmlnaHQ6IG5vbmU7IC8qIFByZXZlbnQgZG91YmxlIGJvcmRlcnMgKi9cbn1cbi5pb25idG4xe1xuICBtYXJnaW4tbGVmdDoxMHB4O1xufVxuXG5pb24tZ3JpZCB7XG4gIG1pbi1oZWlnaHQ6IDEwMCU7XG4gfVxuXG4vKiBDbGVhciBmbG9hdHMgKGNsZWFyZml4IGhhY2spICovXG4uYnRuLWdyb3VwOmFmdGVyIHtcbiAgY29udGVudDogXCJcIjtcbiAgY2xlYXI6IGJvdGg7XG4gIGRpc3BsYXk6IHRhYmxlO1xufVxuXG4vKiBBZGQgYSBiYWNrZ3JvdW5kIGNvbG9yIG9uIGhvdmVyICovXG4uYnRuLWdyb3VwIGJ1dHRvbjpob3ZlciB7XG4gIGJhY2tncm91bmQtY29sb3I6IGJsdWU7XG59XG4uaW9uc2VsZWN0Ym9yZGVye1xuICBib3JkZXI6MXB4IHNvbGlkICM2NjY2NjY7XG59XG5cbi5pb25yb3dib3JkZXJ7XG4gICAgYm9yZGVyOjFweCBzb2xpZCAjNjY2NjY2O1xuICAgIHRleHQtYWxpZ246IGxlZnQ7XG4gICAgYmFja2dyb3VuZDogYmx1ZTtcbiAgICBjb2xvcjogI2ZmZjtcbn1cbi5pb25yb3dib3JkZXIxe1xuICBib3JkZXI6MXB4IHNvbGlkICM2NjY2NjY7XG4gIHRleHQtYWxpZ246IGxlZnQ7IFxufVxuLmlvbmNvbGJvcmRlcmxlZnR7XG4gICAgYm9yZGVyLXJpZ2h0OjFweCBzb2xpZCAjNjY2NjY2O1xufVxuLmJvcmRlcmRhdGV7XG4gIGJvcmRlcjoxcHggc29saWQgIzY2NjY2NjtcbiAgXG59XG4uc2VhcmNoYmFyLWlucHV0LWNvbnRhaW5lci5zYy1pb24tc2VhcmNoYmFyLW1ke1xuICBib3JkZXI6MXB4IHNvbGlkICM2NjY2NjY7XG5cbn1cbi5zZXJhY2h7XG4gIG1hcmdpbi1ib3R0b206IDEwcHg7XG4gIC8vIG1hcmdpbi10b3A6IDEwcHg7XG59XG4udG9vbGJhcmJne1xuICAtLWJhY2tncm91bmQ6ICMwMDAhaW1wb3J0YW50O1xuICBjb2xvcjojZmZmO1xufVxuLmJ0bmRhc2hib2FyZHtcbiAgd2lkdGg6MjMlO1xufVxuLmJ0bmRhc2hib2FyZDF7XG4gIHdpZHRoOjMxJTtcbn1cbi5idG5ncm91cDEwMHtcbiAgd2lkdGg6MTAwJTtcbn1cbi5lcnJvcm1zZ3tcbiAgY29sb3I6cmVkO1xufVxuLm1hcmdpbnRvcHtcbiAgbWFyZ2luLXRvcDo4cHg7XG59XG4ud2lkdGgxMDB7XG4gIHdpZHRoOiAxMDAlICFpbXBvcnRhbnQ7O1xufVxuLnZlcnRpY2FsaGVpZ2h0e1xuICBoZWlnaHQ6IDgwJTtcbiAgb3ZlcmZsb3cteTogc2Nyb2xsO1xuICBtYXJnaW4tYm90dG9tOiAxMDBweDtcbn1cbi5ib3R0b21pbnB1dGxvZ2lue1xuICBwb3NpdGlvbjogZml4ZWQ7XG4gIHdpZHRoOiAxMDAlO1xuICBib3R0b206IDBweDtcbn1cbi5ib3R0b21pbnB1dHtcbiAgcG9zaXRpb246IGZpeGVkO1xuICB3aWR0aDogMTAwJTtcbiAgYmFja2dyb3VuZDogI2ZmZjtcbiAgYm90dG9tOiAxMDVweDtcbn1cbi5jbG9zZXtcbiAgbWFyZ2luLXRvcDogMHB4O1xuICBiYWNrZ3JvdW5kOiByZWQ7XG4gIHRleHQtYWxpZ246IGNlbnRlcjtcbiAgcGFkZGluZzogOHB4O1xufVxuLmljb25mb250c2l6ZXtcbiAgZm9udC1zaXplOiAxNnB4Oztcbn1cbi5rZXlib2FyZGhlaWdodHtcbiAgaGVpZ2h0OiAzMHB4Oztcbn1cbi5ib3JkZXJicmVha2FnZXtcbiAgYm9yZGVyOiAxcHggc29saWQgIzAwMDtcbiAgaGVpZ2h0OjEwMCU7IFxufVxuLmJvcmRlcmZvcmRhdGV7XG4gIGJvcmRlcjogMXB4IHNvbGlkICMwMDA7XG59XG4ud2lkdGhvZmxvZ2lueyBcbiAgLy8gbWFyZ2luLWxlZnQ6IDVweDtcbiAgbWFyZ2luLWxlZnQ6IDIuNSU7XG4gICAgd2lkdGg6IDk1JTtcbn1cbi8vIGxvZ2luIGNzc1xuLmJnQXV0aCB7XG4gICAgICB0b3A6IDA7XG4gICAgICBsZWZ0OiAwO1xuICAgICAgd2lkdGg6IDEwMCU7XG4gICAgICBoZWlnaHQ6IDEwMCU7XG4gICAgICBjb2xvcjojZmZmO1xuICAgICAgYmFja2dyb3VuZC1pbWFnZTogbGluZWFyLWdyYWRpZW50KHRvIGJvdHRvbSwgIzM4ODBmZiwgI2Y1ZjZmOSk7XG4gIH1cbiAgLmxvZ2luUGFyYXtcbiAgICBtYXJnaW46IDRweDtcbiAgICB0ZXh0LWFsaWduOiBsZWZ0O1xuICAgIGNvbG9yOiAjZmZmO1xuICAgIGZvbnQtd2VpZ2h0OmJvbGQ7XG59XG4udGl0bGV7XG4gIGZvbnQtd2VpZ2h0OiBib2xkO1xuICBjb2xvcjogI2ZmZjtcbiAgcGFkZGluZy10b3A6IDE4JTtcbn1cbi5mb290ZXJ0aXRsZXtcbiAgYmFja2dyb3VuZDogIzAwMDtcbiAgY29sb3I6IHdoaXRlO1xuICB0ZXh0LWFsaWduOiBjZW50ZXI7XG4gIG1hcmdpbjogMCU7XG4gIHBhZGRpbmc6IDEwcHg7XG59XG4udGV4dHRyYW5mb3JtMXtcbiAgdGV4dC10cmFuc2Zvcm06IG5vbmU7XG4gIGNvbG9yOiAjZjVmNmY5O1xuICB3aWR0aDogMzAlO1xuICAtLWJhY2tncm91bmQ6ICMzYTgxZmY7XG4gIC0tYm9yZGVyLXJhZGl1czogNTBweDtcbiAgZm9udC1zaXplOjE2cHg7XG59XG4uYm9yZGVyLXJhZGl1c3tcbiAgYm9yZGVyLXJhZGl1czogNTBweDsgXG4gIGNvbG9yOiMwMDA7XG59IFxuLmlvbnJlZGJ1dHRvbntcbiAgLS1iYWNrZ3JvdW5kOnJlZDtcbiAgZm9udC1zaXplOiAyMHB4O1xuICBmb250LXdlaWdodDogYm9sZDtcbiAgLy8gd2lkdGg6MjAlO1xufVxuLmlvbmdyZWVuYnV0dG9ue1xuICAtLWJhY2tncm91bmQ6Z3JlZW47XG4gIGZvbnQtc2l6ZTogMjBweDtcbiAgZm9udC13ZWlnaHQ6IGJvbGQ7XG4gIC8vIHdpZHRoOjIwJTtcbn1cbi5mb250c2l6ZWJ0bntcbiAgZm9udC1zaXplOiAyMHB4O1xufVxuLnRleHRyaWdodHtcbiAgdGV4dC1hbGlnbjogcmlnaHQ7XG59XG5cblxuXG5cbiBcbi5wb3BvdmVyLWNvbnRlbnQuc2MtaW9uLXBvcG92ZXItbWQge1xuICBib3JkZXItcmFkaXVzOiA0cHghaW1wb3J0YW50O1xuICAvLyBoZWlnaHQ6IDM3dmghaW1wb3J0YW50O1xuICB0b3A6IGF1dG8haW1wb3J0YW50O1xufVxuIl19 */");

/***/ }),

/***/ 81493:
/*!**************************************************!*\
  !*** ./src/app/popover1/popover1.component.scss ***!
  \**************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (__WEBPACK_DEFAULT_EXPORT__)
/* harmony export */ });
/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = (".para {\n  color: blue;\n  font-size: 20px;\n  margin-left: 10px;\n}\n\n.popover {\n  height: auto !important;\n}\n\n.popover ion-content {\n  top: 0;\n  position: relative;\n}\n/*# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbInBvcG92ZXIxLmNvbXBvbmVudC5zY3NzIl0sIm5hbWVzIjpbXSwibWFwcGluZ3MiOiJBQUFBO0VBQ0UsV0FBQTtFQUNBLGVBQUE7RUFDQSxpQkFBQTtBQUNGOztBQUNBO0VBQ0UsdUJBQUE7QUFFRjs7QUFBQTtFQUNBLE1BQUE7RUFDQSxrQkFBQTtBQUdBIiwiZmlsZSI6InBvcG92ZXIxLmNvbXBvbmVudC5zY3NzIiwic291cmNlc0NvbnRlbnQiOlsiLnBhcmF7XG4gIGNvbG9yOiBibHVlO1xuICBmb250LXNpemU6IDIwcHg7XG4gIG1hcmdpbi1sZWZ0OiAxMHB4O1xufVxuLnBvcG92ZXIge1xuICBoZWlnaHQ6IGF1dG8gIWltcG9ydGFudDtcbn1cbi5wb3BvdmVyIGlvbi1jb250ZW50IHtcbnRvcDogMDtcbnBvc2l0aW9uOiByZWxhdGl2ZTtcbn0iXX0= */");

/***/ }),

/***/ 3495:
/*!**************************************************!*\
  !*** ./src/app/popover2/popover2.component.scss ***!
  \**************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (__WEBPACK_DEFAULT_EXPORT__)
/* harmony export */ });
/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = (".para {\n  color: blue;\n  font-size: 20px;\n  margin-left: 10px;\n}\n\n.popover {\n  height: auto !important;\n}\n\n.popover ion-content {\n  top: 0;\n  position: relative;\n}\n/*# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbInBvcG92ZXIyLmNvbXBvbmVudC5zY3NzIl0sIm5hbWVzIjpbXSwibWFwcGluZ3MiOiJBQUFBO0VBQ0ksV0FBQTtFQUNBLGVBQUE7RUFDQSxpQkFBQTtBQUNKOztBQUNFO0VBQ0UsdUJBQUE7QUFFSjs7QUFBQTtFQUNFLE1BQUE7RUFDQSxrQkFBQTtBQUdGIiwiZmlsZSI6InBvcG92ZXIyLmNvbXBvbmVudC5zY3NzIiwic291cmNlc0NvbnRlbnQiOlsiLnBhcmF7XG4gICAgY29sb3I6IGJsdWU7XG4gICAgZm9udC1zaXplOiAyMHB4O1xuICAgIG1hcmdpbi1sZWZ0OiAxMHB4O1xuICB9XG4gIC5wb3BvdmVyIHtcbiAgICBoZWlnaHQ6IGF1dG8gIWltcG9ydGFudDtcbn1cbi5wb3BvdmVyIGlvbi1jb250ZW50IHtcbiAgdG9wOiAwO1xuICBwb3NpdGlvbjogcmVsYXRpdmU7XG59Il19 */");

/***/ }),

/***/ 51692:
/*!************************************************!*\
  !*** ./src/app/popover/popover.component.scss ***!
  \************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (__WEBPACK_DEFAULT_EXPORT__)
/* harmony export */ });
/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = (".para {\n  color: blue;\n  font-size: 20px;\n  margin-left: 10px;\n}\n\n.popover {\n  height: auto !important;\n}\n\n.popover ion-content {\n  top: 0;\n  position: relative;\n}\n/*# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbInBvcG92ZXIuY29tcG9uZW50LnNjc3MiXSwibmFtZXMiOltdLCJtYXBwaW5ncyI6IkFBQUE7RUFDSSxXQUFBO0VBQ0EsZUFBQTtFQUNBLGlCQUFBO0FBQ0o7O0FBQ0U7RUFDRSx1QkFBQTtBQUVKOztBQUFBO0VBQ0UsTUFBQTtFQUNBLGtCQUFBO0FBR0YiLCJmaWxlIjoicG9wb3Zlci5jb21wb25lbnQuc2NzcyIsInNvdXJjZXNDb250ZW50IjpbIi5wYXJhe1xuICAgIGNvbG9yOiBibHVlO1xuICAgIGZvbnQtc2l6ZTogMjBweDtcbiAgICBtYXJnaW4tbGVmdDogMTBweDtcbiAgfVxuICAucG9wb3ZlciB7XG4gICAgaGVpZ2h0OiBhdXRvICFpbXBvcnRhbnQ7XG59XG4ucG9wb3ZlciBpb24tY29udGVudCB7XG4gIHRvcDogMDtcbiAgcG9zaXRpb246IHJlbGF0aXZlO1xufSJdfQ== */");

/***/ }),

/***/ 91106:
/*!**************************************************************************!*\
  !*** ./node_modules/raw-loader/dist/cjs.js!./src/app/app.component.html ***!
  \**************************************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (__WEBPACK_DEFAULT_EXPORT__)
/* harmony export */ });
/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = ("<ion-app>\n  <ion-router-outlet></ion-router-outlet>\n</ion-app>\n\n");

/***/ }),

/***/ 4840:
/*!****************************************************************************************!*\
  !*** ./node_modules/raw-loader/dist/cjs.js!./src/app/popover1/popover1.component.html ***!
  \****************************************************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (__WEBPACK_DEFAULT_EXPORT__)
/* harmony export */ });
/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = ("<ion-popover-view>\n    <ion-content>\n<p class=\"para\" (click)=\"open('1')\">Inbound...</p>\n<p class=\"para\" (click)=\"open('2')\">Pallet Packaging...</p>\n<p class=\"para\" (click)=\"open('3')\">Outbound...</p>\n<hr style=\"height: 1px;\nborder-width: 1px;\nbox-sizing: content-box;\">\n<p class=\"para\" (click)=\"open('4')\">Auto Acceptance...</p>\n<p class=\"para\" (click)=\"open('5')\">Pallet Breakage...</p>\n    </ion-content>\n    </ion-popover-view>\n    ");

/***/ }),

/***/ 90214:
/*!****************************************************************************************!*\
  !*** ./node_modules/raw-loader/dist/cjs.js!./src/app/popover2/popover2.component.html ***!
  \****************************************************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (__WEBPACK_DEFAULT_EXPORT__)
/* harmony export */ });
/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = ("<ion-popover-view>\n    <ion-content>\n\n<p class=\"para\" (click)=\"open('1')\">Inbound Register...</p>\n<p class=\"para\" (click)=\"open('2')\">Pallet Register...</p>\n<p class=\"para\" (click)=\"open('3')\">Outbound Register...</p>\n<hr style=\"height: 1px;\nborder-width: 1px;\nbox-sizing: content-box;\">\n<p class=\"para\" (click)=\"open('4')\">Lost/ Damage Register...</p>\n<p class=\"para\" (click)=\"open('5')\">Breakage Register...</p>\n<p class=\"para\" (click)=\"open('6')\">Outbound Cancelation...</p>\n</ion-content>\n</ion-popover-view>");

/***/ }),

/***/ 8401:
/*!**************************************************************************************!*\
  !*** ./node_modules/raw-loader/dist/cjs.js!./src/app/popover/popover.component.html ***!
  \**************************************************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (__WEBPACK_DEFAULT_EXPORT__)
/* harmony export */ });
/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = ("<ion-popover-view>\n    <ion-content>\n<p class=\"para\" (click)=\"open('1')\">Users...</p>\n<p class=\"para\" (click)=\"open('2')\">Products...</p>\n<p class=\"para\" (click)=\"open('3')\">Store Locations...</p>\n<p class=\"para\" (click)=\"open('4')\">Stock Acceptance...</p>\n<hr style=\"height: 1px;\nborder-width: 1px;\nbox-sizing: content-box;\">\n<p class=\"para\" (click)=\"open('5')\">Setup...</p>\n</ion-content>\n</ion-popover-view>");

/***/ })

},
/******/ __webpack_require__ => { // webpackRuntimeModules
/******/ "use strict";
/******/ 
/******/ var __webpack_exec__ = (moduleId) => (__webpack_require__(__webpack_require__.s = moduleId))
/******/ __webpack_require__.O(0, ["vendor"], () => (__webpack_exec__(14431)));
/******/ var __webpack_exports__ = __webpack_require__.O();
/******/ }
]);
//# sourceMappingURL=main.js.map