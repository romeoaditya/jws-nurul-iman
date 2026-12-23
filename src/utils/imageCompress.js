export function compressImageFile(file, maxWidth = 1920, maxChars = 480000) {
  return new Promise((resolve, reject) => {
    if (!file || !file.type.startsWith("image/")) {
      reject(new Error("File harus berupa gambar."));
      return;
    }

    const reader = new FileReader();
    reader.onerror = () => reject(new Error("Gagal membaca file gambar."));
    reader.onload = () => {
      const img = new Image();
      img.onerror = () => reject(new Error("Format gambar tidak didukung."));
      img.onload = () => {
        const scale = img.width > maxWidth ? maxWidth / img.width : 1;
        const w = Math.max(1, Math.round(img.width * scale));
        const h = Math.max(1, Math.round(img.height * scale));

        const canvas = document.createElement("canvas");
        canvas.width = w;
        canvas.height = h;
        const ctx = canvas.getContext("2d");
        ctx.drawImage(img, 0, 0, w, h);

        let result = canvas.toDataURL("image/webp", 0.85);
        if (!result.startsWith("data:image/webp")) {
          result = canvas.toDataURL("image/jpeg", 0.85);
        }
        if (result.length > maxChars) {
          result = canvas.toDataURL("image/webp", 0.75);
          if (!result.startsWith("data:image/webp")) {
            result = canvas.toDataURL("image/jpeg", 0.75);
          }
        }
        resolve(result);
      };
      img.src = String(reader.result);
    };
    reader.readAsDataURL(file);
  });
}
