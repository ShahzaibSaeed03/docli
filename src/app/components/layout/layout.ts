import { Component } from '@angular/core';
import { Sidebar } from "../../shared/components/sidebar/sidebar";
import { Header } from "../../shared/components/header/header";
import { RouterOutlet } from "@angular/router";
import { CommonModule } from '@angular/common';
import { RecordingModal } from "../vist/recording-modal/recording-modal";

@Component({
  selector: 'app-layout',
  imports: [Sidebar, Header, CommonModule, RouterOutlet],
  templateUrl: './layout.html',
  styleUrl: './layout.css',
})
export class Layout {
 sidebarOpen = false;
  

  toggleSidebar() {
    this.sidebarOpen = !this.sidebarOpen;
  }

  closeSidebar() {
    this.sidebarOpen = false;
  }
  
 
}
