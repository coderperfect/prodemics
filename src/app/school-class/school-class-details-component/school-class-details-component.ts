import { Component, OnInit, computed, signal } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { LucideArrowLeft } from '@lucide/angular';

import { SchoolClass } from '../school-class';
import { LoginService } from '../../login/login.service';
import { SchoolClassService } from '../school-class-service';

@Component({
  selector: 'app-school-class-details-component',
  imports: [RouterLink, LucideArrowLeft],
  templateUrl: './school-class-details-component.html',
  styleUrl: './school-class-details-component.scss',
})
export class SchoolClassDetailsComponent implements OnInit {
  
  readonly schoolClassId = signal(0);
  readonly schoolClass = signal<SchoolClass | null>(null);

  readonly isAdmin = computed(
    () => this.loginService.loggedInUser.value.authorities.toString().includes('admin')
  );

  constructor(
    private route: ActivatedRoute,
    private loginService: LoginService,
    private schoolClassService: SchoolClassService
  ) {}

  ngOnInit(): void {
    this.route.paramMap.subscribe((paramsMap) => {
      this.schoolClassId.set(+paramsMap.get('id')!);
    });

    this.schoolClassService.get(this.schoolClassId()).subscribe((schoolClassResponse) => {
      this.schoolClass.set(schoolClassResponse);
    });
  }
}

