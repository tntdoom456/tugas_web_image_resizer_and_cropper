/**
 * 1. Validasi input form preset resolusi sebelum dikirim ke backend.
 */
export function validatePresetInput({ tujuan, lebar, tinggi, rasio } = {}) {
  const errors = [];

  const cleanTujuan = typeof tujuan === "string" ? tujuan.trim() : "";
  if (cleanTujuan.length < 3) {
    errors.push("Tujuan penggunaan minimal 3 karakter");
  }

  const w = Number(lebar);
  const h = Number(tinggi);

  if (!Number.isInteger(w) || w < 0) {
    errors.push("Lebar harus berupa bilangan bulat >= 0");
  }
  if (!Number.isInteger(h) || h < 0) {
    errors.push("Tinggi harus berupa bilangan bulat >= 0");
  }
  if (
    Number.isInteger(w) &&
    Number.isInteger(h) &&
    w >= 0 &&
    h >= 0 &&
    (w === 0) !== (h === 0)
  ) {
    errors.push("Untuk ukuran bebas, lebar dan tinggi harus sama-sama 0");
  }

  const cleanRasio = typeof rasio === "string" ? rasio.trim() : "";
  if (cleanRasio.length < 3) {
    errors.push("Rasio aspek minimal 3 karakter (contoh: 16:9 atau Bebas)");
  }

  return {
    valid: errors.length === 0,
    errors,
  };
}

/**
 * 2. Menghitung rasio aspek paling sederhana menggunakan algoritma FPB (GCD).
 */
export function calculateAspectRatio(lebar, tinggi) {
  const w = Number(lebar);
  const h = Number(tinggi);

  if (!Number.isFinite(w) || !Number.isFinite(h) || w < 0 || h < 0) {
    return "Tidak Valid";
  }
  if (w === 0 && h === 0) {
    return "Bebas";
  }
  if (w === 0 || h === 0) {
    return "Tidak Valid";
  }

  const gcd = (a, b) => (b === 0 ? a : gcd(b, a % b));
  const pembagi = gcd(Math.round(w), Math.round(h));
  return `${Math.round(w) / pembagi}:${Math.round(h) / pembagi}`;
}

/**
 * 3. Menyaring daftar preset berdasarkan kata kunci pencarian dan filter rasio
 *    tanpa mengubah (mutate) array aslinya.
 */
export function filterPresets(presets, query = "", ratioFilter = "ALL") {
  if (!Array.isArray(presets)) return [];

  const keyword = typeof query === "string" ? query.trim().toLowerCase() : "";
  const targetRatio =
    typeof ratioFilter === "string" ? ratioFilter.trim().toLowerCase() : "all";

  return presets.filter((item) => {
    if (!item || typeof item !== "object") return false;

    const tujuan = String(item.tujuan ?? "").toLowerCase();
    const rasio = String(item.rasio ?? "").toLowerCase();

    const cocokKeyword =
      keyword === "" || tujuan.includes(keyword) || rasio.includes(keyword);
    const cocokRasio =
      targetRatio === "" || targetRatio === "all" || rasio === targetRatio;

    return cocokKeyword && cocokRasio;
  });
}