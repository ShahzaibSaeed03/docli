import { Routes } from '@angular/router';
import { TasterScreenai } from './components/taster-screenai/taster-screenai';
import { PatientList } from './components/patient-list/patient-list';
import { PatientDetail } from './components/patient-detail/patient-detail';


export const routes: Routes = [
   { path: '', component: TasterScreenai },
   {path: 'patient-list', component: PatientList },
   {path: 'transcription', component: PatientDetail },
   {path: '**', redirectTo: '' }

];
