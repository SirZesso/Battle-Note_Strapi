import type { Schema, Struct } from '@strapi/strapi';

export interface EventsKeyEvent extends Struct.ComponentSchema {
  collectionName: 'components_events_key_events';
  info: {
    displayName: 'blue_event';
    icon: 'key';
  };
  attributes: {
    label: Schema.Attribute.String &
      Schema.Attribute.Required &
      Schema.Attribute.SetMinMaxLength<{
        maxLength: 20;
      }>;
    visible: Schema.Attribute.Boolean &
      Schema.Attribute.Required &
      Schema.Attribute.DefaultTo<true>;
  };
}

export interface EventsKeyLocation extends Struct.ComponentSchema {
  collectionName: 'components_events_key_locations';
  info: {
    displayName: 'key_location';
    icon: 'paperPlane';
  };
  attributes: {
    label: Schema.Attribute.String &
      Schema.Attribute.Required &
      Schema.Attribute.SetMinMaxLength<{
        maxLength: 20;
      }>;
    Latitude: Schema.Attribute.String;
    Longitude: Schema.Attribute.String;
    visible: Schema.Attribute.Boolean &
      Schema.Attribute.Required &
      Schema.Attribute.DefaultTo<true>;
  };
}

export interface EventsRedEvent extends Struct.ComponentSchema {
  collectionName: 'components_events_red_events';
  info: {
    displayName: 'red_event';
    icon: 'alien';
  };
  attributes: {
    label: Schema.Attribute.String &
      Schema.Attribute.Required &
      Schema.Attribute.SetMinMaxLength<{
        maxLength: 20;
      }>;
    visible: Schema.Attribute.Boolean &
      Schema.Attribute.Required &
      Schema.Attribute.DefaultTo<true>;
  };
}

declare module '@strapi/strapi' {
  export module Public {
    export interface ComponentSchemas {
      'events.key-event': EventsKeyEvent;
      'events.key-location': EventsKeyLocation;
      'events.red-event': EventsRedEvent;
    }
  }
}
