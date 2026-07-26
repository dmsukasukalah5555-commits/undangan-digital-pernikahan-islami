import { useState, useEffect, useCallback } from 'react';
import { InvitationData } from '../types';
import { defaultInvitationData } from '../data/defaultData';
import { decodeInvitationData } from '../utils/urlState';

export function useWeddingData() {
  const [invitationData, setInvitationData] = useState<InvitationData>(() => {
    if (typeof window !== 'undefined') {
      let encodedPayload = '';
      if (window.location.hash.includes('d=')) {
        const hashMatch = window.location.hash.match(/(?:#|&)?d=([^&]+)/);
        if (hashMatch) encodedPayload = hashMatch[1];
      }
      if (!encodedPayload) {
        const params = new URLSearchParams(window.location.search);
        encodedPayload = params.get('d') || params.get('data') || '';
      }

      if (encodedPayload) {
        const decodedFromUrl = decodeInvitationData(encodedPayload);
        if (decodedFromUrl) {
          const params = new URLSearchParams(window.location.search);
          const guestParam = params.get('to') || params.get('guest') || params.get('nama');
          if (guestParam) {
            const decodedName = decodeURIComponent(guestParam).trim();
            if (decodedName) {
              decodedFromUrl.guestName = decodedName;
            }
          }
          return decodedFromUrl;
        }
      }
    }

    const saved = localStorage.getItem('wedding_invitation_data');
    if (saved) {
      try {
        const parsed = JSON.parse(saved);
        if (parsed && typeof parsed === 'object') {
          const merged = {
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
          // Clean up legacy fallback strings if any
          if (merged.resepsi?.address?.includes('Jl. Raya Darmo No. 88')) {
            merged.resepsi.address = '';
          }
          return merged;
        }
      } catch (e) {
        console.error('Error parsing saved wedding invitation data:', e);
      }
    }
    return defaultInvitationData;
  });

  const [isViewOnly, setIsViewOnly] = useState<boolean>(false);

  // Save to localStorage when invitationData updates
  useEffect(() => {
    try {
      localStorage.setItem('wedding_invitation_data', JSON.stringify(invitationData));
    } catch (err) {
      console.warn('Gagal menyimpan ke localStorage (kemungkinan berkas audio/foto lokal melebihi batas simpan browser):', err);
    }
  }, [invitationData]);

  // Read guest name & view mode query params from URL if present
  useEffect(() => {
    if (typeof window !== 'undefined') {
      const params = new URLSearchParams(window.location.search);
      const guestParam = params.get('to') || params.get('guest') || params.get('nama');
      if (guestParam) {
        const decoded = decodeURIComponent(guestParam);
        if (decoded.trim()) {
          setInvitationData((prev) => ({
            ...prev,
            guestName: decoded.trim(),
          }));
        }
      }

      const modeParam = params.get('mode') || params.get('view') || params.get('invitation');
      const hasDataPayload = window.location.hash.includes('d=') || params.has('d') || params.has('data');
      if (modeParam === 'view' || modeParam === '1' || modeParam === 'true' || guestParam || hasDataPayload) {
        setIsViewOnly(true);
      }
    }
  }, []);

  const resetToDefault = useCallback(() => {
    setInvitationData(defaultInvitationData);
    localStorage.removeItem('wedding_invitation_data');
  }, []);

  return {
    invitationData,
    setInvitationData,
    isViewOnly,
    setIsViewOnly,
    resetToDefault
  };
}
