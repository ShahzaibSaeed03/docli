import { Routes } from '@angular/router';
import { Login } from './auth/login/login';
import { Register } from './auth/register/register';
import { Client } from './components/clients/client/client';
import { CommonCodeValues } from './components/common-code/common-code-values/common-code-values';
import { CommonCode } from './components/common-code/common-code/common-code';
import { Layout } from './components/layout/layout';
import { MyTemplates } from './components/my-templates/my-templates';
import { Billing } from './components/pacakage/billing/billing';
import { Pacakages } from './components/pacakage/pacakages/pacakages';
import { SeeTranscription } from './components/patient/see-transcription/see-transcription';
import { TempListView } from './components/tem/temp-list-view/temp-list-view';
import { AuthGuard } from './auth/guards/auth.guard';
import { Subscription } from './components/subscription/subscription';
import { AllVist } from './components/vist/all-vist/all-vist';
import { PatientList } from './components/patient/patient-list/patient-list';

export const routes: Routes = [
  { path: '', redirectTo: 'login', pathMatch: 'full' },
  { path: 'login', component: Login },
  { path: 'signup', component: Register },

{
  path: 'dashboard',
  component: Layout,
  // canActivate: [AuthGuard],
  // canActivateChild: [AuthGuard],
  children: [
    { path: '', redirectTo: 'vist-list', pathMatch: 'full' },
    { path: 'vist-list', component: AllVist },
    { path: 'patient-list', component: PatientList },
    { path: 'see-transcription', component: SeeTranscription },
    { path: 'billing', component: Billing },
    { path: 'pacakages', component: Pacakages },
    { path: 'clients', component: Client },
    { path: 'subscription', component: Subscription },
    { path: 'my-templates', component: MyTemplates },
    { path: 'templates', component: TempListView },
    { path: 'common-codes', component: CommonCode },
    { path: 'common-code-values', component: CommonCodeValues }
  ]
}
,

  { path: '**', redirectTo: 'login' }
];
