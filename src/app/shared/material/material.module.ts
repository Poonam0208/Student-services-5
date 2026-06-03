import { CommonModule } from "@angular/common";
import { NgModule } from "@angular/core";
import { NgModel } from "@angular/forms";
import {MatButtonModule} from '@angular/material/button';
import {MatCardModule} from '@angular/material/card';
import{MatIconModule}from '@angular/material/icon'
import {MatSnackBarModule} from '@angular/material/snack-bar';
import {MatDialogModule} from '@angular/material/dialog';
import {MatCheckboxModule} from '@angular/material/checkbox';
import { FormsModule } from "@angular/forms";

let MatArr = [
    MatButtonModule,
    MatCardModule,
    MatIconModule, 
    MatSnackBarModule,
    MatDialogModule,
    MatCheckboxModule,
    FormsModule
]

@NgModule({
    declarations : [],
    imports : [CommonModule,...MatArr],
    exports : [...MatArr]
})


export class matMaterialModule{

}