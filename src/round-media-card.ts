import { LitElement, css, html, nothing, type PropertyValues, type TemplateResult } from 'lit';
import type { HassEntity, HomeAssistant, RoundMediaCardConfig } from './types';

const CARD_VERSION = '0.1.0';
const ELEMENT_NAME = 'round-media-card';

const RING_RADIUS = 46;
const RING_CIRCUMFERENCE = 2 * Math.PI * RING_RADIUS;

type WindowWithCustomCards = Window & {
  customCards?: Array<{ type: string; name: string; description: string; preview?: boolean }>;
};

console.info(
  `%c ROUND-MEDIA-CARD %c ${CARD_VERSION} `,
  'color: #1a1a1a; font-weight: 700; background: #ff9f0a; padding: 2px 6px;',
  'color: #fff; font-weight: 700; background: #333; padding: 2px 6px;',
);

const cardWindow = window as WindowWithCustomCards;
cardWindow.customCards = cardWindow.customCards || [];
cardWindow.customCards.push({
  type: ELEMENT_NAME,
  name: 'Round Media Card',
  description: 'Round media player for the Echo Spot',
  preview: true,
});

const ICONS = {
  play: 'M8 5v14l11-7z',
  pause: 'M6 5h4v14H6zm8 0h4v14h-4z',
  prev: 'M6 6h2v12H6zm3.5 6 8.5 6V6z',
  next: 'M6 18l8.5-6L6 6v12zm10-12h2v12h-2z',
  // mdi:music outline, used when ha-icon is not registered.
  music: 'M12,3V12.26C11.5,12.09 11,12 10.5,12C8,12 6,14 6,16.5C6,19 8,21 10.5,21C13,21 15,19 15,16.5V6H19V3H12Z',
} as const;

/**
 * Round media player for a ~480×480 CSS-pixel Echo Spot viewport.
 *
 * Lit 3.3.3 reactive fields are declared with the static `properties` map
 * and the element is registered with `customElements.define`. No Lit
 * decorator runs at load time, so an older Chromium WebView does not have
 * to understand decorator syntax for the tag to register.
 */
export class RoundMediaCard extends LitElement {
  static properties = {
    hass: { attribute: false },
    config: { state: true },
    _volumeDraft: { state: true },
    _artFailed: { state: true },
  };

  declare hass: HomeAssistant | undefined;
  declare config: RoundMediaCardConfig | undefined;

  private _volumeDraft: number | null = null;
  private _artFailed = false;
  private _seenPicture: string | undefined;
  private _volumePending = false;

  public static getStubConfig(): RoundMediaCardConfig {
    return { entity: 'media_player.echo_spot' };
  }

  public setConfig(config: RoundMediaCardConfig): void {
    if (!config || typeof config !== 'object' || Array.isArray(config)) {
      throw new Error('Invalid card configuration');
    }
    if (typeof config.entity !== 'string' || config.entity.length === 0) {
      throw new Error('Please define a media_player entity');
    }
    if (!config.entity.startsWith('media_player.')) {
      throw new Error(`Entity ${config.entity} must be a media_player`);
    }
    this.config = config;
  }

  public getCardSize(): number {
    return 8;
  }

  protected shouldUpdate(changed: PropertyValues): boolean {
    if (!this.config) {
      return false;
    }
    if (changed.has('config') || changed.has('_volumeDraft') || changed.has('_artFailed')) {
      return true;
    }
    if (!changed.has('hass')) {
      return false;
    }
    const oldHass = changed.get('hass') as HomeAssistant | undefined;
    if (!oldHass) {
      return true;
    }
    return oldHass.states[this.config.entity] !== this.hass?.states[this.config.entity];
  }

  protected willUpdate(): void {
    const picture = this._entityPicture();
    if (picture !== this._seenPicture) {
      this._seenPicture = picture;
      if (this._artFailed) {
        this._artFailed = false;
      }
    }
    if (this._volumePending && this._volumeDraft != null) {
      const level = this._volumeLevel();
      if (level != null && Math.round(level * 100) === this._volumeDraft) {
        this._volumeDraft = null;
        this._volumePending = false;
      }
    }
  }

  protected updated(): void {
    this.classList.toggle('is-playing', this._isActivePlayback());
  }

