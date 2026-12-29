"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.PresetsService = void 0;
const common_1 = require("@nestjs/common");
let PresetsService = class PresetsService {
    presets = [
        {
            id: 1,
            tujuan: 'Foto Profil',
            lebar: 800,
            tinggi: 800,
            rasio: '1:1',
            badge: 'bg-secondary',
            isFavorite: true,
            createdAt: '2026-12-29T10:00:00.000Z',
        },
        {
            id: 2,
            tujuan: 'Banner Website',
            lebar: 1200,
            tinggi: 400,
            rasio: '3:1',
            badge: 'bg-info text-dark',
            isFavorite: false,
            createdAt: '2026-12-29T10:05:00.000Z',
        },
        {
            id: 3,
            tujuan: 'Thumbnail YouTube',
            lebar: 1280,
            tinggi: 720,
            rasio: '16:9',
            badge: 'bg-danger',
            isFavorite: true,
            createdAt: '2026-12-29T10:10:00.000Z',
        },
        {
            id: 4,
            tujuan: 'Postingan Instagram',
            lebar: 1080,
            tinggi: 1080,
            rasio: '1:1',
            badge: 'bg-success',
            isFavorite: true,
            createdAt: '2026-12-29T10:15:00.000Z',
        },
        {
            id: 5,
            tujuan: 'Custom (Ukuran Bebas)',
            lebar: 0,
            tinggi: 0,
            rasio: 'Bebas',
            badge: 'bg-dark',
            isFavorite: false,
            createdAt: '2026-12-29T10:20:00.000Z',
        },
    ];
    create(createPresetDto) {
        const duplikat = this.presets.find((item) => item.tujuan.toLowerCase() === createPresetDto.tujuan.trim().toLowerCase());
        if (duplikat) {
            throw new common_1.ConflictException(`Preset dengan tujuan "${createPresetDto.tujuan}" sudah terdaftar`);
        }
        if ((createPresetDto.lebar === 0) !== (createPresetDto.tinggi === 0)) {
            throw new common_1.BadRequestException('Untuk ukuran bebas, lebar dan tinggi harus sama-sama bernilai 0');
        }
        const nextId = this.presets.length > 0
            ? Math.max(...this.presets.map((p) => p.id)) + 1
            : 1;
        const newPreset = {
            id: nextId,
            tujuan: createPresetDto.tujuan.trim(),
            lebar: createPresetDto.lebar,
            tinggi: createPresetDto.tinggi,
            rasio: createPresetDto.rasio.trim(),
            badge: createPresetDto.badge ?? 'bg-primary',
            isFavorite: createPresetDto.isFavorite ?? false,
            createdAt: new Date().toISOString(),
        };
        this.presets.push(newPreset);
        return newPreset;
    }
    findAll() {
        return this.presets;
    }
    findOne(id) {
        const preset = this.presets.find((item) => item.id === id);
        if (!preset) {
            throw new common_1.NotFoundException(`Preset dengan ID ${id} tidak ditemukan`);
        }
        return preset;
    }
    update(id, updatePresetDto) {
        const preset = this.findOne(id);
        if (updatePresetDto.tujuan) {
            const duplikat = this.presets.find((item) => item.id !== id &&
                item.tujuan.toLowerCase() ===
                    updatePresetDto.tujuan.trim().toLowerCase());
            if (duplikat) {
                throw new common_1.ConflictException(`Preset dengan tujuan "${updatePresetDto.tujuan}" sudah digunakan`);
            }
        }
        const updated = {
            ...preset,
            ...updatePresetDto,
            tujuan: updatePresetDto.tujuan
                ? updatePresetDto.tujuan.trim()
                : preset.tujuan,
            rasio: updatePresetDto.rasio
                ? updatePresetDto.rasio.trim()
                : preset.rasio,
        };
        const index = this.presets.findIndex((item) => item.id === id);
        this.presets[index] = updated;
        return updated;
    }
    remove(id) {
        const index = this.presets.findIndex((item) => item.id === id);
        if (index === -1) {
            throw new common_1.NotFoundException(`Preset dengan ID ${id} tidak ditemukan`);
        }
        const [deleted] = this.presets.splice(index, 1);
        return {
            message: `Preset "${deleted.tujuan}" berhasil dihapus`,
            data: deleted,
        };
    }
};
exports.PresetsService = PresetsService;
exports.PresetsService = PresetsService = __decorate([
    (0, common_1.Injectable)()
], PresetsService);
//# sourceMappingURL=presets.service.js.map