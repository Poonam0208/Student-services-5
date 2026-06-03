


export interface Istd{
    id: string;
    fname: string;
    lname: string;
    email: string;
    contact: string;
    isActive: boolean;
}

export interface IRes<T>{
    msg : string;
    data : T
}  