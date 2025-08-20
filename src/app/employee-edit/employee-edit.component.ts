import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { RestApiService } from 'server/shared/rest-api.service';

@Component({
  selector: 'app-employee-edit',
  templateUrl: './employee-edit.component.html',
  styleUrls: ['./employee-edit.component.css']
})
export class EmployeeEditComponent implements OnInit {

  id = this.actRoute.snapshot.params['id'];
  employeeData: any = {};

  constructor(public actRoute : ActivatedRoute, private restApi : RestApiService, private router : Router) { }

  ngOnInit(){
    this.restApi.getEmployee(this.id).subscribe(
      (data : {}) => {
        this.employeeData = data;
      })
  }

  // Le but de la méthode ngOnInit est : au moment où le composant est chargé,
  // récupérer les infos de l'employé à modifier

  updateEmployee(){
    if(window.confirm('Are you sure, you want to update ?')){
      this.restApi.updateEmployee(this.id, this.employeeData).subscribe(
        data => {
          this.router.navigate(['/employee-list'])
        })
    }
  }

}



/* Autre implémentation de employee-edit.component.ts

export class EmployeeEditComponent implements OnInit {

  id = this.actRoute.snapshot.params['id'];
  employeeForm!:FormGroup

  constructor(private fb : FormBuild, public actRoute : ActivatedRoute, private restApi : RestApiService, private router : Router) { }

  ngOnInit(){
      // 1. Créer le formulaire vide

     this.employeeForm = this.fb.group({
      name  : [''],
      email : [''],
      phone : ['']
     });

      // 2. Charger l’employé et remplir le formulaire

      // Récupération des données de l'employé
      this.restApi.getEmployee(this.id).subscribe(
      data : any => {
      // Remplir le formulaire avec les données reçues
        this.employeeForm.patchValue({
          name  : data.name,
          email : data.email,
          phone : data.phone
          });
      });

    }

  updateEmployee(){
   if (this.employeeForm.valid) {
      if(window.confirm('Are you sure, you want to update ?')){
      this.restApi.updateEmployee(this.id, this.employeeForm.value).subscribe(
        data => {
          this.router.navigate(['/employee-list'])
        })
      }
    }
  }

}









*/



