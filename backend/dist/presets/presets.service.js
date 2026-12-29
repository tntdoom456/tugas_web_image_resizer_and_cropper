"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.PresetsService = void 0;
const common_1 = require("@nestjs/common");
const prisma_service_1 = require("../prisma/prisma.service");
let PresetsService = class PresetsService {
    prisma;
    constructor(prisma) {
        this.prisma = prisma;
    }
    async create(createPresetDto) {
        const namaTujuan = createPresetDto.tujuan.trim();
        const duplikat = await this.prisma.preset.findFirst({
            where: {
                tujuan: { equals: namaTujuan, mode: 'insensitive' },
            },
        });
        if (duplikat) {
            throw new common_1.ConflictException(`Preset dengan tujuan "${createPresetDto.tujuan}" sudah terdaftar`);
        }
        if ((createPresetDto.lebar === 0) !== (createPresetDto.tinggi === 0)) {
            throw new common_1.BadRequestException('Untuk ukuran bebas, lebar dan tinggi harus sama-sama bernilai 0');
        }
        return this.prisma.preset.create({
            data: {
                tujuan: namaTujuan,
                lebar: createPresetDto.lebar,
                tinggi: createPresetDto.tinggi,
                rasio: createPresetDto.rasio.trim(),
                badge: createPresetDto.badge ?? 'bg-primary',
                isFavorite: createPresetDto.isFavorite ?? false,
            },
        });
    }
    async findAll() {
        return this.prisma.preset.findMany({
            orderBy: { id: 'asc' },
        });
    }
    async findOne(id) {
        const preset = await this.prisma.preset.findUnique({
            where: { id },
        });
        if (!preset) {
            throw new common_1.NotFoundException(`Preset dengan ID ${id} tidak ditemukan`);
        }
        return preset;
    }
    async update(id, updatePresetDto) {
        const preset = await this.findOne(id);
        if (updatePresetDto.tujuan) {
            const namaBaru = updatePresetDto.tujuan.trim();
            const duplikat = await this.prisma.preset.findFirst({
                where: {
                    id: { not: id },
                    tujuan: { equals: namaBaru, mode: 'insensitive' },
                },
            });
            if (duplikat) {
                throw new common_1.ConflictException(`Preset dengan tujuan "${updatePresetDto.tujuan}" sudah digunakan`);
            }
        }
        const lebarAkhir = updatePresetDto.lebar ?? preset.lebar;
        const tinggiAkhir = updatePresetDto.tinggi ?? preset.tinggi;
        if ((lebarAkhir === 0) !== (tinggiAkhir === 0)) {
            throw new common_1.BadRequestException('Untuk ukuran bebas, lebar dan tinggi harus sama-sama bernilai 0');
        }
        return this.prisma.preset.update({
            where: { id },
            data: {
                ...updatePresetDto,
                tujuan: updatePresetDto.tujuan
                    ? updatePresetDto.tujuan.trim()
                    : undefined,
                rasio: updatePresetDto.rasio ? updatePresetDto.rasio.trim() : undefined,
            },
        });
    }
    async remove(id) {
        const existing = await this.findOne(id);
        await this.prisma.preset.delete({
            where: { id },
        });
        return {
            message: `Preset "${existing.tujuan}" berhasil dihapus`,
            data: existing,
        };
    }
    async getStats() {
        const [totalPreset, totalFavorit, presetPersegi] = await Promise.all([
            this.prisma.preset.count(),
            this.prisma.preset.count({ where: { isFavorite: true } }),
            this.prisma.preset.count({ where: { rasio: '1:1' } }),
        ]);
        return {
            totalPreset,
            totalFavorit,
            presetPersegi,
        };
    }
};
exports.PresetsService = PresetsService;
exports.PresetsService = PresetsService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [prisma_service_1.PrismaService])
], PresetsService);
//# sourceMappingURL=presets.service.js.map