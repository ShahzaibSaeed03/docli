import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { ClientMode, ClientModel } from '../client-model/client-model';

@Component({
  selector: 'app-client',
  imports: [CommonModule, ClientModel],
  templateUrl: './client.html',
  styleUrl: './client.css',
})
export class Client {


  
showModal = false;
modalMode: 'add' | 'edit' | 'view' = 'add';
selectedClient: any = {};

openAdd() {
  this.modalMode = 'add';
  this.selectedClient = {
    company: '',
    userId: '',
    name: '',
    phone: '',
    email: '',
    status: 'Active',
  };
  this.showModal = true;
}

openEdit(client: any) {
  this.modalMode = 'edit';
  this.selectedClient = { ...client };
  this.showModal = true;
}

openView(client: any) {
  this.modalMode = 'view';
  this.selectedClient = { ...client };
  this.showModal = true;
}
 clients = [
    {
      name: 'Sameer Raza',
      phone: '0302 1547896',
      email: 'sameerraza@gmail.com',
      status: 'In-Active',
    },
    {
      name: 'Ameer Khan',
      phone: '0302 1547896',
      email: 'ameerkhan@gmail.com',
      status: 'Active',
    },
    {
      name: 'Ismaeel Ali',
      phone: '0302 1547896',
      email: 'ismaeelali@gmail.com',
      status: 'Active',
    },
    {
      name: 'Abdul Waheed',
      phone: '0302 1547896',
      email: 'abdulwaheed@gmail.com',
      status: 'Active',
    },
    {
      name: 'Imran Ali',
      phone: '0302 1547896',
      email: 'imranali@gmail.com',
      status: 'In-Active',
    },
    {
      name: 'Kabeer Khan',
      phone: '0302 1547896',
      email: 'kabeerkhan@gmail.com',
      status: 'In-Active',
    },
  ];
}
