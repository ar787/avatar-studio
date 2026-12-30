import type { Route } from '@playwright/test';

export type AdService = 'blocked' | 'silent' | 'empty' | 'single' | 'ready';

const installAdService = (answer: AdService) => {
  type AdEvent = Record<string, unknown>;
  const listeners: Record<string, ((event: AdEvent) => void)[]> = {};
  let count = 0;

  const send = (type: string, event: AdEvent) =>
    listeners[type]?.forEach((listener) => listener(event));

  const defineOutOfPageSlot = () => {
    const id = `test-ad-${count}`;
    const slot = { getSlotElementId: () => id, addService: () => slot };
    return slot;
  };

  const showAd = (slot: { getSlotElementId: () => string }) => {
    const ad = document.createElement('ins');
    ad.id = slot.getSlotElementId();
    ad.style.cssText =
      'position:fixed;inset:0;z-index:2147483647;background:white';
    const frame = document.createElement('iframe');
    frame.title = 'Advertisement';
    frame.srcdoc =
      '<button id="end">End of the ad</button><button id="close">Close the ad</button>';
    frame.onload = () => {
      const button = (name: string) =>
        frame.contentDocument!.getElementById(name)!;
      button('end').onclick = () => send('rewardedSlotGranted', { slot });
      button('close').onclick = () => {
        ad.remove();
        send('rewardedSlotClosed', { slot });
      };
    };
    ad.append(frame);
    document.documentElement.append(ad);
    return true;
  };

  const display = (slot: { getSlotElementId: () => string }) => {
    count += 1;
    if (answer === 'silent') return;
    const isEmpty = answer === 'empty' || (answer === 'single' && count > 1);
    setTimeout(() => {
      send('slotRenderEnded', { slot, isEmpty });
      if (isEmpty) return;
      send('rewardedSlotReady', {
        slot,
        makeRewardedVisible: () => showAd(slot),
      });
    });
  };

  const { googletag } = window as unknown as {
    googletag: { cmd: (() => void)[] };
  };
  Object.assign(window, {
    googletag: {
      cmd: { push: (command: () => void) => command() },
      enums: { OutOfPageFormat: { REWARDED: 4 } },
      pubads: () => ({
        addEventListener: (type: string, listener: (event: AdEvent) => void) =>
          (listeners[type] ??= []).push(listener),
      }),
      defineOutOfPageSlot,
      enableServices: () => {},
      display,
      destroySlots: () => true,
    },
  });
  googletag.cmd.forEach((command) => command());
};

export const answerAdScript = (route: Route, answer: AdService) =>
  answer === 'blocked'
    ? route.abort()
    : route.fulfill({
        contentType: 'text/javascript',
        body: `(${installAdService})(${JSON.stringify(answer)})`,
      });