  protected render(): TemplateResult {
    if (!this.config) {
      return this._renderMessage('Card is not configured');
    }
    if (!this.hass) {
      return html`
        <div class="face">
          <div class="art skeleton"></div>
        </div>
      `;
    }

    const stateObj = this.hass.states[this.config.entity];
    if (!stateObj) {
      return this._renderMessage(`Entity not found: ${this.config.entity}`);
    }

    const disabled = this._isUnavailable(stateObj);
    const playing = this._isActivePlayback(stateObj);
    const title = this._title(stateObj);
    const subtitle = this._subtitle(stateObj);
    const picture = this._entityPicture(stateObj);
    const showArt = Boolean(picture) && !this._artFailed;
    const percent = this._percent(stateObj);
    const hasVolume = this._volumeLevel(stateObj) != null || this._volumeDraft != null;
    const dashOffset = RING_CIRCUMFERENCE * (1 - percent / 100);

    return html`
      <div class="face">
        <svg class="vol-ring" viewBox="0 0 100 100" aria-hidden="true">
          <circle class="vol-track" cx="50" cy="50" r="${RING_RADIUS}"></circle>
          <circle
            class="vol-value"
            cx="50"
            cy="50"
            r="${RING_RADIUS}"
            stroke-dasharray="${RING_CIRCUMFERENCE}"
            stroke-dashoffset="${dashOffset}"
          ></circle>
        </svg>

        <div class="art">
          ${showArt ? html`<img src=${picture as string} alt="" @error=${this._onArtError} />` : this._placeholder()}
          <div class="meta">
            <div class="title">${title}</div>
            <div class="artist">${subtitle}</div>
          </div>
        </div>

        <label class="volume">
          <span class="vol-readout">${hasVolume ? `${percent}%` : 'Vol'}</span>
          <input
            type="range"
            min="0"
            max="100"
            step="1"
            .value=${String(percent)}
            aria-label="Volume"
            ?disabled=${disabled}
            @input=${this._onVolumeInput}
            @change=${this._onVolumeCommit}
          />
        </label>

        <button
          class="ctrl prev"
          type="button"
          aria-label="Previous track"
          ?disabled=${disabled}
          @click=${() => this._service('media_previous_track')}
        >
          ${this._icon('prev')}
        </button>
        <button
          class="ctrl next"
          type="button"
          aria-label="Next track"
          ?disabled=${disabled}
          @click=${() => this._service('media_next_track')}
        >
          ${this._icon('next')}
        </button>
        <button
          class="ctrl play"
          type="button"
          aria-label=${playing ? 'Pause' : 'Play'}
          aria-pressed=${playing ? 'true' : 'false'}
          ?disabled=${disabled}
          @click=${() => this._service(playing ? 'media_pause' : 'media_play')}
        >
          ${this._icon(playing ? 'pause' : 'play')}
        </button>
      </div>
    `;
  }

  private _renderMessage(message: string): TemplateResult {
    return html`<div class="face message"><p>${message}</p></div>`;
  }

  private _placeholder(): TemplateResult {
    if (customElements.get('ha-icon')) {
      return html`<ha-icon class="placeholder" icon="mdi:music"></ha-icon>`;
    }
    return this._icon('music', 'placeholder');
  }

  private _icon(name: keyof typeof ICONS, className = ''): TemplateResult {
    return html`
      <svg class=${className || nothing} viewBox="0 0 24 24" aria-hidden="true">
        <path d=${ICONS[name]}></path>
      </svg>
    `;
  }

  private _stateObj(): HassEntity | undefined {
    if (!this.hass || !this.config) {
      return undefined;
    }
    return this.hass.states[this.config.entity];
  }

  private _entityPicture(stateObj: HassEntity | undefined = this._stateObj()): string | undefined {
    const picture = stateObj?.attributes.entity_picture;
    return typeof picture === 'string' && picture.length > 0 ? picture : undefined;
  }

  private _volumeLevel(stateObj: HassEntity | undefined = this._stateObj()): number | undefined {
    const level = stateObj?.attributes.volume_level;
    return typeof level === 'number' && Number.isFinite(level) ? level : undefined;
  }

  private _percent(stateObj: HassEntity): number {
    if (this._volumeDraft != null) {
      return this._volumeDraft;
    }
    const level = this._volumeLevel(stateObj);
    if (level == null) {
      return 0;
    }
    return Math.round(Math.min(1, Math.max(0, level)) * 100);
  }

  private _title(stateObj: HassEntity): string {
    const title = stateObj.attributes.media_title;
    if (typeof title === 'string' && title.length > 0) {
      return title;
    }
    const friendly = stateObj.attributes.friendly_name;
    if (typeof friendly === 'string' && friendly.length > 0) {
      return friendly;
    }
    return this.config?.entity ?? 'Media';
  }

  private _subtitle(stateObj: HassEntity): string {
    const artist = stateObj.attributes.media_artist;
    if (typeof artist === 'string' && artist.length > 0) {
      return artist;
    }
    return this._stateLabel(stateObj.state);
  }

