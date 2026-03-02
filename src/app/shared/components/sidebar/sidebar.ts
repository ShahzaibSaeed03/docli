import { Component, EventEmitter, Output } from '@angular/core';
import { AuthService } from '../../../auth/services/auth.service';
import { LoaderService } from '../service/loader.service';
import { CommonModule } from '@angular/common';
import { RouterLink, RouterLinkActive } from '@angular/router';

@Component({
  selector: 'app-sidebar',
  imports: [CommonModule,RouterLinkActive,RouterLink],
  templateUrl: './sidebar.html',
  styleUrl: './sidebar.css',
})
export class Sidebar {
  @Output() closeSidebar = new EventEmitter<void>();
  constructor(private auth: AuthService, private loader: LoaderService) { }

  close() {
    this.closeSidebar.emit();
  }



  logout() {
    this.loader.show();
    this.auth.logout().subscribe({
      next: () => this.auth.clearSession(),
      error: () => this.auth.clearSession()

    });
    window.location.href = '/login';

  }

}
