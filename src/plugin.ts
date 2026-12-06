import { Plugin } from 'obsidian';
import {
  DEFAULT_SETTINGS,
  ChanceObsidianSettings,
  ChanceObsidianSettingTab,
} from './settings';

export default class ChanceObsidianPlugin extends Plugin {
  settings!: ChanceObsidianSettings;

  async onload() {
    await this.loadSettings();

    this.addSettingTab(new ChanceObsidianSettingTab(this.app, this));
  }

  onunload() {}

  isCommandEnabled(id: string): boolean {
    return this.settings.enabledCommands[id] ?? true;
  }

  async loadSettings() {
    const data = (await this.loadData()) as Partial<ChanceObsidianSettings>;
    this.settings = Object.assign({}, DEFAULT_SETTINGS, data);
    this.settings.enabledCommands = Object.assign(
      {},
      DEFAULT_SETTINGS.enabledCommands,
      data?.enabledCommands,
    );
  }

  async saveSettings() {
    await this.saveData(this.settings);
  }
}
