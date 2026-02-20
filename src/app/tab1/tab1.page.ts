import { Component, OnInit } from '@angular/core';
import { ImcStateService, WeightStatus } from '../services/imc-state.service';
import { WeightHistoryService, WeightHistoryEntry } from '../services/weight-history.service';

@Component({
  selector: 'app-tab1',
  templateUrl: 'tab1.page.html',
  styleUrls: ['tab1.page.scss'],
  standalone: false,
})
export class Tab1Page implements OnInit {

  currentStatus: WeightStatus = null;
  currentImc: number | null = null;
  history: WeightHistoryEntry[] = [];

  constructor(
    private imcState: ImcStateService,
    private weightHistory: WeightHistoryService
  ) {}

  ngOnInit(): void {
    this.refreshData();
  }

  ionViewWillEnter(): void {
    this.refreshData();
  }

  refreshData(): void {
    this.imcState.getImcState().subscribe(state => {
      this.currentStatus = state.estado ?? null;
      this.currentImc = state.imc ?? null;
    });
    this.weightHistory.getHistory().subscribe(list => {
      this.history = [...list].sort((a, b) => b.date.localeCompare(a.date));
    });
  }

  get statusText(): string {
    const map: Record<NonNullable<WeightStatus>, string> = {
      bajo_peso: 'Bajo peso',
      ideal: 'Peso ideal',
      sobrepeso: 'Sobrepeso',
      obeso: 'Obeso'
    };
    return this.currentStatus ? map[this.currentStatus] : '';
  }

  get initialWeight(): number | null {
    if (this.history.length === 0) return null;
    const sorted = [...this.history].sort((a, b) => a.date.localeCompare(b.date));
    return sorted[0].weight;
  }

  get initialWeightEntry(): WeightHistoryEntry | null {
    if (this.history.length === 0) return null;
    const sorted = [...this.history].sort((a, b) => a.date.localeCompare(b.date));
    return sorted[0];
  }

  formatDate(iso: string): string {
    const d = new Date(iso);
    return d.toLocaleDateString(undefined, { day: '2-digit', month: '2-digit', year: 'numeric' });
  }

  isInitialWeight(entry: WeightHistoryEntry): boolean {
    const ini = this.initialWeightEntry;
    return ini != null && entry.date === ini.date;
  }

  comparison(entry: WeightHistoryEntry): 'gained' | 'lost' | 'equal' {
    if (this.isInitialWeight(entry)) return 'equal';
    const ref = this.initialWeight;
    if (ref == null) return 'equal';
    if (entry.weight > ref) return 'gained';
    if (entry.weight < ref) return 'lost';
    return 'equal';
  }

  comparisonLabel(entry: WeightHistoryEntry): string {
    if (this.isInitialWeight(entry)) return 'Peso inicial';
    const c = this.comparison(entry);
    const ref = this.initialWeight!;
    const diff = entry.weight - ref;
    if (c === 'gained') return `Subiste ${diff.toFixed(1)} kg`;
    if (c === 'lost') return `Bajaste ${Math.abs(diff).toFixed(1)} kg`;
    return 'Igual';
  }
}
