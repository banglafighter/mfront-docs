# Package map

| Package | Responsibility |
| --- | --- |
| mfront | Public application API, boot, context, routing, translation and HTTP |
| mfront-ui | Layout slots, lazy views, page titles and optional UI registration |
| mfront-core | Shared types, exceptions, utilities, state and HTTP contracts |
| mfront-runtime | Integrations for React, the router, Zustand, Axios and i18next |
| mfront-config | Shared version catalog, TypeScript presets and Vite factory |
| mfront-cli | Project setup from a trusted manifest |

## Application boundary

Application code imports from `mfront` and `mfront-ui`. Build configuration imports from `mfront-config`. Core guide examples sometimes import from `mfront-core` to show the owning package. Prefer the equivalent public export in an application.

## Choose a UI strategy

The default adapter supports native HTML. A view can use `PageSlot` or `usePageTitle` without a component kit. Add only the [implementations](./reference/ui) your application needs. The Tailwind component library and Storybook are planned separately.

## State ownership

Use [application context](./reference/application-services) for app settings and loading. Use [a store](./reference/store) for domain state and a component hook for temporary edits. Pass the app handle to services that run outside React.
