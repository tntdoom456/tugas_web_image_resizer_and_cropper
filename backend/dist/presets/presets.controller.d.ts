import { PresetsService } from './presets.service';
import { CreatePresetDto } from './dto/create-preset.dto';
import { UpdatePresetDto } from './dto/update-preset.dto';
export declare class PresetsController {
    private readonly presetsService;
    constructor(presetsService: PresetsService);
    create(createPresetDto: CreatePresetDto): Promise<{
        tujuan: string;
        lebar: number;
        tinggi: number;
        rasio: string;
        badge: string;
        isFavorite: boolean;
        id: number;
        createdAt: Date;
    }>;
    findAll(): Promise<{
        tujuan: string;
        lebar: number;
        tinggi: number;
        rasio: string;
        badge: string;
        isFavorite: boolean;
        id: number;
        createdAt: Date;
    }[]>;
    getStats(): Promise<{
        totalPreset: number;
        totalFavorit: number;
        presetPersegi: number;
    }>;
    findOne(id: number): Promise<{
        tujuan: string;
        lebar: number;
        tinggi: number;
        rasio: string;
        badge: string;
        isFavorite: boolean;
        id: number;
        createdAt: Date;
    }>;
    update(id: number, updatePresetDto: UpdatePresetDto): Promise<{
        tujuan: string;
        lebar: number;
        tinggi: number;
        rasio: string;
        badge: string;
        isFavorite: boolean;
        id: number;
        createdAt: Date;
    }>;
    remove(id: number): Promise<{
        message: string;
        data: {
            tujuan: string;
            lebar: number;
            tinggi: number;
            rasio: string;
            badge: string;
            isFavorite: boolean;
            id: number;
            createdAt: Date;
        };
    }>;
}
