import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { PackageModal } from "../package-modal/package-modal";

@Component({
  selector: 'app-pacakages',
  imports: [CommonModule, PackageModal],
  templateUrl: './pacakages.html',
  styleUrl: './pacakages.css',
})
export class Pacakages {
  showModal = false;
  selectedPackage: any = {};
  modalMode: 'add' | 'edit' | 'view' = 'add';


  packages = [
    {
      id: 1,
      name: 'Basic',
      description: 'Sameer Raza',
      monthly: 15,
      yearly: 100,
      currency: 'PKR',
    },
    {
      id: 2,
      name: 'Prime',
      description: 'Ameer Khan',
      monthly: 20,
      yearly: 150,
      currency: 'PKR',
    },
    {
      id: 3,
      name: 'Prime +',
      description: 'Ismaeel Ali',
      monthly: 25,
      yearly: 200,
      currency: 'PKR',
    },
    {
      id: 4,
      name: 'Prime ++',
      description: 'Abdul Waheed',
      monthly: 30,
      yearly: 250,
      currency: 'PKR',
    },
  ];
  openAdd() {
    this.modalMode = 'add';
    this.selectedPackage = {
      id: '',
      name: '',
      monthly: '',
      yearly: '',
      currency: '',
      description: '',
    };
    this.showModal = true;
  }


  openEdit(pkg: any) {
    this.modalMode = 'edit';
    this.selectedPackage = { ...pkg };
    this.showModal = true;
  }

  openView(pkg: any) {
    this.modalMode = 'view';
    this.selectedPackage = { ...pkg };
    this.showModal = true;
  }
}
