import { Component, OnInit, signal } from '@angular/core';
import { IssueService, Issue } from './issue.service';

@Component({
  selector: 'app-root',
  templateUrl: './app.html',
  standalone: false,
  styleUrls: ['./app.css'] // <-- must be styleUrls (array)
})
export class App implements OnInit {
  protected readonly title = signal('issue-tracker-frontend');

  issues: Issue[] = [];
  loading = false;
  error: string | null = null;

  constructor(private issueService: IssueService) {}

  ngOnInit(): void {
    this.fetchIssues();
  }

  fetchIssues(): void {
    this.loading = true;
    this.error = null;
    this.issueService.getIssues().subscribe({
      next: (data) => {
        this.issues = data ?? [];
        this.loading = false;
      },
      error: (err) => {
        this.error = 'Failed to load issues. Is the backend running on http://localhost:8080?';
        this.loading = false;
        console.error(err);
      }
    });
  }

  onCreate(issue: Issue): void {
    this.issueService.createIssue(issue).subscribe({
      next: (created) => {
        this.issues = [created, ...this.issues];
      },
      error: (err) => {
        this.error = 'Failed to create issue.';
        console.error(err);
      }
    });
  }

  onUpdate(issue: Issue): void {
    if (!issue.id) return;
    this.issueService.updateIssue(issue.id, { status: issue.status }).subscribe({
      next: (updated) => {
        // update in place
        this.issues = this.issues.map(i => (i.id === updated.id ? updated : i));
      },
      error: (err) => {
        this.error = 'Failed to update issue.';
        console.error(err);
      }
    });
  }
}
