import { InvitationData } from '../types';

export const exportToPPTX = async (data: InvitationData) => {
  const pptxgenModule = await import('pptxgenjs');
  const pptxgen = pptxgenModule.default;
  const pptx = new pptxgen();

  // Define 9:16 aspect ratio (1080x1920 representation in inches: 6.075" x 10.8")
  pptx.defineLayout({
    name: 'PORTRAIT_9_16',
    width: 6.075,
    height: 10.8
  });
  pptx.layout = 'PORTRAIT_9_16';

  const PRIMARY_BLUE = '0A2540';
  const SKY_BLUE = '1E3A8A';
  const ACCENT_BLUE = '3B82F6';
  const SOFT_BG = 'F8FAFC';
  const WHITE = 'FFFFFF';
  const TEXT_DARK = '1E293B';

  // --- Slide 1: Cover ---
  const slide1 = pptx.addSlide();
  slide1.background = { color: PRIMARY_BLUE };
  
  if (data.coverPhotoUrl) {
    try {
      if (data.coverPhotoUrl.startsWith('data:image')) {
        slide1.addImage({
          data: data.coverPhotoUrl,
          x: 0,
          y: 0,
          w: 6.075,
          h: 10.8
        });
      } else {
        slide1.addImage({
          path: data.coverPhotoUrl,
          x: 0,
          y: 0,
          w: 6.075,
          h: 10.8
        });
      }
    } catch (e) {
      console.warn('Could not add cover image to PPTX:', e);
    }
  }

  // Dark Overlay Card
  slide1.addShape(pptx.ShapeType.rect, {
    x: 0.5,
    y: 1.5,
    w: 5.075,
    h: 7.8,
    fill: { color: PRIMARY_BLUE, transparency: 20 },
    line: { color: WHITE, width: 2 }
  });

  slide1.addText('بِسْمِ ٱللَّهِ ٱلرَّحْمَٰنِ ٱلرَّحِيمِ', {
    x: 0.5, y: 2.2, w: 5.075, h: 0.8,
    fontFace: 'Traditional Arabic', fontSize: 24, color: WHITE, align: 'center', bold: true
  });

  slide1.addText(data.invitationTitle.toUpperCase(), {
    x: 0.5, y: 3.2, w: 5.075, h: 0.5,
    fontFace: 'Georgia', fontSize: 14, color: ACCENT_BLUE, align: 'center', bold: true
  });

  slide1.addText(`${data.groom.nickname} & ${data.bride.nickname}`, {
    x: 0.5, y: 4.2, w: 5.075, h: 1.2,
    fontFace: 'Georgia', fontSize: 32, color: WHITE, align: 'center', bold: true
  });

  slide1.addText(`${data.akad.dayName}, ${data.akad.dateString}`, {
    x: 0.5, y: 5.6, w: 5.075, h: 0.5,
    fontFace: 'Arial', fontSize: 14, color: ACCENT_BLUE, align: 'center'
  });

  slide1.addText(`Kepada Yth:\n${data.guestName}`, {
    x: 1.0, y: 6.8, w: 4.075, h: 1.2,
    fontFace: 'Arial', fontSize: 14, color: PRIMARY_BLUE, fill: { color: WHITE }, align: 'center'
  });

  // --- Slide 2: Salam & Muqaddimah ---
  const slide2 = pptx.addSlide();
  slide2.background = { color: SOFT_BG };

  slide2.addText('Assalamu\'alaikum Warahmatullahi Wabarakatuh', {
    x: 0.5, y: 1.2, w: 5.075, h: 0.8,
    fontFace: 'Georgia', fontSize: 18, color: SKY_BLUE, align: 'center', bold: true
  });

  // QS Ar-Rum 21 Card
  slide2.addShape(pptx.ShapeType.roundRect, {
    x: 0.5, y: 2.5, w: 5.075, h: 5.5,
    fill: { color: WHITE }, line: { color: ACCENT_BLUE, width: 1.5 }
  });

  slide2.addText(`${data.quranVerse.surahName}: ${data.quranVerse.ayahNumber}`, {
    x: 0.7, y: 2.8, w: 4.675, h: 0.4,
    fontFace: 'Georgia', fontSize: 14, color: ACCENT_BLUE, align: 'center', bold: true
  });

  slide2.addText(data.quranVerse.arabicText, {
    x: 0.7, y: 3.4, w: 4.675, h: 1.8,
    fontFace: 'Traditional Arabic', fontSize: 20, color: PRIMARY_BLUE, align: 'center', bold: true
  });

  slide2.addText(`"${data.quranVerse.translationId}"`, {
    x: 0.7, y: 5.4, w: 4.675, h: 2.2,
    fontFace: 'Arial', fontSize: 11, color: TEXT_DARK, align: 'center', italic: true
  });

  // --- Slide 3: Mempelai Wanita ---
  const slide3 = pptx.addSlide();
  slide3.background = { color: SOFT_BG };

  slide3.addText('MEMPELAI WANITA', {
    x: 0.5, y: 0.8, w: 5.075, h: 0.5,
    fontFace: 'Georgia', fontSize: 16, color: ACCENT_BLUE, align: 'center', bold: true
  });

  if (data.bride.photoUrl) {
    try {
      if (data.bride.photoUrl.startsWith('data:image')) {
        slide3.addImage({ data: data.bride.photoUrl, x: 1.5, y: 1.5, w: 3.075, h: 3.8 });
      } else {
        slide3.addImage({ path: data.bride.photoUrl, x: 1.5, y: 1.5, w: 3.075, h: 3.8 });
      }
    } catch (e) {
      console.warn('Could not add bride photo to PPTX:', e);
    }
  }

  slide3.addText(data.bride.fullName, {
    x: 0.5, y: 5.5, w: 5.075, h: 0.8,
    fontFace: 'Georgia', fontSize: 26, color: PRIMARY_BLUE, align: 'center', bold: true
  });

  slide3.addText(`${data.bride.childNumber}\n${data.bride.fatherName}\n& ${data.bride.motherName}`, {
    x: 0.5, y: 6.5, w: 5.075, h: 1.5,
    fontFace: 'Arial', fontSize: 13, color: TEXT_DARK, align: 'center'
  });

  slide3.addText(data.bride.instagram, {
    x: 1.5, y: 8.2, w: 3.075, h: 0.6,
    fontFace: 'Arial', fontSize: 12, color: WHITE, fill: { color: SKY_BLUE }, align: 'center'
  });

  // --- Slide 4: Mempelai Pria ---
  const slide4 = pptx.addSlide();
  slide4.background = { color: SOFT_BG };

  slide4.addText('MEMPELAI PRIA', {
    x: 0.5, y: 0.8, w: 5.075, h: 0.5,
    fontFace: 'Georgia', fontSize: 16, color: ACCENT_BLUE, align: 'center', bold: true
  });

  if (data.groom.photoUrl) {
    try {
      if (data.groom.photoUrl.startsWith('data:image')) {
        slide4.addImage({ data: data.groom.photoUrl, x: 1.5, y: 1.5, w: 3.075, h: 3.8 });
      } else {
        slide4.addImage({ path: data.groom.photoUrl, x: 1.5, y: 1.5, w: 3.075, h: 3.8 });
      }
    } catch (e) {
      console.warn('Could not add groom photo to PPTX:', e);
    }
  }

  slide4.addText(data.groom.fullName, {
    x: 0.5, y: 5.5, w: 5.075, h: 0.8,
    fontFace: 'Georgia', fontSize: 26, color: PRIMARY_BLUE, align: 'center', bold: true
  });

  slide4.addText(`${data.groom.childNumber}\n${data.groom.fatherName}\n& ${data.groom.motherName}`, {
    x: 0.5, y: 6.5, w: 5.075, h: 1.5,
    fontFace: 'Arial', fontSize: 13, color: TEXT_DARK, align: 'center'
  });

  slide4.addText(data.groom.instagram, {
    x: 1.5, y: 8.2, w: 3.075, h: 0.6,
    fontFace: 'Arial', fontSize: 12, color: WHITE, fill: { color: SKY_BLUE }, align: 'center'
  });

  // --- Slide 5: Akad Nikah ---
  const slide5 = pptx.addSlide();
  slide5.background = { color: SOFT_BG };

  slide5.addText('AKAD NIKAH', {
    x: 0.5, y: 1.5, w: 5.075, h: 0.6,
    fontFace: 'Georgia', fontSize: 24, color: PRIMARY_BLUE, align: 'center', bold: true
  });

  slide5.addShape(pptx.ShapeType.roundRect, {
    x: 0.6, y: 2.8, w: 4.875, h: 5.0,
    fill: { color: WHITE }, line: { color: ACCENT_BLUE, width: 2 }
  });

  slide5.addText(`${data.akad.dayName}, ${data.akad.dateString}`, {
    x: 0.8, y: 3.2, w: 4.475, h: 0.8,
    fontFace: 'Georgia', fontSize: 20, color: SKY_BLUE, align: 'center', bold: true
  });

  slide5.addText(`Waktu: ${data.akad.timeString}\nTempat: ${data.akad.venueName}\n\n${data.akad.address}\n${data.akad.city}`, {
    x: 0.8, y: 4.2, w: 4.475, h: 3.0,
    fontFace: 'Arial', fontSize: 14, color: TEXT_DARK, align: 'center'
  });

  // --- Slide 6: Resepsi Pernikahan ---
  const slide6 = pptx.addSlide();
  slide6.background = { color: SOFT_BG };

  slide6.addText('RESEPSI PERNIKAHAN', {
    x: 0.5, y: 1.5, w: 5.075, h: 0.6,
    fontFace: 'Georgia', fontSize: 24, color: PRIMARY_BLUE, align: 'center', bold: true
  });

  slide6.addShape(pptx.ShapeType.roundRect, {
    x: 0.6, y: 2.8, w: 4.875, h: 5.0,
    fill: { color: WHITE }, line: { color: ACCENT_BLUE, width: 2 }
  });

  slide6.addText(`${data.resepsi.dayName}, ${data.resepsi.dateString}`, {
    x: 0.8, y: 3.2, w: 4.475, h: 0.8,
    fontFace: 'Georgia', fontSize: 20, color: SKY_BLUE, align: 'center', bold: true
  });

  slide6.addText(`Waktu: ${data.resepsi.timeString}\nTempat: ${data.resepsi.venueName}\n\n${data.resepsi.address}\n${data.resepsi.city}`, {
    x: 0.8, y: 4.2, w: 4.475, h: 3.2,
    fontFace: 'Arial', fontSize: 13, color: TEXT_DARK, align: 'center'
  });

  // --- Slide 7: Galeri Foto ---
  const slide7 = pptx.addSlide();
  slide7.background = { color: SOFT_BG };

  slide7.addText('GALERI FOTO MOMEN BAHAGIA', {
    x: 0.5, y: 0.8, w: 5.075, h: 0.6,
    fontFace: 'Georgia', fontSize: 18, color: PRIMARY_BLUE, align: 'center', bold: true
  });

  if (data.gallery && Array.isArray(data.gallery)) {
    data.gallery.slice(0, 4).forEach((photo, idx) => {
      const col = idx % 2;
      const row = Math.floor(idx / 2);
      const imgX = 0.6 + col * 2.5;
      const imgY = 1.6 + row * 4.2;

      if (photo.url) {
        try {
          if (photo.url.startsWith('data:image')) {
            slide7.addImage({ data: photo.url, x: imgX, y: imgY, w: 2.375, h: 3.5 });
          } else {
            slide7.addImage({ path: photo.url, x: imgX, y: imgY, w: 2.375, h: 3.5 });
          }
        } catch (e) {
          console.warn('Could not add gallery photo to PPTX:', e);
        }
      }

      if (photo.caption) {
        slide7.addText(photo.caption, {
          x: imgX, y: imgY + 3.6, w: 2.375, h: 0.4,
          fontFace: 'Arial', fontSize: 10, color: TEXT_DARK, align: 'center'
        });
      }
    });
  }

  // --- Slide 8: Lokasi & Maps ---
  const slide8 = pptx.addSlide();
  slide8.background = { color: SOFT_BG };

  slide8.addText('LOKASI ACARA', {
    x: 0.5, y: 1.2, w: 5.075, h: 0.6,
    fontFace: 'Georgia', fontSize: 22, color: PRIMARY_BLUE, align: 'center', bold: true
  });

  slide8.addText(`Alamat Lengkap:\n${data.akad.venueName}\n${data.akad.address}\n${data.akad.city}`, {
    x: 0.6, y: 2.5, w: 4.875, h: 2.0,
    fontFace: 'Arial', fontSize: 14, color: TEXT_DARK, align: 'center'
  });

  slide8.addText('Buka Google Maps', {
    x: 1.5, y: 6.5, w: 3.075, h: 0.8,
    fontFace: 'Arial', fontSize: 14, color: WHITE, fill: { color: ACCENT_BLUE }, align: 'center', bold: true
  });

  // --- Slide 9: RSVP & Bagikan Link ---
  const slide9 = pptx.addSlide();
  slide9.background = { color: SOFT_BG };

  slide9.addText('RSVP & KONFIRMASI KEHADIRAN', {
    x: 0.5, y: 1.2, w: 5.075, h: 0.6,
    fontFace: 'Georgia', fontSize: 20, color: PRIMARY_BLUE, align: 'center', bold: true
  });

  slide9.addText(`Merupakan suatu kehormatan & kebahagiaan bagi kami apabila Bapak/Ibu/Saudara/i berkenan hadir dan memberikan doa restu.\n\nKonfirmasi Kehadiran & Bagikan Link Undangan melalui Tautan Undangan Digital.`, {
    x: 0.8, y: 3.0, w: 4.475, h: 3.5,
    fontFace: 'Arial', fontSize: 13, color: TEXT_DARK, fill: { color: WHITE }, align: 'center'
  });

  // --- Slide 10: Doa Pengantin ---
  const slide10 = pptx.addSlide();
  slide10.background = { color: SOFT_BG };

  slide10.addText('DOA UNTUK KEDUA MEMPELAI', {
    x: 0.5, y: 1.2, w: 5.075, h: 0.6,
    fontFace: 'Georgia', fontSize: 18, color: ACCENT_BLUE, align: 'center', bold: true
  });

  slide10.addText(data.doaText.arabic, {
    x: 0.5, y: 2.8, w: 5.075, h: 1.8,
    fontFace: 'Traditional Arabic', fontSize: 24, color: PRIMARY_BLUE, align: 'center', bold: true
  });

  slide10.addText(`"${data.doaText.translation}"`, {
    x: 0.7, y: 5.0, w: 4.675, h: 2.0,
    fontFace: 'Arial', fontSize: 12, color: TEXT_DARK, align: 'center', italic: true
  });

  // --- Slide 11: Closing ---
  const slide11 = pptx.addSlide();
  slide11.background = { color: PRIMARY_BLUE };

  slide11.addText('Wassalamu\'alaikum Warahmatullahi Wabarakatuh', {
    x: 0.5, y: 2.0, w: 5.075, h: 1.0,
    fontFace: 'Georgia', fontSize: 20, color: WHITE, align: 'center', bold: true
  });

  slide11.addText(data.closingMessage, {
    x: 0.7, y: 3.5, w: 4.675, h: 2.5,
    fontFace: 'Arial', fontSize: 12, color: WHITE, align: 'center'
  });

  slide11.addText(`KAMI YANG BERBAHAGIA\n${data.groom.nickname} & ${data.bride.nickname}\nBeserta Seluruh Keluarga Besar`, {
    x: 0.5, y: 6.8, w: 5.075, h: 2.0,
    fontFace: 'Georgia', fontSize: 16, color: ACCENT_BLUE, align: 'center', bold: true
  });

  // Save File
  const filename = `Undangan_Pernikahan_Islami_${data.groom.nickname}_${data.bride.nickname}.pptx`;
  await pptx.writeFile({ fileName: filename });
};
