import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { PatientList } from "./components/patient-list/patient-list";
import { TasterScreenai } from "./components/taster-screenai/taster-screenai";
import { RecordingModal } from "./components/recording-modal/recording-modal";

@Component({
  selector: 'app-root',
  imports: [ RouterOutlet],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('docli');
}
