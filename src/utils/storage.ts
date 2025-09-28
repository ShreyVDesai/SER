// Chrome storage utilities

import { EmailSettings } from '../popup/App';

const STORAGE_KEYS = {
  EMAIL_SETTINGS: 'emailSettings',
  USER_PREFERENCES: 'userPreferences',
  EXTENSION_STATE: 'extensionState',
} as const;

export interface UserPreferences {
  theme: 'light' | 'dark' | 'auto';
  language: string;
  notifications: boolean;
}

export interface ExtensionState {
  isFirstRun: boolean;
  lastUsed: number;
  usageCount: number;
}

export class StorageManager {
  static async getEmailSettings(): Promise<EmailSettings> {
    const result = await chrome.storage.local.get([STORAGE_KEYS.EMAIL_SETTINGS]);
    return result[STORAGE_KEYS.EMAIL_SETTINGS] || {
      tone: 'friendly',
      style: 'conversational',
      length: 'medium',
      enableProofreader: true,
      enableRewriter: true,
    };
  }

  static async setEmailSettings(settings: EmailSettings): Promise<void> {
    await chrome.storage.local.set({
      [STORAGE_KEYS.EMAIL_SETTINGS]: settings,
    });
  }

  static async getUserPreferences(): Promise<UserPreferences> {
    const result = await chrome.storage.local.get([STORAGE_KEYS.USER_PREFERENCES]);
    return result[STORAGE_KEYS.USER_PREFERENCES] || {
      theme: 'auto',
      language: 'en',
      notifications: true,
    };
  }

  static async setUserPreferences(preferences: UserPreferences): Promise<void> {
    await chrome.storage.local.set({
      [STORAGE_KEYS.USER_PREFERENCES]: preferences,
    });
  }

  static async getExtensionState(): Promise<ExtensionState> {
    const result = await chrome.storage.local.get([STORAGE_KEYS.EXTENSION_STATE]);
    return result[STORAGE_KEYS.EXTENSION_STATE] || {
      isFirstRun: true,
      lastUsed: Date.now(),
      usageCount: 0,
    };
  }

  static async setExtensionState(state: ExtensionState): Promise<void> {
    await chrome.storage.local.set({
      [STORAGE_KEYS.EXTENSION_STATE]: state,
    });
  }

  static async incrementUsageCount(): Promise<void> {
    const state = await this.getExtensionState();
    state.usageCount += 1;
    state.lastUsed = Date.now();
    state.isFirstRun = false;
    await this.setExtensionState(state);
  }

  static async clearAllData(): Promise<void> {
    await chrome.storage.local.clear();
  }

  static async exportSettings(): Promise<string> {
    const data = await chrome.storage.local.get(null);
    return JSON.stringify(data, null, 2);
  }

  static async importSettings(jsonData: string): Promise<void> {
    try {
      const data = JSON.parse(jsonData);
      await chrome.storage.local.set(data);
    } catch (error) {
      throw new Error('Invalid settings data');
    }
  }
}
