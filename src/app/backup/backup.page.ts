import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { SqliteDbCopy } from '@ionic-native/sqlite-db-copy/ngx';
import { File } from '@ionic-native/file/ngx';
import { SQLitePorter } from '@ionic-native/sqlite-porter/ngx';

@Component({
  selector: 'app-backup',
  templateUrl: './backup.page.html',
  styleUrls: ['./backup.page.scss'],
})
export class BackupPage implements OnInit {

  constructor(public router:Router,
    private file: File,
    public sqliteporter:SQLitePorter,
    private sqliteDbCopy: SqliteDbCopy) { }

  ngOnInit() {
  }
  btnExit(){
    this.router.navigate(['/dashboard'])
   }
   copydatabase(){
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
     this.sqliteDbCopy.copyDbToStorage('HHT.db',2,this.file.dataDirectory,true)
    .then((res: any) => console.log(res))
    .catch((error: any) => console.error(error));
    
 
  }
}
