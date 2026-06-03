import { Injectable } from "@angular/core";
import { IRes, Istd } from "../model/student";
import { Observable, of, Subject } from "rxjs";


@Injectable({
    providedIn : 'root'
})


export class StdServices{

     stdArr: Array<Istd>= [
  {
    id: '1',
    fname: 'Aarav',
    lname: 'Sharma',
    email: 'aarav.sharma@gmail.com',
    contact: '9876543210',
    isActive: true
  },
  {
    id: '2',
    fname: 'Vivaan',
    lname: 'Patel',
    email: 'vivaan.patel@gmail.com',
    contact: '9876543211',
    isActive: false
  },
  {
    id: '3',
    fname: 'Aditya',
    lname: 'Verma',
    email: 'aditya.verma@gmail.com',
    contact: '9876543212',
    isActive: true
  },
  {
    id: '4',
    fname: 'Ananya',
    lname: 'Joshi',
    email: 'ananya.joshi@gmail.com',
    contact: '9876543213',
    isActive: true
  },
  {
    id: '5',
    fname: 'Diya',
    lname: 'Kulkarni',
    email: 'diya.k@gmail.com',
    contact: '9876543214',
    isActive: false
  }
]

   editStdSub$ : Subject<Istd>  = new Subject<Istd>()

    fetchStd() : Observable<Istd[]>{
        return of(this.stdArr)
    } 

    addStudent(std : Istd) :Observable<IRes<Istd>>{
      this.stdArr.push(std)
      return of({
        msg : `Student with Id ${std.id} is addedd successfully !!!`,
        data : std
      })
    }

    RemoveStd(RemoveId :string): Observable<IRes<Istd>>{
      let GET_INDEX = this.stdArr.findIndex(s => s.id === RemoveId)
      let REmoveStd = this.stdArr.splice(GET_INDEX,1)
      return of({
        msg : `student With Id ${RemoveId} is Removed Successfully!!!`,
        data : REmoveStd[0]
      })

    }

    UpdateStudent(UpdateStd : Istd): Observable<IRes<Istd>>{
      let GET_INDEX = this.stdArr.findIndex(s => s.id === UpdateStd.id)
      this.stdArr[GET_INDEX] = UpdateStd
      
      return of ({
        msg : `The student with Id ${UpdateStd.id} is Updated Successfully!!!`,
        data : UpdateStd
      })
    }
}