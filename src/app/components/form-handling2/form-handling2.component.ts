import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { log } from 'console';
import { CommonPasswordValidator } from '../../validations/CommonPasswordValidators';

@Component({
  selector: 'app-form-handling2',
  imports: [ReactiveFormsModule,CommonModule],
  templateUrl: './form-handling2.component.html',
  styleUrl: './form-handling2.component.css'
})
export class FormHandling2Component {

  formGroup!:FormGroup;

  constructor(private formBuilder: FormBuilder)
  {
    
  }

  ngOnInit() 
    {
      this.formGroup = this.formBuilder.group
      ({
        "email":["",[Validators.required,Validators.email]],
        "password":["",[Validators.required,Validators.pattern('/^((?=\S*?[A-Z])(?=\S*?[a-z])(?=\S*?[0-9]).{6,})\S$/')]],
        "age":["",[Validators.required,Validators.minLength(18),CommonPasswordValidator]]
      })
    }

    onSubmit()
    {
      console.log(this.formGroup.value)
      console.log(this.formGroup.get('email')?.hasError('required'))
      console.log(this.formGroup.get('password'));
      
      
      
    }
}
