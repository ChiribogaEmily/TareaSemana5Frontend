import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Cantante } from '../interfaces/cantante.interface';


@Injectable({
  providedIn: 'root'
})
export class CantanteService {
  private apiUrl = 'https://localhost:7277/api/cantantes'

  constructor(private http: HttpClient) { }

  getCantantes(): Observable<Cantante[]> {
    return this.http.get<Cantante[]>(this.apiUrl);
  }

  getCantante(id: number): Observable<Cantante> {
    return this.http.get<Cantante>(`${this.apiUrl}/${id}`);
  }

  createCantante(cantante: Cantante): Observable<Cantante> {
    return this.http.post<Cantante>(this.apiUrl, cantante);
  }

  updateCantante(id: number, cantante: Cantante): Observable<Cantante> {
    return this.http.put<Cantante>(`${this.apiUrl}/${id}`, cantante);
  }

  deleteCantante(id: number): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/${id}`);
  }
}