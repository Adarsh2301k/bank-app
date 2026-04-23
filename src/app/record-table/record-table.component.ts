import { Component } from '@angular/core';
import { txns } from '../bank';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-record-table',
  standalone: true,
  imports: [CommonModule,FormsModule],
  templateUrl: './record-table.component.html',
  styleUrl: './record-table.component.css'
})
export class RecordTableComponent {
   transactions: any[] = [];
  originalTransactions: any[] = [];
  selectedDate: string = '';

  ngOnInit() {
    this.transactions = txns;
    this.originalTransactions = [...txns];
  }

  filter() {
    if (!this.selectedDate) return;

    this.transactions = this.originalTransactions.filter(
      t => t.date === this.selectedDate
    );
  }

  sortByAmount() {
    this.transactions.sort((a, b) => a.amount - b.amount);
  }
  reset() {
  this.selectedDate = '';
  this.transactions = [...this.originalTransactions];
}
}
