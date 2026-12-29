import {
  BadRequestException,
  ConflictException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { CreatePresetDto } from './dto/create-preset.dto';
import { UpdatePresetDto } from './dto/update-preset.dto';
import { Preset } from './entities/preset.entity';

@Injectable()
export class PresetsService {
  private presets: Preset[] = [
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

  create(createPresetDto: CreatePresetDto): Preset {
    // Skenario Error 1: ConflictException jika nama tujuan sudah ada
    const duplikat = this.presets.find(
      (item) =>
        item.tujuan.toLowerCase() === createPresetDto.tujuan.trim().toLowerCase(),
    );
    if (duplikat) {
      throw new ConflictException(
        `Preset dengan tujuan "${createPresetDto.tujuan}" sudah terdaftar`,
      );
    }

    // Skenario Error 2: BadRequestException jika salah satu dimensi 0 sedangkan lainnya > 0
    if ((createPresetDto.lebar === 0) !== (createPresetDto.tinggi === 0)) {
      throw new BadRequestException(
        'Untuk ukuran bebas, lebar dan tinggi harus sama-sama bernilai 0',
      );
    }

    const nextId =
      this.presets.length > 0
        ? Math.max(...this.presets.map((p) => p.id)) + 1
        : 1;

    const newPreset: Preset = {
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

  findAll(): Preset[] {
    return this.presets;
  }

  findOne(id: number): Preset {
    // Skenario Error 3: NotFoundException jika ID tidak ditemukan
    const preset = this.presets.find((item) => item.id === id);
    if (!preset) {
      throw new NotFoundException(`Preset dengan ID ${id} tidak ditemukan`);
    }
    return preset;
  }

  update(id: number, updatePresetDto: UpdatePresetDto): Preset {
    const preset = this.findOne(id);

    if (updatePresetDto.tujuan) {
      const duplikat = this.presets.find(
        (item) =>
          item.id !== id &&
          item.tujuan.toLowerCase() ===
            updatePresetDto.tujuan!.trim().toLowerCase(),
      );
      if (duplikat) {
        throw new ConflictException(
          `Preset dengan tujuan "${updatePresetDto.tujuan}" sudah digunakan`,
        );
      }
    }

    const updated: Preset = {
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

  remove(id: number) {
    const index = this.presets.findIndex((item) => item.id === id);
    if (index === -1) {
      throw new NotFoundException(`Preset dengan ID ${id} tidak ditemukan`);
    }

    const [deleted] = this.presets.splice(index, 1);
    return {
      message: `Preset "${deleted.tujuan}" berhasil dihapus`,
      data: deleted,
    };
  }
}