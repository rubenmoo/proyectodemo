import { Injectable } from '@angular/core';
import { HttpClient, HttpErrorResponse } from '@angular/common/http';
import { catchError, throwError } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class Vacancies {

  private baseUrl = 'https://devel.haibuhr.com/develop/api/External/GetHaibuJobsVacancies';

  constructor(private http: HttpClient) {}

  getVacancies(page: number, size: number) {
    const params = {
      PageNumber: page,
      PageSize: size
    };

    return this.http.get(this.baseUrl, { params }).pipe(
      catchError((error: HttpErrorResponse) => {
        console.error('Error al obtener vacantes', error);
        return throwError(() => error);
      })
    );
  }
}
