import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { SQLite, SQLiteObject } from '@ionic-native/sqlite/ngx';
import { Platform } from '@ionic/angular';

@Injectable({
  providedIn: 'root'
})
export class SqlService {

  dbName: SQLiteObject;
  databasename="HHT.db"; 
  defaultuser: any=[];
   createdon: string;
  warehousedetails: any;
  constructor(public http: HttpClient,private sqlite: SQLite,
    public platform:Platform) { 
      var today = new Date();
      var date = today.getFullYear()+'-'+(today.getMonth()+1)+'-'+today.getDate();
      var time = today.getHours()+':'+today.getMinutes()+':'+today.getSeconds();
      //console.log(date + ' '+ time);
      this.createdon=date + ' '+ time;
      this.defaultuser=[
        {UserName:"super",
        UserPWD:"123",
        UserType:"super"
     },
        {UserName:"operator",
        UserPWD:"123",
        UserType:"operator"
      },
      
      ]
  }

    createDatabase(): Promise<SQLiteObject> {
      return this.platform.ready()
        .then((readySource: string) => {
          return this.sqlite.create({ 
            name: 'HHT.db',
            location: 'default'
          }).then((db: SQLiteObject) => {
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
          }).catch((error: Error) => {
            return Promise.reject(error.message || error);
          });  
        });  
    }
    destoryDatabase(){
      this.sqlite.deleteDatabase({ name: this.databasename, location: 'default'});
    }
    users(){
      // debugger;
      return new Promise((resolve, reject) => {
        let query = "CREATE TABLE IF NOT EXISTS 'tblUsers' (UserId INTEGER NOT NULL PRIMARY KEY,UserName TEXT(20) NOT NULL,UserPWD TEXT(20) NOT NULL,IsActive INTEGER NOT NULL,UserCreatedDate TEXT,UserType TEXT,PInBound INTEGER,PPallet INTEGER,POutBound INTEGER,PSU INTEGER,PSA INTEGER,PP INTEGER,PPB INTEGER,PRET INTEGER,ManagerId INTEGER)";
           this.dbName.executeSql(query,[]).then((res) => {
          resolve(res);  
          //console.log(res,"usersdbres");
          //console.log(this.defaultuser,"users api calling");     
          for(let users of this.defaultuser){
            //console.log("this.users");
            var today = new Date();
            var date = today.getFullYear()+'-'+(today.getMonth()+1)+'-'+today.getDate();
            var time = today.getHours()+':'+today.getMinutes()+':'+today.getSeconds();
            //console.log(date + ' '+ time);
            this.createdon=date + ' '+ time;
            users["UserCreatedDate"]=this.createdon;
            //console.log(users,"usersloop");
            this.insertUsersdefault(users);
            
            }
        }).catch((err) => {
          reject(err);
        })  
    })
    }
    updateuser(UserId,Userpassword ){
       return new Promise((resolve, reject) => {
        let query = "UPDATE 'tblUsers' SET  UserPWD='"+Userpassword+"' where UserId='"+UserId+"'";
           this.dbName.executeSql(query,[]).then((res) => {
          resolve(res);           
        }).catch((err) => {
          reject(err);
        })  
    })
    }
    insertUsersdefault(users){
      this.getUsers(users.UserName,users.UserPWD).then((res:any)=>{
      if(res.rows.length=="0"){
        let isactive=1;
        return new Promise((resolve, reject) => {
          let query = "INSERT INTO tblUsers(UserName,UserPWD,UserCreatedDate,IsActive,UserType) VALUES('"+users.UserName+"','"+users.UserPWD+"','"+users.UserCreatedDate+"', '"+isactive+"','"+users.UserType+"')";
          //console.log(query,"insertUsersdefault")
          this.dbName.executeSql(query, []).then((res) => {
            resolve(res);
          }).catch((err) => {
            reject(err);
          })     
        }) 
      }
        for(var i=0;i<res.rows.length;i++){
          console.log(res.rows.item(i),"don't insert");
        }
      })
      
    }
    insertNewuserdata(users){
       var today = new Date();
      var date = today.getFullYear()+'-'+(today.getMonth()+1)+'-'+today.getDate();
      var time = today.getHours()+':'+today.getMinutes()+':'+today.getSeconds();
      this.createdon=date + ' '+ time;
      return new Promise((resolve, reject) => {
        let query = "INSERT INTO tblUsers(UserName,UserPWD,UserCreatedDate,IsActive,UserType,ManagerId) VALUES('"+users.UserName+"','"+users.UserPWD+"','"+this.createdon+"', '"+users.IsActive+"','"+users.UserType+"','"+users.ManagerId+"')";
        //console.log(query,"insertUsersdefault")
        this.dbName.executeSql(query, []).then((res) => {
          resolve(res);
        }).catch((err) => {
          reject(err);
        })     
      }) 
    }
    getUsers(UserName,UserPWD){
     return new Promise((resolve, reject) => {
        // this.dbName.open().then(() => { 
          let query = "SELECT * FROM 'tblUsers' where UserName='"+UserName+"' COLLATE NOCASE and UserPWD='"+UserPWD+"' COLLATE NOCASE limit 1 ";
          //////console.log(query)
          this.dbName.executeSql(query, []).then((res) => {
            resolve(res);
          }).catch((err) => {
            //////console.log(err);
            reject(err);
          })
     });
    }
    getUsersDwithUserName(UserName){
     console.log(UserName);
      return new Promise((resolve, reject) => {
          let query = "SELECT * FROM 'tblUsers' where UserName='"+UserName+"'  COLLATE NOCASE";
           this.dbName.executeSql(query, []).then((res) => {
            resolve(res);
          }).catch((err) => { 
            reject(err);
          })
        });
      // })
    }
    getallUsers(){
      return new Promise((resolve, reject) => {
        // this.dbName.open().then(() => { 
          let query = "SELECT * FROM 'tblUsers'";
           this.dbName.executeSql(query, []).then((res) => {
            resolve(res);
          }).catch((err) => {
           
            reject(err);
          })
        });
      // })
    }
    getallUsers1(ProductID){
      return new Promise((resolve, reject) => {
        // this.dbName.open().then(() => { 
          let query = "SELECT * FROM 'tblUsers' where ProductID!='"+ProductID+"'";
         
          this.dbName.executeSql(query, []).then((res) => {
            resolve(res);
          }).catch((err) => {
          
            reject(err);
          })
        });
      // })
    }
  
  
  
  
  
    getuserscount(){
      return new Promise((resolve, reject) => {
        this.dbName.open().then(() => {
          let query = "SELECT COUNT(*) as count FROM 'tblUsers'";
          this.dbName.executeSql(query, []).then((res) => {
            resolve(res);
          }).catch((err) => {
           
            reject(err);
          })
        });
      })
    }

     
    // Companies table
   companies(){
    return new Promise((resolve, reject) => {
      let query = "CREATE TABLE IF NOT EXISTS 'Companies' (Id INTEGER NOT NULL PRIMARY KEY,WHName TEXT(100),WHAddress TEXT(100), Wid TEXT(20),WHPath TEXT(500),HeaderPrefix TEXT(2),WHMode INTEGER,StoreLocation TEXT(50))";
      this.dbName.executeSql(query,[]).then((res) => {
        resolve(res);  
      }).catch((err) => {
        reject(err);
      })  
   })
   }
   updatecompanies(header,Wid){
    return new Promise((resolve, reject) => {
      let query = "UPDATE 'tblCodePrefixes' SET Header='"+header+"' where WareHouseId='"+Wid+"'";
     console.log(query);
      this.dbName.executeSql(query,[]).then((res) => {
        resolve(res);  
      }).catch((err) => {
        reject(err);
      })  
   })
   }
  
   insertNewcompanie(comanie){ 
     return new Promise((resolve, reject) => {
      let query = "INSERT INTO Companies(WHName,WHAddress,HeaderPrefix,Wid,StoreLocation) VALUES('"+comanie.name+"','"+comanie.area+"','"+comanie.hprefix+"', '"+comanie.code+"','"+comanie.sl+"')";
       this.dbName.executeSql(query, []).then((res) => {
        resolve(res);
      }).catch((err) => {
        reject(err);
      })     
    }) 
   }
   getcompaniesdeatilsbyname(name,code){
      return new Promise((resolve, reject) => {
        // this.dbName.open().then(() => { 
          let query = "SELECT * FROM 'Companies' where WHName='"+name+"' and Wid='"+code+"'";
          this.dbName.executeSql(query, []).then((res) => {
            resolve(res);
          }).catch((err) => {
           reject(err);
          })
        });
        
    }
    getcompanies(code){
      return new Promise((resolve, reject) => {
         let query = "SELECT * FROM 'Companies' where Wid='"+code+"'";
           this.dbName.executeSql(query, []).then((res) => {
            resolve(res);
          }).catch((err) => {
             reject(err);
          })
        });
        
    }
   getallcompaniesdeatils(){
    return new Promise((resolve, reject) => {
      // this.dbName.open().then(() => { 
        let query = "SELECT * FROM 'Companies'";
         this.dbName.executeSql(query, []).then((res) => {
          resolve(res);
        }).catch((err) => {
          reject(err);
        })
      }); 
   }

