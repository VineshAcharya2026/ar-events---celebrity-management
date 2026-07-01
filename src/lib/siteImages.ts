import { useEffect, useState } from 'react';
import { IMAGES, type SiteImageKey } from '@/src/lib/images';

const STORAGE_KEY = 'ar_site_images';
const EVENT_NAME = 'ar-site-images-changed';

export type SiteImageOverrides = Partial<Record<SiteImageKey, string>>;

export interface SiteImageField {
  key: SiteImageKey;
  label: string;
  group: string;
}

/** Admin-facing catalogue of every editable image, grouped for the UI. */
export const SITE_IMAGE_FIELDS: SiteImageField[] = [
  { key: 'hero', label: 'Homepage Hero', group: 'Hero & General' },
  { key: 'eventPlanning', label: 'About / Why-Us Feature', group: 'Hero & General' },
  { key: 'fireworks', label: 'Fireworks Accent', group: 'Hero & General' },
  { key: 'placeholder', label: 'Fallback Placeholder', group: 'Hero & General' },

  { key: 'wedding', label: 'Wedding — Primary', group: 'Weddings' },
  { key: 'weddingReception', label: 'Wedding — Reception', group: 'Weddings' },
  { key: 'weddingDestination', label: 'Wedding — Destination', group: 'Weddings' },

  { key: 'corporate', label: 'Corporate — Primary', group: 'Corporate' },
  { key: 'corporateGala', label: 'Corporate — Gala', group: 'Corporate' },
  { key: 'corporateBrand', label: 'Corporate — Brand', group: 'Corporate' },

  { key: 'concert', label: 'Concert — Primary', group: 'Concerts' },
  { key: 'concertArena', label: 'Concert — Arena', group: 'Concerts' },
  { key: 'concertStage', label: 'Concert — Stage', group: 'Concerts' },

  { key: 'celebrity', label: 'Celebrity — Primary', group: 'Celebrity' },
  { key: 'celebrityGala', label: 'Celebrity — Gala', group: 'Celebrity' },

  { key: 'privateEvent', label: 'Private Event', group: 'Private & Government' },
  { key: 'government', label: 'Government Event', group: 'Private & Government' },

  { key: 'portrait1', label: 'Testimonial Avatar 1', group: 'Portraits' },
  { key: 'portrait2', label: 'Testimonial Avatar 2', group: 'Portraits' },
  { key: 'portrait3', label: 'Testimonial Avatar 3', group: 'Portraits' },
  { key: 'portrait4', label: 'Celebrity Portrait 1', group: 'Portraits' },
  { key: 'portrait5', label: 'Celebrity Portrait 2', group: 'Portraits' },
  { key: 'portrait6', label: 'Celebrity Portrait 3', group: 'Portraits' },
  { key: 'portrait7', label: 'Celebrity Portrait 4', group: 'Portraits' },
  { key: 'portrait8', label: 'Celebrity Portrait 5', group: 'Portraits' },
];

export function getImageOverrides(): SiteImageOverrides {
  if (typeof localStorage === 'undefined') return {};
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? (JSON.parse(raw) as SiteImageOverrides) : {};
  } catch {
    return {};
  }
}

function persist(overrides: SiteImageOverrides) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(overrides));
  window.dispatchEvent(new CustomEvent(EVENT_NAME));
}

/** Resolve the live URL for an image key (override if set, else default). */
export function getSiteImage(key: SiteImageKey): string {
  const overrides = getImageOverrides();
  return overrides[key] || IMAGES[key];
}

export function getDefaultImage(key: SiteImageKey): string {
  return IMAGES[key];
}

export function setSiteImage(key: SiteImageKey, value: string) {
  const overrides = getImageOverrides();
  const next = value.trim();
  if (!next || next === IMAGES[key]) {
    delete overrides[key];
  } else {
    overrides[key] = next;
  }
  persist(overrides);
}

export function resetSiteImage(key: SiteImageKey) {
  const overrides = getImageOverrides();
  delete overrides[key];
  persist(overrides);
}

export function resetAllSiteImages() {
  if (typeof localStorage === 'undefined') return;
  localStorage.removeItem(STORAGE_KEY);
  window.dispatchEvent(new CustomEvent(EVENT_NAME));
}

export function subscribeSiteImages(callback: () => void): () => void {
  const onChange = () => callback();
  const onStorage = (e: StorageEvent) => {
    if (e.key === STORAGE_KEY) callback();
  };
  window.addEventListener(EVENT_NAME, onChange);
  window.addEventListener('storage', onStorage);
  return () => {
    window.removeEventListener(EVENT_NAME, onChange);
    window.removeEventListener('storage', onStorage);
  };
}

/** Live-updating resolved image URL. Pass undefined key to fall back to `fallback`. */
export function useSiteImage(
  key: SiteImageKey | undefined,
  fallback?: string
): string | undefined {
  const [value, setValue] = useState<string | undefined>(() =>
    key ? getSiteImage(key) : fallback
  );

  useEffect(() => {
    if (!key) {
      setValue(fallback);
      return;
    }
    setValue(getSiteImage(key));
    return subscribeSiteImages(() => setValue(getSiteImage(key)));
  }, [key, fallback]);

  return value;
}

/** Live-updating override map for the admin editor. */
export function useSiteImageOverrides(): SiteImageOverrides {
  const [overrides, setOverrides] = useState<SiteImageOverrides>(() => getImageOverrides());
  useEffect(() => subscribeSiteImages(() => setOverrides(getImageOverrides())), []);
  return overrides;
}
