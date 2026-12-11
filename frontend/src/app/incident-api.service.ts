import { HttpClient } from '@angular/common/http';
import { Injectable, inject } from '@angular/core';
import { Observable } from 'rxjs';
import { Incident, IncidentPayload } from './incident.model';

@Injectable({ providedIn: 'root' })
export class IncidentApiService {
  private readonly http = inject(HttpClient);
  private readonly apiUrl = 'http://localhost:8080/api/incidents';

  getAll(): Observable<Incident[]> {
    return this.http.get<Incident[]>(this.apiUrl);
  }

  create(incident: IncidentPayload): Observable<Incident> {
    return this.http.post<Incident>(this.apiUrl, incident);
  }

  update(id: number, incident: IncidentPayload): Observable<Incident> {
    return this.http.put<Incident>(`${this.apiUrl}/${id}`, incident);
  }

  delete(id: number): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/${id}`);
  }
}