  //  tblCodePrefixes table
    tblCodePrefixes(){
      // header changed integer to unique primary key 

      return new Promise((resolve, reject) => {
        let query = "CREATE TABLE IF NOT EXISTS 'tblCodePrefixes' (Id INTEGER PRIMARY KEY,HeaderPrefix TEXT(2),Header INTEGER ,WareHouseId TEXT(20),ItemCodeHasPrefix TEXT,ItemCodePrefix TEXT(10),InnerIdPrefix TEXT(2),OuterIdPrefix TEXT(2),InnerIdStartNumber NUMERIC(18,0),InnerIdEndNumber NUMERIC(18,0),OuterIdStartNumber NUMERIC(18,0),OuterIdEndNumber NUMBERIC(18,0),NetworkMode TEXT)";
        this.dbName.executeSql(query,[]).then((res) => {
         resolve(res);  
        }).catch((err) => {
          reject(err);
        })  
    })
    }
    gettblCodePrefixeswid(Wid){
      // header changed integer to unique primary key 
      return new Promise((resolve, reject) => {
        let query = "SELECT * FROM 'tblCodePrefixes'  where WareHouseId='"+Wid+"'";
        this.dbName.executeSql(query,[]).then((res) => {
         resolve(res);  
        }).catch((err) => {
          reject(err);
        })  
    })
    }
    inserttblCodePrefixes(values){
      return new Promise((resolve, reject) => {  
        debugger;     
        let header=1;
        let query = "INSERT INTO tblCodePrefixes(HeaderPrefix,Header,WareHouseId,ItemCodeHasPrefix,ItemCodePrefix,InnerIdPrefix,OuterIdPrefix,InnerIdStartNumber,InnerIdEndNumber,OuterIdStartNumber,OuterIdEndNumber,NetworkMode) VALUES('"+values.HeaderPrefix+"','"+header+"','"+values.WareHouseId+"','"+values.ischeckedprefix+"','"+values.ichp+"','"+values.inneridprefix+"','"+values.outeridprefix+"','"+values. inneridseriesstart+"','"+values. inneridseriesend+"','"+values.outeridseriesstart+"','"+values.outeridseriesend+"','"+values.networkmode+"')";
             this.dbName.executeSql(query, []).then((res) => {
              resolve(res);
            }).catch((err) => {
              reject(err);
            })       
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
    })   
    }
    getMaxHeader(){
      return new Promise((resolve, reject) => {
        this.dbName.open().then(() => {
           let query = "SELECT * FROM 'tblCodePrefixes' ORDER BY Header DESC limit 1";
           this.dbName.executeSql(query, []).then((res) => {
            resolve(res);
          }).catch((err) => {            
            reject(err);
          })
        });
      })
    }
    gettblCodePrefixes(){
      return new Promise((resolve, reject) => {
        // this.dbName.open().then(() => { 
          let query = "SELECT * FROM 'tblCodePrefixes'";
          this.dbName.executeSql(query, []).then((res) => {
            resolve(res);
          }).catch((err) => {
             reject(err);
          })
        });
    }
    gettblCodePrefixesbywarehouseid(WareHouseId){
      return new Promise((resolve, reject) => {
        // this.dbName.open().then(() => { 
          let query = "SELECT * FROM 'tblCodePrefixes' where WareHouseId='"+WareHouseId+"'";
          this.dbName.executeSql(query, []).then((res) => {
            resolve(res);
          }).catch((err) => {
            reject(err);
          })
        });
    }
    updatetblCodePrefixesbywarehouseid(values){
      return new Promise((resolve, reject) => {
        // this.dbName.open().then(() => { 
          let query = "UPDATE 'tblCodePrefixes' SET   HeaderPrefix='"+values.HeaderPrefix+"',ItemCodeHasPrefix='"+values.ischeckedprefix+"',ItemCodePrefix='"+values.ichp+"',InnerIdPrefix='"+values.inneridprefix+"',OuterIdPrefix='"+values.outeridprefix+"',InnerIdStartNumber='"+values.inneridseriesstart+"',InnerIdEndNumber='"+values.inneridseriesend+"',OuterIdStartNumber='"+values.outeridseriesstart+"',OuterIdEndNumber='"+values.outeridseriesend+"',NetworkMode='"+values.networkmode+"' where WareHouseId='"+values.WareHouseId+"'";
          //////console.log(query)
          this.dbName.executeSql(query, []).then((res) => {
            resolve(res);
          }).catch((err) => {
            //////console.log(err);
            reject(err);
          })
        });
    }



