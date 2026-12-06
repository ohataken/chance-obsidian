import { Plugin } from 'obsidian';
import { DEFAULT_SETTINGS, ChanceObsidianSettings } from './settings';

export default class ChanceObsidianPlugin extends Plugin {
  settings!: ChanceObsidianSettings;

  async onload() {
    await this.loadSettings();
  }

  onunload() {}

  async loadSettings() {
    this.settings = Object.assign(
      {},
      DEFAULT_SETTINGS,
      (await this.loadData()) as Partial<ChanceObsidianSettings>,
    );
  }

  async saveSettings() {
    await this.saveData(this.settings);
  }
}