  private _stateLabel(state: string): string {
    switch (state) {
      case 'playing':
        return 'Playing';
      case 'paused':
        return 'Paused';
      case 'buffering':
        return 'Buffering';
      case 'idle':
        return 'Idle';
      case 'off':
        return 'Off';
      case 'on':
        return 'On';
      case 'unavailable':
        return 'Unavailable';
      case 'unknown':
        return 'Unknown';
      default:
        return state;
    }
  }

  private _isUnavailable(stateObj: HassEntity | undefined = this._stateObj()): boolean {
    return !stateObj || stateObj.state === 'unavailable' || stateObj.state === 'unknown';
  }

  private _isActivePlayback(stateObj: HassEntity | undefined = this._stateObj()): boolean {
    return stateObj?.state === 'playing' || stateObj?.state === 'buffering';
  }

  private _onArtError(): void {
    if (!this._artFailed) {
      this._artFailed = true;
    }
  }

  private _onVolumeInput(event: Event): void {
    const input = event.target;
    if (!(input instanceof HTMLInputElement)) {
      return;
    }
    this._volumeDraft = Number(input.value);
  }

  private _onVolumeCommit(event: Event): void {
    const input = event.target;
    if (!(input instanceof HTMLInputElement)) {
      return;
    }
    const percent = Number(input.value);
    if (!Number.isFinite(percent)) {
      return;
    }
    this._volumeDraft = percent;
    this._volumePending = true;
    const volumeLevel = Math.min(1, Math.max(0, percent / 100));
    this._service('volume_set', { volume_level: volumeLevel });
  }

  private _service(service: string, data: Record<string, unknown> = {}): void {
    if (!this.hass || !this.config || this._isUnavailable()) {
      return;
    }
    const pending = this.hass.callService('media_player', service, {
      entity_id: this.config.entity,
      ...data,
    });
    if (pending && typeof (pending as Promise<unknown>).then === 'function') {
      void (pending as Promise<unknown>).catch((error: unknown) => {
        console.warn('round-media-card', service, error);
      });
    }
  }

