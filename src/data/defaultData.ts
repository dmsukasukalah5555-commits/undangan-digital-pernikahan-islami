import { InvitationData } from '../types';

// Optimized CDN image URLs for fast initial load and zero bundle bloat
const coverPhoto = "https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=1000&q=80";
const bridePhoto = "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=800&q=80";
const groomPhoto = "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=800&q=80";

export const defaultInvitationData: InvitationData = {
  invitationTitle: "Walimatul 'Ursy Undangan Pernikahan",
  guestName: "Bapak/Ibu/Saudara/i",
  coverPhotoUrl: coverPhoto,
  themePreset: "royal-blue",
  frameStyle: "islamic-gold",
  groom: {
    fullName: "Ahmad Syahputra, S.T.",
    nickname: "Ahmad",
    fatherName: "Bpk. H. Muhammad Ridwan",
    motherName: "Ibu Hj. Siti Aminah",
    childNumber: "Putra Kedua dari",
    instagram: "",
    photoUrl: groomPhoto,
    bio: "Seorang pemuda yang memohon ridho Allah SWT untuk membina rumah tangga sakinah, mawaddah, warahmah."
  },
  bride: {
    fullName: "Sarah Az-Zahra, S.Ked.",
    nickname: "Sarah",
    fatherName: "Bpk. H. Ahmad Dahlan, M.Si.",
    motherName: "Ibu Hj. Nurhayati, S.Pd.",
    childNumber: "Putri Pertama dari",
    instagram: "",
    photoUrl: bridePhoto,
    bio: "Gadis pencinta ilmu yang berharap mengarungi bahtera rumah tangga penuh keharmonisan dan keberkahan."
  },
  akad: {
    title: "Akad Nikah",
    dayName: "Sabtu",
    dateString: "24 Oktober 2026",
    timeString: "08.00 - 10.00 WIB",
    venueName: "Masjid Agung Al-Akbar",
    address: "Jl. Masjid Al-Akbar No. 1, Kebonsari",
    city: "",
    mapsUrl: "https://maps.google.com/?q=Masjid+Agung+Al-Akbar+Surabaya"
  },
  resepsi: {
    title: "Resepsi Pernikahan",
    dayName: "Sabtu",
    dateString: "24 Oktober 2026",
    timeString: "11.00 - 14.00 WIB",
    venueName: "Grand Ballroom Royal Palace",
    address: "",
    city: "",
    mapsUrl: "https://maps.google.com/?q=Grand+Ballroom+Royal+Palace+Surabaya"
  },
  quranVerse: {
    surahName: "QS. Ar-Rum",
    surahNumber: 30,
    ayahNumber: 21,
    arabicText: "وَمِنْ آيَاتِهِ أَنْ خَلَقَ لَكُم مِّنْ أَنفُسِكُمْ أَزْوَاجًا لِّتَسْكُنُوا إِلَيْهَا وَجَعَلَ بَيْنَكُم مَّوَدَّةً وَرَحْمَةً ۚ إِنَّ فِي ذَٰلِكَ لَآيَاتٍ لِّقَوْمٍ يَتَفَكَّرُونَ",
    transliteration: "Wa min āyātihī an khalaqa lakum min anfusikum azwājan litaskunū ilaihā wa ja'ala bainakum mawaddatan wa raḥmah, inna fī żālika la'āyātil liqaumi yatafakkarūn.",
    translationId: "Dan di antara tanda-tanda (kebesaran)-Nya ialah Dia menciptakan pasangan-pasangan untukmu dari jenismu sendiri, agar kamu cenderung dan merasa tenteram kepadanya, dan Dia menjadikan di antaramu rasa kasih dan sayang. Sungguh, pada yang demikian itu benar-benar terdapat tanda-tanda bagi kaum yang berpikir."
  },
  gallery: [
    {
      id: "gal-1",
      url: coverPhoto,
      caption: "Awal Mula Pertemuan Membawa Keberkahan",
      aspectRatio: "portrait"
    },
    {
      id: "gal-2",
      url: bridePhoto,
      caption: "Keanggunan Calon Mempelai Wanita",
      aspectRatio: "square"
    },
    {
      id: "gal-3",
      url: groomPhoto,
      caption: "Keteguhan Hati Calon Mempelai Pria",
      aspectRatio: "square"
    },
    {
      id: "gal-4",
      url: "https://images.unsplash.com/photo-1511285560929-80b456fea0bc?auto=format&fit=crop&w=1000&q=80",
      caption: "Mengikat Janji Suci Pernikahan",
      aspectRatio: "portrait"
    }
  ],
  gifts: [],
  doaText: {
    arabic: "بَارَكَ اللهُ لَكَ وَبَارَكَ عَلَيْكَ وَجَمَعَ بَيْنَكُمَا فِي خَيْرٍ",
    transliteration: "Bārakallāhu laka wa bāraka 'alaika wa jama'a bainakumā fī khair",
    translation: "Semoga Allah memberkahimu di waktu bahagia dan memberkahimu di waktu susah, serta mengumpulkan kalian berdua dalam kebaikan."
  },
  closingMessage: "Merupakan suatu kehormatan dan kebahagiaan bagi kami apabila Bapak/Ibu/Saudara/i berkenan hadir dan memberikan doa restu kepada kedua mempelai.",
  bgMusicUrl: "https://assets.mixkit.co/music/preview/mixkit-beautiful-dream-493.mp3",
  contactWhatsApp: "6281234567890"
};
