import { Component, EventEmitter, Output } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Issue } from '../issue.service';

@Component({
  selector: 'app-issue-form',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './issue-form.component.html'
  // styleUrls: ['./issue-form.component.css']
})
export class IssueFormComponent {
  @Output() create = new EventEmitter<Issue>();

  // The form model
  issue: Issue = {
    title: '',
    description: '',
    status: 'Open'
  };

  // AI suggestion state
  suggestedStatus: 'Open' | 'In Progress' | 'Closed' = 'Open';
  statusTouched = false; // tracks if user manually changed status

  // ——— Simple keyword lists (tweak freely) ———
  private IN_PROGRESS_KEYWORDS = [
    'urgent', 'blocker', 'crash', 'broken', 'fails', 'failing',
    'production', 'prod', 'cannot', "can't", 'error', 'bug', 'issue'
  ];
  private CLOSED_KEYWORDS = [
    'done', 'fixed', 'resolved', 'completed', 'merged', 'shipped'
  ];

  // Recalculate suggestion whenever title/description change
  onTextChange(): void {
    this.suggestedStatus = this.suggestStatus(
      `${this.issue.title} ${this.issue.description}`
    );
  }

  // Track if user changed status manually
  onStatusChange(): void {
    this.statusTouched = true;
  }

  // Apply the suggestion to the dropdown
  applySuggestion(): void {
    this.issue.status = this.suggestedStatus;
    this.statusTouched = true;
  }

  // Heuristic: Closed > In Progress > Open
  private suggestStatus(text: string): 'Open' | 'In Progress' | 'Closed' {
    const s = (text || '').toLowerCase();

    // If anything looks like it's already done/resolved
    if (this.CLOSED_KEYWORDS.some(k => s.includes(k))) return 'Closed';

    // If words indicate urgency/problems
    if (this.IN_PROGRESS_KEYWORDS.some(k => s.includes(k))) return 'In Progress';

    // Otherwise default
    return 'Open';
  }

  submit(): void {
    // If user did not touch status manually, auto-apply suggestion on submit
    if (!this.statusTouched && this.issue.status !== this.suggestedStatus) {
      this.issue.status = this.suggestedStatus;
    }

    this.create.emit({ ...this.issue, createdAt: new Date().toISOString() });

    // Reset form
    this.issue = { title: '', description: '', status: 'Open' };
    this.suggestedStatus = 'Open';
    this.statusTouched = false;
  }
}
