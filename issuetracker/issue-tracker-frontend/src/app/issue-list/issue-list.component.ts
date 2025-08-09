import { Component, Input, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common'; // ✅ for *ngFor
import { FormsModule } from '@angular/forms';   // ✅ for [(ngModel)]
import { Issue } from '../issue.service';

@Component({
  selector: 'app-issue-list',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './issue-list.component.html'
  // styleUrls: ['./issue-list.component.css']
})
export class IssueListComponent {
  @Input() issues: Issue[] = [];
  @Output() updateIssue = new EventEmitter<Issue>();

  update(issue: Issue) {
    this.updateIssue.emit({ ...issue });
  }
}
