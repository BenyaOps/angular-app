import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { signal } from '@angular/core';

@Component({
  selector: 'app-labs',
  imports: [CommonModule],
  templateUrl: './labs.html',
  styleUrl: './labs.css',
})
export class Labs {

  message = 'Bienvenido a mi aplicación Angular';
  changeValue = 'Valor inicial';
    tasks = [
      { id: 1, title: 'Tarea 1', completed: false },
      { id: 2, title: 'Tarea 2', completed: true },
      { id: 3, title: 'Tarea 3', completed: false }
    ];
    age = 30;
    name = 'Benjamín';
    disabledValue = false;
    imgValue = 'https://angular.io/assets/images/logos/angular/angular.png';
    person = {
      name: 'Benjamín',
      age: 30,
      email: 'benjamin.ponce@outlook.com'
    };

    handleClick() {
      alert('¡Has hecho clic en el botón!');
    }
    handleDoubleClick() {
      alert('¡Has hecho doble clic en el botón!');
    }
    handleMouseOver() {
      alert('¡Has pasado el mouse sobre el botón!');
    }
    handleChange(event: any) {
      console.log(event);
      
      this.changeValue = event.target.value;
    }

    handleKeydown(event: KeyboardEvent) {
      console.log(event);
      
      if (event.key === 'Enter') {
        alert('¡Has presionado Enter!');
      }
    }

    handleKeydownEnter(event: Event) {
      console.log(event);
      
    }
    //signals
    counter = signal(0);

    increment() {
      if (this.counter() < 10) {
      this.counter.set(this.counter() + 1);
      }
    }

    decrement() {
      if (this.counter() > 0) {
        this.counter.set(this.counter() - 1);
      }
    }
  }
