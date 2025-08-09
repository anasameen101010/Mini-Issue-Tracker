// src/app/issue.service.ts
import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

export interface Issue {
  id?: number;
  title: string;
  description: string;
  status?: string;
  createdAt?: string;
}

@Injectable({ providedIn: 'root' })
export class IssueService {
  private apiUrl = 'http://localhost:8080/issues';



  constructor(private http: HttpClient) {}

  getIssues(): Observable<Issue[]> {
    return this.http.get<Issue[]>(this.apiUrl);
  }

  createIssue(issue: Issue): Observable<Issue> {
    return this.http.post<Issue>(this.apiUrl, issue);
  }

  updateIssue(id: number, update: Partial<Issue>): Observable<Issue> {
    return this.http.put<Issue>(`${this.apiUrl}/${id}`, update);
  }
}
