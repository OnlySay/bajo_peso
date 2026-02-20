import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable } from 'rxjs';
import { Preferences } from '@capacitor/preferences';

const PREF_IMC_STATE = 'imcState';

export type WeightStatus = 'bajo_peso' | 'ideal' | 'sobrepeso' | 'obeso' | null;

export interface ImcResult {
  imc: number | null;
  estado: WeightStatus;
  peso: number | null;
  altura: number | null;
}

@Injectable({
  providedIn: 'root'
})
export class ImcStateService {

  private readonly state$ = new BehaviorSubject<ImcResult>({
    imc: null,
    estado: null,
    peso: null,
    altura: null
  });

  getImcState(): Observable<ImcResult> {
    return this.state$.asObservable();
  }
  
  get currentValue(): ImcResult {
    return this.state$.getValue();
  }

  async init(): Promise<void> {
    const res = await Preferences.get({ key: PREF_IMC_STATE });
    if (res.value) {
      try {
        const parsed = JSON.parse(res.value) as ImcResult;
        this.state$.next({
          imc: parsed.imc ?? null,
          estado: parsed.estado ?? null,
          peso: parsed.peso ?? null,
          altura: parsed.altura ?? null
        });
      } catch {}
    }
  }

  update(pesoKg: number, alturaM: number): void {
    if (alturaM <= 0) return;
    const imc = pesoKg / (alturaM * alturaM);
    const estado = this.classifyImc(imc);
    const state: ImcResult = {
      imc: Math.round(imc * 10) / 10,
      estado,
      peso: pesoKg,
      altura: alturaM
    };
    this.state$.next(state);
    void Preferences.set({ key: PREF_IMC_STATE, value: JSON.stringify(state) });
  }

  clear(): void {
    this.state$.next({
      imc: null,
      estado: null,
      peso: null,
      altura: null
    });
    void Preferences.remove({ key: PREF_IMC_STATE });
  }

  private classifyImc(imc: number): WeightStatus {
    if (imc < 18.5) return 'bajo_peso';
    if (imc < 25) return 'ideal';
    if (imc < 30) return 'sobrepeso';
    return 'obeso';
  }
}
