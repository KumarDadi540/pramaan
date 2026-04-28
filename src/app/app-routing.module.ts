import { NgModule } from '@angular/core';
import { PreloadAllModules, RouterModule, Routes } from '@angular/router';
import { TabscomponentComponent } from './tabscomponent/tabscomponent.component';


const routes: Routes = [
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
    loadChildren: () => import('./warehouses/warehouse-selection/warehouse-selection.module').then( m => m.WarehouseSelectionPageModule)
  },
  {
    path: 'create-warehouse',
    loadChildren: () => import('./warehouses/create-warehouse/create-warehouse.module').then( m => m.CreateWarehousePageModule)
  },
  {
    path: 'create-warehouse-alert',
    loadChildren: () => import('./warehouses/alerts/create-warehouse-alert/create-warehouse-alert.module').then( m => m.CreateWarehouseAlertPageModule)
  },
  {
    path: 'login-warehouse',
    loadChildren: () => import('./warehouses/login-warehouse/login-warehouse.module').then( m => m.LoginWarehousePageModule)
  },
  {
    path: 'dashboard',
    loadChildren: () => import('./dashboard/dashboard.module').then( m => m.DashboardPageModule)
  },
  {
    path: 'users',
    loadChildren: () => import('./masters/users/users.module').then( m => m.UsersPageModule)
  },
  {
    path: 'new-user',
    loadChildren: () => import('./masters/new-user/new-user.module').then( m => m.NewUserPageModule)
  },
  {
    path: 'products',
    loadChildren: () => import('./masters/products/products.module').then( m => m.ProductsPageModule)
  },
  {
    path: 'storelocations',
    loadChildren: () => import('./masters/storelocations/storelocations.module').then( m => m.StorelocationsPageModule)
  },
  {
    path: 'permissions',
    loadChildren: () => import('./permissions/permissions.module').then( m => m.PermissionsPageModule)
  },
  {
    path: 'setup',
    loadChildren: () => import('./masters/setup/setup.module').then( m => m.SetupPageModule)
  },
  {
    path: 'new-storelocation',
    loadChildren: () => import('./masters/new-storelocation/new-storelocation.module').then( m => m.NewStorelocationPageModule)
    },
    {
    path: 'alert-new-storelocation',
    loadChildren: () => import('./masters/alert-new-storelocation/alert-new-storelocation.module').then( m => m.AlertNewStorelocationPageModule)
    },
    {
      path: 'alert-new-storelocation',
      loadChildren: () => import('./masters/alert-new-storelocation/alert-new-storelocation.module').then( m => m.AlertNewStorelocationPageModule)
      },
      {
      path: 'inbound',
      loadChildren: () => import('./transactions/inbound/inbound.module').then( m => m.InboundPageModule)
      },
      {
      path: 'alertinbounddetails',
      loadChildren: () => import('./transactions/alertinbounddetails/alertinbounddetails.module').then( m => m.AlertinbounddetailsPageModule)
      },
      {
        path: 'stockledger',
        loadChildren: () => import('./stockledger/stockledger.module').then( m => m.StockledgerPageModule)
        },
        {
        path: 'stock-management',
        loadChildren: () => import('./stock-management/stock-management.module').then( m => m.StockManagementPageModule)
        },
  {
  path: 'day-statistics',
    loadChildren: () => import('./day-statistics/day-statistics.module').then( m => m.DayStatisticsPageModule)
  },
  {
  path: 'server-upload',
    loadChildren: () => import('./server-upload/server-upload.module').then( m => m.ServerUploadPageModule)
  },
  {
  path: 'backup',
    loadChildren: () => import('./backup/backup.module').then( m => m.BackupPageModule)
  },
  {
    path: 'pallet',
    loadChildren: () => import('./pallet/pallet/pallet.module').then( m => m.PalletPageModule)
  },
  {
    path: 'addpalletdetails',
    loadChildren: () => import('./pallet/addpalletdetails/addpalletdetails.module').then( m => m.AddpalletdetailsPageModule)
  },
  {
    path: 'savepalletdetails',
    loadChildren: () => import('./pallet/savepalletdetails/savepalletdetails.module').then( m => m.SavepalletdetailsPageModule)
  },
  {
    path: 'saveinbounddetails',
    loadChildren: () => import('./transactions/saveinbounddetails/saveinbounddetails.module').then( m => m.SaveinbounddetailsPageModule)
  },
  { 
    path: 'search',
    loadChildren: () => import('./search/search.module').then( m => m.SearchPageModule)
  },
  {
    path: 'replacements',
    loadChildren: () => import('./stockMangementSubfolders/replacements/replacements.module').then( m => m.ReplacementsPageModule)
  },
  {
    path: 'stock-acceptance',
    loadChildren: () => import('./masters/stock-acceptance/stock-acceptance.module').then( m => m.StockAcceptancePageModule)
  },
  {
    path: 'outbound',
    loadChildren: () => import('./outbound/outbound/outbound.module').then( m => m.OutboundPageModule)
  },
  {
    path: 'outbounddetails',
    loadChildren: () => import('./outbound/outbounddetails/outbounddetails.module').then( m => m.OutbounddetailsPageModule)
  },
  {
    path: 'saveoutbound',
    loadChildren: () => import('./outbound/saveoutbound/saveoutbound.module').then( m => m.SaveoutboundPageModule)
  },
  {
    path: 'excess-or-short',
    loadChildren: () => import('./stockMangementSubfolders/excess-or-short/excess-or-short.module').then( m => m.ExcessOrShortPageModule)
  },
  {
    path: 'pallet-register',
    loadChildren: () => import('./reports/pallet-register/pallet-register.module').then( m => m.PalletRegisterPageModule)
  },
  {
    path: 'excess-set-off',
    loadChildren: () => import('./stockMangementSubfolders/excess-set-off/excess-set-off.module').then( m => m.ExcessSetOffPageModule)
  },
  {
    path: 'less-set-off',
    loadChildren: () => import('./stockMangementSubfolders/less-set-off/less-set-off.module').then( m => m.LessSetOffPageModule)
  },
  {
    path: 'dc-or-idcreturns',
    loadChildren: () => import('./stockMangementSubfolders/dc-or-idcreturns/dc-or-idcreturns.module').then( m => m.DcOrIdcreturnsPageModule)
  },
  {
    path: 'partner-dc-returns',
    loadChildren: () => import('./stockMangementSubfolders/alerts/partner-dc-returns/partner-dc-returns.module').then( m => m.PartnerDcReturnsPageModule)
  },
  {
    path: 'editstorelocations',
    loadChildren: () => import('./masters/editstorelocations/editstorelocations.module').then( m => m.EditstorelocationsPageModule)
  },
  {
    path: 'editproduct',
    loadChildren: () => import('./masters/editproduct/editproduct.module').then( m => m.EditproductPageModule)
  },
  {
    path: 'edituser',
    loadChildren: () => import('./masters/edituser/edituser.module').then( m => m.EdituserPageModule)
  },
  {
    path: 'palletbreakage',
    loadChildren: () => import('./palletbreakage/palletbreakage.module').then( m => m.PalletbreakagePageModule)
  },
  {
    path: 'inboundregister',
    loadChildren: () => import('./reports/inboundregister/inboundregister.module').then( m => m.InboundregisterPageModule)
  },
  {
    path: 'outboundregister',
    loadChildren: () => import('./reports/outboundregister/outboundregister.module').then( m => m.OutboundregisterPageModule)
  },
  {
    path: 'lostdamageregister',
    loadChildren: () => import('./reports/lostdamageregister/lostdamageregister.module').then( m => m.LostdamageregisterPageModule)
  },
  {
    path: 'breakageregister',
    loadChildren: () => import('./reports/breakageregister/breakageregister.module').then( m => m.BreakageregisterPageModule)
  },
  {
    path: 'outboundcancelation',
    loadChildren: () => import('./reports/outboundcancelation/outboundcancelation.module').then( m => m.OutboundcancelationPageModule)
  },
  {
    path: 'autooutbound',
    loadChildren: () => import('./autooutbound/autooutbound.module').then( m => m.AutooutboundPageModule)
  },
  {
    path: 'movementfrom-mt-d',
    loadChildren: () => import('./stockMangementSubfolders/movementfrom-mt-d/movementfrom-mt-d.module').then( m => m.MovementfromMtDPageModule)
  },
  {
    path: 'movementfrom-dt-m',
    loadChildren: () => import('./stockMangementSubfolders/movementfrom-dt-m/movementfrom-dt-m.module').then( m => m.MovementfromDtMPageModule)
  },
  {
    path: 'alert-dto-main',
    loadChildren: () => import('./stockMangementSubfolders/alert-dto-main/alert-dto-main.module').then( m => m.AlertDtoMainPageModule)
  },
  {
    path: 'alert-mainto-d',
    loadChildren: () => import('./stockMangementSubfolders/alert-mainto-d/alert-mainto-d.module').then( m => m.AlertMaintoDPageModule)
  },
  {
    path: 'flushstock',
    loadChildren: () => import('./stockMangementSubfolders/flushstock/flushstock.module').then( m => m.FlushstockPageModule)
  },
  {
    path: 'flushdetails',
    loadChildren: () => import('./stockMangementSubfolders/flushdetails/flushdetails.module').then( m => m.FlushdetailsPageModule)
  },
  {
    path: 'whreturns',
    loadChildren: () => import('./stockMangementSubfolders/whreturns/whreturns.module').then( m => m.WhreturnsPageModule)
  },
  {
    path: 'stocketod',
    loadChildren: () => import('./stockMangementSubfolders/stocketod/stocketod.module').then( m => m.StocketodPageModule)
  },
  {
    path: 'replacedetail',
    loadChildren: () => import('./stockMangementSubfolders/replacedetail/replacedetail.module').then( m => m.ReplacedetailPageModule)
  }

];
@NgModule({
  imports: [
    RouterModule.forRoot(routes, { preloadingStrategy: PreloadAllModules })
  ],
  exports: [RouterModule]
})
export class AppRoutingModule {}