  //tblproducts table
  tblproducts(){
  return new Promise((resolve, reject) => {
    let query = "CREATE TABLE IF NOT EXISTS 'tblProducts' (ProductId NUMERIC(18,0) NOT NULL,ProductName TEXT(250) NOT NULL,ProductCode TEXT(20),UOM TEXT(10),ProductHierarchy TEXT(100),CategoryId INTEGER,ChildCount INTEGER)"
    this.dbName.executeSql(query,[]).then((res) => {
      resolve(res);  
      this.tblproductsunique();
    }).catch((err) => {
      reject(err);
    })  
  })
  }
  updatetblproducts(product,ProductName,ProductCode,ChildCount){
    return new Promise((resolve, reject) => {
      let query = "UPDATE 'tblProducts' SET ProductName='"+ProductName+"',ProductCode='"+ProductCode+"',ChildCount='"+ChildCount+"' where ProductId='"+product+"'";
      //console.log(query);
      this.dbName.executeSql(query,[]).then((res) => {
        resolve(res);  
        this.tblproductsunique();
      }).catch((err) => {
        reject(err);
      })  
    })
    }
  inserttblproducts(product){
    let prdouctname=product.ProductName.replace(/\'/g,"''");
    //console.log(prdouctname);
    let childcount=product.ChildCount;
    let childcount1;
    if(childcount==0||childcount==null){
       childcount1=1;
    }else{
       childcount1=childcount;
    }
    // console.log(childcount1);
    return new Promise((resolve, reject) => {
      let query = "INSERT INTO tblProducts(ProductId,ProductName,ProductCode,CategoryID,ChildCount,ProductHierarchy) VALUES('"+product.ProductID+"','"+prdouctname+"','"+product.ProductCode+"','"+product.CategoryID+"', '"+childcount1+"','"+product.ProductHierarchy+"')";
      console.log(query,"insertUsersdefault")
      this.dbName.executeSql(query, []).then((res) => {
        resolve(res);
      }).catch((err) => {
        reject(err);
      })     
    }) 
  }
  gettblproducts(){
    return new Promise((resolve, reject) => {
      // this.dbName.open().then(() => { 
        let query = "SELECT * FROM 'tblProducts'";
        //////console.log(query)
        this.dbName.executeSql(query, []).then((res) => {
          resolve(res);
        }).catch((err) => {
          //////console.log(err);
          reject(err);
        })
      });
  }
  gettblproductsOBPN(){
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
        })
      });
  }
  gettblproductsbyproductid(productid){
    return new Promise((resolve, reject) => {
      // this.dbName.open().then(() => { 
        let query = "SELECT * FROM 'tblProducts' where ProductId='"+productid+"'";
        //////console.log(query)
        this.dbName.executeSql(query, []).then((res) => {
          resolve(res);
        }).catch((err) => {
          //////console.log(err);
          reject(err);
        })
      });
  }
  deletetblproducts(){
    return new Promise((resolve, reject) => {
      // this.dbName.open().then(() => { 
        let query = "DELETE FROM 'tblProducts'";
        //////console.log(query)
        this.dbName.executeSql(query, []).then((res) => {
          resolve(res);
        }).catch((err) => {
          //////console.log(err);
          reject(err);
        })
      });
  }
  tblproductsunique(){
     return new Promise((resolve, reject) => {
      let query = "CREATE IF NOT EXISTS  UNIQUE INDEX UQ__tblProducts__000000000000002B ON tblProducts (ProductId ASC)";
      this.dbName.executeSql(query,[]).then((res) => {
        resolve(res);  
      }).catch((err) => {
        reject(err);
      })  
     })
  }
   
   //tblStoreLocations table
   tblStoreLocations(){
    return new Promise((resolve, reject) => {
      let query = "CREATE TABLE IF NOT EXISTS 'tblStoreLocations' (StoreLocationId INTEGER PRIMARY KEY,StoreLocation TEXT(50),Plant TEXT(20),Description TEXT(50))"
      this.dbName.executeSql(query,[]).then((res) => {
        resolve(res);  
        this.tblStoreLocationsunique();
      }).catch((err) => {
        reject(err);
      })  
   })
   }

   gettblStoreLocations(){
    return new Promise((resolve, reject) => {
      let query = "SELECT * FROM 'tblStoreLocations'"
      this.dbName.executeSql(query,[]).then((res) => {
        resolve(res); 
      }).catch((err) => {
        reject(err);
      })  
   })
   }
   gettblStoreLocationsbyid(StoreLocationId){
    return new Promise((resolve, reject) => {
      let query = "SELECT * FROM 'tblStoreLocations' where StoreLocationId='"+StoreLocationId+"'"
      this.dbName.executeSql(query,[]).then((res) => {
        resolve(res); 
      }).catch((err) => {
        reject(err);
      })  
   })
   }
   edittblStoreLocations(StoreLocationId,storelocation,desc){
   //console.log(StoreLocationId,storelocation,desc);
    return new Promise((resolve, reject) => {
      let query = "UPDATE 'tblStoreLocations' SET StoreLocation='"+storelocation+"' , Description='"+desc+"' WHERE StoreLocationId='"+StoreLocationId+"'";
      //console.log(query);
      this.dbName.executeSql(query,[]).then((res) => {
        resolve(res); 
      }).catch((err) => {
        reject(err);
      })  
   })
   }
   createStoreLocations(storelocation,desc){
    return new Promise((resolve, reject) => {
      let query = "INSERT INTO tblStoreLocations(StoreLocation,Description) VALUES('"+storelocation+"','"+desc+"')";
      this.dbName.executeSql(query,[]).then((res) => {
        resolve(res);  
        
      }).catch((err) => {
        reject(err);
      })  
   })
   }
   checkstorelocation(storelocation){
    return new Promise((resolve, reject) => {
      let query = "SELECT * FROM tblStoreLocations WHERE StoreLocation='"+storelocation+"'";
      this.dbName.executeSql(query,[]).then((res) => {
        resolve(res);  
        
      }).catch((err) => {
        reject(err);
      })  
   })
   }

   tblStoreLocationsunique(){
    return new Promise((resolve, reject) => {
      let query = "CREATE IF NOT EXISTS  UNIQUE INDEX UQ__tblStoreLocations__000000000000014D ON tblStoreLocations (StoreLocation ASC)";
      this.dbName.executeSql(query,[]).then((res) => {
        resolve(res);  
      }).catch((err) => {
        reject(err);
      })  
   })
   }
 
   //tblInBoundMain table
   tblInBoundMain(){
    return new Promise((resolve, reject) => {
      let query = "CREATE TABLE IF NOT EXISTS 'tblInBoundMain'(Header TEXT,ItemId NUMERIC(18,0) NOT NULL,PickDate TEXT NOT NULL,OuterId TEXT(15) NOT NULL,UserName TEXT(50),WareHouseId TEXT(20),IsUpdated INTEGER,StoreLocation TEXT(50),IsReturned INTEGER,ReturnDate TEXT,STNNumber TEXT(20))"
      debugger;
      console.log(query);
      this.dbName.executeSql(query,[]).then((res) => {
        resolve(res);  
        this.tblInBoundMainunique();
      }).catch((err) => {
        reject(err);
      })  
   })
   }
   
  GetDataInboundMain(OuterId){
    return new Promise((resolve, reject) => {
      let query = "Select * from 'tblInBoundMain' where OuterId='"+OuterId+"' COLLATE NOCASE";
      this.dbName.executeSql(query,[]).then((res) => {
        resolve(res);  
      }).catch((err) => {
        reject(err);
      })  
   })
   }
   GetDataInboundMainHeader(Header){
    return new Promise((resolve, reject) => {
      let query = "Select * from 'tblInBoundMain' where Header='"+Header+"' COLLATE NOCASE";
      this.dbName.executeSql(query,[]).then((res) => {
        resolve(res);  
      }).catch((err) => {
        reject(err);
      })  
   })
   }

   gettblInBoundMainisreturned(OuterId,Wid){
    return new Promise((resolve, reject) => {
      let query = "select * from 'tblInBoundMain' where IsReturned='1' and WareHouseId='"+Wid+"' and OuterId='"+OuterId+"' COLLATE NOCASE"
      this.dbName.executeSql(query,[]).then((res) => {
        resolve(res);  
        this.tblInBoundMainunique();
      }).catch((err) => {
        reject(err);
      })  
   })
   }
   gettblPalletMainisreturned(OuterId,Wid){
    return new Promise((resolve, reject) => {
      let query = "select * from 'tblPalletMain' where IsReturned='1'  and PalletId='"+OuterId+"' COLLATE NOCASE and WareHouseId='"+Wid+"'";
      this.dbName.executeSql(query,[]).then((res) => {
        resolve(res);  
        this.tblInBoundMainunique();
      }).catch((err) => {
        reject(err);
      })  
   })
   }
   checkingoutboundwithinboundproduct(ItemId){
    return new Promise((resolve, reject) => {
      let query = "select * from 'tblInBoundMain' left join 'tblProducts' on tblInBoundMain.ItemId=tblProducts.ItemId where tblInBoundMain.ItemId='"+ItemId+"'"
      this.dbName.executeSql(query,[]).then((res) => {
        resolve(res);  
        this.tblInBoundMainunique();
      }).catch((err) => {
        reject(err);
      })  
   })
   }   
   updateInboundMain(Wid){
     debugger;
    return new Promise((resolve, reject) => {
      let query = "update 'tblInBoundMain' set IsUpdated='1' where IsUpdated='0' and WareHouseId='"+Wid+"'";
     console.log(query);
      this.dbName.executeSql(query,[]).then((res) => {
        resolve(res);  
      }).catch((err) => {
        debugger;
        reject(err);
        console.log(err);
      })  
   })
   }
   updateInboundMainonebyone(Wid,Header){
    debugger;
   return new Promise((resolve, reject) => {
     let query = "update 'tblInBoundMain' set IsUpdated='1' where IsUpdated='0' and WareHouseId='"+Wid+"' and Header='"+Header+"'";
    console.log(query);
     this.dbName.executeSql(query,[]).then((res) => {
       resolve(res);  
     }).catch((err) => {
       debugger;
       reject(err);
       console.log(err);
     })  
  })
  }
   inserttblInBoundMain(header,itemid,outerid,warehouseid,username,storelocation,IsUpdated){
    var today = new Date();
    var date = today.getFullYear()+'-'+(today.getMonth()+1)+'-'+today.getDate();
    var time = today.getHours()+':'+today.getMinutes()+':'+today.getSeconds();
    //console.log(date + ' '+ time);
    this.createdon=date + ' '+ time;
    return new Promise((resolve, reject) => {
      let query = "INSERT INTO tblInBoundMain(Header,ItemId,OuterId,UserName,WareHouseId,StoreLocation,IsUpdated,PickDate) VALUES('"+header+"','"+itemid+"','"+outerid+"','"+username+"','"+warehouseid+"','"+storelocation+"','"+IsUpdated+"','"+this.createdon+"')";
    //console.log(query);
      this.dbName.executeSql(query,[]).then((res) => {
        resolve(res);  
      }).catch((err) => {
        reject(err);
      })  
   })
   }
   gettblinBoundMain(outerId){
    return new Promise((resolve, reject) => {
      // this.dbName.open().then(() => { 
        let query = "SELECT * FROM 'tblInBoundMain' where OuterId='"+outerId+"' COLLATE NOCASE";
        //////console.log(query)
        this.dbName.executeSql(query, []).then((res) => {
          resolve(res);
        }).catch((err) => {
          //////console.log(err);
          reject(err);
        })
      });
   }
   gettblinBoundMainoutbound(outerId,Wid){
    return new Promise((resolve, reject) => {
      // this.dbName.open().then(() => { 
        let query = "SELECT * FROM 'tblInBoundMain' where OuterId='"+outerId+"' COLLATE NOCASE and WareHouseId='"+Wid+"'";
        //////console.log(query)
        this.dbName.executeSql(query, []).then((res) => {
          resolve(res);
        }).catch((err) => {
          //////console.log(err);
          reject(err);
        })
      });
   }
   gettblinBoundMainDetail(outerId){
    return new Promise((resolve, reject) => {
      // this.dbName.open().then(() => { 
        let query = "SELECT * FROM 'tblInBoundDetail' where InnerId='"+outerId+"' COLLATE NOCASE";
        //////console.log(query)
        this.dbName.executeSql(query, []).then((res) => {
          resolve(res);
        }).catch((err) => {
          //////console.log(err);
          reject(err);
        })
      });
   } 
   gettblinBoundMainDetailoutbound(outerId,Wid){
    return new Promise((resolve, reject) => {
      // this.dbName.open().then(() => { 
        let query = "SELECT * FROM 'tblInBoundDetail' left join 'tblInBoundMain' on tblInBoundDetail.Header=tblInboundDetail.Header where tblInBoundDetail.InnerId='"+outerId+"' COLLATE NOCASE and tblInBoundDetail.WareHouseId='"+Wid+"'";
        //////console.log(query)
        this.dbName.executeSql(query, []).then((res) => {
          resolve(res);
        }).catch((err) => {
          //////console.log(err);
          reject(err);
        })
      });
   } 

   getMaxHeadertblinboundMain(){
    return new Promise((resolve, reject) => {
      this.dbName.open().then(() => {
         let query = "SELECT * FROM 'tblInBoundMain' ORDER BY Header DESC  limit 1";
         this.dbName.executeSql(query, []).then((res) => {
          resolve(res);
        }).catch((err) => {            
          reject(err);
        })
      });
    })
  }

   tblInBoundMainunique(){
    return new Promise((resolve, reject) => {
      let query = "CREATE IF NOT EXISTS  UNIQUE INDEX UQ__tblInBoundMain__000000000000000E ON tblInBoundMain (Header ASC)";
      this.dbName.executeSql(query,[]).then((res) => {
        resolve(res);  
      }).catch((err) => {
        reject(err);
      })  
   })
   }
 
   //tblInBoundDetail table
   tblInBoundDetail(){
    return new Promise((resolve, reject) => {
      let query = "CREATE TABLE IF NOT EXISTS 'tblInBoundDetail' (Header TEXT,InnerId TEXT(15) NOT NULL,DetailId INTEGER,RType INTEGER,RDescription TEXT(100),RDate TEXT,RHeader TEXT(10),IsReturned INTEGER,ReturnDate TEXT)"
      this.dbName.executeSql(query,[]).then((res) => {
        resolve(res);  
      }).catch((err) => {
        reject(err);
      })  
   })
   }
   inserttblInBoundDetail(header,innerid,detailid){
     
     this.warehousedetails=JSON.parse(localStorage.getItem("warehouse"));
     
    return new Promise((resolve, reject) => {
      let query = "INSERT INTO tblInBoundDetail(Header,InnerId,DetailId) VALUES('"+header+"','"+innerid+"','"+detailid+"')";
      //console.log(query,"insertUsersdefault")
      this.dbName.executeSql(query, []).then((res) => {
        resolve(res);
      }).catch((err) => {
        reject(err);
      })     
    }) 
   }
   gettblInBoundDetail(InnerId){
    return new Promise((resolve, reject) => {
      // this.dbName.open().then(() => { 
        let query = "SELECT * FROM 'tblInBoundDetail' where InnerId='"+InnerId+"' COLLATE NOCASE";
        //////console.log(query)
        this.dbName.executeSql(query, []).then((res) => {
          resolve(res);
        }).catch((err) => {
          //////console.log(err);
          reject(err);
        })
      });
   }
   getdatafromtablinboundandinbounddetails(outerid,wid){
    return new Promise((resolve, reject) => {
       let query = "SELECT * FROM 'tblInBoundMain' left join 'tblInBoundDetail' on tblInBoundMain.Header=tblInBoundDetail.Header  where tblInBoundMain.OuterId='"+outerid+"' COLLATE NOCASE and tblInBoundDetail.RType='1' or tblInBoundDetail.RType='2' and tblInBoundMain.WareHouseId='"+wid+"' ";
         this.dbName.executeSql(query, []).then((res) => {
          resolve(res);
        }).catch((err) => { 
          reject(err);
        })
      });
   }
   getdatafromtablinboundandinbounddetailss(outerid){
    return new Promise((resolve, reject) => {
       let query = "SELECT * FROM 'tblInBoundMain' left join 'tblInBoundDetail' on tblInBoundMain.Header=tblInBoundDetail.Header  where tblInBoundMain.OuterId='"+outerid+"' COLLATE NOCASE and tblInBoundDetail.RType='1' or tblInBoundDetail.RType='2'";
         this.dbName.executeSql(query, []).then((res) => {
          resolve(res);
        }).catch((err) => { 
          reject(err);
        })
      });
   }
   getdatafromtablinboundandinbounddetails1(outerid){
    return new Promise((resolve, reject) => {
       let query = "SELECT * FROM 'tblInBoundMain' left join 'tblInBoundDetail' on tblInBoundMain.Header=tblInBoundDetail.Header  where tblInBoundDetail.InnerId='"+outerid+"'  COLLATE NOCASE or tblInBoundMain.OuterId= '"+outerid+"'   COLLATE NOCASE";
         this.dbName.executeSql(query, []).then((res) => {
          resolve(res);
        }).catch((err) => { 
          reject(err);
        })
      });
   }
   getheadercountininnerids(header){
    return new Promise((resolve, reject) => {
       let query = "SELECT * FROM 'tblInBoundDetail'  where Header='"+header+"'";
       //console.log(query);
       this.dbName.executeSql(query, []).then((res) => {
          resolve(res);
        }).catch((err) => { 
          reject(err);
        })
      });
   }
   checkininneridsinoutbound(OuterId){
    return new Promise((resolve, reject) => {
       let query = "SELECT * FROM 'tblOutboundDetail'  where OuterId ='"+OuterId+"'";
       //console.log(query);
       this.dbName.executeSql(query, []).then((res) => {
          resolve(res);
        }).catch((err) => { 
          reject(err);
        })
      });
   }


   getheaderInboundMain(header){
    return new Promise((resolve, reject) => {
       let query = "SELECT * FROM 'tblInBoundMain'  where Header='"+header+"'";
       //console.log(query);
       this.dbName.executeSql(query, []).then((res) => {
          resolve(res);
        }).catch((err) => { 
          reject(err);
        })
      });
   }
   getheadercountinpalletOuterids(header){
    return new Promise((resolve, reject) => {
       let query = "SELECT * FROM 'tblPalletDetails'  where Header='"+header+"'";
         this.dbName.executeSql(query, []).then((res) => {
          resolve(res);
        }).catch((err) => { 
          reject(err);
        })
      });
   }
   
   
   //tblOutBoundMain table
   tblOutBoundMain(){
    return new Promise((resolve, reject) => {
      let query = "CREATE TABLE IF NOT EXISTS 'tblOutBoundMain' (Header TEXT NOT NULL,SapId TEXT(100) NOT NULL,PickTEXT TEXT NOT NULL, TotalPallets INTEGER NOT NULL,TotalPackets INTEGER NOT NULL, TotalItems INTEGER NOT NULL,IsAccepted INTEGER,IsUpdated INTEGER,UserName TEXT(50),WareHouseId TEXT(20),StoreLocation TEXT(50))";
             this.dbName.executeSql(query,[]).then((res) => {
        resolve(res);  
      }).catch((err) => {
        reject(err);
      })  
   })
   }
   
   inserttblOutBoundMain(data){
    return new Promise((resolve, reject) => {
      let query = "INSERT INTO tblOutBoundMain(Header,SapId,PickText,TotalPallets,TotalPackets,TotalItems,IsAccepted,IsUpdated,UserName,WareHouseId,StoreLocation) VALUES('"+data.Header+"','"+data.SapId+"','"+data.PickText+"','"+data.TotalPallets+"','"+data.TotalPackets+"','"+data.TotalItems+"','0','"+data.IsUpdated+"','"+data.UserName+"','"+data.WareHouseId+"','"+data.StoreLocation+"')";
           //console.log(query);
      this.dbName.executeSql(query,[]).then((res) => {
        resolve(res);  
      }).catch((err) => {
        reject(err);
      })  
   })
   }
   
    
   GettblOutBoundDetail(OuterId,Wid,Storelocation){
    return new Promise((resolve, reject) => {
      let query = "select * from 'tblOutBoundDetail' left join 'tblOutBoundMain' on tblOutBoundMain.Header=tblOutBoundDetail.Header where tblOutBoundMain.StoreLocation='"+Storelocation+"' and  tblOutBoundMain.WareHouseId='"+Wid+"' and tblOutBoundDetail.OuterId='"+OuterId+"'  COLLATE NOCASE";
             this.dbName.executeSql(query,[]).then((res) => {
        resolve(res);  
      }).catch((err) => {
        reject(err);
      })  
   })
   }
   
   //tblOutBoundDetail table
   tblOutBoundDetail(){
    return new Promise((resolve, reject) => {
      let query = "CREATE TABLE IF NOT EXISTS 'tblOutBoundDetail' (Header TEXT NOT NULL,OuterId TEXT(15) NOT NULL,OuterIdType INTEGER NOT NULL,DetailId INTEGER NOT NULL)";
             this.dbName.executeSql(query,[]).then((res) => {
        resolve(res);  
      }).catch((err) => {
        reject(err);
      })  
   })
   }
   getOutBoundDetail(OuterId,WareHouseId){
     console.log(WareHouseId);
    return new Promise((resolve, reject) => {
      let query = "SELECT * FROM 'tblOutBoundDetail' left join 'tblOutBoundMain' on tblOutBoundMain.Header=tblOutBoundDetail.Header  WHERE tblOutBoundMain.WareHouseId='"+WareHouseId+"' and tblOutBoundDetail.OuterId='"+OuterId+"' COLLATE NOCASE";
      this.dbName.executeSql(query,[]).then((res) => {
        resolve(res);  
      }).catch((err) => {
        reject(err);
      })  
   })
   }
   inserttblOutboundDetail(header,outerid,outeridtype,detailid){
     return new Promise((resolve, reject) => {
     let query = "INSERT INTO tblOutBoundDetail(Header,OuterId,OuterIdType,DetailId) VALUES('"+header+"','"+outerid+"','"+outeridtype+"','"+detailid+"')";
     //console.log(query,"insertUsersdefault")
     this.dbName.executeSql(query, []).then((res) => {
       resolve(res);
     }).catch((err) => {
       reject(err);
     })     
   }) 
  }
  
  
   

   gettblOutBoundDetail(OuterId){
    return new Promise((resolve, reject) => {
      // this.dbName.open().then(() => { 
        let query = "SELECT * FROM 'tblOutBoundDetail' where OuterId='"+OuterId+"'  COLLATE NOCASE";
        //////console.log(query)
        this.dbName.executeSql(query, []).then((res) => {
          resolve(res);
        }).catch((err) => {
          //////console.log(err);
          reject(err);
        })
      });
  }
   // tblPalletMain table
   tblPalletMain(){
    return new Promise((resolve, reject) => {
      let query = "CREATE TABLE IF NOT EXISTS 'tblPalletMain' (Header TEXT,PickTEXT TEXT NOT NULL,PalletId TEXT(15),WareHouseId TEXT(20),IsUpdated INTEGER,UserName TEXT(50),StoreLocation TEXT(50),IsReturned INTEGER,ReturnDate TEXT,STNNumber TEXT(20))";
             this.dbName.executeSql(query,[]).then((res) => {
        resolve(res);  
      }).catch((err) => {
        reject(err);
      })  
   })
   }
   getdatafromtablpalletanddetails(outerid,Wid){
    return new Promise((resolve, reject) => {
       let query = "SELECT * FROM 'tblPalletMain' left join 'tblPalletDetails' on tblPalletMain.Header=tblPalletDetails.Header  where tblPalletMain.PalletId='"+outerid+"' COLLATE NOCASE and tblPalletDetails.RType='1' or tblPalletDetails.RType='2' and tblPalletMain.WareHouseId='"+Wid+"'";
         this.dbName.executeSql(query, []).then((res) => {
          resolve(res);
        }).catch((err) => { 
          reject(err);
        })
      });
   }
   getdatafromtablpalletanddetails1(outerid,Wid){
    return new Promise((resolve, reject) => {
       let query = "SELECT * FROM 'tblPalletMain' left join 'tblPalletDetails' on tblPalletMain.Header=tblPalletDetails.Header  where tblPalletMain.PalletId='"+outerid+"' and tblPalletMain.WareHouseId='"+Wid+"'";
       console.log(query);  
       this.dbName.executeSql(query, []).then((res) => {
          resolve(res);
        }).catch((err) => { 
          reject(err);
        })
      });
   }
   inserttblpalletmain(header,picktext,outerid,wid,username,storelocation,isupdated){     
    return new Promise((resolve, reject) => {
      let query = "INSERT INTO tblPalletMain(Header,PickTEXT,PalletId,WareHouseId,IsUpdated,UserName,StoreLocation) VALUES('"+header+"','"+picktext+"','"+outerid+"','"+wid+"','"+isupdated+"', '"+username+"','"+storelocation+"')";
      //console.log(query,"insertUsersdefault")
      this.dbName.executeSql(query, []).then((res) => {
        resolve(res);
      }).catch((err) => {
        reject(err);
      })     
    }) 
  }
   gettblPalletMain(outerId){
    return new Promise((resolve, reject) => {
      let query = "SELECT * FROM 'tblPalletMain' where PalletId='"+outerId+"' COLLATE NOCASE";
             this.dbName.executeSql(query,[]).then((res) => {
        resolve(res);  
      }).catch((err) => {
        reject(err);
      })  
   })
   }
   gettblPalletMainsearch(outerId,Wid){
    return new Promise((resolve, reject) => {
      let query = "SELECT * FROM 'tblPalletMain' where WareHouseId='"+Wid+"' and PalletId='"+outerId+"' COLLATE NOCASE";
             this.dbName.executeSql(query,[]).then((res) => {
        resolve(res);  
      }).catch((err) => {
        reject(err);
      })  
   })
   }
   gettblPalletMainsearch1(Header){
    return new Promise((resolve, reject) => {
      let query = "SELECT * FROM 'tblPalletDetails' where Header='"+Header+"'";
             this.dbName.executeSql(query,[]).then((res) => {
        resolve(res);  
      }).catch((err) => {
        reject(err);
      })  
   })
   }
   getdatafromtablinboundandsearch(outerid,Wid){
    return new Promise((resolve, reject) => {
       let query = "SELECT * FROM 'tblInBoundMain' where  WareHouseId='"+Wid+"' and OuterId= '"+outerid+"' COLLATE NOCASE";
         this.dbName.executeSql(query, []).then((res) => {
          resolve(res);
        }).catch((err) => { 
          reject(err);
        })
      });
   }
   getdatafromtablinboundandsearch1(outerid,Wid){
    return new Promise((resolve, reject) => {
       let query = "SELECT * FROM 'tblInBoundDetail' left join 'tblInBoundMain' where  tblInBoundMain.WareHouseId='"+Wid+"' and tblInBoundDetail.InnerId= '"+outerid+"' COLLATE NOCASE";
         this.dbName.executeSql(query, []).then((res) => {
          resolve(res);
        }).catch((err) => { 
          reject(err);
        })
      });
  
   }
   getdatafromdetailsheader(Header){
    return new Promise((resolve, reject) => {
       let query = "SELECT * FROM 'tblInBoundDetail' where Header='"+Header+"'";
         this.dbName.executeSql(query, []).then((res) => {
          resolve(res);
        }).catch((err) => { 
          reject(err);
        })
      });
  
   }
    
   gettblPalletMainpalletid(Header){
    return new Promise((resolve, reject) => {
      let query = "SELECT * FROM 'tblPalletMain' where Header='"+Header+"'";
             this.dbName.executeSql(query,[]).then((res) => {
        resolve(res);  
      }).catch((err) => {
        reject(err);
      })  
   })
   }
   gettblPalletMainoutbound(outerId,Wid){
    return new Promise((resolve, reject) => {
      let query = "SELECT * FROM 'tblPalletMain' where PalletId='"+outerId+"' COLLATE NOCASE and WareHouseId='"+Wid+"' COLLATE NOCASE";
             this.dbName.executeSql(query,[]).then((res) => {
        resolve(res);  
      }).catch((err) => {
        reject(err);
      })  
   })
   }
   //kumar 2022-07-29
   gettblPalletdata(outerId,Wid,SapId,date){
    return new Promise((resolve, reject) => {
      let query = "select distinct '"+SapId+"' as SapID, PalletId,tblInBoundMain.OuterId,InnerId,'"+date+"' as date from tblPalletMain Inner Join tblPalletDetails on tblPalletDetails.Header = tblPalletMain.Header Inner Join tblInBoundMain on tblInBoundMain.OuterId = tblPalletDetails.OuterId Inner Join tblInBoundDetail on tblInBoundDetail.Header = tblInBoundMain.Header where tblPalletMain.PalletId ='"+outerId+"' and tblPalletMain.WareHouseId ='"+Wid+"' COLLATE NOCASE";
             this.dbName.executeSql(query,[]).then((res) => {
        resolve(res);  
      }).catch((err) => {
        reject(err);
      })  
   })
   }

   gettblPalletMainDetail(outerId){
    return new Promise((resolve, reject) => {
      let query = "SELECT * FROM 'tblPalletDetails' where OuterId='"+outerId+"' COLLATE NOCASE";
      this.dbName.executeSql(query,[]).then((res) => {
        resolve(res);  
      }).catch((err) => {
        reject(err);
      })  
   })
   }
   gettblPalletMainDetailoutbound(outerId,Wid){
    return new Promise((resolve, reject) => {
      let query = "SELECT * FROM 'tblPalletDetails' left join 'tblPalletMain' on tblPalletMain.Header=tblPalletDetails.Header where tblPalletDetails.OuterId='"+outerId+"' and tblPalletMain.WareHouseId='"+Wid+"' COLLATE NOCASE";
      this.dbName.executeSql(query,[]).then((res) => {
        resolve(res);  
      }).catch((err) => {
        reject(err);
      })  
   })
   }
   getdatatbloutboundmainanddetails(outerId){
    return new Promise((resolve, reject) => {
      let query = "SELECT * FROM 'tblOutBoundDetail' where OuterId='"+outerId+"' COLLATE NOCASE"; 
       this.dbName.executeSql(query,[]).then((res) => {
        resolve(res);  
      }).catch((err) => {
        reject(err);
      })  
   })
   }
   gettblPalletMainandRtpe(outerId,WareHouseId){
    return new Promise((resolve, reject) => {
      let query = "select * from 'tblPalletMain' left Join 'tblPalletDetails'  on tblPalletMain.Header=tblPalletDetails.Header where WareHouseId='"+WareHouseId+"' and PalletId='"+outerId+"' COLLATE NOCASE and Rtype='4'";
             this.dbName.executeSql(query,[]).then((res) => {
        resolve(res);  
      }).catch((err) => {
        reject(err);
      })  
   })
   }
   gettblInBoundMainandRtpe(outerId,WareHouseId){
    return new Promise((resolve, reject) => {
      let query = "select * from 'tblInBoundMain' left Join 'tblInBoundDetail'  on tblInBoundMain.Header=tblInBoundDetail.Header where WareHouseId='"+WareHouseId+"' and OuterId='"+outerId+"' COLLATE NOCASE and Rtype='4'";
             this.dbName.executeSql(query,[]).then((res) => {
        resolve(res);  
      }).catch((err) => {
        reject(err);
      })  
   })
   }
  
   updatePalletMain(Wid){
    return new Promise((resolve, reject) => {
      let query = "UPDATE 'tblPalletMain' SET IsUpdated='1' WHERE IsUpdated='0' and WareHouseId='"+Wid+"'";
              this.dbName.executeSql(query,[]).then((res) => {
        resolve(res);  
      }).catch((err) => {
        reject(err);
      })  
   })
   }
   updatePalletMainonebyone(Wid,Header){
    return new Promise((resolve, reject) => {
      let query = "UPDATE 'tblPalletMain' SET IsUpdated='1' WHERE IsUpdated='0' and WareHouseId='"+Wid+"' and  Header='"+Header+"'";
              this.dbName.executeSql(query,[]).then((res) => {
        resolve(res);  
      }).catch((err) => {
        reject(err);
      })  
   })
   }
   updateOutBoundMain(Wid){
    return new Promise((resolve, reject) => {
      let query = "UPDATE 'tblOutBoundMain' SET IsUpdated='1' WHERE IsUpdated='0' and WareHouseId='"+Wid+"'";
      console.log(query);    
      this.dbName.executeSql(query,[]).then((res) => {
        resolve(res);  
      }).catch((err) => {
        reject(err);
      })  
   })
   }

   updateOutBoundMainonebyone(Wid,Header){
    return new Promise((resolve, reject) => {
      let query = "UPDATE 'tblOutBoundMain' SET IsUpdated='1' WHERE IsUpdated='0' and WareHouseId='"+Wid+"' and Header='"+Header+"'";
      console.log(query);    
      this.dbName.executeSql(query,[]).then((res) => {
        resolve(res);  
      }).catch((err) => {
        reject(err);
      })  
   })
   }
  
   //  tblPalletDetails table
   tblPalletDetails(){
    return new Promise((resolve, reject) => {
      let query = "CREATE TABLE IF NOT EXISTS 'tblPalletDetails' (Header TEXT,OuterId TEXT(15) NOT NULL,DetailId INTEGER,RType INTEGER,RDescription TEXT(100),RDate TEXT,RHeader TEXT(10))";
             this.dbName.executeSql(query,[]).then((res) => {
        resolve(res);  
      }).catch((err) => {
        reject(err);
      })  
   })
   }
   inserttblPalletDetails(Header,OuterId,DetailId){     
    return new Promise((resolve, reject) => {
      let query = "INSERT INTO tblPalletDetails(Header,OuterId,DetailId) VALUES('"+Header+"','"+OuterId+"','"+DetailId+"')";
      //console.log(query,"insertUsersdefault")
      this.dbName.executeSql(query, []).then((res) => {
        resolve(res);
      }).catch((err) => {
        reject(err);
      })     
    }) 
   }
   
   getPalletDetails(outerid){
    return new Promise((resolve, reject) => {
      let query = "SELECT * FROM 'tblPalletDetails' WHERE OuterId='"+outerid+"'  COLLATE NOCASE";
             this.dbName.executeSql(query,[]).then((res) => {
        resolve(res);  
      }).catch((err) => {
        reject(err);
      })  
   })
   }
   getPalletDetailsheader(Header){
    return new Promise((resolve, reject) => {
      let query = "SELECT * FROM 'tblPalletMain' WHERE Header='"+Header+"'";
             this.dbName.executeSql(query,[]).then((res) => {
        resolve(res);  
      }).catch((err) => {
        reject(err);
      })  
   })
   }
   fororderdetailsPalletDetails(Header){
    return new Promise((resolve, reject) => {
      let query = "SELECT OuterId FROM 'tblPalletDetails' WHERE Header='"+Header+"'  COLLATE NOCASE";
             this.dbName.executeSql(query,[]).then((res) => {
        resolve(res);  
      }).catch((err) => {
        reject(err);
      })  
   })
   }
   fororderdetailsPalletMain(Header){
    return new Promise((resolve, reject) => {
      let query = "SELECT * FROM 'tblPalletMain' WHERE Header='"+Header+"'";
             this.dbName.executeSql(query,[]).then((res) => {
        resolve(res);  
      }).catch((err) => {
        reject(err);
      })  
   })
   }  
   fororderdetailsInboundDetails(Header){
    return new Promise((resolve, reject) => {
      let query = "SELECT * FROM 'tblInBoundDetail' WHERE Header='"+Header+"'";
             this.dbName.executeSql(query,[]).then((res) => {
        resolve(res);  
      }).catch((err) => {
        reject(err);
      })  
   })
   }

   checkInboundDetailsinouttable(Header){
    return new Promise((resolve, reject) => {
      let query = "SELECT * FROM 'TbloutboundDetail' WHERE Outerid in ( select InnerId from TblInboundDetail where Header = '"+Header+"') COLLATE NOCASE";
             this.dbName.executeSql(query,[]).then((res) => {
        resolve(res);  
      }).catch((err) => {
        reject(err);
      })  
   })
   }

   fororderdetailsInBoundMain(Header){
    return new Promise((resolve, reject) => {
      let query = "SELECT * FROM 'tblInBoundMain' WHERE Header='"+Header+"'";
             this.dbName.executeSql(query,[]).then((res) => {
        resolve(res);  
      }).catch((err) => {
        reject(err);
      })  
   })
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
   fororderdetailsOutBoundMain(WareHouseId,Outerid){
    return new Promise((resolve, reject) => {
      let query = "SELECT * FROM 'tblOutBoundDetail' left join 'tblOutBoundMain' on tblOutBoundMain.Header=tblOutBoundDetail.Header where tblOutBoundMain.WareHouseId='"+WareHouseId+"' and tblOutBoundDetail.Outerid = '"+Outerid+"'";
             this.dbName.executeSql(query,[]).then((res) => {
        resolve(res);  
      }).catch((err) => {
        reject(err);
      })  
   })
   }  

   fororderdetailsOutBoundMaind(WareHouseId,Header){
    return new Promise((resolve, reject) => {
      let query = "SELECT * FROM 'tblOutBoundDetail' Inner Join 'tblOutBoundMain' on tblOutBoundMain.Header=tblOutBoundDetail.Header where tblOutBoundMain.WareHouseId='"+WareHouseId+"' and tblOutBoundDetail.Outerid in (Select OuterId From tblPalletDetails where Header = '"+Header+"') ";
             this.dbName.executeSql(query,[]).then((res) => {
        resolve(res);  
      }).catch((err) => {
        reject(err);
      })  
   })
   }  



   getPalletDetailscheckrtype(outerid){
    return new Promise((resolve, reject) => {
      let query = "SELECT * FROM 'tblPalletDetails' WHERE Rtype='1' 0r Rtype='2' and OuterId='"+outerid+"' COLLATE NOCASE";
             this.dbName.executeSql(query,[]).then((res) => {
        resolve(res);  
      }).catch((err) => {
        reject(err);
      })  
   })
   }
   getInboundData(outerid,WareHouseId,SapId){
    return new Promise((resolve, reject) => {
      let query = "SELECT OuterId,InnerId,"+SapId+" as SapID,"+new Date()+" as date,'null' as PalletId FROM 'tblInBoundDetail' inner join 'tblInBoundMain' on tblInBoundMain.header=tblInBoundDetail.header where OuterId='"+outerid+"' and tblInBoundMain.WareHouseId='"+WareHouseId+"' COLLATE NOCASE";
             this.dbName.executeSql(query,[]).then((res) => {
        resolve(res);  
      }).catch((err) => {
        reject(err);
      })  
   })
   }

   deletePalletDetailsData(Header){
    return new Promise((resolve, reject) => {
      let query = "DELETE FROM 'tblPalletDetails' WHERE Header='"+Header+"'";
       //console.log(query,"insertUsersdefault")
      this.dbName.executeSql(query, []).then((res) => {
        resolve(res);
      }).catch((err) => {
        reject(err);
      })     
    }) 
   }
   deletePalletMainData(Header){
    return new Promise((resolve, reject) => {
      let query = "DELETE FROM 'tblPalletMain' WHERE Header='"+Header+"'";
       //console.log(query,"insertUsersdefault")
      this.dbName.executeSql(query, []).then((res) => {
        resolve(res);
      }).catch((err) => {
        reject(err);
      })     
    }) 
   }
   //  tblBreakages table
   tblBreakages(){
    return new Promise((resolve, reject) => {
      let query = "CREATE TABLE IF NOT EXISTS 'tblBreakages' (BreakageId TEXT(15),BreakageType INTEGER,InnerId TEXT(20),PickTEXT TEXT NOT NULL)";
             this.dbName.executeSql(query,[]).then((res) => {
        resolve(res);  
      }).catch((err) => {
        reject(err);
      })  
   })
   }

      //  tbloutboundstoreate table
      tbloutboundstoreate(){
        return new Promise((resolve, reject) => {
          let query = "CREATE TABLE IF NOT EXISTS 'tbloutboundstoreate' (sapid INTEGER,palletid TEXT(15) collate nocase,outerid TEXT(15) collate nocase,innerid TEXT(15) collate nocase,date TEXT(100) NOT NULL)";
                 this.dbName.executeSql(query,[]).then((res) => {
            resolve(res);  
          }).catch((err) => {
            console.log(err)
            reject(err);
          })  
       })
       }

        //  tbloutboundstoreate table
      getsaplocaldata(sapid){
        return new Promise((resolve, reject) => {
          // let query = "select distinct palletid as OutboundId,'pallet' as type from tbloutboundstoreate where sapid = '"+sapid+"' and palletid is not null union all select distinct outerid as OutboundId,'case' as type from tbloutboundstoreate where sapid = '"+sapid+"' and palletid is null";
          //       this.dbName.executeSql(query,[]).then((res) => {
            let query = " select * from (select DISTINCT outerid as 'OutboundId','case' as 'type' from tbloutboundstoreate where sapid = '"+sapid+"' and (palletid is null or palletid = 'undefined') UNION ALL select distinct palletid as 'OutboundId','pallet' as 'type' from tbloutboundstoreate where sapid = '"+sapid+"') z where z.OutboundId <> 'undefined'";
                this.dbName.executeSql(query,[]).then((res) => {
            resolve(res);  
          }).catch((err) => {
            console.log(err)
            reject(err);
          })  
        })
        }


       palletcount(sapid){
        return new Promise((resolve, reject) => {
          let query = "select * from (Select DISTINCT palletid from tbloutboundstoreate where sapid = '"+sapid+"' and (palletid is not null or palletid != 'undefined')) z where z.palletid <> 'undefined' ";
          // let query = "Select palletid from tbloutboundstoreate ";
                 this.dbName.executeSql(query,[]).then((res) => {
            resolve(res);  
            console.log(res,'palltC');
          }).catch((err) => {
            console.log(err,'errPalltCnt')
            reject(err);
          })  
       })
       }

       casecount(sapid){
        return new Promise((resolve, reject) => {
          let query = "Select DISTINCT outerid as palletid from tbloutboundstoreate where sapid = '"+sapid+"' and palletid is not null";
          // let query = "Select outerid as palletid from tbloutboundstoreate ";
                 this.dbName.executeSql(query,[]).then((res) => {
            resolve(res);  
            console.log(res,'caseC');
          }).catch((err) => {
            console.log(err)
            reject(err);
          })  
       })
       }


       getlocalstoredata(sapid,outerId){
        
          return new Promise((resolve, reject) => {
            // this.dbName.executeSql("DELETE FROM 'tbloutboundstoreate'",[]).then((resdel) => {
            let query = "SELECT * FROM 'tbloutboundstoreate' where sapid = '"+sapid+"' and (palletid='"+outerId+"' or outerid = '"+outerId+"' or innerid = '"+outerId+"')  COLLATE NOCASE";
                   this.dbName.executeSql(query,[]).then((res) => {
              resolve(res);  
            }).catch((err) => {
              reject(err);
            })  
        //  })
        })
       }
       deletelocalstoredata(sapid,outerId){
        
        return new Promise((resolve, reject) => {
          // this.dbName.executeSql("DELETE FROM 'tbloutboundstoreate'",[]).then((resdel) => {
          let query = "DELETE FROM 'tbloutboundstoreate' where sapid = '"+sapid+"' and (palletid='"+outerId+"' or outerid = '"+outerId+"' or innerid = '"+outerId+"')  COLLATE NOCASE";
                 this.dbName.executeSql(query,[]).then((res) => {
            resolve(res);  
          }).catch((err) => {
            reject(err);
          })  
      //  })
      })
     }
////////TEst
       getlocalstoredataN(sapid,outerId){
        
        return new Promise((resolve, reject) => {
          let query = "SELECT * FROM 'tbloutboundstoreate' ";
                 this.dbName.executeSql(query,[]).then((res) => {
            resolve(res);  
          }).catch((err) => {
            reject(err);
          })  
      //  })
      })
     }

       inslocalstoredata(rows:any){
        let row_data=[];
        for (var i = 0; i < rows.length; i++) {
          row_data.push("('"+rows.item(i).SapID+"','"+rows.item(i).PalletId+"','"+rows.item(i).OuterId+"','"+rows.item(i).InnerId+"','"+rows.item(i).date+"')");
        }
        let t=row_data.join(",")
        return new Promise((resolve, reject) => {
          let query = "INSERT INTO tbloutboundstoreate(sapid,palletid,outerid,innerid,date) VALUES"+t+"";
          console.log(query,"-tbloutboundstoreate")
                 this.dbName.executeSql(query,[]).then((res) => {
            resolve(res);  
            console.log(res,'swam-res')
          }).catch((err) => {
            console.log(err,'swam')
            reject(err);
          })  
       })
       }
       inslocalstoredata2(rows:any){
        let row_data=[];
        for (var i = 0; i < rows.length; i++) {
          row_data.push("('"+rows[i].Sapid+"','"+rows[i].PalletId+"','"+rows[i].OuterId+"','"+rows[i].InnerId+"','"+rows[i].Date+"')");
        }
        let t=row_data.join(",")
        return new Promise((resolve, reject) => {
          let query = "INSERT INTO tbloutboundstoreate(sapid,palletid,outerid,innerid,date) VALUES"+t+"";
          console.log(query,"-tbloutboundstoreate")
                 this.dbName.executeSql(query,[]).then((res) => {
                  console.log(res)
            resolve(res);  
          },(err)=>{
            console.log(err)
          }).catch((err) => {
            console.log(err)
            reject(err);
          })  
       })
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

   InserttblBreakages(BreakageId,Date,Type,InnerId){
    return new Promise((resolve, reject) => {
      let query = "INSERT INTO tblBreakages(BreakageId,BreakageType,PickTEXT,InnerId) VALUES('"+BreakageId+"','"+Type+"','"+Date+"','"+InnerId+"')";
             this.dbName.executeSql(query,[]).then((res) => {
        resolve(res);  
      }).catch((err) => {
        reject(err);
      })  
   })
   } 
   InserttblBreakages1(BreakageId,Date,InnerId){
    return new Promise((resolve, reject) => {
      let query = "INSERT INTO tblBreakages(BreakageId,BreakageType,PickTEXT,InnerId) VALUES('"+BreakageId+"','case','"+Date+"','"+InnerId+"')";
             this.dbName.executeSql(query,[]).then((res) => {
        resolve(res);  
      }).catch((err) => {
        reject(err);
      })  
   })
   } 
   gettblBreakages(outerId){
    return new Promise((resolve, reject) => {
      let query = "SELECT * FROM 'tblBreakages' where BreakageId='"+outerId+"'  COLLATE NOCASE";
             this.dbName.executeSql(query,[]).then((res) => {
        resolve(res);  
      }).catch((err) => {
        reject(err);
      })  
   })
   }
   //server upload pending count calculation

   getcountofserveruploadinboundmain(WareHouseId){
    return new Promise((resolve, reject) => {
      this.dbName.open().then(() => {
        let query = "SELECT COUNT(*) as count FROM 'tblInBoundMain' where IsUpdated='0' and WareHouseId='"+WareHouseId+"'";
        this.dbName.executeSql(query, []).then((res) => {
          resolve(res);
        }).catch((err) => {
          ////////console.log(err);
          reject(err);
        })
      });
    })
   }
   getcountofserveruploadpalletdmain(WareHouseId){
    return new Promise((resolve, reject) => {
      this.dbName.open().then(() => {
        let query = "SELECT COUNT(*) as count FROM 'tblPalletMain' where IsUpdated='0' and WareHouseId='"+WareHouseId+"'";
        this.dbName.executeSql(query, []).then((res) => {
          resolve(res);
        }).catch((err) => {
          ////////console.log(err);
          reject(err);
        })
      });
    })
   }
   getcountofserveruploadoutboundmain(WareHouseId){
    return new Promise((resolve, reject) => {
      this.dbName.open().then(() => {
        let query = "SELECT COUNT(*) as count FROM 'tblOutBoundMain' where IsUpdated='0' and WareHouseId='"+WareHouseId+"'";
        this.dbName.executeSql(query, []).then((res) => {
          resolve(res);
        }).catch((err) => {
          ////////console.log(err);
          reject(err);
        })
      });
    })
   }
   //getting server upload records
    getdatafrominboundmainanddetails(WareHouseId){
      return new Promise((resolve, reject) => {
        let query = "SELECT * FROM 'tblInBoundMain' where IsUpdated='0' and WareHouseId='"+WareHouseId+"'";
          this.dbName.executeSql(query, []).then((res) => {
          resolve(res);
        }).catch((err) => { 
          reject(err);
        })
      });
    }
    
    getdatafrominboundmainanddetails1(header){
      return new Promise((resolve, reject) => {
       let query = "SELECT * FROM 'tblInBoundDetail' where Header='"+header+"'";
    this.dbName.executeSql(query, []).then((res) => {
          resolve(res);
        }).catch((err) => { 
          reject(err);
        })
      });
    }
    getdatafrompalletmainanddetails(WareHouseId){
      return new Promise((resolve, reject) => {
        let query = "SELECT * FROM 'tblPalletMain'  where IsUpdated='0' and WareHouseId='"+WareHouseId+"'";
          this.dbName.executeSql(query, []).then((res) => {
          resolve(res);
        }).catch((err) => { 
          reject(err);
        })
      });
    }
    getdatafrompalletmainanddetails1(header){
      return new Promise((resolve, reject) => {
        let query = "SELECT * FROM 'tblPalletDetails' where Header='"+header+"'";
          this.dbName.executeSql(query, []).then((res) => {
          resolve(res);
        }).catch((err) => { 
          reject(err);
        })
      });
    }
    getdatafromoutboundmainanddetails(WareHouseId){
      return new Promise((resolve, reject) => {
        let query = "SELECT * FROM 'tblOutBoundMain' where IsUpdated='0' and WareHouseId='"+WareHouseId+"'";
          this.dbName.executeSql(query, []).then((res) => {
          resolve(res);
        }).catch((err) => { 
          reject(err);
        })
      });
    }
    getdatafromoutboundmainanddetails1(header){
      return new Promise((resolve, reject) => {
        let query = "SELECT * FROM 'tblOutBoundDetail' where Header='"+header+"'";
          this.dbName.executeSql(query, []).then((res) => {
          resolve(res);
        }).catch((err) => { 
          reject(err);
        })
      });
    }

    // reports 
    inboundregister(value,value1,Wid){
      return new Promise((resolve, reject) => {
        let query = "SELECT * FROM 'tblInBoundMain' left join 'tblProducts' on tblProducts.ProductId=tblInBoundMain.ItemId  where  tblInBoundMain.WareHouseId='"+Wid+"' and tblInBoundMain.PickDate >= '"+value+"' and tblInBoundMain.PickDate <= '"+value1+"'";
         this.dbName.executeSql(query, []).then((res) => {
          resolve(res);
        }).catch((err) => { 
          reject(err);
        })
      });
    }
    palletregister(value,value1,Wid){
      return new Promise((resolve, reject) => {
        let query = "SELECT * FROM 'tblPalletMain' where  WareHouseId='"+Wid+"' and  PickTEXT >= '"+value+"' and PickTEXT <= '"+value1+"'";
          this.dbName.executeSql(query, []).then((res) => {
          resolve(res);
        }).catch((err) => { 
          reject(err);
        })
      });
    }
    outBoundregister(value,value1,Wid){
      return new Promise((resolve, reject) => {
        let query = "SELECT * FROM 'tblOutBoundMain' where   WareHouseId='"+Wid+"' and PickTEXT >= '"+value+"' and PickTEXT <= '"+value1+"'";
          this.dbName.executeSql(query, []).then((res) => {
          resolve(res);
        }).catch((err) => { 
          reject(err);
        })
      });
    }
    breakageregister(value,value1,Wid){
      return new Promise((resolve, reject) => {
        let query = "SELECT * FROM 'tblBreakages' where WareHouseId='"+Wid+"' and PickTEXT >= '"+value+"' and PickTEXT <= '"+value1+"'";
          this.dbName.executeSql(query, []).then((res) => {
          resolve(res);
        }).catch((err) => { 
          reject(err);
        })
      });
    }
    // outbound cancellation
    outBoundcancelationgetdata(Wid,sapid){
      return new Promise((resolve, reject) => {
        let query = "SELECT * FROM 'tblOutBoundMain' where WareHouseId='"+Wid+"' and SapId='"+sapid+"'"; 
        this.dbName.executeSql(query, []).then((res) => {
          resolve(res);
        }).catch((err) => { 
          reject(err);
        })
      });
    }
    outBoundcancelationdelete(Header){
      return new Promise((resolve, reject) => {
        let query = "DELETE FROM 'tblOutBoundMain' where Header='"+Header+"'"; 
        this.dbName.executeSql(query, []).then((res) => {
          resolve(res);
        }).catch((err) => { 
          reject(err);
        })
      });
    }
    outBoundcancelationdelete1(Header){
      return new Promise((resolve, reject) => {
        let query = "DELETE FROM 'tblOutBoundDetail' where Header='"+Header+"'"; 
        this.dbName.executeSql(query, []).then((res) => {
          resolve(res);
        }).catch((err) => { 
          reject(err);
        })
      });
    }
    // excess set-off
    outBoundcheckingexcess(sapid,wid){
      return new Promise((resolve, reject) => {
        let query = "SELECT * FROM 'tblOutBoundMain' where WareHouseId='"+wid+"' and SapId='"+sapid+"'"; 
        this.dbName.executeSql(query, []).then((res) => {
          resolve(res);
        }).catch((err) => { 
          reject(err);
        })
      });
    }
    outBoundcheckingexcessheader(Header){
      return new Promise((resolve, reject) => {
        let query = "SELECT * FROM 'tblOutBoundDetail' where Header='"+Header+"'"; 
        this.dbName.executeSql(query, []).then((res) => {
          resolve(res);
        }).catch((err) => { 
          reject(err);
        })
      });
    }
    palletmainexcesschecking(Outerid){
      return new Promise((resolve, reject) => {
        let query = "SELECT * FROM 'tblPalletMain' left join 'tblPalletDetails' on tblPalletMain.Header=tblPalletDetails.Header where tblPalletMain.PalletId='"+Outerid+"' and tblPalletDetails.RType='4'"; 
        this.dbName.executeSql(query, []).then((res) => {
          resolve(res);
        }).catch((err) => { 
          reject(err);
        })
      });
    }
    palletdetailsexcesschecking(Outerid){
      return new Promise((resolve, reject) => {
        let query = "SELECT * FROM 'tblPalletDetails' left join 'tblPalletMain' on tblPalletMain.Header=tblPalletDetails.Header where tblPalletDetails.OuterId='"+Outerid+"' and tblPalletDetails.RType='4'"; 
        this.dbName.executeSql(query, []).then((res) => {
          resolve(res);
        }).catch((err) => { 
          reject(err);
        })
      });
    }
    inboundmainexcesschecking(Outerid){
      return new Promise((resolve, reject) => {
        // let query = "SELECT * FROM 'tblInBoundMain' left join 'tblInBoundDetail' on tblInBoundMain.Header=tblInBoundDetail.Header where tblInBoundMain.OuterId='"+Outerid+"' and tblInBoundDetail.RType='4'"; 

        let query = "SELECT * FROM 'tblInBoundMain' left join 'tblInBoundDetail' on tblInBoundMain.Header=tblInBoundDetail.Header where tblInBoundMain.OuterId='"+Outerid+"' and tblInBoundDetail.RType='4'"; 
        this.dbName.executeSql(query, []).then((res) => {
          resolve(res);
        }).catch((err) => { 
          reject(err);
        })
      });
    }
    inbounddetailsexcesschecking(Outerid){
      return new Promise((resolve, reject) => {
        let query = "SELECT * FROM 'tblInBoundDetail' left join 'tblInBoundMain' on tblInBoundMain.Header=tblInBoundDetail.Header where tblInBoundDetail.InnerId='"+Outerid+"' and tblInBoundDetail.RType='4'"; 
        this.dbName.executeSql(query, []).then((res) => {
          resolve(res);
        }).catch((err) => { 
          reject(err);
        })
      });
    }
    updateinboundrtypeandstnnumber(STNNo,Header){
      return new Promise((resolve, reject) => {
        let query = "UPDATE  'tblInBoundMain' SET STNNumber='"+STNNo+"' where Header='"+Header+"' "; 
        this.dbName.executeSql(query, []).then((res) => {
          resolve(res);
        }).catch((err) => { 
          reject(err);
        })
      });
    }
    updateinboundrtypeand4(Header){
      return new Promise((resolve, reject) => {
        let query = "UPDATE  'tblInBoundDetail' SET RType='0' where RType='4' and Header='"+Header+"' "; 
        this.dbName.executeSql(query, []).then((res) => {
          resolve(res);
        }).catch((err) => { 
          reject(err);
        })
      });
    }
    updatepalletrtypeandstnnumber(STNNo,Header){
      return new Promise((resolve, reject) => {
        let query = "UPDATE  'tblPalletMain' SET STNNumber='"+STNNo+"' where Header='"+Header+"' "; 
        this.dbName.executeSql(query, []).then((res) => {
          resolve(res);
        }).catch((err) => { 
          reject(err);
        })
      });
    }
    updatePalletrtypeand4(Header){
      return new Promise((resolve, reject) => {
        let query = "UPDATE  'tblPalletDetails' SET RType='0' where RType='4' and Header='"+Header+"' "; 
        this.dbName.executeSql(query, []).then((res) => {
          resolve(res);
        }).catch((err) => { 
          reject(err);
        })
      });
    }
    //excess-short
    getexcessshortinbound(Wid){
      return new Promise((resolve, reject) => {
        let query = "SELECT * FROM 'tblInBoundMain'  where WareHouseId='"+Wid+"'"; 
        this.dbName.executeSql(query, []).then((res) => {
          resolve(res);
        }).catch((err) => { 
          reject(err);
        })
      });
    }
    getexcessshortinbounddetails(Header){
      return new Promise((resolve, reject) => {
        let query = "SELECT * FROM 'tblInBoundDetail'  where  RType='4' and Header='"+Header+"'"; 
        this.dbName.executeSql(query, []).then((res) => {
          resolve(res);
        }).catch((err) => { 
          reject(err);
        })
      });
    }
    getexcessshortpallet(Wid){
      return new Promise((resolve, reject) => {
        let query = "SELECT * FROM 'tblPalletMain'  where WareHouseId='"+Wid+"'"; 
        this.dbName.executeSql(query, []).then((res) => {
          resolve(res);
        }).catch((err) => { 
          reject(err);
        })
      });
    }
    getexcessshortpalletdetails(Header){
      return new Promise((resolve, reject) => {
        let query = "SELECT * FROM 'tblPalletDetails'  where  RType='4' and Header='"+Header+"'"; 
        this.dbName.executeSql(query, []).then((res) => {
          resolve(res);
        }).catch((err) => { 
          reject(err);
        })
      });
    }
    updateexcessinbound(Header){
      return new Promise((resolve, reject) => {
        let query = "update 'tblInBoundDetail' set RType='0' where  RType='4' and Header='"+Header+"'"; 
        this.dbName.executeSql(query, []).then((res) => {
          resolve(res);
        }).catch((err) => { 
          reject(err);
        })
      });
    }
    updateexcessPallet(Header){
      return new Promise((resolve, reject) => {
        let query = "update 'tblPalletDetails' set RType='0' where  RType='4' and Header='"+Header+"'"; 
        this.dbName.executeSql(query, []).then((res) => {
          resolve(res);
        }).catch((err) => { 
          reject(err);
        })
      });
    }

    getcountofproducts(){
       return new Promise((resolve, reject) => {
        this.dbName.open().then(() => {
          let query = "SELECT COUNT(*) as count FROM 'tblProducts'" ;
          this.dbName.executeSql(query, []).then((res) => {
            resolve(res);
          }).catch((err) => {
              reject(err);
          })
        });
      })
    }

    getCountofPallet(value,value1,Wid){
      return new Promise((resolve, reject) => {
        let query = "SELECT COUNT(*) as count  FROM 'tblPalletMain' where  WareHouseId='"+Wid+"' and  PickTEXT >= '"+value+"' and PickTEXT <= '"+value1+"'";
          this.dbName.executeSql(query, []).then((res) => {
          resolve(res);
        }).catch((err) => { 
          reject(err);
        })
      });
    }
    getcountofOutBound(value,value1,Wid){
      return new Promise((resolve, reject) => {
        let query = "SELECT COUNT(*) as count  FROM 'tblOutBoundMain' where   WareHouseId='"+Wid+"' and PickTEXT >= '"+value+"' and PickTEXT <= '"+value1+"'";
          this.dbName.executeSql(query, []).then((res) => {
          resolve(res);
        }).catch((err) => { 
          reject(err);
        })
      });
    }
    getcountofinbound(value,value1,Wid){
      return new Promise((resolve, reject) => {
        let query = "SELECT COUNT(*) as count  FROM 'tblInBoundMain' where   WareHouseId='"+Wid+"' and PickTEXT >= '"+value+"' and PickTEXT <= '"+value1+"'";
          this.dbName.executeSql(query, []).then((res) => {
          resolve(res);
        }).catch((err) => { 
          reject(err);
        })
      });
    }
                                                                                                                                                                 
  }

