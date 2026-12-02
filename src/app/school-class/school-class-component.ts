import { Component, effect, signal } from '@angular/core';
import { Router, RouterOutlet } from '@angular/router';
import { Subscription } from 'rxjs';

import { LucidePlus } from '@lucide/angular';

import { SchoolClass } from './school-class';
import { SchoolClassService } from './school-class-service';
import { LoginService } from '../login/login.service';
import { NgbPagination } from '@ng-bootstrap/ng-bootstrap/pagination';

@Component({
  selector: 'app-school-class-component',
  imports: [RouterOutlet, LucidePlus, NgbPagination],
  templateUrl: './school-class-component.html',
  styleUrl: './school-class-component.scss',
})
export class SchoolClassComponent {
  readonly isChildRouteActive = signal(false);
  
  readonly showAdd = signal(false);
  readonly classes = signal<SchoolClass[]>([]);
  readonly pageSize = signal(5);
  readonly currentPage = signal(1);
  readonly totalPages = signal(1);

  private loggedInUserSub = new Subscription();
  
  constructor(
    public router: Router,
    private schoolClassService: SchoolClassService,
    private loginService: LoginService
  ) {
    effect(() => {
      this.schoolClassService.schoolClassRefresh();
      this.loadClasses();
    });
  }

  ngOnInit() {
    this.loggedInUserSub = this.loginService.loggedInUser.subscribe(
      (loggedInUser) => {
        this.showAdd.set(!!loggedInUser.authorities.toString().includes('admin'));
      }
    );

    this.loadClasses(this.currentPage());
  }

  ngOnDestroy() {
    this.loggedInUserSub.unsubscribe();
  }

  loadClasses(page: number = 1) {
    this.schoolClassService.getAll(page).subscribe(classesRes => {
      this.classes.set(classesRes.schoolClasses);
      this.currentPage.set(classesRes.currentPage);
      this.totalPages.set(classesRes.totalPages);
    });
  }

  onPageChange(page: number) {
    this.currentPage.set(page);
    this.loadClasses(page);
  }

  addClass() {
    this.schoolClassService.create({
      id: null,
      name: '11-A',
      academicYear: 2026
    }).subscribe(() => {this.loadClasses();});
  }

  deleteClass(id: number) {
    this.schoolClassService.delete(id).subscribe(() => this.loadClasses());
  }
}
