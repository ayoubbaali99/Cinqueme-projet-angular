import { Component, Input, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { Employee } from 'server/shared/employee';
import { RestApiService } from 'server/shared/rest-api.service';

@Component({
  selector: 'app-employee-create',
  templateUrl: './employee-create.component.html',
  styleUrls: ['./employee-create.component.css']
})
export class EmployeeCreateComponent implements OnInit {

   employeeForm!: FormGroup;

  constructor( public restApi : RestApiService, public router : Router, private fb : FormBuilder) { }

  ngOnInit(): void {
    this.employeeForm = this.fb.group({
      name  : ['', Validators.required],
      email : ['', [Validators.required, Validators.email]],
      phone : ['', Validators.required]
    })
   }

  addEmployee(){
    if (this.employeeForm.valid){
    this.restApi.createEmployee(this.employeeForm.value)
    .subscribe(
      (data: Employee)  => {
      console.log('Employé créé :', data);
      this.router.navigate(['/employee-list'])
      })
    }
  }
}
