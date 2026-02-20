import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable } from 'rxjs';
import { Preferences } from '@capacitor/preferences';

const PREF_WEIGHT_HISTORY = 'weightHistory';

export interface WeightHistoryEntry {
  date: string;
  weight: number;
  imc?: number;
}

@Injectable({
  providedIn: 'root'
})
export class WeightHistoryService {

  private readonly history$ = new BehaviorSubject<WeightHistoryEntry[]>([]);

  async init(): Promise<void> {
    const res = await Preferences.get({ key: PREF_WEIGHT_HISTORY });
    if (res.value) {
      try {
        const arr = JSON.parse(res.value) as WeightHistoryEntry[];
        this.history$.next(Array.isArray(arr) ? arr : []);
      } catch {}
    }
  }

  getHistory(): Observable<WeightHistoryEntry[]> {
    return this.history$.asObservable();
  }

  getHistoryValue(): WeightHistoryEntry[] {
    return this.history$.getValue();
  }

  async addEntry(weight: number, altura?: number): Promise<void> {
    const imc = altura && altura > 0 ? Math.round((weight / (altura * altura)) * 10) / 10 : undefined;
    const entry: WeightHistoryEntry = {
      date: new Date().toISOString(),
      weight,
      ...(imc != null && { imc })
    };
    const list = [...this.history$.getValue(), entry];
    this.history$.next(list);
    await Preferences.set({ key: PREF_WEIGHT_HISTORY, value: JSON.stringify(list) });
  }

  async clear(): Promise<void> {
    await Preferences.remove({ key: PREF_WEIGHT_HISTORY });
    this.history$.next([]);
  }
}
