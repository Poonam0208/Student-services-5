import { Component, OnInit } from '@angular/core';
import { Istd } from '../../model/student';
import { StdServices } from '../../services/student.services';
import { SnackBarServices } from '../../services/snackBar.services';
import { MatDialog, MatDialogClose, MatDialogConfig } from '@angular/material/dialog';
import { GetConfirmComponent } from '../get-confirm/get-confirm.component';

@Component({
  selector: 'app-student-table',
  templateUrl: './student-table.component.html',
  styleUrls: ['./student-table.component.scss']
})
export class StudentTableComponent implements OnInit {

  stdArr : Array<Istd> = []

  constructor(
    private _stdServices : StdServices,
    private _snackBar : SnackBarServices,
    private _dialog : MatDialog
  ) { }

  ngOnInit(): void {
    this._stdServices.fetchStd()
    .subscribe({
      next : data =>{
        console.log(data)
        this.stdArr = data;
      },
      error : err =>{
        console.log(err)
      }
    })
  }


  trackByStdId(index : number , std :Istd){
    return std.id
  }


  onRemoveStd(RemoveId : string){
    
    let config  = new MatDialogConfig()
    config.width  = '400px',
    config.disableClose = true
    config.data = `Are you sure ? You wont to remove Student with id ${RemoveId}`

    let matDilogRef =   this._dialog.open(GetConfirmComponent, config)
      matDilogRef.afterClosed()
      .subscribe(getComfirm =>{
        if(getComfirm){
           this._stdServices.RemoveStd(RemoveId)
           .subscribe({
            next : data =>{
              this._snackBar.OpenSnackBar(data.msg)
            },
            error : err =>{
              console.log(err)
            }
           })
        }
      })
  } 

  onStdEdit(std : Istd){
      this._stdServices.editStdSub$.next(std)
  }

}
