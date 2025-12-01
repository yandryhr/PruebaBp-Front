import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../environments/environment';
import { BaseFiltersRequest } from '../models/BaseFiltersRequest';
import { Cliente } from '../models/cliente';

@Injectable({
  providedIn: 'root'
})
export class ClientesService {

  private apiUrl = `${environment.apiUrl}/clientes`;

  constructor(private http: HttpClient) {}

  /**
   * Obtener lista paginada con filtros
   */
  getAll(filters: BaseFiltersRequest): Observable<any> {
    return this.http.post<any>(`${this.apiUrl}/list`, filters);
  }

  /**
   * Obtener cliente por id
   */
  getById(id: number): Observable<Cliente> {
    return this.http.get<Cliente>(`${this.apiUrl}/${id}`);
  }

  /**
   * Crear cliente
   */
  create(request: Cliente): Observable<any> {
    return this.http.post<any>(this.apiUrl, request);
  }

  /**
   * Actualizar cliente
   */
  update(id: number, request: Cliente): Observable<any> {
    return this.http.put<any>(`${this.apiUrl}/${id}`, request);
  }

  /**
   * Eliminar cliente
   */
  delete(id: number): Observable<any> {
    return this.http.delete<any>(`${this.apiUrl}/${id}`);
  }
}