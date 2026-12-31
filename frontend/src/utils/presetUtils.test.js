import { describe, it, expect } from "vitest";
import {
  validatePresetInput,
  calculateAspectRatio,
  filterPresets,
} from "./presetUtils";

describe("validatePresetInput()", () => {
  it("happy path: meloloskan input preset standar yang valid", () => {
    // Arrange
    const input = {
      tujuan: "Thumbnail YouTube",
      lebar: 1280,
      tinggi: 720,
      rasio: "16:9",
    };

    // Act
    const result = validatePresetInput(input);

    // Assert
    expect(result.valid).toBe(true);
    expect(result.errors).toHaveLength(0);
  });

  it("edge case: meloloskan ukuran bebas (0 x 0)", () => {
    // Arrange
    const input = {
      tujuan: "Custom Bebas",
      lebar: 0,
      tinggi: 0,
      rasio: "Bebas",
    };

    // Act
    const result = validatePresetInput(input);

    // Assert
    expect(result.valid).toBe(true);
    expect(result.errors).toEqual([]);
  });

  it("invalid input: menolak jika hanya salah satu dimensi yang bernilai 0", () => {
    // Arrange
    const input = {
      tujuan: "Banner Salah",
      lebar: 0,
      tinggi: 600,
      rasio: "1:1",
    };

    // Act
    const result = validatePresetInput(input);

    // Assert
    expect(result.valid).toBe(false);
    expect(result.errors).toContain(
      "Untuk ukuran bebas, lebar dan tinggi harus sama-sama 0",
    );
  });

  it("invalid input: menolak tujuan terlalu pendek, lebar negatif, dan rasio kosong", () => {
    // Arrange
    const input = {
      tujuan: "AB",
      lebar: -100,
      tinggi: 500,
      rasio: "",
    };

    // Act
    const result = validatePresetInput(input);

    // Assert
    expect(result.valid).toBe(false);
    expect(result.errors.length).toBeGreaterThanOrEqual(3);
  });
});

describe("calculateAspectRatio()", () => {
  it("happy path: menghitung rasio 16:9 untuk 1280 x 720", () => {
    // Arrange
    const lebar = 1280;
    const tinggi = 720;

    // Act
    const ratio = calculateAspectRatio(lebar, tinggi);

    // Assert
    expect(ratio).toBe("16:9");
  });

  it("happy path: menghitung rasio 1:1 untuk dimensi persegi", () => {
    // Arrange
    const lebar = 1080;
    const tinggi = 1080;

    // Act
    const ratio = calculateAspectRatio(lebar, tinggi);

    // Assert
    expect(ratio).toBe("1:1");
  });

  it("edge case: mengembalikan 'Bebas' jika lebar dan tinggi sama-sama 0", () => {
    // Arrange
    const lebar = 0;
    const tinggi = 0;

    // Act
    const ratio = calculateAspectRatio(lebar, tinggi);

    // Assert
    expect(ratio).toBe("Bebas");
  });

  it("invalid input: mengembalikan 'Tidak Valid' untuk angka negatif atau bukan angka", () => {
    // Arrange
    const kasusNegatif = [-800, 600];
    const kasusTeks = ["abc", 600];

    // Act
    const hasilNegatif = calculateAspectRatio(...kasusNegatif);
    const hasilTeks = calculateAspectRatio(...kasusTeks);

    // Assert
    expect(hasilNegatif).toBe("Tidak Valid");
    expect(hasilTeks).toBe("Tidak Valid");
  });
});

describe("filterPresets()", () => {
  const samplePresets = [
    { id: 1, tujuan: "Foto Profil", lebar: 800, tinggi: 800, rasio: "1:1" },
    { id: 2, tujuan: "Thumbnail YouTube", lebar: 1280, tinggi: 720, rasio: "16:9" },
    { id: 3, tujuan: "Postingan Instagram", lebar: 1080, tinggi: 1080, rasio: "1:1" },
  ];

  it("happy path: menyaring berdasarkan kata kunci secara case-insensitive", () => {
    // Arrange
    const query = "youtube";

    // Act
    const result = filterPresets(samplePresets, query, "ALL");

    // Assert
    expect(result).toHaveLength(1);
    expect(result[0].tujuan).toBe("Thumbnail YouTube");
  });

  it("happy path: menyaring berdasarkan filter rasio 1:1", () => {
    // Arrange
    const ratioFilter = "1:1";

    // Act
    const result = filterPresets(samplePresets, "", ratioFilter);

    // Assert
    expect(result).toHaveLength(2);
    expect(result.every((item) => item.rasio === "1:1")).toBe(true);
  });

  it("edge case: mengembalikan seluruh data bila query kosong dan tidak memutasi array asli", () => {
    // Arrange
    const panjangAwal = samplePresets.length;

    // Act
    const result = filterPresets(samplePresets, "   ", "ALL");

    // Assert
    expect(result).toHaveLength(panjangAwal);
    expect(result).not.toBe(samplePresets);
  });

  it("invalid input: mengembalikan array kosong tanpa error bila input presets null", () => {
    // Arrange
    const invalidPresets = null;

    // Act
    const result = filterPresets(invalidPresets, "foto", "1:1");

    // Assert
    expect(result).toEqual([]);
  });
});