export interface PersonProfile {
  fullName: string;
  nickname: string;
  fatherName: string;
  motherName: string;
  childNumber: string; // e.g., "Putri Pertama dari..."
  instagram: string;
  photoUrl: string;
  bio?: string;
}

export interface EventDetails {
  title: string;
  dayName: string;
  dateString: string; // e.g., "Saturday, 12 October 2026"
  timeString: string; // e.g., "08:00 WIB - Selesai"
  venueName: string;
  address: string;
  city: string;
  mapsUrl: string;
  dresscode?: string;
}

export interface QuranVerse {
  surahName: string;
  surahNumber: number;
  ayahNumber: number;
  arabicText: string;
  transliteration: string;
  translationId: string;
}

export interface GalleryPhoto {
  id: string;
  url: string;
  caption: string;
  aspectRatio?: 'square' | 'portrait' | 'landscape';
}

export interface RSVPItem {
  id: string;
  name: string;
  guestCount: number;
  status: 'hadir' | 'ragu' | 'tidak_hadir';
  message: string;
  createdAt: string;
}

export interface DigitalGift {
  bankName: string;
  accountNumber: string;
  accountHolder: string;
  bankLogoUrl?: string;
  qrisImageUrl?: string;
  addressForGift?: string;
}

export interface InvitationData {
  invitationTitle: string;
  guestName: string;
  coverPhotoUrl: string;
  themePreset?: 'royal-blue' | 'emerald-gold' | 'rose-gold' | 'navy-dark' | 'soft-pastel' | 'luxury-dark';
  customBgColor?: string;
  frameStyle?: 'islamic-gold' | 'islamic-arch' | 'islamic-geometric' | 'islamic-calligraphy' | 'none';
  groom: PersonProfile;
  bride: PersonProfile;
  akad: EventDetails;
  resepsi: EventDetails;
  quranVerse: QuranVerse;
  gallery: GalleryPhoto[];
  gifts: DigitalGift[];
  doaText: {
    arabic: string;
    transliteration: string;
    translation: string;
  };
  closingMessage: string;
  bgMusicUrl: string;
  contactWhatsApp: string;
}

export type ViewMode = 'studio' | 'presentation' | 'preview-mobile';
