import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { RouterLink, } from "@angular/router";

@Component({
  selector: 'app-billing',
  imports: [CommonModule, RouterLink, ],
  templateUrl: './billing.html',
  styleUrl: './billing.css',
})
export class Billing {
  bills = [
    { status: 'Due' },
    { status: 'Paid' },
    { status: 'Paid' },
    { status: 'Due' },
    { status: 'Due' },
    { status: 'Due' },
  ];
}
