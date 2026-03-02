import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { PatientList } from "./components/patient/patient-list/patient-list";
import { RecordingModal } from "./components/vist/recording-modal/recording-modal";
import { Loader } from "./shared/components/loader/loader";
import { Popup } from "./shared/components/popup/popup/popup";

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, Loader, Popup],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('docli');
}
