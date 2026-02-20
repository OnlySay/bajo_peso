import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable } from 'rxjs';
import { Preferences } from '@capacitor/preferences';

const PREF_USER_PROFILE = 'userProfile';
const PREF_CONFIG_APP = 'configApp';

export interface UserProfile {
  nombre: string;
  apellido: string;
  edad: number | null;
  peso: number | null;
  altura: number | null;
  correo: string;
}

export interface ConfigApp {
  firstSetup: boolean;
  darkmode: boolean;
}

const USER_PROFILE_DEFAULT: UserProfile = {
  nombre: '',
  apellido: '',
  edad: null,
  peso: null,
  altura: null,
  correo: ''
};

const CONFIG_APP_DEFAULT: ConfigApp = {
  firstSetup: false,
  darkmode: false
};

@Injectable({
  providedIn: 'root'
})
export class UserProfileService {

  private readonly profile$ = new BehaviorSubject<UserProfile>({ ...USER_PROFILE_DEFAULT });
  private readonly configApp$ = new BehaviorSubject<ConfigApp>({ ...CONFIG_APP_DEFAULT });

  async init(): Promise<void> {
    const [profileRes, configRes] = await Promise.all([
      Preferences.get({ key: PREF_USER_PROFILE }),
      Preferences.get({ key: PREF_CONFIG_APP })
    ]);
    if (profileRes.value) {
      try {
        const parsed = JSON.parse(profileRes.value) as Partial<UserProfile>;
        this.profile$.next({ ...USER_PROFILE_DEFAULT, ...parsed });
      } catch {}
    }
    if (configRes.value) {
      try {
        const parsed = JSON.parse(configRes.value) as Partial<ConfigApp>;
        this.configApp$.next({ ...CONFIG_APP_DEFAULT, ...parsed });
      } catch {}
    }
  }

  getProfile(): Observable<UserProfile> {
    return this.profile$.asObservable();
  }

  getProfileValue(): UserProfile {
    return this.profile$.getValue();
  }

  saveProfile(profile: UserProfile): void {
    const normalized = { ...USER_PROFILE_DEFAULT, ...profile };
    this.profile$.next(normalized);
    Preferences.set({ key: PREF_USER_PROFILE, value: JSON.stringify(normalized) });
  }

  getConfigApp(): Observable<ConfigApp> {
    return this.configApp$.asObservable();
  }

  getConfigAppValue(): ConfigApp {
    return this.configApp$.getValue();
  }

  setConfigApp(config: Partial<ConfigApp>): void {
    const next = { ...this.configApp$.getValue(), ...config };
    this.configApp$.next(next);
    void Preferences.set({ key: PREF_CONFIG_APP, value: JSON.stringify(next) });
  }

  hasCompletedInitialSetup(): boolean {
    return this.configApp$.getValue().firstSetup;
  }

  async getFirstSetupFromStorage(): Promise<boolean> {
    const res = await Preferences.get({ key: PREF_CONFIG_APP });
    if (!res.value) return false;
    try {
      const config = JSON.parse(res.value) as Partial<ConfigApp>;
      return config.firstSetup === true;
    } catch {
      return false;
    }
  }

  setInitialSetupCompleted(): Promise<void> {
    const next = { ...this.configApp$.getValue(), firstSetup: true };
    this.configApp$.next(next);
    return Preferences.set({ key: PREF_CONFIG_APP, value: JSON.stringify(next) }).then(() => undefined);
  }

  async clearAllData(): Promise<void> {
    await Promise.all([
      Preferences.remove({ key: PREF_USER_PROFILE }),
      Preferences.remove({ key: PREF_CONFIG_APP })
    ]);
    this.profile$.next({ ...USER_PROFILE_DEFAULT });
    this.configApp$.next({ ...CONFIG_APP_DEFAULT });
  }
}
