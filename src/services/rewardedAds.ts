const AD_UNIT = import.meta.env.VITE_REWARDED_AD_UNIT;
const SCRIPT_URL = 'https://securepubads.g.doubleclick.net/tag/js/gpt.js';
const LOAD_TIMEOUT_MS = 6_000;

export type RewardedAd = {
  show: () => Promise<boolean>;
  discard: () => void;
};

let isAvailable = Boolean(AD_UNIT);

export const startRewardedAds = () => {
  if (!AD_UNIT) return;

  window.googletag = window.googletag ?? { cmd: [] };
  const script = document.createElement('script');
  script.async = true;
  script.src = SCRIPT_URL;
  script.onerror = () => {
    isAvailable = false;
  };
  document.head.append(script);
};

const onSlotEvent = <Type extends keyof googletag.events.EventTypeMap>(
  slot: googletag.Slot,
  type: Type,
  listener: (event: googletag.events.EventTypeMap[Type]) => void,
) =>
  googletag.pubads().addEventListener(type, (event) => {
    if (event.slot === slot) listener(event);
  });

const focusAd = (slot: googletag.Slot) =>
  document
    .getElementById(slot.getSlotElementId())
    ?.querySelector('iframe')
    ?.focus();

const showAd = (
  slot: googletag.Slot,
  event: googletag.events.RewardedSlotReadyEvent,
) =>
  new Promise<boolean>((resolve) => {
    let isGranted = false;
    onSlotEvent(slot, 'rewardedSlotGranted', () => {
      isGranted = true;
    });
    onSlotEvent(slot, 'rewardedSlotClosed', () => {
      googletag.destroySlots([slot]);
      resolve(isGranted);
    });

    if (event.makeRewardedVisible()) {
      focusAd(slot);
    } else {
      googletag.destroySlots([slot]);
      resolve(true);
    }
  });

export const loadRewardedAd = () =>
  new Promise<RewardedAd | null>((resolve) => {
    if (!AD_UNIT || !isAvailable) {
      resolve(null);
      return;
    }

    let slot: googletag.Slot | null = null;
    let isOver = false;

    const finish = (ad: RewardedAd | null) => {
      if (isOver) return;
      isOver = true;
      clearTimeout(timer);
      if (slot && !ad) googletag.destroySlots([slot]);
      resolve(ad);
    };

    const timer = setTimeout(() => {
      isAvailable = false;
      finish(null);
    }, LOAD_TIMEOUT_MS);

    googletag.cmd.push(() => {
      if (isOver) return;
      const newSlot = googletag.defineOutOfPageSlot(
        AD_UNIT,
        googletag.enums.OutOfPageFormat.REWARDED,
      );
      if (!newSlot) {
        finish(null);
        return;
      }

      slot = newSlot;
      newSlot.addService(googletag.pubads());
      onSlotEvent(newSlot, 'slotRenderEnded', ({ isEmpty }) => {
        if (isEmpty) finish(null);
      });
      onSlotEvent(newSlot, 'rewardedSlotReady', (event) =>
        finish({
          show: () => showAd(newSlot, event),
          discard: () => googletag.destroySlots([newSlot]),
        }),
      );
      googletag.enableServices();
      googletag.display(newSlot);
    });
  });
