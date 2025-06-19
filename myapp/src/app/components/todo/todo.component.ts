import { AfterViewInit, Component, OnDestroy, OnInit } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-todo',
  standalone: true,
  imports: [],
  templateUrl: './todo.component.html',
  styleUrl: './todo.component.scss',
})
export class TodoComponent  {
  // constructor(private router: Router) {}
  // ngAfterViewInit(): void {
  //   const auth = localStorage.getItem('isAuth');
  //   if (auth === 'true') {
  //     this.router.navigateByUrl('/todo');
  //   } else {
  //     this.router.navigateByUrl('/signin');
  //   }
  // }

  // ngOnDestroy() {
  //   if (typeof localStorage !== 'undefined') {
  //     localStorage.clear();
  //     console.log('LocalStorage cleared');
  //   } else {
  //     console.log('LocalStorage is not supported or unavailable');
  //   }
  //   console.log('TodoComponent destroyed');
  // }


  // ngOnDestroy() {
  //   try {
  //     if (typeof localStorage !== 'undefined') {
  //       localStorage.clear();
  //       console.log('LocalStorage cleared');
  //     }
  //   } catch (error) {
  //     console.error('Error clearing localStorage:', error);
  //   }
  //   console.log('TodoComponent destroyed');
  // }
  
}
