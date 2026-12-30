import { Component, OnInit, ViewChild } from '@angular/core';

import { User } from '../../models/User'

@Component({
  selector: 'app-users',
  templateUrl: './users.component.html',
  styleUrls: ['./users.component.css']
})
export class UsersComponent implements OnInit {
  user: User= {
    firstName: '',
    lastName: '',
    email: ''
  }
  users: User [];
  showExtended: boolean = true;
  loaded: boolean = false;
  enableAdd: boolean = false;
  showUserForm: boolean = false;
  editingIndex: number = -1;
  @ViewChild('userForm')form: any;

  constructor() { }

  ngOnInit() {
      this.users = [
        {
          firstName: 'John',
          lastName: 'Doe',
          email: 'john@gmail.com',
          isActive: true,
          registered: new Date('01/02/2018 08:30:00'),
          hide: true
        },
        {
          firstName: 'Kevin',
          lastName: 'Johnson',
          email: 'kevin@yahoo.com',
          isActive: false,
          registered: new Date('08/07/2002 09:24:00'),
          hide: true
        },
        {
          firstName: 'Karen',
          lastName: 'Williams',
          email: 'karen@outlook.com',
          isActive: true,
          registered: new Date('11/02/2015 10:30:00'),
          hide: true
        }
  
      ];

    this.loaded = true;
  }

  onSubmit({value, valid}: {value: User, valid: boolean}){
    if (!valid){
      console.log('Form is not valid');
    } else {
      if (this.editingIndex === -1) {
        value.isActive = true;
        value.registered = new Date();
        this.users.unshift(value);
        value.hide = true;
      } else {
        this.users[this.editingIndex] = { ...this.users[this.editingIndex], ...value };
        this.editingIndex = -1;
      }

      this.form.reset();
      this.showUserForm = false;
    }
  }

  deleteUser(index: number) {
    if (confirm('Are you sure you want to delete this user?')) {
      this.users.splice(index, 1);
    }
  }

  editUser(index: number) {
    const userToEdit = this.users[index];
    this.user = { ...userToEdit };
    this.editingIndex = index;
    this.showUserForm = true;
    window.scrollTo(0, 0);
  }

  cancelEdit() {
    this.editingIndex = -1;
    this.user = {
      firstName: '',
      lastName: '',
      email: ''
    };
    this.showUserForm = false;
  }
}
