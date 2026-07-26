import LZString from 'lz-string';
import { InvitationData } from '../types';
import { defaultInvitationData } from '../data/defaultData';

/**
 * Sanitize and strip heavy or unchanged defaults to ensure share URLs remain very short (< 150 chars)
 * and prevent browser URL length limits or long messy links.
 */
function sanitizeForUrl(data: InvitationData): Partial<InvitationData> {
  const clean: any = {};

  if (data.invitationTitle && data.invitationTitle !== defaultInvitationData.invitationTitle) {
    clean.invitationTitle = data.invitationTitle;
  }
  if (data.themePreset && data.themePreset !== defaultInvitationData.themePreset) {
    clean.themePreset = data.themePreset;
  }
  if (data.frameStyle && data.frameStyle !== defaultInvitationData.frameStyle) {
    clean.frameStyle = data.frameStyle;
  }

  // Essential groom & bride identification
  clean.groom = {
    fullName: data.groom?.fullName,
    nickname: data.groom?.nickname,
    childNumber: data.groom?.childNumber,
    fatherName: data.groom?.fatherName,
    motherName: data.groom?.motherName,
    instagram: data.groom?.instagram,
  };

  clean.bride = {
    fullName: data.bride?.fullName,
    nickname: data.bride?.nickname,
    childNumber: data.bride?.childNumber,
    fatherName: data.bride?.fatherName,
    motherName: data.bride?.motherName,
    instagram: data.bride?.instagram,
  };

  // Events
  clean.akad = data.akad;
  clean.resepsi = data.resepsi;

  // Music (only if not base64)
  if (data.bgMusicUrl && !data.bgMusicUrl.startsWith('data:')) {
    clean.bgMusicUrl = data.bgMusicUrl;
  }

  return clean;
}

/**
 * Compress InvitationData into a compact URL-safe encoded string.
 */
export function encodeInvitationData(data: InvitationData): string {
  try {
    const sanitizedObj = sanitizeForUrl(data);
    const jsonString = JSON.stringify(sanitizedObj);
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
        gallery: defaultInvitationData.gallery,
        gifts: defaultInvitationData.gifts,
      };
    }
  } catch (error) {
    console.error('Failed to decode invitation data from URL:', error);
  }
  return null;
}

/**
 * Generate a short, clean shareable link for guests.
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
