import { AbstractControl, ValidationErrors } from "@angular/forms";


export function CommonPasswordValidator(control:AbstractControl) :ValidationErrors | null
{
    let commonPassword=["PAssword@123","User@123"]

    if(commonPassword.includes(control.value))
        return{"commonPassword":true}
    else 
        return null;
}