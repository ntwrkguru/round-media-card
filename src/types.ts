/** Minimal hass surface this card uses. Home Assistant sets `hass` on the element. */
export interface HomeAssistant {
  states: Record<string, HassEntity | undefined>;
  callService: (domain: string, service: string, serviceData?: Record<string, unknown>) => Promise<unknown> | unknown;
}

export interface HassEntity {
  entity_id: string;
  state: string;
  attributes: Record<string, unknown>;
}

export interface RoundMediaCardConfig {
  /** media_player entity id, for example media_player.echo_spot */
  entity: string;
}
