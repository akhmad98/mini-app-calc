import { init, miniApp, viewport } from '@telegram-apps/sdk-react'

init();
miniApp.ready();
if (viewport.expand.isAvailable()) {
  viewport.expand();
}
