import { Component } from '@angular/core';
import { LoaderService } from '../service/loader.service';
import { CommonModule } from '@angular/common';
import { Observable } from 'rxjs';

@Component({
  selector: 'app-loader',
  imports: [CommonModule],
  templateUrl: './loader.html',
  styleUrl: './loader.css',
})
export class Loader {

  loading$!: Observable<boolean>;

  constructor(private loader: LoaderService) {
    this.loading$ = this.loader.loading$;
  }
}
