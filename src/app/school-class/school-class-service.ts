import { HttpClient } from '@angular/common/http';
import { inject, Service, signal } from '@angular/core';
import { SchoolClass } from './school-class';
import { environment } from '../../environments/environment';

interface SchoolClassResponse {
    schoolClasses: SchoolClass[],
    currentPage: number,
    totalPages: number
}

@Service()
export class SchoolClassService {
    
    readonly schoolClassRefresh = signal(0);

    private readonly classesApiBaseUrl = `${environment.HOST_URL}/api/classes`;

    private http = inject(HttpClient);

    getAll(pageNumber?: number) {
        if(!pageNumber)
            return this.http.get<SchoolClassResponse>(this.classesApiBaseUrl);

        return this.http.get<SchoolClassResponse>(`${this.classesApiBaseUrl}?page=${pageNumber}`);
    }

    get(id: number) {
        return this.http.get<SchoolClass>(`${this.classesApiBaseUrl}/${id}`);
    }

    create(schoolClass: SchoolClass) {
        return this.http.post<SchoolClass>(this.classesApiBaseUrl, schoolClass);
    }

    update(id: number, schoolClass: SchoolClass) {
        return this.http.put<SchoolClass>(`${this.classesApiBaseUrl}/${id}`, schoolClass);
    }

    delete(id: number) {
        return this.http.delete(`${this.classesApiBaseUrl}/${id}`);
    }
}
