export interface AudioTrack {
  id: string;
  title: string;
  genre: string;
  url: string;
  description: string;
}

export const ISLAMIC_AUDIO_TRACKS: AudioTrack[] = [
  {
    id: 'track-1',
    title: 'Beautiful Oud & Strings',
    genre: 'Instrumental Oud',
    url: 'https://assets.mixkit.co/music/preview/mixkit-beautiful-dream-493.mp3',
    description: 'Melodi petikan Oud Islami yang lembut, hangat, dan syahdu.'
  },
  {
    id: 'track-2',
    title: 'Serene Eastern Acoustic',
    genre: 'Acoustic Guitar & Flute',
    url: 'https://assets.mixkit.co/music/preview/mixkit-serene-view-443.mp3',
    description: 'Alunan petikan gitar akustik dan suling menenangkan untuk suasana khidmat.'
  },
  {
    id: 'track-3',
    title: 'Peaceful Ambient Melody',
    genre: 'Soft Piano & Ney',
    url: 'https://assets.mixkit.co/music/preview/mixkit-sweet-love-479.mp3',
    description: 'Harmoni piano lembut dan tiupan suling khas acara pernikahan Islami.'
  },
  {
    id: 'track-4',
    title: 'Calm Oriental Atmosphere',
    genre: 'Acoustic Strings',
    url: 'https://assets.mixkit.co/music/preview/mixkit-feeling-happy-5.mp3',
    description: 'Petikan dawai bernuansa gembira, damai, dan penuh keberkahan.'
  },
  {
    id: 'track-5',
    title: 'Spiritual Reflection',
    genre: 'Instrumental Ambient',
    url: 'https://assets.mixkit.co/music/preview/mixkit-a-very-happy-gospel-116.mp3',
    description: 'Musik pengiring syahdu bernuansa doa dan ketenangan hati.'
  }
];

export const getTrackByUrl = (url: string): AudioTrack => {
  const matched = ISLAMIC_AUDIO_TRACKS.find(t => t.url === url);
  if (matched) return matched;
  
  return {
    id: 'custom',
    title: url.startsWith('data:') ? 'Lagu Audio Kustom (Upload)' : 'Lagu Audio Eksternal',
    genre: 'Kustom Audio',
    url: url,
    description: 'Audio musik latar pilihan pengguna'
  };
};
