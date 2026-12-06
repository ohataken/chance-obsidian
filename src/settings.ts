import { App, PluginSettingTab, Setting } from 'obsidian';
import type ChanceObsidianPlugin from './plugin';

export interface ChanceObsidianSettings {
  enabledCommands: Record<string, boolean>;
}

export const DEFAULT_SETTINGS: ChanceObsidianSettings = {
  enabledCommands: {},
};

export class ChanceObsidianSettingTab extends PluginSettingTab {
  plugin: ChanceObsidianPlugin;

  constructor(app: App, plugin: ChanceObsidianPlugin) {
    super(app, plugin);
    this.plugin = plugin;
  }

  display(): void {
    const { containerEl } = this;

    containerEl.empty();

    new Setting(containerEl).setName('basics').setHeading();

    new Setting(containerEl)
      .setName('chance.bool')
      .addToggle((toggle) =>
        toggle
          .setValue(this.plugin.isCommandEnabled('chance-bool'))
          .onChange(async (value) => {
            this.plugin.settings.enabledCommands['chance-bool'] = value;
            await this.plugin.saveSettings();
          }),
      );

    new Setting(containerEl)
      .setName('chance.character')
      .addToggle((toggle) =>
        toggle
          .setValue(this.plugin.isCommandEnabled('chance-character'))
          .onChange(async (value) => {
            this.plugin.settings.enabledCommands['chance-character'] = value;
            await this.plugin.saveSettings();
          }),
      );

    new Setting(containerEl)
      .setName('chance.floating')
      .addToggle((toggle) =>
        toggle
          .setValue(this.plugin.isCommandEnabled('chance-floating'))
          .onChange(async (value) => {
            this.plugin.settings.enabledCommands['chance-floating'] = value;
            await this.plugin.saveSettings();
          }),
      );

    new Setting(containerEl)
      .setName('chance.integer')
      .addToggle((toggle) =>
        toggle
          .setValue(this.plugin.isCommandEnabled('chance-integer'))
          .onChange(async (value) => {
            this.plugin.settings.enabledCommands['chance-integer'] = value;
            await this.plugin.saveSettings();
          }),
      );

    new Setting(containerEl)
      .setName('chance.letter')
      .addToggle((toggle) =>
        toggle
          .setValue(this.plugin.isCommandEnabled('chance-letter'))
          .onChange(async (value) => {
            this.plugin.settings.enabledCommands['chance-letter'] = value;
            await this.plugin.saveSettings();
          }),
      );

    new Setting(containerEl)
      .setName('chance.natural')
      .addToggle((toggle) =>
        toggle
          .setValue(this.plugin.isCommandEnabled('chance-natural'))
          .onChange(async (value) => {
            this.plugin.settings.enabledCommands['chance-natural'] = value;
            await this.plugin.saveSettings();
          }),
      );

    new Setting(containerEl)
      .setName('chance.string')
      .addToggle((toggle) =>
        toggle
          .setValue(this.plugin.isCommandEnabled('chance-string'))
          .onChange(async (value) => {
            this.plugin.settings.enabledCommands['chance-string'] = value;
            await this.plugin.saveSettings();
          }),
      );

    new Setting(containerEl).setName('text').setHeading();

    new Setting(containerEl)
      .setName('chance.paragraph')
      .addToggle((toggle) =>
        toggle
          .setValue(this.plugin.isCommandEnabled('chance-paragraph'))
          .onChange(async (value) => {
            this.plugin.settings.enabledCommands['chance-paragraph'] = value;
            await this.plugin.saveSettings();
          }),
      );

    new Setting(containerEl)
      .setName('chance.sentence')
      .addToggle((toggle) =>
        toggle
          .setValue(this.plugin.isCommandEnabled('chance-sentence'))
          .onChange(async (value) => {
            this.plugin.settings.enabledCommands['chance-sentence'] = value;
            await this.plugin.saveSettings();
          }),
      );

    new Setting(containerEl)
      .setName('chance.syllable')
      .addToggle((toggle) =>
        toggle
          .setValue(this.plugin.isCommandEnabled('chance-syllable'))
          .onChange(async (value) => {
            this.plugin.settings.enabledCommands['chance-syllable'] = value;
            await this.plugin.saveSettings();
          }),
      );

    new Setting(containerEl)
      .setName('chance.word')
      .addToggle((toggle) =>
        toggle
          .setValue(this.plugin.isCommandEnabled('chance-word'))
          .onChange(async (value) => {
            this.plugin.settings.enabledCommands['chance-word'] = value;
            await this.plugin.saveSettings();
          }),
      );

    new Setting(containerEl).setName('person').setHeading();

    new Setting(containerEl)
      .setName('chance.age')
      .addToggle((toggle) =>
        toggle
          .setValue(this.plugin.isCommandEnabled('chance-age'))
          .onChange(async (value) => {
            this.plugin.settings.enabledCommands['chance-age'] = value;
            await this.plugin.saveSettings();
          }),
      );

    new Setting(containerEl)
      .setName('chance.birthday')
      .addToggle((toggle) =>
        toggle
          .setValue(this.plugin.isCommandEnabled('chance-birthday'))
          .onChange(async (value) => {
            this.plugin.settings.enabledCommands['chance-birthday'] = value;
            await this.plugin.saveSettings();
          }),
      );

    new Setting(containerEl)
      .setName('chance.first')
      .addToggle((toggle) =>
        toggle
          .setValue(this.plugin.isCommandEnabled('chance-first'))
          .onChange(async (value) => {
            this.plugin.settings.enabledCommands['chance-first'] = value;
            await this.plugin.saveSettings();
          }),
      );

    new Setting(containerEl)
      .setName('chance.gender')
      .addToggle((toggle) =>
        toggle
          .setValue(this.plugin.isCommandEnabled('chance-gender'))
          .onChange(async (value) => {
            this.plugin.settings.enabledCommands['chance-gender'] = value;
            await this.plugin.saveSettings();
          }),
      );

    new Setting(containerEl)
      .setName('chance.last')
      .addToggle((toggle) =>
        toggle
          .setValue(this.plugin.isCommandEnabled('chance-last'))
          .onChange(async (value) => {
            this.plugin.settings.enabledCommands['chance-last'] = value;
            await this.plugin.saveSettings();
          }),
      );

    new Setting(containerEl)
      .setName('chance.name')
      .addToggle((toggle) =>
        toggle
          .setValue(this.plugin.isCommandEnabled('chance-name'))
          .onChange(async (value) => {
            this.plugin.settings.enabledCommands['chance-name'] = value;
            await this.plugin.saveSettings();
          }),
      );

    new Setting(containerEl)
      .setName('chance.prefix')
      .addToggle((toggle) =>
        toggle
          .setValue(this.plugin.isCommandEnabled('chance-prefix'))
          .onChange(async (value) => {
            this.plugin.settings.enabledCommands['chance-prefix'] = value;
            await this.plugin.saveSettings();
          }),
      );

    new Setting(containerEl)
      .setName('chance.ssn')
      .addToggle((toggle) =>
        toggle
          .setValue(this.plugin.isCommandEnabled('chance-ssn'))
          .onChange(async (value) => {
            this.plugin.settings.enabledCommands['chance-ssn'] = value;
            await this.plugin.saveSettings();
          }),
      );

    new Setting(containerEl)
      .setName('chance.suffix')
      .addToggle((toggle) =>
        toggle
          .setValue(this.plugin.isCommandEnabled('chance-suffix'))
          .onChange(async (value) => {
            this.plugin.settings.enabledCommands['chance-suffix'] = value;
            await this.plugin.saveSettings();
          }),
      );

    new Setting(containerEl).setName('thing').setHeading();

    new Setting(containerEl)
      .setName('chance.animal')
      .addToggle((toggle) =>
        toggle
          .setValue(this.plugin.isCommandEnabled('chance-animal'))
          .onChange(async (value) => {
            this.plugin.settings.enabledCommands['chance-animal'] = value;
            await this.plugin.saveSettings();
          }),
      );

    new Setting(containerEl).setName('mobile').setHeading();

    new Setting(containerEl)
      .setName('chance.android_id')
      .addToggle((toggle) =>
        toggle
          .setValue(this.plugin.isCommandEnabled('chance-android-id'))
          .onChange(async (value) => {
            this.plugin.settings.enabledCommands['chance-android-id'] = value;
            await this.plugin.saveSettings();
          }),
      );

    new Setting(containerEl)
      .setName('chance.apple_token')
      .addToggle((toggle) =>
        toggle
          .setValue(this.plugin.isCommandEnabled('chance-apple-token'))
          .onChange(async (value) => {
            this.plugin.settings.enabledCommands['chance-apple-token'] = value;
            await this.plugin.saveSettings();
          }),
      );

    new Setting(containerEl).setName('web').setHeading();

    new Setting(containerEl)
      .setName('chance.avatar')
      .addToggle((toggle) =>
        toggle
          .setValue(this.plugin.isCommandEnabled('chance-avatar'))
          .onChange(async (value) => {
            this.plugin.settings.enabledCommands['chance-avatar'] = value;
            await this.plugin.saveSettings();
          }),
      );

    new Setting(containerEl)
      .setName('chance.color')
      .addToggle((toggle) =>
        toggle
          .setValue(this.plugin.isCommandEnabled('chance-color'))
          .onChange(async (value) => {
            this.plugin.settings.enabledCommands['chance-color'] = value;
            await this.plugin.saveSettings();
          }),
      );

    new Setting(containerEl)
      .setName('chance.company')
      .addToggle((toggle) =>
        toggle
          .setValue(this.plugin.isCommandEnabled('chance-company'))
          .onChange(async (value) => {
            this.plugin.settings.enabledCommands['chance-company'] = value;
            await this.plugin.saveSettings();
          }),
      );

    new Setting(containerEl)
      .setName('chance.domain')
      .addToggle((toggle) =>
        toggle
          .setValue(this.plugin.isCommandEnabled('chance-domain'))
          .onChange(async (value) => {
            this.plugin.settings.enabledCommands['chance-domain'] = value;
            await this.plugin.saveSettings();
          }),
      );

    new Setting(containerEl)
      .setName('chance.email')
      .addToggle((toggle) =>
        toggle
          .setValue(this.plugin.isCommandEnabled('chance-email'))
          .onChange(async (value) => {
            this.plugin.settings.enabledCommands['chance-email'] = value;
            await this.plugin.saveSettings();
          }),
      );

    new Setting(containerEl)
      .setName('chance.hashtag')
      .addToggle((toggle) =>
        toggle
          .setValue(this.plugin.isCommandEnabled('chance-hashtag'))
          .onChange(async (value) => {
            this.plugin.settings.enabledCommands['chance-hashtag'] = value;
            await this.plugin.saveSettings();
          }),
      );

    new Setting(containerEl)
      .setName('chance.ip')
      .addToggle((toggle) =>
        toggle
          .setValue(this.plugin.isCommandEnabled('chance-ip'))
          .onChange(async (value) => {
            this.plugin.settings.enabledCommands['chance-ip'] = value;
            await this.plugin.saveSettings();
          }),
      );

    new Setting(containerEl)
      .setName('chance.ipv6')
      .addToggle((toggle) =>
        toggle
          .setValue(this.plugin.isCommandEnabled('chance-ipv6'))
          .onChange(async (value) => {
            this.plugin.settings.enabledCommands['chance-ipv6'] = value;
            await this.plugin.saveSettings();
          }),
      );

    new Setting(containerEl)
      .setName('chance.mac_address')
      .addToggle((toggle) =>
        toggle
          .setValue(this.plugin.isCommandEnabled('chance-mac-address'))
          .onChange(async (value) => {
            this.plugin.settings.enabledCommands['chance-mac-address'] = value;
            await this.plugin.saveSettings();
          }),
      );

    new Setting(containerEl)
      .setName('chance.profession')
      .addToggle((toggle) =>
        toggle
          .setValue(this.plugin.isCommandEnabled('chance-profession'))
          .onChange(async (value) => {
            this.plugin.settings.enabledCommands['chance-profession'] = value;
            await this.plugin.saveSettings();
          }),
      );

    new Setting(containerEl)
      .setName('chance.tld')
      .addToggle((toggle) =>
        toggle
          .setValue(this.plugin.isCommandEnabled('chance-tld'))
          .onChange(async (value) => {
            this.plugin.settings.enabledCommands['chance-tld'] = value;
            await this.plugin.saveSettings();
          }),
      );

    new Setting(containerEl)
      .setName('chance.twitter')
      .addToggle((toggle) =>
        toggle
          .setValue(this.plugin.isCommandEnabled('chance-twitter'))
          .onChange(async (value) => {
            this.plugin.settings.enabledCommands['chance-twitter'] = value;
            await this.plugin.saveSettings();
          }),
      );

    new Setting(containerEl)
      .setName('chance.url')
      .addToggle((toggle) =>
        toggle
          .setValue(this.plugin.isCommandEnabled('chance-url'))
          .onChange(async (value) => {
            this.plugin.settings.enabledCommands['chance-url'] = value;
            await this.plugin.saveSettings();
          }),
      );

    new Setting(containerEl).setName('location').setHeading();

    new Setting(containerEl)
      .setName('chance.address')
      .addToggle((toggle) =>
        toggle
          .setValue(this.plugin.isCommandEnabled('chance-address'))
          .onChange(async (value) => {
            this.plugin.settings.enabledCommands['chance-address'] = value;
            await this.plugin.saveSettings();
          }),
      );

    new Setting(containerEl)
      .setName('chance.altitude')
      .addToggle((toggle) =>
        toggle
          .setValue(this.plugin.isCommandEnabled('chance-altitude'))
          .onChange(async (value) => {
            this.plugin.settings.enabledCommands['chance-altitude'] = value;
            await this.plugin.saveSettings();
          }),
      );

    new Setting(containerEl)
      .setName('chance.areacode')
      .addToggle((toggle) =>
        toggle
          .setValue(this.plugin.isCommandEnabled('chance-areacode'))
          .onChange(async (value) => {
            this.plugin.settings.enabledCommands['chance-areacode'] = value;
            await this.plugin.saveSettings();
          }),
      );

    new Setting(containerEl)
      .setName('chance.city')
      .addToggle((toggle) =>
        toggle
          .setValue(this.plugin.isCommandEnabled('chance-city'))
          .onChange(async (value) => {
            this.plugin.settings.enabledCommands['chance-city'] = value;
            await this.plugin.saveSettings();
          }),
      );

    new Setting(containerEl)
      .setName('chance.coordinates')
      .addToggle((toggle) =>
        toggle
          .setValue(this.plugin.isCommandEnabled('chance-coordinates'))
          .onChange(async (value) => {
            this.plugin.settings.enabledCommands['chance-coordinates'] = value;
            await this.plugin.saveSettings();
          }),
      );

    new Setting(containerEl)
      .setName('chance.country')
      .addToggle((toggle) =>
        toggle
          .setValue(this.plugin.isCommandEnabled('chance-country'))
          .onChange(async (value) => {
            this.plugin.settings.enabledCommands['chance-country'] = value;
            await this.plugin.saveSettings();
          }),
      );

    new Setting(containerEl)
      .setName('chance.geohash')
      .addToggle((toggle) =>
        toggle
          .setValue(this.plugin.isCommandEnabled('chance-geohash'))
          .onChange(async (value) => {
            this.plugin.settings.enabledCommands['chance-geohash'] = value;
            await this.plugin.saveSettings();
          }),
      );

    new Setting(containerEl)
      .setName('chance.latitude')
      .addToggle((toggle) =>
        toggle
          .setValue(this.plugin.isCommandEnabled('chance-latitude'))
          .onChange(async (value) => {
            this.plugin.settings.enabledCommands['chance-latitude'] = value;
            await this.plugin.saveSettings();
          }),
      );

    new Setting(containerEl)
      .setName('chance.longitude')
      .addToggle((toggle) =>
        toggle
          .setValue(this.plugin.isCommandEnabled('chance-longitude'))
          .onChange(async (value) => {
            this.plugin.settings.enabledCommands['chance-longitude'] = value;
            await this.plugin.saveSettings();
          }),
      );

    new Setting(containerEl)
      .setName('chance.phone')
      .addToggle((toggle) =>
        toggle
          .setValue(this.plugin.isCommandEnabled('chance-phone'))
          .onChange(async (value) => {
            this.plugin.settings.enabledCommands['chance-phone'] = value;
            await this.plugin.saveSettings();
          }),
      );

    new Setting(containerEl)
      .setName('chance.postcode')
      .addToggle((toggle) =>
        toggle
          .setValue(this.plugin.isCommandEnabled('chance-postcode'))
          .onChange(async (value) => {
            this.plugin.settings.enabledCommands['chance-postcode'] = value;
            await this.plugin.saveSettings();
          }),
      );

    new Setting(containerEl)
      .setName('chance.state')
      .addToggle((toggle) =>
        toggle
          .setValue(this.plugin.isCommandEnabled('chance-state'))
          .onChange(async (value) => {
            this.plugin.settings.enabledCommands['chance-state'] = value;
            await this.plugin.saveSettings();
          }),
      );

    new Setting(containerEl)
      .setName('chance.street')
      .addToggle((toggle) =>
        toggle
          .setValue(this.plugin.isCommandEnabled('chance-street'))
          .onChange(async (value) => {
            this.plugin.settings.enabledCommands['chance-street'] = value;
            await this.plugin.saveSettings();
          }),
      );

    new Setting(containerEl)
      .setName('chance.zip')
      .addToggle((toggle) =>
        toggle
          .setValue(this.plugin.isCommandEnabled('chance-zip'))
          .onChange(async (value) => {
            this.plugin.settings.enabledCommands['chance-zip'] = value;
            await this.plugin.saveSettings();
          }),
      );

    new Setting(containerEl).setName('time').setHeading();

    new Setting(containerEl)
      .setName('chance.ampm')
      .addToggle((toggle) =>
        toggle
          .setValue(this.plugin.isCommandEnabled('chance-ampm'))
          .onChange(async (value) => {
            this.plugin.settings.enabledCommands['chance-ampm'] = value;
            await this.plugin.saveSettings();
          }),
      );

    new Setting(containerEl)
      .setName('chance.date')
      .addToggle((toggle) =>
        toggle
          .setValue(this.plugin.isCommandEnabled('chance-date'))
          .onChange(async (value) => {
            this.plugin.settings.enabledCommands['chance-date'] = value;
            await this.plugin.saveSettings();
          }),
      );

    new Setting(containerEl)
      .setName('chance.hour')
      .addToggle((toggle) =>
        toggle
          .setValue(this.plugin.isCommandEnabled('chance-hour'))
          .onChange(async (value) => {
            this.plugin.settings.enabledCommands['chance-hour'] = value;
            await this.plugin.saveSettings();
          }),
      );

    new Setting(containerEl)
      .setName('chance.minute')
      .addToggle((toggle) =>
        toggle
          .setValue(this.plugin.isCommandEnabled('chance-minute'))
          .onChange(async (value) => {
            this.plugin.settings.enabledCommands['chance-minute'] = value;
            await this.plugin.saveSettings();
          }),
      );

    new Setting(containerEl)
      .setName('chance.month')
      .addToggle((toggle) =>
        toggle
          .setValue(this.plugin.isCommandEnabled('chance-month'))
          .onChange(async (value) => {
            this.plugin.settings.enabledCommands['chance-month'] = value;
            await this.plugin.saveSettings();
          }),
      );

    new Setting(containerEl)
      .setName('chance.second')
      .addToggle((toggle) =>
        toggle
          .setValue(this.plugin.isCommandEnabled('chance-second'))
          .onChange(async (value) => {
            this.plugin.settings.enabledCommands['chance-second'] = value;
            await this.plugin.saveSettings();
          }),
      );

    new Setting(containerEl)
      .setName('chance.timestamp')
      .addToggle((toggle) =>
        toggle
          .setValue(this.plugin.isCommandEnabled('chance-timestamp'))
          .onChange(async (value) => {
            this.plugin.settings.enabledCommands['chance-timestamp'] = value;
            await this.plugin.saveSettings();
          }),
      );

    new Setting(containerEl)
      .setName('chance.timezone')
      .addToggle((toggle) =>
        toggle
          .setValue(this.plugin.isCommandEnabled('chance-timezone'))
          .onChange(async (value) => {
            this.plugin.settings.enabledCommands['chance-timezone'] = value;
            await this.plugin.saveSettings();
          }),
      );

    new Setting(containerEl)
      .setName('chance.weekday')
      .addToggle((toggle) =>
        toggle
          .setValue(this.plugin.isCommandEnabled('chance-weekday'))
          .onChange(async (value) => {
            this.plugin.settings.enabledCommands['chance-weekday'] = value;
            await this.plugin.saveSettings();
          }),
      );

    new Setting(containerEl)
      .setName('chance.year')
      .addToggle((toggle) =>
        toggle
          .setValue(this.plugin.isCommandEnabled('chance-year'))
          .onChange(async (value) => {
            this.plugin.settings.enabledCommands['chance-year'] = value;
            await this.plugin.saveSettings();
          }),
      );

    new Setting(containerEl).setName('finance').setHeading();

    new Setting(containerEl)
      .setName('chance.cc')
      .addToggle((toggle) =>
        toggle
          .setValue(this.plugin.isCommandEnabled('chance-cc'))
          .onChange(async (value) => {
            this.plugin.settings.enabledCommands['chance-cc'] = value;
            await this.plugin.saveSettings();
          }),
      );

    new Setting(containerEl)
      .setName('chance.cc_type')
      .addToggle((toggle) =>
        toggle
          .setValue(this.plugin.isCommandEnabled('chance-cc-type'))
          .onChange(async (value) => {
            this.plugin.settings.enabledCommands['chance-cc-type'] = value;
            await this.plugin.saveSettings();
          }),
      );

    new Setting(containerEl)
      .setName('chance.currency')
      .addToggle((toggle) =>
        toggle
          .setValue(this.plugin.isCommandEnabled('chance-currency'))
          .onChange(async (value) => {
            this.plugin.settings.enabledCommands['chance-currency'] = value;
            await this.plugin.saveSettings();
          }),
      );

    new Setting(containerEl)
      .setName('chance.dollar')
      .addToggle((toggle) =>
        toggle
          .setValue(this.plugin.isCommandEnabled('chance-dollar'))
          .onChange(async (value) => {
            this.plugin.settings.enabledCommands['chance-dollar'] = value;
            await this.plugin.saveSettings();
          }),
      );

    new Setting(containerEl)
      .setName('chance.euro')
      .addToggle((toggle) =>
        toggle
          .setValue(this.plugin.isCommandEnabled('chance-euro'))
          .onChange(async (value) => {
            this.plugin.settings.enabledCommands['chance-euro'] = value;
            await this.plugin.saveSettings();
          }),
      );

    new Setting(containerEl)
      .setName('chance.exp')
      .addToggle((toggle) =>
        toggle
          .setValue(this.plugin.isCommandEnabled('chance-exp'))
          .onChange(async (value) => {
            this.plugin.settings.enabledCommands['chance-exp'] = value;
            await this.plugin.saveSettings();
          }),
      );

    new Setting(containerEl)
      .setName('chance.exp_month')
      .addToggle((toggle) =>
        toggle
          .setValue(this.plugin.isCommandEnabled('chance-exp-month'))
          .onChange(async (value) => {
            this.plugin.settings.enabledCommands['chance-exp-month'] = value;
            await this.plugin.saveSettings();
          }),
      );

    new Setting(containerEl)
      .setName('chance.exp_year')
      .addToggle((toggle) =>
        toggle
          .setValue(this.plugin.isCommandEnabled('chance-exp-year'))
          .onChange(async (value) => {
            this.plugin.settings.enabledCommands['chance-exp-year'] = value;
            await this.plugin.saveSettings();
          }),
      );

    new Setting(containerEl).setName('miscellaneous').setHeading();

    new Setting(containerEl)
      .setName('chance.coin')
      .addToggle((toggle) =>
        toggle
          .setValue(this.plugin.isCommandEnabled('chance-coin'))
          .onChange(async (value) => {
            this.plugin.settings.enabledCommands['chance-coin'] = value;
            await this.plugin.saveSettings();
          }),
      );

    new Setting(containerEl)
      .setName('chance.d6')
      .addToggle((toggle) =>
        toggle
          .setValue(this.plugin.isCommandEnabled('chance-d6'))
          .onChange(async (value) => {
            this.plugin.settings.enabledCommands['chance-d6'] = value;
            await this.plugin.saveSettings();
          }),
      );

    new Setting(containerEl)
      .setName('chance.guid')
      .addToggle((toggle) =>
        toggle
          .setValue(this.plugin.isCommandEnabled('chance-guid'))
          .onChange(async (value) => {
            this.plugin.settings.enabledCommands['chance-guid'] = value;
            await this.plugin.saveSettings();
          }),
      );

    new Setting(containerEl)
      .setName('chance.hash')
      .addToggle((toggle) =>
        toggle
          .setValue(this.plugin.isCommandEnabled('chance-hash'))
          .onChange(async (value) => {
            this.plugin.settings.enabledCommands['chance-hash'] = value;
            await this.plugin.saveSettings();
          }),
      );

    new Setting(containerEl)
      .setName('chance.radio')
      .addToggle((toggle) =>
        toggle
          .setValue(this.plugin.isCommandEnabled('chance-radio'))
          .onChange(async (value) => {
            this.plugin.settings.enabledCommands['chance-radio'] = value;
            await this.plugin.saveSettings();
          }),
      );

    new Setting(containerEl)
      .setName('chance.tv')
      .addToggle((toggle) =>
        toggle
          .setValue(this.plugin.isCommandEnabled('chance-tv'))
          .onChange(async (value) => {
            this.plugin.settings.enabledCommands['chance-tv'] = value;
            await this.plugin.saveSettings();
          }),
      );
  }
}