  static styles = css`
    :host {
      display: block;
      box-sizing: border-box;
      width: min(var(--rmc-size, 480px), 100vmin, 100%);
      aspect-ratio: 1;
      margin-inline: auto;
      position: relative;
      overflow: hidden;
      border-radius: 50%;
      color: var(--rmc-text-color, var(--primary-text-color, #f2f2f7));
      background-color: var(--rmc-background, var(--ha-card-background, var(--card-background-color, #16181d)));
      background-image: conic-gradient(
        from -45deg,
        var(--rmc-slice-a, rgba(255, 255, 255, 0.05)) 0deg 90deg,
        var(--rmc-slice-b, rgba(0, 0, 0, 0.14)) 90deg 180deg,
        var(--rmc-slice-c, rgba(255, 255, 255, 0.05)) 180deg 270deg,
        var(--rmc-slice-d, rgba(0, 0, 0, 0.14)) 270deg 360deg
      );
      box-shadow: inset 0 0 0 2px rgba(255, 255, 255, 0.12);
      font-family: var(--ha-font-family, var(--primary-font-family, Roboto, system-ui, sans-serif));
      font-size: 14px;
      line-height: 1.2;
      -webkit-font-smoothing: antialiased;
      user-select: none;
      -webkit-user-select: none;
      -webkit-tap-highlight-color: transparent;
      touch-action: manipulation;
    }

    :host(.is-playing) {
      --rmc-slice-c: var(--rmc-slice-active, rgba(255, 159, 10, 0.28));
    }

    .face {
      position: absolute;
      inset: 0;
    }

    .face.message {
      display: grid;
      place-items: center;
      padding: 18%;
      text-align: center;
    }

    .face.message p {
      margin: 0;
    }

    .art {
      position: absolute;
      left: 50%;
      top: 46%;
      width: 42%;
      height: 42%;
      transform: translate(-50%, -50%);
      border-radius: 50%;
      overflow: hidden;
      z-index: 2;
      background: var(--rmc-art-background, rgba(0, 0, 0, 0.28));
      box-shadow: 0 0 0 3px var(--rmc-art-ring, rgba(255, 255, 255, 0.88));
    }

    .art img {
      width: 100%;
      height: 100%;
      object-fit: cover;
      display: block;
    }

    .art.skeleton {
      background: rgba(255, 255, 255, 0.08);
      animation: rmc-pulse 1.2s ease-in-out infinite;
    }

    .placeholder {
      position: absolute;
      left: 50%;
      top: 40%;
      width: 34%;
      height: 34%;
      transform: translate(-50%, -50%);
      color: var(--rmc-placeholder-color, var(--secondary-text-color, #c7c7cc));
      --mdc-icon-size: 64px;
    }

    .meta {
      position: absolute;
      left: 0;
      right: 0;
      bottom: 0;
      padding: 26% 8% 8%;
      text-align: center;
      background: linear-gradient(transparent, rgba(0, 0, 0, 0.72));
      pointer-events: none;
    }

    .title,
    .artist {
      overflow: hidden;
      white-space: nowrap;
      text-overflow: ellipsis;
    }

    .title {
      font-size: 15px;
      font-weight: 600;
      text-shadow: 0 1px 2px rgba(0, 0, 0, 0.75);
    }

    .artist {
      margin-top: 2px;
      font-size: 12px;
      color: var(--rmc-muted-color, var(--secondary-text-color, #aeaeb2));
      text-shadow: 0 1px 2px rgba(0, 0, 0, 0.75);
    }

    .vol-ring {
      position: absolute;
      left: 50%;
      top: 46%;
      width: 54%;
      height: 54%;
      transform: translate(-50%, -50%) rotate(-90deg);
      z-index: 1;
      pointer-events: none;
    }

    .vol-track,
    .vol-value {
      fill: none;
      stroke-width: 3.5;
    }

    .vol-track {
      stroke: var(--rmc-ring-track, rgba(255, 255, 255, 0.18));
    }

    .vol-value {
      stroke: var(--rmc-accent, var(--primary-color, #ff9f0a));
      stroke-linecap: round;
    }

    .volume {
      position: absolute;
      left: 50%;
      top: 13%;
      transform: translate(-50%, -50%);
      width: 52%;
      z-index: 3;
      display: flex;
      flex-direction: column;
      align-items: center;
      gap: 2px;
    }

    .vol-readout {
      font-size: 12px;
      font-variant-numeric: tabular-nums;
      color: var(--rmc-muted-color, var(--secondary-text-color, #aeaeb2));
    }

    input[type='range'] {
      -webkit-appearance: none;
      appearance: none;
      width: 100%;
      height: 36px;
      margin: 0;
      background: transparent;
      touch-action: none;
    }

    input[type='range']:focus {
      outline: none;
    }

    input[type='range']:focus-visible {
      outline: 2px solid var(--rmc-accent, var(--primary-color, #ff9f0a));
      outline-offset: 2px;
    }

    input[type='range']::-webkit-slider-runnable-track {
      height: 6px;
      border-radius: 999px;
      background: var(--rmc-slider-track, rgba(255, 255, 255, 0.28));
    }

    input[type='range']::-webkit-slider-thumb {
      -webkit-appearance: none;
      appearance: none;
      width: 36px;
      height: 36px;
      margin-top: -15px;
      border: 0;
      border-radius: 50%;
      background: var(--rmc-accent, var(--primary-color, #ff9f0a));
      box-shadow: 0 1px 4px rgba(0, 0, 0, 0.45);
    }

    input[type='range']::-moz-range-track {
      height: 6px;
      border: 0;
      border-radius: 999px;
      background: var(--rmc-slider-track, rgba(255, 255, 255, 0.28));
    }

    input[type='range']::-moz-range-thumb {
      width: 36px;
      height: 36px;
      border: 0;
      border-radius: 50%;
      background: var(--rmc-accent, var(--primary-color, #ff9f0a));
    }

    .ctrl {
      position: absolute;
      z-index: 3;
      display: grid;
      place-items: center;
      width: 17%;
      height: 17%;
      padding: 0;
      border: 0;
      border-radius: 50%;
      color: inherit;
      background: var(--rmc-control-background, rgba(255, 255, 255, 0.1));
      cursor: pointer;
      transform: translate(-50%, -50%);
    }

    .ctrl svg {
      width: 58%;
      height: 58%;
      fill: currentColor;
    }

    .ctrl.prev {
      left: 15%;
      top: 48%;
    }

    .ctrl.next {
      left: 85%;
      top: 48%;
    }

    .ctrl.play {
      left: 50%;
      top: 86%;
      width: 20%;
      height: 20%;
    }

    .ctrl:active:not(:disabled) {
      background: var(--rmc-control-active, rgba(255, 255, 255, 0.2));
    }

    .ctrl:focus-visible {
      outline: 2px solid var(--rmc-accent, var(--primary-color, #ff9f0a));
      outline-offset: 2px;
    }

    .ctrl:disabled {
      opacity: 0.35;
      cursor: default;
    }

    @keyframes rmc-pulse {
      50% {
        opacity: 0.45;
      }
    }

    @media (prefers-reduced-motion: reduce) {
      .art.skeleton {
        animation: none;
      }
    }
  `;
}

if (!customElements.get(ELEMENT_NAME)) {
  customElements.define(ELEMENT_NAME, RoundMediaCard);
}

declare global {
  interface HTMLElementTagNameMap {
    'round-media-card': RoundMediaCard;
  }
}
