import { Component, EventEmitter, Output } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Issue } from '../issue.service'; // <-- use the service interface

@Component({
  selector: 'app-issue-form',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './issue-form.component.html'
  // styleUrls: ['./issue-form.component.css'] // add file or keep removed
})
export class IssueFormComponent {
  @Output() create = new EventEmitter<Issue>();

  issue: Issue = {
    title: '',
    description: '',
    status: 'Open'
  };

  // Added missing property with default value
  suggestedStatus: string = '';

  submit() {
    this.create.emit({ ...this.issue, createdAt: new Date().toISOString() });
    this.issue = { title: '', description: '', status: 'Open' };
  }

  onTextChange() {
    // Placeholder — add logic here if needed later
  }

  applySuggestion() {
    // Placeholder — add logic here if needed later
  }

  onStatusChange() {
    // Placeholder — add logic here if needed later
  }
}
