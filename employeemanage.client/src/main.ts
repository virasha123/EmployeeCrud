import { bootstrapApplication } from '@angular/platform-browser';
import { provideHttpClient } from '@angular/common/http';
import { provideRouter } from '@angular/router';
import { AppComponent } from './app/app.component';
import { DashboardComponent } from './app/components/dashboard/dashboard.component';
import { EmployeeListComponent } from './app/components/employee-list/employee-list.component';
import { EmployeeFormComponent } from './app/components/employee-form/employee-form.component';
import { LoginComponent } from './app/components/login/login.component';
import { authGuard } from './app/components/guards/auth.guard';

const routes = [
  { path: 'login', component: LoginComponent },
  { path: '', component: LoginComponent }, // default route
  { path: 'dashboard', component: DashboardComponent, canActivate: [authGuard] },
  { path: 'employees', component: EmployeeListComponent, canActivate: [authGuard] },
  { path: 'employees/add', component: EmployeeFormComponent, canActivate: [authGuard] },
  { path: 'employees/edit/:id', component: EmployeeFormComponent, canActivate: [authGuard] },
  { path: '**', redirectTo: '' }
];

bootstrapApplication(AppComponent, {
  providers: [
    provideRouter(routes),
    provideHttpClient() // for HttpClient injection
  ]
}).catch(err => console.error(err));
