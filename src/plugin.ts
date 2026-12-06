import Chance from 'chance';
import { Editor, Plugin } from 'obsidian';
import {
  DEFAULT_SETTINGS,
  ChanceObsidianSettings,
  ChanceObsidianSettingTab,
} from './settings';

const chance = new Chance();

export default class ChanceObsidianPlugin extends Plugin {
  settings!: ChanceObsidianSettings;

  async onload() {
    await this.loadSettings();

    this.addCommand({
      id: 'chance-bool',
      name: 'chance.bool',
      editorCheckCallback: (checking: boolean, editor: Editor) => {
        if (!this.isCommandEnabled('chance-bool')) {
          return false;
        }

        if (!checking) {
          editor.replaceSelection(String(chance.bool()));
        }

        return true;
      },
    });

    this.addCommand({
      id: 'chance-character',
      name: 'chance.character',
      editorCheckCallback: (checking: boolean, editor: Editor) => {
        if (!this.isCommandEnabled('chance-character')) {
          return false;
        }

        if (!checking) {
          editor.replaceSelection(chance.character());
        }

        return true;
      },
    });

    this.addCommand({
      id: 'chance-floating',
      name: 'chance.floating',
      editorCheckCallback: (checking: boolean, editor: Editor) => {
        if (!this.isCommandEnabled('chance-floating')) {
          return false;
        }

        if (!checking) {
          editor.replaceSelection(String(chance.floating()));
        }

        return true;
      },
    });

    this.addCommand({
      id: 'chance-integer',
      name: 'chance.integer',
      editorCheckCallback: (checking: boolean, editor: Editor) => {
        if (!this.isCommandEnabled('chance-integer')) {
          return false;
        }

        if (!checking) {
          editor.replaceSelection(String(chance.integer()));
        }

        return true;
      },
    });

    this.addCommand({
      id: 'chance-letter',
      name: 'chance.letter',
      editorCheckCallback: (checking: boolean, editor: Editor) => {
        if (!this.isCommandEnabled('chance-letter')) {
          return false;
        }

        if (!checking) {
          editor.replaceSelection(chance.letter());
        }

        return true;
      },
    });

    this.addCommand({
      id: 'chance-natural',
      name: 'chance.natural',
      editorCheckCallback: (checking: boolean, editor: Editor) => {
        if (!this.isCommandEnabled('chance-natural')) {
          return false;
        }

        if (!checking) {
          editor.replaceSelection(String(chance.natural()));
        }

        return true;
      },
    });

    this.addCommand({
      id: 'chance-string',
      name: 'chance.string',
      editorCheckCallback: (checking: boolean, editor: Editor) => {
        if (!this.isCommandEnabled('chance-string')) {
          return false;
        }

        if (!checking) {
          editor.replaceSelection(chance.string());
        }

        return true;
      },
    });

    this.addCommand({
      id: 'chance-paragraph',
      name: 'chance.paragraph',
      editorCheckCallback: (checking: boolean, editor: Editor) => {
        if (!this.isCommandEnabled('chance-paragraph')) {
          return false;
        }

        if (!checking) {
          editor.replaceSelection(chance.paragraph());
        }

        return true;
      },
    });

    this.addCommand({
      id: 'chance-sentence',
      name: 'chance.sentence',
      editorCheckCallback: (checking: boolean, editor: Editor) => {
        if (!this.isCommandEnabled('chance-sentence')) {
          return false;
        }

        if (!checking) {
          editor.replaceSelection(chance.sentence());
        }

        return true;
      },
    });

    this.addCommand({
      id: 'chance-syllable',
      name: 'chance.syllable',
      editorCheckCallback: (checking: boolean, editor: Editor) => {
        if (!this.isCommandEnabled('chance-syllable')) {
          return false;
        }

        if (!checking) {
          editor.replaceSelection(chance.syllable());
        }

        return true;
      },
    });

    this.addCommand({
      id: 'chance-word',
      name: 'chance.word',
      editorCheckCallback: (checking: boolean, editor: Editor) => {
        if (!this.isCommandEnabled('chance-word')) {
          return false;
        }

        if (!checking) {
          editor.replaceSelection(chance.word());
        }

        return true;
      },
    });

    this.addCommand({
      id: 'chance-age',
      name: 'chance.age',
      editorCheckCallback: (checking: boolean, editor: Editor) => {
        if (!this.isCommandEnabled('chance-age')) {
          return false;
        }

        if (!checking) {
          editor.replaceSelection(String(chance.age()));
        }

        return true;
      },
    });

    this.addCommand({
      id: 'chance-birthday',
      name: 'chance.birthday',
      editorCheckCallback: (checking: boolean, editor: Editor) => {
        if (!this.isCommandEnabled('chance-birthday')) {
          return false;
        }

        if (!checking) {
          editor.replaceSelection(chance.birthday().toISOString());
        }

        return true;
      },
    });

    this.addCommand({
      id: 'chance-first',
      name: 'chance.first',
      editorCheckCallback: (checking: boolean, editor: Editor) => {
        if (!this.isCommandEnabled('chance-first')) {
          return false;
        }

        if (!checking) {
          editor.replaceSelection(chance.first());
        }

        return true;
      },
    });

    this.addCommand({
      id: 'chance-gender',
      name: 'chance.gender',
      editorCheckCallback: (checking: boolean, editor: Editor) => {
        if (!this.isCommandEnabled('chance-gender')) {
          return false;
        }

        if (!checking) {
          editor.replaceSelection(chance.gender());
        }

        return true;
      },
    });

    this.addCommand({
      id: 'chance-last',
      name: 'chance.last',
      editorCheckCallback: (checking: boolean, editor: Editor) => {
        if (!this.isCommandEnabled('chance-last')) {
          return false;
        }

        if (!checking) {
          editor.replaceSelection(chance.last());
        }

        return true;
      },
    });

    this.addCommand({
      id: 'chance-name',
      name: 'chance.name',
      editorCheckCallback: (checking: boolean, editor: Editor) => {
        if (!this.isCommandEnabled('chance-name')) {
          return false;
        }

        if (!checking) {
          editor.replaceSelection(chance.name());
        }

        return true;
      },
    });

    this.addCommand({
      id: 'chance-prefix',
      name: 'chance.prefix',
      editorCheckCallback: (checking: boolean, editor: Editor) => {
        if (!this.isCommandEnabled('chance-prefix')) {
          return false;
        }

        if (!checking) {
          editor.replaceSelection(chance.prefix());
        }

        return true;
      },
    });

    this.addCommand({
      id: 'chance-ssn',
      name: 'chance.ssn',
      editorCheckCallback: (checking: boolean, editor: Editor) => {
        if (!this.isCommandEnabled('chance-ssn')) {
          return false;
        }

        if (!checking) {
          editor.replaceSelection(chance.ssn());
        }

        return true;
      },
    });

    this.addCommand({
      id: 'chance-suffix',
      name: 'chance.suffix',
      editorCheckCallback: (checking: boolean, editor: Editor) => {
        if (!this.isCommandEnabled('chance-suffix')) {
          return false;
        }

        if (!checking) {
          editor.replaceSelection(chance.suffix());
        }

        return true;
      },
    });

    this.addCommand({
      id: 'chance-animal',
      name: 'chance.animal',
      editorCheckCallback: (checking: boolean, editor: Editor) => {
        if (!this.isCommandEnabled('chance-animal')) {
          return false;
        }

        if (!checking) {
          editor.replaceSelection(chance.animal());
        }

        return true;
      },
    });

    this.addCommand({
      id: 'chance-android-id',
      name: 'chance.android_id',
      editorCheckCallback: (checking: boolean, editor: Editor) => {
        if (!this.isCommandEnabled('chance-android-id')) {
          return false;
        }

        if (!checking) {
          editor.replaceSelection(chance.android_id());
        }

        return true;
      },
    });

    this.addCommand({
      id: 'chance-apple-token',
      name: 'chance.apple_token',
      editorCheckCallback: (checking: boolean, editor: Editor) => {
        if (!this.isCommandEnabled('chance-apple-token')) {
          return false;
        }

        if (!checking) {
          editor.replaceSelection(chance.apple_token());
        }

        return true;
      },
    });

    this.addCommand({
      id: 'chance-avatar',
      name: 'chance.avatar',
      editorCheckCallback: (checking: boolean, editor: Editor) => {
        if (!this.isCommandEnabled('chance-avatar')) {
          return false;
        }

        if (!checking) {
          editor.replaceSelection(chance.avatar());
        }

        return true;
      },
    });

    this.addCommand({
      id: 'chance-color',
      name: 'chance.color',
      editorCheckCallback: (checking: boolean, editor: Editor) => {
        if (!this.isCommandEnabled('chance-color')) {
          return false;
        }

        if (!checking) {
          editor.replaceSelection(chance.color());
        }

        return true;
      },
    });

    this.addCommand({
      id: 'chance-company',
      name: 'chance.company',
      editorCheckCallback: (checking: boolean, editor: Editor) => {
        if (!this.isCommandEnabled('chance-company')) {
          return false;
        }

        if (!checking) {
          editor.replaceSelection(chance.company());
        }

        return true;
      },
    });

    this.addCommand({
      id: 'chance-domain',
      name: 'chance.domain',
      editorCheckCallback: (checking: boolean, editor: Editor) => {
        if (!this.isCommandEnabled('chance-domain')) {
          return false;
        }

        if (!checking) {
          editor.replaceSelection(chance.domain());
        }

        return true;
      },
    });

    this.addCommand({
      id: 'chance-email',
      name: 'chance.email',
      editorCheckCallback: (checking: boolean, editor: Editor) => {
        if (!this.isCommandEnabled('chance-email')) {
          return false;
        }

        if (!checking) {
          editor.replaceSelection(chance.email());
        }

        return true;
      },
    });

    this.addCommand({
      id: 'chance-hashtag',
      name: 'chance.hashtag',
      editorCheckCallback: (checking: boolean, editor: Editor) => {
        if (!this.isCommandEnabled('chance-hashtag')) {
          return false;
        }

        if (!checking) {
          editor.replaceSelection(chance.hashtag());
        }

        return true;
      },
    });

    this.addCommand({
      id: 'chance-ip',
      name: 'chance.ip',
      editorCheckCallback: (checking: boolean, editor: Editor) => {
        if (!this.isCommandEnabled('chance-ip')) {
          return false;
        }

        if (!checking) {
          editor.replaceSelection(chance.ip());
        }

        return true;
      },
    });

    this.addCommand({
      id: 'chance-ipv6',
      name: 'chance.ipv6',
      editorCheckCallback: (checking: boolean, editor: Editor) => {
        if (!this.isCommandEnabled('chance-ipv6')) {
          return false;
        }

        if (!checking) {
          editor.replaceSelection(chance.ipv6());
        }

        return true;
      },
    });

    this.addCommand({
      id: 'chance-mac-address',
      name: 'chance.mac_address',
      editorCheckCallback: (checking: boolean, editor: Editor) => {
        if (!this.isCommandEnabled('chance-mac-address')) {
          return false;
        }

        if (!checking) {
          editor.replaceSelection(chance.mac_address());
        }

        return true;
      },
    });

    this.addCommand({
      id: 'chance-profession',
      name: 'chance.profession',
      editorCheckCallback: (checking: boolean, editor: Editor) => {
        if (!this.isCommandEnabled('chance-profession')) {
          return false;
        }

        if (!checking) {
          editor.replaceSelection(chance.profession());
        }

        return true;
      },
    });

    this.addCommand({
      id: 'chance-tld',
      name: 'chance.tld',
      editorCheckCallback: (checking: boolean, editor: Editor) => {
        if (!this.isCommandEnabled('chance-tld')) {
          return false;
        }

        if (!checking) {
          editor.replaceSelection(chance.tld());
        }

        return true;
      },
    });

    this.addCommand({
      id: 'chance-twitter',
      name: 'chance.twitter',
      editorCheckCallback: (checking: boolean, editor: Editor) => {
        if (!this.isCommandEnabled('chance-twitter')) {
          return false;
        }

        if (!checking) {
          editor.replaceSelection(chance.twitter());
        }

        return true;
      },
    });

    this.addCommand({
      id: 'chance-url',
      name: 'chance.url',
      editorCheckCallback: (checking: boolean, editor: Editor) => {
        if (!this.isCommandEnabled('chance-url')) {
          return false;
        }

        if (!checking) {
          editor.replaceSelection(chance.url());
        }

        return true;
      },
    });

    this.addCommand({
      id: 'chance-address',
      name: 'chance.address',
      editorCheckCallback: (checking: boolean, editor: Editor) => {
        if (!this.isCommandEnabled('chance-address')) {
          return false;
        }

        if (!checking) {
          editor.replaceSelection(chance.address());
        }

        return true;
      },
    });

    this.addCommand({
      id: 'chance-altitude',
      name: 'chance.altitude',
      editorCheckCallback: (checking: boolean, editor: Editor) => {
        if (!this.isCommandEnabled('chance-altitude')) {
          return false;
        }

        if (!checking) {
          editor.replaceSelection(String(chance.altitude()));
        }

        return true;
      },
    });

    this.addCommand({
      id: 'chance-areacode',
      name: 'chance.areacode',
      editorCheckCallback: (checking: boolean, editor: Editor) => {
        if (!this.isCommandEnabled('chance-areacode')) {
          return false;
        }

        if (!checking) {
          editor.replaceSelection(chance.areacode());
        }

        return true;
      },
    });

    this.addCommand({
      id: 'chance-city',
      name: 'chance.city',
      editorCheckCallback: (checking: boolean, editor: Editor) => {
        if (!this.isCommandEnabled('chance-city')) {
          return false;
        }

        if (!checking) {
          editor.replaceSelection(chance.city());
        }

        return true;
      },
    });

    this.addCommand({
      id: 'chance-coordinates',
      name: 'chance.coordinates',
      editorCheckCallback: (checking: boolean, editor: Editor) => {
        if (!this.isCommandEnabled('chance-coordinates')) {
          return false;
        }

        if (!checking) {
          editor.replaceSelection(chance.coordinates());
        }

        return true;
      },
    });

    this.addCommand({
      id: 'chance-country',
      name: 'chance.country',
      editorCheckCallback: (checking: boolean, editor: Editor) => {
        if (!this.isCommandEnabled('chance-country')) {
          return false;
        }

        if (!checking) {
          editor.replaceSelection(chance.country());
        }

        return true;
      },
    });

    this.addCommand({
      id: 'chance-geohash',
      name: 'chance.geohash',
      editorCheckCallback: (checking: boolean, editor: Editor) => {
        if (!this.isCommandEnabled('chance-geohash')) {
          return false;
        }

        if (!checking) {
          editor.replaceSelection(chance.geohash());
        }

        return true;
      },
    });

    this.addCommand({
      id: 'chance-latitude',
      name: 'chance.latitude',
      editorCheckCallback: (checking: boolean, editor: Editor) => {
        if (!this.isCommandEnabled('chance-latitude')) {
          return false;
        }

        if (!checking) {
          editor.replaceSelection(String(chance.latitude()));
        }

        return true;
      },
    });

    this.addCommand({
      id: 'chance-longitude',
      name: 'chance.longitude',
      editorCheckCallback: (checking: boolean, editor: Editor) => {
        if (!this.isCommandEnabled('chance-longitude')) {
          return false;
        }

        if (!checking) {
          editor.replaceSelection(String(chance.longitude()));
        }

        return true;
      },
    });

    this.addCommand({
      id: 'chance-phone',
      name: 'chance.phone',
      editorCheckCallback: (checking: boolean, editor: Editor) => {
        if (!this.isCommandEnabled('chance-phone')) {
          return false;
        }

        if (!checking) {
          editor.replaceSelection(chance.phone());
        }

        return true;
      },
    });

    this.addCommand({
      id: 'chance-postcode',
      name: 'chance.postcode',
      editorCheckCallback: (checking: boolean, editor: Editor) => {
        if (!this.isCommandEnabled('chance-postcode')) {
          return false;
        }

        if (!checking) {
          editor.replaceSelection(chance.postcode());
        }

        return true;
      },
    });

    this.addCommand({
      id: 'chance-state',
      name: 'chance.state',
      editorCheckCallback: (checking: boolean, editor: Editor) => {
        if (!this.isCommandEnabled('chance-state')) {
          return false;
        }

        if (!checking) {
          editor.replaceSelection(chance.state());
        }

        return true;
      },
    });

    this.addCommand({
      id: 'chance-street',
      name: 'chance.street',
      editorCheckCallback: (checking: boolean, editor: Editor) => {
        if (!this.isCommandEnabled('chance-street')) {
          return false;
        }

        if (!checking) {
          editor.replaceSelection(chance.street());
        }

        return true;
      },
    });

    this.addCommand({
      id: 'chance-zip',
      name: 'chance.zip',
      editorCheckCallback: (checking: boolean, editor: Editor) => {
        if (!this.isCommandEnabled('chance-zip')) {
          return false;
        }

        if (!checking) {
          editor.replaceSelection(chance.zip());
        }

        return true;
      },
    });

    this.addCommand({
      id: 'chance-ampm',
      name: 'chance.ampm',
      editorCheckCallback: (checking: boolean, editor: Editor) => {
        if (!this.isCommandEnabled('chance-ampm')) {
          return false;
        }

        if (!checking) {
          editor.replaceSelection(chance.ampm());
        }

        return true;
      },
    });

    this.addCommand({
      id: 'chance-date',
      name: 'chance.date',
      editorCheckCallback: (checking: boolean, editor: Editor) => {
        if (!this.isCommandEnabled('chance-date')) {
          return false;
        }

        if (!checking) {
          editor.replaceSelection(chance.date().toISOString());
        }

        return true;
      },
    });

    this.addCommand({
      id: 'chance-hour',
      name: 'chance.hour',
      editorCheckCallback: (checking: boolean, editor: Editor) => {
        if (!this.isCommandEnabled('chance-hour')) {
          return false;
        }

        if (!checking) {
          editor.replaceSelection(String(chance.hour()));
        }

        return true;
      },
    });

    this.addCommand({
      id: 'chance-minute',
      name: 'chance.minute',
      editorCheckCallback: (checking: boolean, editor: Editor) => {
        if (!this.isCommandEnabled('chance-minute')) {
          return false;
        }

        if (!checking) {
          editor.replaceSelection(String(chance.minute()));
        }

        return true;
      },
    });

    this.addCommand({
      id: 'chance-month',
      name: 'chance.month',
      editorCheckCallback: (checking: boolean, editor: Editor) => {
        if (!this.isCommandEnabled('chance-month')) {
          return false;
        }

        if (!checking) {
          editor.replaceSelection(chance.month());
        }

        return true;
      },
    });

    this.addCommand({
      id: 'chance-second',
      name: 'chance.second',
      editorCheckCallback: (checking: boolean, editor: Editor) => {
        if (!this.isCommandEnabled('chance-second')) {
          return false;
        }

        if (!checking) {
          editor.replaceSelection(String(chance.second()));
        }

        return true;
      },
    });

    this.addCommand({
      id: 'chance-timestamp',
      name: 'chance.timestamp',
      editorCheckCallback: (checking: boolean, editor: Editor) => {
        if (!this.isCommandEnabled('chance-timestamp')) {
          return false;
        }

        if (!checking) {
          editor.replaceSelection(String(chance.timestamp()));
        }

        return true;
      },
    });

    this.addCommand({
      id: 'chance-timezone',
      name: 'chance.timezone',
      editorCheckCallback: (checking: boolean, editor: Editor) => {
        if (!this.isCommandEnabled('chance-timezone')) {
          return false;
        }

        if (!checking) {
          editor.replaceSelection(chance.timezone().name);
        }

        return true;
      },
    });

    this.addCommand({
      id: 'chance-weekday',
      name: 'chance.weekday',
      editorCheckCallback: (checking: boolean, editor: Editor) => {
        if (!this.isCommandEnabled('chance-weekday')) {
          return false;
        }

        if (!checking) {
          editor.replaceSelection(chance.weekday({ weekday_only: false }));
        }

        return true;
      },
    });

    this.addCommand({
      id: 'chance-year',
      name: 'chance.year',
      editorCheckCallback: (checking: boolean, editor: Editor) => {
        if (!this.isCommandEnabled('chance-year')) {
          return false;
        }

        if (!checking) {
          editor.replaceSelection(chance.year());
        }

        return true;
      },
    });

    this.addCommand({
      id: 'chance-cc',
      name: 'chance.cc',
      editorCheckCallback: (checking: boolean, editor: Editor) => {
        if (!this.isCommandEnabled('chance-cc')) {
          return false;
        }

        if (!checking) {
          editor.replaceSelection(chance.cc());
        }

        return true;
      },
    });

    this.addCommand({
      id: 'chance-cc-type',
      name: 'chance.cc_type',
      editorCheckCallback: (checking: boolean, editor: Editor) => {
        if (!this.isCommandEnabled('chance-cc-type')) {
          return false;
        }

        if (!checking) {
          editor.replaceSelection(chance.cc_type());
        }

        return true;
      },
    });

    this.addCommand({
      id: 'chance-currency',
      name: 'chance.currency',
      editorCheckCallback: (checking: boolean, editor: Editor) => {
        if (!this.isCommandEnabled('chance-currency')) {
          return false;
        }

        if (!checking) {
          editor.replaceSelection(chance.currency().code);
        }

        return true;
      },
    });

    this.addCommand({
      id: 'chance-dollar',
      name: 'chance.dollar',
      editorCheckCallback: (checking: boolean, editor: Editor) => {
        if (!this.isCommandEnabled('chance-dollar')) {
          return false;
        }

        if (!checking) {
          editor.replaceSelection(chance.dollar());
        }

        return true;
      },
    });

    this.addCommand({
      id: 'chance-euro',
      name: 'chance.euro',
      editorCheckCallback: (checking: boolean, editor: Editor) => {
        if (!this.isCommandEnabled('chance-euro')) {
          return false;
        }

        if (!checking) {
          editor.replaceSelection(chance.euro());
        }

        return true;
      },
    });

    this.addCommand({
      id: 'chance-exp',
      name: 'chance.exp',
      editorCheckCallback: (checking: boolean, editor: Editor) => {
        if (!this.isCommandEnabled('chance-exp')) {
          return false;
        }

        if (!checking) {
          editor.replaceSelection(chance.exp());
        }

        return true;
      },
    });

    this.addCommand({
      id: 'chance-exp-month',
      name: 'chance.exp_month',
      editorCheckCallback: (checking: boolean, editor: Editor) => {
        if (!this.isCommandEnabled('chance-exp-month')) {
          return false;
        }

        if (!checking) {
          editor.replaceSelection(chance.exp_month());
        }

        return true;
      },
    });

    this.addCommand({
      id: 'chance-exp-year',
      name: 'chance.exp_year',
      editorCheckCallback: (checking: boolean, editor: Editor) => {
        if (!this.isCommandEnabled('chance-exp-year')) {
          return false;
        }

        if (!checking) {
          editor.replaceSelection(chance.exp_year());
        }

        return true;
      },
    });

    this.addCommand({
      id: 'chance-coin',
      name: 'chance.coin',
      editorCheckCallback: (checking: boolean, editor: Editor) => {
        if (!this.isCommandEnabled('chance-coin')) {
          return false;
        }

        if (!checking) {
          editor.replaceSelection(chance.coin());
        }

        return true;
      },
    });

    this.addCommand({
      id: 'chance-d6',
      name: 'chance.d6',
      editorCheckCallback: (checking: boolean, editor: Editor) => {
        if (!this.isCommandEnabled('chance-d6')) {
          return false;
        }

        if (!checking) {
          editor.replaceSelection(String(chance.d6()));
        }

        return true;
      },
    });

    this.addCommand({
      id: 'chance-guid',
      name: 'chance.guid',
      editorCheckCallback: (checking: boolean, editor: Editor) => {
        if (!this.isCommandEnabled('chance-guid')) {
          return false;
        }

        if (!checking) {
          editor.replaceSelection(chance.guid());
        }

        return true;
      },
    });

    this.addCommand({
      id: 'chance-hash',
      name: 'chance.hash',
      editorCheckCallback: (checking: boolean, editor: Editor) => {
        if (!this.isCommandEnabled('chance-hash')) {
          return false;
        }

        if (!checking) {
          editor.replaceSelection(chance.hash());
        }

        return true;
      },
    });

    this.addCommand({
      id: 'chance-radio',
      name: 'chance.radio',
      editorCheckCallback: (checking: boolean, editor: Editor) => {
        if (!this.isCommandEnabled('chance-radio')) {
          return false;
        }

        if (!checking) {
          editor.replaceSelection(chance.radio());
        }

        return true;
      },
    });

    this.addCommand({
      id: 'chance-tv',
      name: 'chance.tv',
      editorCheckCallback: (checking: boolean, editor: Editor) => {
        if (!this.isCommandEnabled('chance-tv')) {
          return false;
        }

        if (!checking) {
          editor.replaceSelection(chance.tv());
        }

        return true;
      },
    });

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
