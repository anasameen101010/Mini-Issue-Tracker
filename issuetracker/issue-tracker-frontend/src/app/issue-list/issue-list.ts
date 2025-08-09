import { Component, Input, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Issue } from '../issue.service'; // <-- use the service interface

@Component({
  selector: 'app-issue-list',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './issue-list.component.html'
  // styleUrls: ['./issue-list.component.css'] // add file or keep removed
})
export class IssueListComponent {
  @Input() issues: Issue[] = [];
  @Output() updateIssue = new EventEmitter<Issue>();

  update(issue: Issue) {
    this.updateIssue.emit({ ...issue });
  }
}
