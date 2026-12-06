import { App, PluginSettingTab } from 'obsidian';
import type ChanceObsidianPlugin from './plugin';

// eslint-disable-next-line @typescript-eslint/no-empty-object-type
export interface ChanceObsidianSettings {}

export const DEFAULT_SETTINGS: ChanceObsidianSettings = {};

export class ChanceObsidianSettingTab extends PluginSettingTab {
  plugin: ChanceObsidianPlugin;

  constructor(app: App, plugin: ChanceObsidianPlugin) {
    super(app, plugin);
    this.plugin = plugin;
  }

  display(): void {
    const { containerEl } = this;

    containerEl.empty();
  }
}
