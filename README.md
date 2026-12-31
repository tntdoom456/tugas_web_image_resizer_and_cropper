## Tugas 12 - Testing & Optimisasi Performa Frontend

### 1. Kontrak Fungsi Murni (`frontend/src/utils/presetUtils.js`)
- **`validatePresetInput`**: Memvalidasi input form preset (tujuan min. 3 karakter, dimensi bilangan bulat >= 0, aturan ukuran bebas `0x0`, rasio min. 3 karakter). Tidak boleh crash pada input kosong/null atau meloloskan dimensi negatif/timpang.
- **`calculateAspectRatio`**: Menghitung rasio aspek tersederhana memakai FPB/GCD (`1280x720` -> `"16:9"`, `0x0` -> `"Bebas"`). Tidak boleh mengembalikan `NaN`, `Infinity`, atau error pembagian nol.
- **`filterPresets`**: Menyaring array preset berdasarkan keyword (case-insensitive) dan filter rasio tanpa memutasi array asli. Tidak boleh crash jika input bukan array.

### 2. Hasil Unit Testing (Vitest - Pola Arrange-Act-Assert)
Seluruh 12 test case (4 test per fungsi: happy path, edge case, dan invalid input) lulus 100%.

### 3. Optimisasi Performa yang Diterapkan
1. **Debouncing (`useDebounce`, 300ms):** Menahan eksekusi filter pencarian saat pengguna mengetik cepat sehingga komputasi tidak berjalan di setiap ketikan.
2. **Memoization (`useMemo`, `useCallback`, `React.memo`):** Mencegah render ulang yang tidak perlu pada baris tabel `PresetRow` dan perhitungan filter/pagination.
3. **Pagination (5 item/halaman):** Membatasi jumlah elemen DOM tabel yang dirender sekaligus.
4. **Code Splitting (`React.lazy` + `Suspense`) & Optimisasi Resource (`defer`, `preconnect`, `loading="lazy"`):** Memisahkan bundle `cropperjs` keluar dari halaman utama dan menghilangkan *render-blocking script* pada Bootstrap JS.

### 4. Perbandingan Audit Lighthouse (Sebelum vs Sesudah)
- **Sebelum Optimisasi:** Skor Performance `85%` — Rekomendasi teratas: *Render-blocking resources*, *Reduce unused JavaScript*, *First Contentful Paint*.
- **Sesudah Optimisasi:** Skor Performance `87%` — Perubahan berdampak karena bundle awal lebih kecil (kode `cropperjs` dipecah lewat lazy loading), script Bootstrap tidak memblokir parsing HTML (`defer`), serta render list lebih efisien berkat debounce, memoization, dan pagination.