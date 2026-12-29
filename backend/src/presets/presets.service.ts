import {
  BadRequestException,
  ConflictException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { CreatePresetDto } from './dto/create-preset.dto';
import { UpdatePresetDto } from './dto/update-preset.dto';

@Injectable()
export class PresetsService {
  constructor(private readonly prisma: PrismaService) {}

  async create(createPresetDto: CreatePresetDto) {
    const namaTujuan = createPresetDto.tujuan.trim();

    const duplikat = await this.prisma.preset.findFirst({
      where: {
        tujuan: { equals: namaTujuan, mode: 'insensitive' },
      },
    });
    if (duplikat) {
      throw new ConflictException(
        `Preset dengan tujuan "${createPresetDto.tujuan}" sudah terdaftar`,
      );
    }

    if ((createPresetDto.lebar === 0) !== (createPresetDto.tinggi === 0)) {
      throw new BadRequestException(
        'Untuk ukuran bebas, lebar dan tinggi harus sama-sama bernilai 0',
      );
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

  async findOne(id: number) {
    const preset = await this.prisma.preset.findUnique({
      where: { id },
    });

    if (!preset) {
      throw new NotFoundException(`Preset dengan ID ${id} tidak ditemukan`);
    }
    return preset;
  }

  async update(id: number, updatePresetDto: UpdatePresetDto) {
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
        throw new ConflictException(
          `Preset dengan tujuan "${updatePresetDto.tujuan}" sudah digunakan`,
        );
      }
    }

    const lebarAkhir = updatePresetDto.lebar ?? preset.lebar;
    const tinggiAkhir = updatePresetDto.tinggi ?? preset.tinggi;
    if ((lebarAkhir === 0) !== (tinggiAkhir === 0)) {
      throw new BadRequestException(
        'Untuk ukuran bebas, lebar dan tinggi harus sama-sama bernilai 0',
      );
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

  async remove(id: number) {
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
}