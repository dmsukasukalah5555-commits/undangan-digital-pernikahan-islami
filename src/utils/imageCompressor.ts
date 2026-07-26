/**
 * Helper utility to read and compress uploaded image files client-side.
 * Converts large camera photos (5-15MB) into lightweight JPEGs (~100-250KB)
 * to prevent browser memory issues, state lag, or export errors.
 */
export const compressImageFile = (
  file: File,
  maxWidth = 1000,
  maxHeight = 1000,
  quality = 0.8
): Promise<string> => {
  return new Promise((resolve, reject) => {
    if (!file || !file.type.startsWith('image/')) {
      return reject(new Error('File yang dipilih harus berupa gambar (JPG, PNG, WebP).'));
    }

    const reader = new FileReader();
    reader.onerror = () => reject(new Error('Gagal membaca file gambar dari perangkat.'));
    
    reader.onload = (e) => {
      const resultStr = e.target?.result as string;
      if (!resultStr) {
        return reject(new Error('File kosong atau gagal dibaca.'));
      }

      const img = new Image();
      img.onerror = () => reject(new Error('Format file gambar tidak valid atau rusak.'));
      
      img.onload = () => {
        try {
          let width = img.width;
          let height = img.height;

          // Calculate aspect ratio scaling
          if (width > maxWidth || height > maxHeight) {
            if (width / height > maxWidth / maxHeight) {
              height = Math.round((height * maxWidth) / width);
              width = maxWidth;
            } else {
              width = Math.round((width * maxHeight) / height);
              height = maxHeight;
            }
          }

          const canvas = document.createElement('canvas');
          canvas.width = width;
          canvas.height = height;

          const ctx = canvas.getContext('2d');
          if (!ctx) {
            // Fallback to original data URL if canvas 2D is unavailable
            return resolve(resultStr);
          }

          // Smooth image rendering
          ctx.imageSmoothingEnabled = true;
          ctx.imageSmoothingQuality = 'high';
          ctx.drawImage(img, 0, 0, width, height);

          // Compress to JPEG with specified quality
          const compressedDataUrl = canvas.toDataURL('image/jpeg', quality);
          resolve(compressedDataUrl);
        } catch (err) {
          // Safe fallback
          resolve(resultStr);
        }
      };

      img.src = resultStr;
    };

    reader.readAsDataURL(file);
  });
};
