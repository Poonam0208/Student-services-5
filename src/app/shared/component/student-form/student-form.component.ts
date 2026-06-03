import { Component, OnInit, ViewChild } from '@angular/core';
import { StdServices } from '../../services/student.services';
import { SnackBarServices } from '../../services/snackBar.services';
import { NgFor } from '@angular/common';
import { NgForm } from '@angular/forms';
import { Istd } from '../../model/student';
import { UuidServices } from '../../services/uuid.services';

@Component({
  selector: 'app-student-form',
  templateUrl: './student-form.component.html',
  styleUrls: ['./student-form.component.scss']
})
export class StudentFormComponent implements OnInit {

  isInEditMode : boolean = false
  @ViewChild('StdForm') StdForm !: NgForm
  editStd !: Istd 

  constructor(
    private _stdServices : StdServices,
    private _snackBar : SnackBarServices,
    private _uuid : UuidServices 
  ) { }

  ngOnInit(): void {
    this.PatchStdValue()
  }

  onStdSubmit(){
    if(this.StdForm.valid){
      let NEW_STD : Istd ={
        ...this.StdForm.value,
        id: this._uuid.Uuid()
      }
      console.log(NEW_STD)
      this._stdServices.addStudent(NEW_STD)
        .subscribe({
          next : data =>{
            console.log(data)
            this._snackBar.OpenSnackBar(data.msg)
            this.StdForm.reset()
          },
          error : err =>{
            console.log(err)
          }
        })
    }
  }

  PatchStdValue(){
    this._stdServices.editStdSub$.subscribe({
      next : data =>{
        this.editStd = data;
        this.isInEditMode = true;
        this.StdForm.form.patchValue(data)
      }
    })
  }

  OnUpdateStd(){
    if(this.StdForm.valid){
       let UPDATE_STD : Istd = {
        ...this.StdForm.value,
        id : this.editStd.id
       }
      console.log(UPDATE_STD)
      this._stdServices.UpdateStudent(UPDATE_STD)
         .subscribe({
          next : data =>{
            this._snackBar.OpenSnackBar(data.msg)
            this.isInEditMode = false;
            this.StdForm.reset()
          },
          error : err =>{
            console.log(err)
          }
         })
    }
  }
}
