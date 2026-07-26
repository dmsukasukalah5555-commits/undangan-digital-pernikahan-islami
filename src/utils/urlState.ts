import LZString from 'lz-string';
import { InvitationData } from '../types';
import { defaultInvitationData } from '../data/defaultData';

/**
 * Compress InvitationData into a compact URL-safe encoded string.
 */
export function encodeInvitationData(data: InvitationData): string {
  try {
    // Clone and sanitize large base64 strings so the share URL remains compact (< 2KB)
    const sanitized = { ...data };
    if (sanitized.bgMusicUrl && sanitized.bgMusicUrl.startsWith('data:') && sanitized.bgMusicUrl.length > 20000) {
      // Fall back to default audio track for shared URLs if music is a huge local file
      sanitized.bgMusicUrl = defaultInvitationData.bgMusicUrl;
    }

    const jsonString = JSON.stringify(sanitized);
    return LZString.compressToEncodedURIComponent(jsonString);
  } catch (error) {
    console.error('Failed to encode invitation data:', error);
    return '';
  }
}

/**
 * Decompress encoded string from URL back into InvitationData.
 */
export function decodeInvitationData(encodedStr: string): InvitationData | null {
  if (!encodedStr) return null;
  try {
    const jsonString = LZString.decompressFromEncodedURIComponent(encodedStr);
    if (!jsonString) return null;
    const parsed = JSON.parse(jsonString);
    if (parsed && typeof parsed === 'object') {
      return {
        ...defaultInvitationData,
        ...parsed,
        groom: { ...defaultInvitationData.groom, ...(parsed.groom || {}) },
        bride: { ...defaultInvitationData.bride, ...(parsed.bride || {}) },
        akad: { ...defaultInvitationData.akad, ...(parsed.akad || {}) },
        resepsi: { ...defaultInvitationData.resepsi, ...(parsed.resepsi || {}) },
        quranVerse: { ...defaultInvitationData.quranVerse, ...(parsed.quranVerse || {}) },
        doaText: { ...defaultInvitationData.doaText, ...(parsed.doaText || {}) },
        gallery: Array.isArray(parsed.gallery) && parsed.gallery.length > 0 ? parsed.gallery : defaultInvitationData.gallery,
        gifts: Array.isArray(parsed.gifts) && parsed.gifts.length > 0 ? parsed.gifts : defaultInvitationData.gifts,
      };
    }
  } catch (error) {
    console.error('Failed to decode invitation data from URL:', error);
  }
  return null;
}

/**
 * Generate a shareable link that includes the full invitation payload in hash (#d=...)
 * and query parameters (?mode=view&to=GuestName) so guests opening it see the exact
 * customized names, photos, date, venue, music, and theme!
 */
export function getShareableInvitationUrl(data: InvitationData, customGuestName?: string): string {
  if (typeof window === 'undefined') return '';

  const origin = window.location.origin;
  const pathname = window.location.pathname || '/';
  const cleanBase = `${origin}${pathname}`.replace(/\/+$/, '');

  const guest = customGuestName !== undefined ? customGuestName : data.guestName;
  const searchParams = new URLSearchParams();
  searchParams.set('mode', 'view');
  if (guest && guest.trim()) {
    searchParams.set('to', guest.trim());
  }

  const encodedPayload = encodeInvitationData(data);
  const hashStr = encodedPayload ? `#d=${encodedPayload}` : '';

  return `${cleanBase}/?${searchParams.toString()}${hashStr}`;
}
